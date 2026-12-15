import type { ExplanationLanguage } from '../i18n';
import { examples } from './examples';
import { exampleIds, type ExampleId } from './types';

export function previewExample(id: ExampleId, language: ExplanationLanguage) {
  if (!exampleIds.includes(id) || !Object.hasOwn(examples[id], language))
    throw new RangeError('Unknown example selection');
  return examples[id][language];
}
