import { z } from 'zod';

const fields = z.object({
  NODE_ENV: z
    .enum(['development', 'test', 'production'])
    .default('development'),
  HOST: z.literal('127.0.0.1').default('127.0.0.1'),
  PORT: z
    .string()
    .regex(/^[1-9][0-9]{0,4}$/)
    .default('3001')
    .transform(Number)
    .pipe(z.number().max(65535)),
  APP_ORIGIN: z.string().optional(),
  LOG_LEVEL: z
    .enum(['silent', 'error', 'warn', 'info', 'debug'])
    .default('info'),
});
export function loadConfig(env: NodeJS.ProcessEnv) {
  const result = fields.safeParse(env);
  if (!result.success)
    throw new Error(
      'Invalid configuration: ' +
        result.error.issues.map((issue) => issue.path[0]).join(', '),
    );
  const {
    NODE_ENV: environment,
    HOST: host,
    PORT: port,
    LOG_LEVEL: logLevel,
    APP_ORIGIN,
  } = result.data;
  let origin: URL;
  const value = APP_ORIGIN ?? 'http://127.0.0.1:5173';
  try {
    origin = new URL(value);
  } catch {
    throw new Error('Invalid configuration: APP_ORIGIN');
  }
  if (
    !['http:', 'https:'].includes(origin.protocol) ||
    origin.origin !== value ||
    (environment === 'production' && origin.protocol !== 'https:')
  )
    throw new Error('Invalid configuration: APP_ORIGIN');
  return { environment, host, port, logLevel, origin: origin.origin };
}
export type Config = ReturnType<typeof loadConfig>;
