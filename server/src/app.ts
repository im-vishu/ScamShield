import { randomUUID } from 'node:crypto';
import express from 'express';
import helmet from 'helmet';
import { MemoryStore, rateLimit } from 'express-rate-limit';
import type { Config } from './config.js';
import type { AppLogger } from './logger.js';
import { errorHandler, sendError } from './errors.js';

type ProbeResult = 'ok' | 'check_failed' | 'check_timeout';
type ReadinessCheck = (signal: AbortSignal) => Promise<boolean>;
export const JSON_BYTE_LIMIT = 102_400;
export interface AppOptions {
  config: Config;
  log: AppLogger;
  check?: ReadinessCheck;
  readinessTimeoutMs?: number;
  rate?: { limit: number; windowMs: number };
}

// Retain the timed-out slot until the underlying check settles, even if it ignores abort.
function readiness(check: ReadinessCheck, timeoutMs: number) {
  let flight: Promise<ProbeResult> | undefined;
  let controller: AbortController | undefined;
  let draining = false;
  return {
    drain() {
      draining = true;
      controller?.abort();
    },
    async status(): Promise<ProbeResult> {
      if (draining) return 'check_failed';
      if (!flight) {
        const current = new AbortController();
        controller = current;
        const timer = setTimeout(() => current.abort(), timeoutMs);
        const aborted = new Promise<ProbeResult>((resolve) =>
          current.signal.addEventListener(
            'abort',
            () => {
              clearTimeout(timer);
              resolve('check_timeout');
            },
            { once: true },
          ),
        );
        const work = Promise.resolve()
          .then(() => check(current.signal))
          .then(
            (ok): ProbeResult => (ok ? 'ok' : 'check_failed'),
            (): ProbeResult => 'check_failed',
          )
          .finally(() => {
            clearTimeout(timer);
            flight = undefined;
            controller = undefined;
          });
        flight = Promise.race([work, aborted]);
      }
      const result = await flight;
      return draining ? 'check_failed' : result;
    },
  };
}
export function createApp({
  config,
  log,
  check = async () => true,
  readinessTimeoutMs = 1000,
  rate = { limit: 100, windowMs: 60000 },
}: AppOptions) {
  const app = express();
  const probe = readiness(check, readinessTimeoutMs);
  app.disable('x-powered-by');
  app.set('trust proxy', false);
  app.use((req, res, next) => {
    const id = randomUUID(),
      start = performance.now();
    res.locals.requestId = id;
    res.set({ 'X-Request-ID': id, 'Cache-Control': 'no-store' });
    res.once('finish', () =>
      log.request(
        id,
        req.method,
        res.locals.health === true ? 'health' : 'unmatched',
        res.statusCode,
        Math.round(performance.now() - start),
      ),
    );
    next();
  });
  const production = config.environment === 'production';
  app.use(
    helmet({
      contentSecurityPolicy: {
        useDefaults: false,
        directives: {
          defaultSrc: ["'none'"],
          frameAncestors: ["'none'"],
          baseUri: ["'none'"],
          formAction: ["'none'"],
          ...(production ? { upgradeInsecureRequests: [] } : {}),
        },
      },
      strictTransportSecurity: production
        ? { maxAge: 31536000, includeSubDomains: false }
        : false,
      referrerPolicy: { policy: 'no-referrer' },
      xFrameOptions: { action: 'deny' },
    }),
  );
  app.get('/health', async (_req, res) => {
    res.locals.health = true;
    const result = await probe.status();
    if (result !== 'ok') {
      log.event(result, res.locals.requestId);
      sendError(res, 'UNAVAILABLE');
      return;
    }
    res.json({ status: 'ok' });
  });
  const store = new MemoryStore();
  app.use(
    '/api/v1',
    rateLimit({
      ...rate,
      store,
      standardHeaders: 'draft-8',
      legacyHeaders: false,
      // With direct sockets only, forwarded headers are ignored, including for diagnostics.
      validate: { xForwardedForHeader: false, forwardedHeader: false },
      handler: (_req, res) => sendError(res, 'RATE_LIMITED'),
    }),
  );
  const parseJson = express.json({
    limit: JSON_BYTE_LIMIT,
    inflate: false,
    strict: true,
  });
  app.use('/api/v1', (req, res, next) => {
    const hasBody =
      Boolean(req.headers['transfer-encoding']) ||
      Number(req.headers['content-length'] ?? 0) > 0;
    if (!hasBody) {
      next();
      return;
    }
    const media = req.headers['content-type'] ?? '';
    if (
      !/^application\/json(?:\s*;\s*charset\s*=\s*(?:utf-8|"utf-8"))?\s*$/i.test(
        media,
      ) ||
      (req.headers['content-encoding'] ?? 'identity').toLowerCase() !==
        'identity'
    ) {
      sendError(res, 'UNSUPPORTED_MEDIA');
      return;
    }
    parseJson(req, res, (err: unknown) => {
      if (!err) {
        next();
        return;
      }
      const type =
        typeof err === 'object' && err !== null && 'type' in err
          ? err.type
          : '';
      if (type === 'entity.too.large') sendError(res, 'TOO_LARGE');
      else if (
        type === 'entity.parse.failed' ||
        type === 'request.size.invalid' ||
        type === 'request.aborted'
      )
        sendError(res, 'INVALID_JSON');
      else if (
        type === 'encoding.unsupported' ||
        type === 'charset.unsupported'
      )
        sendError(res, 'UNSUPPORTED_MEDIA');
      else next(err);
    });
  });
  app.use((_req, res) => sendError(res, 'NOT_FOUND'));
  app.use(errorHandler(log));
  return {
    app,
    beginDrain() {
      probe.drain();
      store.shutdown();
    },
  };
}
