import {
  countMessageGraphemes,
  MESSAGE_GRAPHEME_LIMIT,
} from './message-length.js';

export type ExplanationLanguage = 'en' | 'hi' | 'hinglish';
export type AssessmentOutcome = 'high' | 'suspicious' | 'low' | 'unavailable';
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
export type AssessmentCategory = (typeof categories)[number];
export type ReportingReference = 'in_cybercrime_1930' | 'in_cybercrime_portal';

function translations(en: string, hi: string, hinglish: string) {
  return { en, hi, hinglish };
}

// Private catalog: consumers can retrieve strings but cannot replace entries.
const catalog = {
  signs: {
    upfront_fee: translations(
      'A fee is requested in advance.',
      'पहले शुल्क देने को कहा गया है।',
      'Pehle fees dene ko kaha gaya hai.',
    ),
    credential_disclosure: translations(
      'Login details are requested.',
      'लॉगिन की जानकारी माँगी गई है।',
      'Login ki jaankari maangi gayi hai.',
    ),
    code_disclosure: translations(
      'A verification code is requested for disclosure.',
      'सत्यापन कोड बताने को कहा गया है।',
      'Verification code batane ko kaha gaya hai.',
    ),
    debit_to_receive: translations(
      'Receiving money is made conditional on approving a debit.',
      'पैसे पाने के लिए खाते से पैसे कटने की मंज़ूरी माँगी गई है।',
      'Paise paane ke liye debit manzoor karne ko kaha gaya hai.',
    ),
    threatened_consequence: translations(
      'A consequence is threatened if the recipient does not act.',
      'बात न मानने पर नुकसान की धमकी दी गई है।',
      'Baat na maanne par nuksaan ki dhamki di gayi hai.',
    ),
    guaranteed_return: translations(
      'A guaranteed return is promised.',
      'निश्चित मुनाफ़े का वादा किया गया है।',
      'Pakka munaafa dene ka vaada kiya gaya hai.',
    ),
    prize_condition: translations(
      'A prize is offered with a condition attached.',
      'इनाम पाने के लिए एक शर्त रखी गई है।',
      'Inaam paane ke liye ek shart rakhi gayi hai.',
    ),
    unusual_payment: translations(
      'The request includes an unusual payment condition.',
      'भुगतान के लिए असामान्य शर्त रखी गई है।',
      'Payment ke liye ek asamaanya shart rakhi gayi hai.',
    ),
    unsolicited_verification: translations(
      'The message asks for unexpected verification.',
      'संदेश में अचानक सत्यापन करने को कहा गया है।',
      'Message mein achanak verification karne ko kaha gaya hai.',
    ),
    pressure_to_act: translations(
      'The recipient is pressured to act quickly.',
      'जल्दी कदम उठाने का दबाव डाला गया है।',
      'Jaldi kadam uthaane ka dabaav dala gaya hai.',
    ),
  },
  explanation: {
    high_warning: translations(
      'The request contains a serious warning sign.',
      'अनुरोध में जोखिम का एक गंभीर संकेत है।',
      'Request mein jokhim ka ek gambhir sanket hai.',
    ),
    suspicious_request: translations(
      'The request raises a concern that needs independent verification.',
      'अनुरोध में संदेह का कारण है। अलग से पुष्टि करें।',
      'Request par sandeh hai. Alag se pushti karein.',
    ),
    benign_context: translations(
      'The available context suggests a routine message.',
      'उपलब्ध संदर्भ से यह एक सामान्य संदेश लगता है।',
      'Diye gaye sandarbh mein yeh ek aam message lagta hai.',
    ),
    insufficient_context: translations(
      'There is too little context to assess this request.',
      'आकलन के लिए पर्याप्त संदर्भ नहीं है।',
      'Aakalan ke liye kaafi sandarbh nahi hai.',
    ),
    unsupported_language: translations(
      'The available rules do not cover this wording well enough.',
      'उपलब्ध नियम इस भाषा या शब्दावली का पर्याप्त आकलन नहीं कर सकते।',
      'Maujooda rules is bhaasha ya shabdaavali ka theek se aakalan nahi kar sakte.',
    ),
    conflicting_context: translations(
      'Conflicting details make the request unclear.',
      'परस्पर विरोधी बातों के कारण अनुरोध स्पष्ट नहीं है।',
      'Aapas mein virodhi baaton ki vajah se request saaf nahi hai.',
    ),
  },
  actions: {
    verify_independently: translations(
      'Verify the request through a contact you already trust.',
      'पहले से परिचित विश्वसनीय संपर्क से अलग से पुष्टि करें।',
      'Pehle se parichit bharosemand contact se alag se pushti karein.',
    ),
    withhold_credentials: translations(
      'Keep passwords, PINs and verification codes private.',
      'पासवर्ड, पिन और सत्यापन कोड किसी को न बताएँ।',
      'Password, PIN aur verification code kisi ko na bataayein.',
    ),
    check_payment_direction: translations(
      'Check who will pay, who will receive money and the amount.',
      'देखें कि पैसे कौन देगा, किसे मिलेंगे और कितनी राशि है।',
      'Dekhein ki paise kaun dega, kise milenge aur kitni rakam hai.',
    ),
    pause_payment: translations(
      'Pause before authorizing any payment.',
      'भुगतान की मंज़ूरी देने से पहले रुकें।',
      'Payment manzoor karne se pehle rukein.',
    ),
    contact_bank: translations(
      'If money is at risk, contact your bank through its official channel.',
      'पैसे जोखिम में हों तो बैंक के आधिकारिक माध्यम से संपर्क करें।',
      'Paise jokhim mein hon toh bank ke official channel se sampark karein.',
    ),
    report_financial_fraud: translations(
      'If you suspect financial fraud, use an official reporting channel promptly.',
      'वित्तीय धोखाधड़ी का संदेह हो तो जल्द आधिकारिक माध्यम से रिपोर्ट करें।',
      'Financial fraud ka sandeh ho toh jald official channel se report karein.',
    ),
    review_context: translations(
      'Review what is being requested before taking action.',
      'कदम उठाने से पहले देखें कि आपसे क्या करने को कहा गया है।',
      'Kadam uthaane se pehle dekhein ki aapse kya karne ko kaha gaya hai.',
    ),
  },
  limitations: {
    intent_unverified: translations(
      'The sender’s intent has not been verified.',
      'भेजने वाले की मंशा की पुष्टि नहीं हुई है।',
      'Bhejne wale ki mansha ki pushti nahi hui hai.',
    ),
    low_not_guaranteed_safe: translations(
      'Low detected risk does not guarantee safety.',
      'कम जोखिम दिखने से सुरक्षा की गारंटी नहीं मिलती।',
      'Kam jokhim dikhne se suraksha ki guarantee nahi milti.',
    ),
    assessment_incomplete: translations(
      'This assessment is incomplete.',
      'यह आकलन अधूरा है।',
      'Yeh aakalan adhoora hai.',
    ),
  },
};

