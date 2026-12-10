import { once } from 'node:events';
import { createServer, request as httpRequest, Server } from 'node:http';
import { connect, type AddressInfo } from 'node:net';
import { Writable } from 'node:stream';
import express from 'express';
import request from 'supertest';
import { afterEach, expect, it, vi } from 'vitest';
import { createApp, JSON_BYTE_LIMIT, type AppOptions } from '../src/app.js';
import { loadConfig } from '../src/config.js';
import { errorHandler } from '../src/errors.js';
import { createLogger } from '../src/logger.js';
import { createRuntime } from '../src/main.js';

const cleanups: Array<() => Promise<void> | void> = [];
afterEach(async () => {
  try {
    for (const close of cleanups.splice(0).reverse()) await close();
  } finally {
    vi.restoreAllMocks();
  }
});
function options(overrides: Partial<AppOptions> = {}) {
  let output = '';
  const sink = new Writable({
    write(chunk, _encoding, done) {
      output += chunk.toString();
      done();
    },
  });
  const log = createLogger('info', sink);
  return {
    params: { config: loadConfig({ NODE_ENV: 'test' }), log, ...overrides },
    logs: () => output,
  };
}
async function bind(server: Server) {
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const address = server.address() as AddressInfo;
  expect(address.address).toBe('127.0.0.1');
  return address.port;
}
async function fixture(overrides: Partial<AppOptions> = {}, drainMs = 10000) {
  const { params, logs } = options(overrides),
    runtime = createRuntime(params, drainMs);
  const port = await bind(runtime.server);
  cleanups.push(async () => {
    if (runtime.server.listening) await runtime.shutdown();
  });
  return { ...runtime, port, api: request(runtime.server), logs };
}

it('constructs independent apps without listening or adding signal handlers', () => {
  const signals = () => [
    process.listenerCount('SIGTERM'),
    process.listenerCount('SIGINT'),
  ];
  const before = signals(),
    spy = vi.spyOn(Server.prototype, 'listen');
  const a = createApp(options().params),
    b = createApp(options().params);
  expect(a.app).not.toBe(b.app);
  expect(spy).not.toHaveBeenCalled();
  expect(signals()).toEqual(before);
  a.beginDrain();
  b.beginDrain();
});

