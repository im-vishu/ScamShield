import { expect, it } from 'vitest';
import { previewExample } from './preview';
import { exampleIds, type ExampleId } from './types';
it.each(exampleIds)(
  'provides fixed and distinct local explanations for %s',
  (id) => {
    const en = previewExample(id, 'en'),
      hi = previewExample(id, 'hi'),
      mixed = previewExample(id, 'hinglish');
    expect(previewExample(id, 'en')).toBe(en);
    expect(
      new Set([en.explanation, hi.explanation, mixed.explanation]).size,
    ).toBe(3);
    for (const value of Object.values(hi))
      expect(value).toMatch(/[\u0900-\u097f]/);
    for (const value of Object.values(mixed))
      expect(value.trim().length).toBeGreaterThan(0);
  },
);
it.each(['constructor', 'toString', 'unknown'])(
  'rejects an unknown fixture key %s',
  (key) => {
    expect(() => previewExample(key as ExampleId, 'en')).toThrow(RangeError);
  },
);
