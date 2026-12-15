export const exampleIds = ['high', 'suspicious', 'low', 'unavailable'] as const;
export type ExampleId = (typeof exampleIds)[number];
export interface ExampleContent {
  message: string;
  explanation: string;
  evidence: string;
  action: string;
}
