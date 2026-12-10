import { countGraphemes } from 'unicode-segmenter/grapheme';

export const MESSAGE_GRAPHEME_LIMIT = 2_500;

export function countMessageGraphemes(message: string): number {
  return countGraphemes(message);
}
