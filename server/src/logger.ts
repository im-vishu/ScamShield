import { pino, type DestinationStream } from 'pino';
import type { Config } from './config.js';

export function createLogger(
  level: Config['logLevel'],
  destination?: DestinationStream,
) {
  const sink = pino(
    {
      level,
      base: null,
      redact: {
        paths: ['password', 'token', 'authorization', 'cookie', 'body'],
        remove: true,
      },
    },
    destination,
  );
  return {
    request(
      requestId: string,
      method: string,
      route: 'health' | 'unmatched',
      status: number,
      durationMs: number,
    ) {
      const safeMethod = [
        'GET',
        'HEAD',
        'POST',
        'PUT',
        'PATCH',
        'DELETE',
        'OPTIONS',
      ].includes(method)
        ? method
        : 'OTHER';
      sink.info({
        event: 'request',
        requestId,
        method: safeMethod,
        route,
        status,
        durationMs,
      });
    },
    event(
      event:
        | 'startup_failed'
        | 'listening'
        | 'shutdown'
        | 'internal_error'
        | 'check_failed'
        | 'check_timeout',
      requestId?: string,
    ) {
      const data = { event, requestId };
      if (event === 'listening' || event === 'shutdown') sink.info(data);
      else sink.warn(data);
    },
    flush() {
      sink.flush();
    },
  };
}
export type AppLogger = ReturnType<typeof createLogger>;