type Catalog = typeof catalog;
type Kind = keyof Catalog;
type Code<K extends Kind> = keyof Catalog[K] & string;
type Item<K extends Kind> = { code: Code<K>; text: string };
type Dictionary<C extends string> = Readonly<
  Record<C, Record<ExplanationLanguage, string>>
>;

export function assessmentText<K extends Kind>(
  kind: K,
  code: Code<K>,
  language: ExplanationLanguage,
): string {
  const dictionary: Dictionary<Code<K>> = catalog[kind] as Dictionary<Code<K>>;
  return dictionary[code][language];
}

export interface AssessmentRequest {
  message: string;
  explanationLanguage: ExplanationLanguage;
}
export interface AssessmentResponse {
  schemaVersion: 1;
  ruleSetVersion: '1.0.0';
  source: 'rules';
  outcome: AssessmentOutcome;
  category: AssessmentCategory;
  explanationLanguage: ExplanationLanguage;
  signs: Item<'signs'>[];
  explanation: Item<'explanation'>;
  actions: Item<'actions'>[];
  limitations: Item<'limitations'>[];
  reportingReferences?: ReportingReference[];
}
type Validation<T> =
  | { ok: true; value: T }
  | { ok: false; error: 'invalid_request' | 'invalid_response' };

// Boundary: JSON-compatible ordinary objects/arrays in this realm, including
// null-prototype records. Proxies and hostile modifications to JS intrinsics
// are outside this boundary. Inspect descriptors before reading any data.
function fields(
  value: unknown,
  required: readonly string[],
  optional?: string,
) {
  if (typeof value !== 'object' || value === null) return;
  const proto: unknown = Object.getPrototypeOf(value);
  if (proto !== null && proto !== Object.prototype) return;
  const result = new Map<string, unknown>();
  for (const key of Reflect.ownKeys(value)) {
    if (
      typeof key !== 'string' ||
      (!required.includes(key) && key !== optional)
    )
      return;
    const d = Object.getOwnPropertyDescriptor(value, key);
    if (!d?.enumerable || !Object.hasOwn(d, 'value')) return;
    result.set(key, d.value);
  }
  if (required.every((k) => result.has(k))) return result;
}

function language(v: unknown): v is ExplanationLanguage {
  return v === 'en' || v === 'hi' || v === 'hinglish';
}
function oneOf<T extends string>(values: readonly T[], v: unknown): v is T {
  return values.some((x) => x === v);
}
function visibleUnicode(s: string, max = Infinity) {
  if (!s.length || s.length > 2 * max) return false;
  let count = 0;
  for (const scalar of s) {
    if (
      ++count > max ||
      (scalar.length === 1 &&
        scalar.charCodeAt(0) >= 0xd800 &&
        scalar.charCodeAt(0) <= 0xdfff)
    )
      return false;
  }
  return /[^\s\p{Default_Ignorable_Code_Point}\p{Cc}]/u.test(s);
}
export function validateAssessmentRequest(
  input: unknown,
): Validation<AssessmentRequest> {
  const f = fields(input, ['message', 'explanationLanguage']);
  const message = f?.get('message'),
    explanationLanguage = f?.get('explanationLanguage');
  if (
    typeof message !== 'string' ||
    !language(explanationLanguage) ||
    !visibleUnicode(message) ||
    countMessageGraphemes(message) > MESSAGE_GRAPHEME_LIMIT
  )
    return { ok: false, error: 'invalid_request' };
  return { ok: true, value: { message, explanationLanguage } };
}

