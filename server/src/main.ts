import { createServer } from 'node:http';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createApp, type AppOptions } from './app.js';
import { loadConfig } from './config.js';
import { createLogger } from './logger.js';

export function createRuntime(options: AppOptions, shutdownMs = 10000) {
  const { app, beginDrain } = createApp(options);
  const server = createServer(
    {
      headersTimeout: 10000,
      requestTimeout: 30000,
      keepAliveTimeout: 5000,
      connectionsCheckingInterval: 1000,
    },
    app,
  );
  server.setTimeout(30000, (socket) => socket.destroy());
  let stopping: Promise<void> | undefined;
  function shutdown() {
    if (stopping) return stopping;
    beginDrain();
    options.log.event('shutdown');
    stopping = new Promise<void>((done, reject) => {
      const deadline = setTimeout(
        () => server.closeAllConnections(),
        shutdownMs,
      );
      server.close((err) => {
        clearTimeout(deadline);
        options.log.flush();
        if (err) reject(err);
        else done();
      });
    });
    return stopping;
  }
  return { server, shutdown, beginDrain };
}
async function main() {
  const config = loadConfig(process.env);
  const log = createLogger(config.logLevel);
  const { server, shutdown } = createRuntime({ config, log });
  await new Promise<void>((done, reject) => {
    server.once('error', reject);
    server.listen(config.port, config.host, () => {
      server.off('error', reject);
      done();
    });
  });
  log.event('listening');
  const stop = () => {
    void shutdown()
      .catch(() => {
        process.exitCode = 1;
      })
      .finally(() => {
        process.off('SIGTERM', stop);
        process.off('SIGINT', stop);
      });
  };
  process.on('SIGTERM', stop);
  process.on('SIGINT', stop);
}
if (
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  void main().catch(() => {
    process.stderr.write(
      'Server startup failed. Check configuration and port availability.\n',
    );
    process.exitCode = 1;
  });
}
