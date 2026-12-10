import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    maxWorkers: 1,
    projects: [
      {
        test: {
          name: 'shared',
          environment: 'node',
          include: ['shared/tests/**/*.test.ts'],
        },
      },
      {
        test: {
          name: 'client',
          environment: 'jsdom',
          environmentOptions: { jsdom: { runScripts: 'outside-only' } },
          setupFiles: ['./client/src/test/setup.ts'],
          include: ['client/src/**/*.test.tsx'],
        },
      },
      {
        test: {
          name: 'server',
          environment: 'node',
          include: ['server/tests/**/*.test.ts'],
        },
      },
    ],
  },
});
