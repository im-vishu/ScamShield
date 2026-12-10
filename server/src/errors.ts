import type { ErrorRequestHandler, Response } from 'express';
import type { AppLogger } from './logger.js';

const errors = {
  INVALID_JSON: [400, 'Invalid JSON body.'],
  NOT_FOUND: [404, 'Route not found.'],
  TOO_LARGE: [413, 'Request body is too large.'],
  UNSUPPORTED_MEDIA: [415, 'Use uncompressed UTF-8 application/json.'],
  RATE_LIMITED: [429, 'Too many requests. Try again later.'],
  INTERNAL_ERROR: [500, 'Something went wrong.'],
  UNAVAILABLE: [503, 'Service unavailable.'],
} as const;
export function sendError(res: Response, code: keyof typeof errors) {
  const [status, message] = errors[code];
  res
    .status(status)
    .json({ error: { code, message }, requestId: res.locals.requestId });
}
export function errorHandler(log: AppLogger): ErrorRequestHandler {
  return (_error, _req, res, _next) => {
    // Express identifies error middleware by its four-argument signature.
    void _next;
    log.event('internal_error', res.locals.requestId);
    if (res.headersSent) {
      res.destroy();
      return;
    }
    sendError(res, 'INTERNAL_ERROR');
  };
}
