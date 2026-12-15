import { expect, it } from 'vitest';
import { copy } from './i18n';
it('provides both languages for every interface message', () => {
  expect(Object.keys(copy.hi).sort()).toEqual(Object.keys(copy.en).sort());
  for (const phrase of Object.values(copy.hi))
    expect(phrase).toMatch(/[\u0900-\u097F]/);
});
