import { describe, expect, it } from 'vitest';
import { loadConfig } from '../src/config.js';
describe('configuration', () => {
  it('uses safe development defaults', () =>
    expect(loadConfig({})).toEqual({
      environment: 'development',
      host: '127.0.0.1',
      port: 3001,
      origin: 'http://127.0.0.1:5173',
      logLevel: 'info',
    }));
  it('accepts explicit valid settings', () =>
    expect(
      loadConfig({
        NODE_ENV: 'production',
        APP_ORIGIN: 'https://example.test',
        PORT: '4321',
        LOG_LEVEL: 'error',
      }),
    ).toMatchObject({
      port: 4321,
      logLevel: 'error',
      environment: 'production',
    }));
  it.each([
    ['PORT', '0'],
    ['PORT', '65536'],
    ['PORT', 'abc'],
    ['NODE_ENV', 'other'],
    ['HOST', '0.0.0.0'],
    ['LOG_LEVEL', 'verbose'],
    ['APP_ORIGIN', 'file:///private'],
    ['APP_ORIGIN', 'https://user:pass@example.test'],
    ['APP_ORIGIN', 'https://example.test/?s=1'],
  ])('rejects invalid %s without echoing its value', (field, value) => {
    expect(() => loadConfig({ [field]: value })).toThrow(
      'Invalid configuration: ' + field,
    );
    try {
      loadConfig({ [field]: value });
    } catch (error) {
      expect(String(error)).not.toContain(value);
    }
  });
  it('requires an HTTPS origin in production', () =>
    expect(() => loadConfig({ NODE_ENV: 'production' })).toThrow('APP_ORIGIN'));
});
