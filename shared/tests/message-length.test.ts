import { describe, expect, it } from 'vitest';
import { countMessageGraphemes, MESSAGE_GRAPHEME_LIMIT } from '../src/index.js';

describe('message graphemes', () => {
  it.each([
    ['empty', '', 0],
    ['English', 'Hello!', 6],
    ['Hindi vowel signs', 'हिंदी', 2],
    ['Hindi conjunct', 'क्ष', 1],
    ['Hinglish', 'pay karo', 8],
    ['mixed scripts', 'UPI हिंदी 👍🏽', 8],
    ['whitespace', '  \t', 3],
    ['precomposed accent', 'é', 1],
    ['decomposed accent', 'e\u0301', 1],
    ['skin tone', '👍🏽', 1],
    ['flag', '🇮🇳', 1],
    ['joined family', '👨‍👩‍👧‍👦', 1],
  ] as const)('counts %s', (_label, input, expected) => {
    expect(countMessageGraphemes(input)).toBe(expected);
  });

  it('preserves the input, including surrounding spaces and decomposed marks', () => {
    const message = ' e\u0301 ';
    expect(countMessageGraphemes(message)).toBe(3);
    expect([...message]).toEqual([' ', 'e', '\u0301', ' ']);
  });

  it.each([2499, 2500, 2501])(
    'counts %i joined emoji at the limit',
    (length) => {
      const count = countMessageGraphemes('👨‍👩‍👧‍👦'.repeat(length));
      expect(MESSAGE_GRAPHEME_LIMIT).toBe(2500);
      expect(count).toBe(length);
      expect(count <= MESSAGE_GRAPHEME_LIMIT).toBe(length <= 2500);
    },
  );

  it('counts a large combining sequence as one grapheme', () => {
    const message = 'a' + '\u0301'.repeat(10000);
    expect(Buffer.byteLength(message, 'utf8')).toBeGreaterThan(10000);
    expect(countMessageGraphemes(message)).toBe(1);
  });
});