function knownCode<C extends string>(
  dict: Dictionary<C>,
  code: unknown,
): code is C {
  return typeof code === 'string' && Object.hasOwn(dict, code);
}
function item<C extends string>(
  v: unknown,
  dict: Dictionary<C>,
  lang: ExplanationLanguage,
  max: number,
) {
  const f = fields(v, ['code', 'text']),
    code = f?.get('code'),
    text = f?.get('text');
  if (
    !knownCode(dict, code) ||
    typeof text !== 'string' ||
    text !== dict[code][lang] ||
    !visibleUnicode(text, max)
  )
    return;
  return { code, text };
}
function list<T>(
  v: unknown,
  min: number,
  max: number,
  parse: (v: unknown) => T | undefined,
  key: (item: T) => string,
): T[] | undefined {
  if (
    !Array.isArray(v) ||
    Object.getPrototypeOf(v) !== Array.prototype ||
    v.length < min ||
    v.length > max ||
    Reflect.ownKeys(v).length !== v.length + 1
  )
    return;
  const result: T[] = [];
  const seen = new Set<string>();
  for (let i = 0; i < v.length; i++) {
    const d = Object.getOwnPropertyDescriptor(v, i);
    if (!d?.enumerable || !Object.hasOwn(d, 'value')) return;
    const entry = parse(d.value);
    if (entry === undefined || seen.has(key(entry))) return;
    result.push(entry);
    seen.add(key(entry));
  }
  return result;
}

const explanationsByOutcome: Record<
  AssessmentOutcome,
  readonly Code<'explanation'>[]
> = {
  high: ['high_warning'],
  suspicious: ['suspicious_request'],
  low: ['benign_context'],
  unavailable: [
    'insufficient_context',
    'unsupported_language',
    'conflicting_context',
  ],
};
export function validateAssessmentResponse(
  input: unknown,
): Validation<AssessmentResponse> {
  const invalid = { ok: false, error: 'invalid_response' } as const;
  const f = fields(
    input,
    [
      'schemaVersion',
      'ruleSetVersion',
      'source',
      'outcome',
      'category',
      'explanationLanguage',
      'signs',
      'explanation',
      'actions',
      'limitations',
    ],
    'reportingReferences',
  );
  if (
    !f ||
    f.get('schemaVersion') !== 1 ||
    f.get('ruleSetVersion') !== '1.0.0' ||
    f.get('source') !== 'rules'
  )
    return invalid;
  const outcome = f.get('outcome'),
    category = f.get('category'),
    lang = f.get('explanationLanguage');
  if (
    !oneOf(['high', 'suspicious', 'low', 'unavailable'] as const, outcome) ||
    !oneOf(categories, category) ||
    !language(lang)
  )
    return invalid;
  const signs = list(
    f.get('signs'),
    0,
    8,
    (v) => item(v, catalog.signs, lang, 240),
    (s) => s.code,
  );
  const actions = list(
    f.get('actions'),
    1,
    4,
    (v) => item(v, catalog.actions, lang, 240),
    (s) => s.code,
  );
  const limitations = list(
    f.get('limitations'),
    1,
    4,
    (v) => item(v, catalog.limitations, lang, 240),
    (s) => s.code,
  );
  const explanation = item(
    f.get('explanation'),
    catalog.explanation,
    lang,
    600,
  );
  if (
    !signs ||
    !actions ||
    !limitations ||
    !explanation ||
    !explanationsByOutcome[outcome].includes(explanation.code)
  )
    return invalid;
  if (
    limitations.some((s) => s.code === 'low_not_guaranteed_safe') !==
      (outcome === 'low') ||
    limitations.some((s) => s.code === 'assessment_incomplete') !==
      (outcome === 'unavailable')
  )
    return invalid;
  if (
    outcome === 'unavailable' &&
    !actions.some(
      (a) => a.code === 'review_context' || a.code === 'verify_independently',
    )
  )
    return invalid;
  const value: AssessmentResponse = {
    schemaVersion: 1,
    ruleSetVersion: '1.0.0',
    source: 'rules',
    outcome,
    category,
    explanationLanguage: lang,
    signs,
    explanation,
    actions,
    limitations,
  };
  if (f.has('reportingReferences')) {
    const refs = list(
      f.get('reportingReferences'),
      1,
      2,
      (v) =>
        oneOf(['in_cybercrime_1930', 'in_cybercrime_portal'] as const, v)
          ? v
          : undefined,
      (s) => s,
    );
    if (!refs) return invalid;
    value.reportingReferences = refs;
  }
  return { ok: true, value };
}