it('reports local readiness with restrictive headers and fresh server UUIDs', async () => {
  const { api } = await fixture();
  const a = await api.get('/health').set('X-Request-ID', 'FORGED').expect(200);
  const b = await api.get('/health').expect(200);
  expect(a.body).toEqual({ status: 'ok' });
  expect(a.headers['x-request-id']).toMatch(/^[0-9a-f-]{36}$/);
  expect(a.headers['x-request-id']).not.toBe(b.headers['x-request-id']);
  expect(a.headers['content-security-policy']).toContain("default-src 'none'");
  expect(a.headers['content-security-policy']).not.toContain(
    'upgrade-insecure-requests',
  );
  expect(a.headers['x-content-type-options']).toBe('nosniff');
  expect(a.headers['x-frame-options']).toBe('DENY');
  expect(a.headers['referrer-policy']).toBe('no-referrer');
  expect(a.headers['cache-control']).toBe('no-store');
  expect(a.headers['x-powered-by']).toBeUndefined();
  expect(a.headers['strict-transport-security']).toBeUndefined();
});
it.each([false, true])(
  'keeps an unhealthy or throwing check private (throws=%s)',
  async (throws) => {
    const { api, logs } = await fixture({
      check: async () => {
        if (throws) throw new Error('SECRET_INTERNAL_PATH');
        return false;
      },
    });
    const r = await api.get('/health').expect(503);
    expect(r.body.error.code).toBe('UNAVAILABLE');
    expect(r.text + logs()).not.toContain('SECRET_INTERNAL_PATH');
  },
);
it('aborts a stalled probe and retains one slot for a non-cooperative check', async () => {
  let observed: AbortSignal | undefined;
  const check = vi.fn((signal: AbortSignal) => {
    observed = signal;
    return new Promise<boolean>(() => {});
  });
  const { api, logs } = await fixture({ check, readinessTimeoutMs: 25 });
  await Promise.all([
    api.get('/health').expect(503),
    api.get('/health').expect(503),
  ]);
  await api.get('/health').expect(503);
  expect(check).toHaveBeenCalledTimes(1);
  expect(observed?.aborted).toBe(true);
  expect(logs()).toContain('check_timeout');
});
it('does not run a probe while draining', async () => {
  const check = vi.fn(async () => true);
  const { api, beginDrain } = await fixture({ check });
  beginDrain();
  await api.get('/health').expect(503);
  expect(check).not.toHaveBeenCalled();
});
it('returns safe 404s, ignores cross-origin reads and accepts valid JSON up to the byte limit', async () => {
  const { api } = await fixture();
  const r = await api
    .post('/api/v1/missing')
    .set('Origin', 'https://other.test')
    .set('Content-Type', 'application/json; charset=UTF-8')
    .send('{"a":"' + 'a'.repeat(JSON_BYTE_LIMIT - 8) + '"}')
    .expect(404);
  expect(r.body).toEqual({
    error: { code: 'NOT_FOUND', message: 'Route not found.' },
    requestId: r.headers['x-request-id'],
  });
  expect(r.headers['access-control-allow-origin']).toBeUndefined();
  expect(r.headers['cache-control']).toBe('no-store');
  expect(r.headers['x-content-type-options']).toBe('nosniff');
});
it('rejects malformed JSON safely', async () => {
  const { api } = await fixture();
  const r = await api
    .post('/api/v1/missing')
    .type('json')
    .send('{bad')
    .expect(400);
  expect(r.body.error.code).toBe('INVALID_JSON');
});
it('rejects a fixed-length payload one byte over the limit', async () => {
  const { api } = await fixture();
  await api
    .post('/api/v1/missing')
    .type('json')
    .send('{"a":"' + 'a'.repeat(JSON_BYTE_LIMIT - 7) + '"}')
    .expect(413);
});
it('enforces byte limits on chunked combining-mark-heavy JSON', async () => {
  const { port } = await fixture();
  const result = await new Promise<number | undefined>((done, fail) => {
    const req = httpRequest(
      {
        host: '127.0.0.1',
        port,
        path: '/api/v1/missing',
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Transfer-Encoding': 'chunked',
        },
      },
      (res) => {
        res.resume();
        res.once('end', () => done(res.statusCode));
      },
    );
    req.on('error', fail);
    req.write('{"message":"a');
    req.write('\u0301'.repeat(52000));
    req.end('"}');
  });
  expect(result).toBe(413);
});
it.each([
  ['text/plain', 'identity'],
  ['application/json; charset=utf-16', 'identity'],
  ['application/json', 'gzip'],
  ['application/json', 'br'],
])('rejects %s with encoding %s', async (type, encoding) => {
  const { api } = await fixture();
  const r = await api
    .post('/api/v1/missing')
    .set('Content-Type', type)
    .set('Content-Encoding', encoding)
    .send('{}')
    .expect(415);
  expect(r.body.error.code).toBe('UNSUPPORTED_MEDIA');
});
it('rejects a body without Content-Type', async () => {
  const { port } = await fixture();
  const status = await new Promise<number | undefined>((done, fail) => {
    const req = httpRequest(
      {
        host: '127.0.0.1',
        port,
        path: '/api/v1/missing',
        method: 'POST',
        headers: { 'Content-Length': 2 },
      },
      (res) => {
        res.resume();
        res.on('end', () => done(res.statusCode));
      },
    );
    req.on('error', fail);
    req.end('{}');
  });
  expect(status).toBe(415);
});
it('limits before parsing, ignores forwarded identity, resets and isolates budgets', async () => {
  const rate = { limit: 1, windowMs: 60000 };
  const { api } = await fixture({ rate });
  const separate = await fixture({ rate });
  const now = Date.now();
  const clock = vi.spyOn(Date, 'now').mockReturnValue(now);
  const first = await api
    .get('/api/v1/x')
    .set('X-Forwarded-For', '192.0.2.1')
    .expect(404);
  expect(first.headers.ratelimit).toBeTruthy();
  expect(first.headers['ratelimit-policy']).toBeTruthy();
  const blocked = await api
    .post('/api/v1/x')
    .set('X-Forwarded-For', '192.0.2.2')
    .type('json')
    .send('{')
    .expect(429);
  expect(Number(blocked.headers['retry-after'])).toBeGreaterThan(0);
  expect(blocked.headers['x-ratelimit-limit']).toBeUndefined();
  await api.get('/health').expect(200);
  await separate.api.get('/api/v1/x').expect(404);
  clock.mockReturnValue(now + 61000);
  await api.get('/api/v1/x').expect(404);
});
it('serializes only allowlisted fields, including for malformed input and unknown routes', async () => {
  const { api, logs } = await fixture();
  const marker = 'SYNTHETIC_SECRET_4B';
  const r = await api
    .post('/api/v1/' + marker + '?token=' + marker)
    .set('Authorization', 'Bearer ' + marker)
    .set('Cookie', 'session=' + marker)
    .set('X-Request-ID', marker)
    .type('json')
    .send('{"password":"' + marker)
    .expect(400);
  expect(r.text + logs()).not.toContain(marker);
  const row = JSON.parse(logs().trim());
  expect(Object.keys(row).sort()).toEqual(
    [
      'level',
      'time',
      'event',
      'requestId',
      'method',
      'route',
      'status',
      'durationMs',
    ].sort(),
  );
  expect(row.route).toBe('unmatched');
  expect(row.requestId).toBe(r.body.requestId);
});
it('uses controlled 500 diagnostics without shipping a failure route', async () => {
  const { params, logs } = options();
  const app = express();
  app.use((_req, res, next) => {
    res.locals.requestId = 'synthetic-id';
    next(new Error('SYNTHETIC_PRIVATE_PATH'));
  });
  app.use(errorHandler(params.log));
  const server = createServer(app);
  await bind(server);
  cleanups.push(() => new Promise<void>((done) => server.close(() => done())));
  const r = await request(server).get('/').expect(500);
  expect(r.body.error.code).toBe('INTERNAL_ERROR');
  expect(r.text + logs()).not.toContain('SYNTHETIC_PRIVATE_PATH');
  expect(logs()).toContain('internal_error');
});
it('sets transport deadlines and drains a real in-flight request', async () => {
  const { server, port, shutdown } = await fixture();
  expect([
    server.headersTimeout,
    server.requestTimeout,
    server.keepAliveTimeout,
    server.timeout,
  ]).toEqual([10000, 30000, 5000, 30000]);
  const s = connect(port, '127.0.0.1');
  await once(s, 'connect');
  s.write(
    'POST /api/v1/x HTTP/1.1\r\nHost: localhost\r\nContent-Type: application/json\r\nContent-Length: 2\r\nConnection: close\r\n\r\n{',
  );
  const finish = shutdown();
  expect(shutdown()).toBe(finish);
  expect(server.listening).toBe(false);
  const other = connect(port, '127.0.0.1');
  const [err] = await once(other, 'error');
  expect(err.code).toBe('ECONNREFUSED');
  const response = once(s, 'data');
  s.write('}');
  expect(String((await response)[0])).toContain('404');
  await finish;
});
it('force-closes an unfinished connection at the bounded drain deadline', async () => {
  const { port, shutdown } = await fixture({}, 50);
  const s = connect(port, '127.0.0.1');
  await once(s, 'connect');
  s.write('GET /health HTTP/1.1\r\n');
  const closed = once(s, 'close');
  await Promise.all([closed, shutdown()]);
  expect(s.destroyed).toBe(true);
});

it('recovers after a cooperative probe aborts at the default deadline', async () => {
  let calls = 0;
  const check = async (signal: AbortSignal) => {
    if (++calls > 1) return true;
    return new Promise<boolean>((resolve) =>
      signal.addEventListener('abort', () => resolve(false), { once: true }),
    );
  };
  const { api } = await fixture({ check });
  const start = performance.now();
  await api.get('/health').expect(503);
  expect(performance.now() - start).toBeGreaterThanOrEqual(950);
  await api.get('/health').expect(200);
});
