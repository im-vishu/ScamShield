import { describe, expect, it } from 'vitest';
import {
  assessmentText,
  validateAssessmentRequest,
  validateAssessmentResponse,
  type AssessmentResponse,
  type AssessmentOutcome,
  type ExplanationLanguage,
} from '../src/index.js';

const request = (
  message: unknown = 'test',
  explanationLanguage: unknown = 'en',
) => ({ message, explanationLanguage });
const categories = [
  'recruitment',
  'advance_fee',
  'phishing_credentials',
  'verification_code',
  'upi_qr',
  'bank_kyc',
  'parcel_delivery',
  'lottery_reward',
  'investment_returns',
  'authority_impersonation',
  'account_suspension',
  'unknown',
] as const;
const signs = [
  'upfront_fee',
  'credential_disclosure',
  'code_disclosure',
  'debit_to_receive',
  'threatened_consequence',
  'guaranteed_return',
  'prize_condition',
  'unusual_payment',
  'unsolicited_verification',
  'pressure_to_act',
] as const;
const actions = [
  'verify_independently',
  'withhold_credentials',
  'check_payment_direction',
  'pause_payment',
  'contact_bank',
  'report_financial_fraud',
  'review_context',
] as const;
const languages = ['en', 'hi', 'hinglish'] as const;
function response(
  outcome: AssessmentOutcome = 'high',
  lang: ExplanationLanguage = 'en',
): AssessmentResponse {
  const explanation = (
    {
      high: 'high_warning',
      suspicious: 'suspicious_request',
      low: 'benign_context',
      unavailable: 'insufficient_context',
    } as const
  )[outcome];
  const limitation =
    outcome === 'low'
      ? 'low_not_guaranteed_safe'
      : outcome === 'unavailable'
        ? 'assessment_incomplete'
        : 'intent_unverified';
  return {
    schemaVersion: 1,
    ruleSetVersion: '1.0.0',
    source: 'rules',
    outcome,
    category: 'unknown',
    explanationLanguage: lang,
    signs: [],
    explanation: {
      code: explanation,
      text: assessmentText('explanation', explanation, lang),
    },
    actions: [
      {
        code: 'verify_independently',
        text: assessmentText('actions', 'verify_independently', lang),
      },
    ],
    limitations: [
      {
        code: limitation,
        text: assessmentText('limitations', limitation, lang),
      },
    ],
  };
}
function rejectResponse(patch: Record<string, unknown>) {
  expect(validateAssessmentResponse({ ...response(), ...patch })).toEqual({
    ok: false,
    error: 'invalid_response',
  });
}
const trap = () => {
  throw Error('getter invoked');
};
describe('assessment request v1', () => {
  it.each([
    ' English  ',
    'नमस्ते',
    'paise mat bhejo',
    'संदेश test',
    'e\u0301',
    '👩‍👩‍👧‍👦',
    'क्ष',
    '日本語',
    '\uD83D\uDE00',
    'a' + '\u0301'.repeat(10000),
  ])('preserves valid original message %#', (message) => {
    for (const lang of languages)
      expect(validateAssessmentRequest(request(message, lang))).toEqual({
        ok: true,
        value: request(message, lang),
      });
  });
  it.each([2499, 2500, 2501])('enforces %i original graphemes', (n) =>
    expect(validateAssessmentRequest(request('👍🏽'.repeat(n))).ok).toBe(
      n <= 2500,
    ),
  );
  it.each([
    '',
    '   \t\n',
    '\u200b\u200d',
    '\ud800',
    '\udc00',
    'a\ud800b',
    null,
    3,
    {},
    [],
  ])('rejects invalid message %#', (v) =>
    expect(validateAssessmentRequest(request(v))).toEqual({
      ok: false,
      error: 'invalid_request',
    }),
  );
  it.each([
    null,
    [],
    {},
    3,
    'text',
    { message: 'x' },
    { explanationLanguage: 'hi' },
    request('x', 'english'),
    Object.assign(Object.create({ owner: true }), request()),
    Object.defineProperty(request(), 'message', { get: trap }),
    Object.assign(request(), { [Symbol()]: true }),
  ])('rejects invalid record %#', (v) =>
    expect(validateAssessmentRequest(v).ok).toBe(false),
  );
  it.each([
    'outcome',
    'signs',
    'source',
    'score',
    'ruleSetVersion',
    'constructor',
    'prototype',
    '__proto__',
  ])('rejects forged or unknown field %s', (key) =>
    expect(validateAssessmentRequest({ ...request(), [key]: 1 }).ok).toBe(
      false,
    ),
  );
  it('accepts a null-prototype data record', () =>
    expect(
      validateAssessmentRequest(Object.assign(Object.create(null), request()))
        .ok,
    ).toBe(true));
});
describe('assessment response v1', () => {
  it.each(['high', 'suspicious', 'low', 'unavailable'] as const)(
    'accepts %s in all explanation languages',
    (outcome) => {
      for (const lang of languages) {
        const v = response(outcome, lang);
        expect(validateAssessmentResponse(v)).toEqual({ ok: true, value: v });
      }
    },
  );
  it.each(categories)('accepts category %s', (category) =>
    expect(validateAssessmentResponse({ ...response(), category }).ok).toBe(
      true,
    ),
  );
  it.each(languages)(
    'validates every localized sign, action, limitation and explanation in %s',
    (lang) => {
      for (const code of signs) {
        const text = assessmentText('signs', code, lang);
        expect([...text].length).toBeLessThanOrEqual(240);
        expect(
          validateAssessmentResponse({
            ...response('high', lang),
            signs: [{ code, text }],
          }).ok,
        ).toBe(true);
      }
      for (const code of actions) {
        const text = assessmentText('actions', code, lang);
        expect(
          validateAssessmentResponse({
            ...response('high', lang),
            actions: [{ code, text }],
          }).ok,
        ).toBe(true);
      }
      for (const code of [
        'insufficient_context',
        'unsupported_language',
        'conflicting_context',
      ] as const) {
        const v = response('unavailable', lang);
        v.explanation = {
          code,
          text: assessmentText('explanation', code, lang),
        };
        v.signs = [
          {
            code: 'code_disclosure',
            text: assessmentText('signs', 'code_disclosure', lang),
          },
        ];
        expect(validateAssessmentResponse(v).ok).toBe(true);
      }
    },
  );
  it.each([
    { schemaVersion: 2 },
    { schemaVersion: '1' },
    { ruleSetVersion: '1.0.1' },
    { source: 'ai' },
    { source: 'example' },
    { outcome: 'safe' },
    { category: 'other' },
    { explanationLanguage: 'fr' },
    { message: 'secret' },
    { score: 0 },
    { rawEvidence: [] },
    { reportingReferences: ['https://example.invalid'] },
    { reportingReferences: [] },
    { reportingReferences: undefined },
    { actions: [] },
    { limitations: [] },
    { signs: null },
    { signs: Array(1) },
    { signs: Object.assign([], { extra: true }) },
    { explanation: { ...response().explanation, excerpt: 'sample' } },
    { explanation: { code: 'high_warning', text: 'Completely safe' } },
    {
      explanation: {
        code: 'high_warning',
        text: assessmentText('explanation', 'high_warning', 'hi'),
      },
    },
    { signs: [{ code: 'fabricated', text: 'sample' }] },
    { actions: response().limitations },
    { actions: [...response().actions, ...response().actions] },
    { limitations: [...response().limitations, ...response().limitations] },
    { reportingReferences: ['in_cybercrime_portal', 'in_cybercrime_portal'] },
  ])('rejects invalid response patch %#', rejectResponse);
  it.each(Object.keys(response()))('requires response key %s', (key) => {
    const v: Record<string, unknown> = { ...response() };
    delete v[key];
    expect(validateAssessmentResponse(v).ok).toBe(false);
  });
  it('rejects unsupported response objects and hostile descriptors without invoking accessors', () => {
    for (const v of [
      null,
      [],
      new Date(),
      Object.assign(Object.create({ inherited: true }), response()),
      Object.defineProperty(response(), 'outcome', { get: trap }),
      { ...response(), [Symbol()]: true },
    ])
      expect(validateAssessmentResponse(v).ok).toBe(false);
    rejectResponse({
      signs: Object.defineProperty([], '0', { enumerable: true, get: trap }),
    });
    rejectResponse({
      explanation: Object.defineProperty(
        { ...response().explanation },
        'text',
        { get: trap },
      ),
    });
    rejectResponse({
      limitations: [{ ...response().limitations[0], ['__proto__']: null }],
    });
  });
  it('enforces list limits and unique codes', () => {
    const items = signs.map((code) => ({
      code,
      text: assessmentText('signs', code, 'en'),
    }));
    const steps = actions.map((code) => ({
      code,
      text: assessmentText('actions', code, 'en'),
    }));
    const refs = ['in_cybercrime_1930', 'in_cybercrime_portal'];
    expect(
      validateAssessmentResponse({
        ...response(),
        signs: items.slice(0, 8),
        actions: steps.slice(0, 4),
        reportingReferences: refs,
      }).ok,
    ).toBe(true);
    rejectResponse({ signs: items.slice(0, 9) });
    rejectResponse({ actions: steps.slice(0, 5) });
    rejectResponse({ signs: [items[0], items[0]] });
    rejectResponse({ reportingReferences: [...refs, ...refs] });
    rejectResponse({ limitations: Array(5).fill(response().limitations[0]) });
  });
  it('requires exact trusted texts even for strings below or at the length ceiling', () => {
    for (const n of [0, 239, 240, 241])
      rejectResponse({
        actions: [{ code: 'verify_independently', text: '👍'.repeat(n) }],
      });
    for (const n of [0, 599, 600, 601])
      rejectResponse({
        explanation: { code: 'high_warning', text: '👍'.repeat(n) },
      });
    for (const text of ['\ud800', '\u200b', '   '])
      rejectResponse({ explanation: { code: 'high_warning', text } });
  });
  it('enforces explanation, limitation and recovery invariants by code', () => {
    const low = response('low'),
      unavailable = response('unavailable'),
      high = response();
    for (const v of [
      { ...low, limitations: high.limitations },
      { ...high, limitations: low.limitations },
      { ...high, limitations: unavailable.limitations },
      { ...low, explanation: high.explanation },
      { ...unavailable, explanation: low.explanation },
      { ...unavailable, limitations: high.limitations },
      {
        ...unavailable,
        actions: [
          {
            code: 'pause_payment',
            text: assessmentText('actions', 'pause_payment', 'en'),
          },
        ],
      },
    ])
      expect(validateAssessmentResponse(v).ok).toBe(false);
  });
});
