import type { InterfaceLanguage } from '../i18n';

interface ArticleCopy {
  title: string;
  summary: string;
  sections: readonly (readonly [string, string])[];
}
interface PublishedArticle {
  slug: string;
  keywords: readonly string[];
  content: Record<InterfaceLanguage, ArticleCopy>;
}
export const upiArticle: PublishedArticle = {
  slug: 'upi-collect-and-qr-code-scams',
  keywords: [
    'यूपीआई',
    'कलेक्ट',
    'क्यूआर',
    'क्यू आर',
    'पैसे',
    'रिफंड',
    'कैशबैक',
    'पिन',
    'ओटीपी',
    'refund',
    'cashback',
    'QR',
    'PIN',
    'OTP',
    'payment request',
  ],
  content: {
    en: {
      title: 'UPI collect requests and QR code scams',
      summary:
        'Expecting a refund? Learn to spot when your payment app is asking you to send money.',
      sections: [
        [
          'Read the payment direction',
          'A collect request asks you to pay the requester. Where your app supports these requests, approving one can debit your account. Check who will receive the money and the amount on the payment screen before authorizing it.',
        ],
        [
          'What a QR scan can do',
          'Scanning a payment QR code can open a screen with the recipient’s details. A scan alone does not necessarily complete a payment. Read what your app asks you to approve. You do not need to authorize a payment or give someone your UPI PIN to receive money.',
        ],
        [
          'A refund or cashback story',
          'Suppose a seller promises a refund, but your app shows a payment to the seller. Leave that payment unapproved. Open your original order and contact support through the official app or a number you already trust. Never share a UPI PIN or one-time password (OTP), including with someone claiming to be bank staff.',
        ],
        [
          'If money may have left your account',
          'Contact your bank or payment provider promptly through its official channel. In India, call 1930 for financial cyber fraud or report it on the National Cyber Crime Reporting Portal. Keep the transaction reference for the report. Reporting promptly can help the response; recovery is not guaranteed.',
        ],
      ],
    },
    hi: {
      title: 'यूपीआई कलेक्ट अनुरोध और क्यूआर कोड से जुड़ी धोखाधड़ी',
      summary:
        'रिफंड का इंतज़ार है? पहचानें कि भुगतान ऐप कब आपसे पैसे भेजने की अनुमति माँग रहा है।',
      sections: [
        [
          'देखें कि पैसे किसे जा रहे हैं',
          'कलेक्ट अनुरोध में आपसे अनुरोध भेजने वाले को पैसे देने के लिए कहा जाता है। यदि आपका ऐप ऐसे अनुरोध स्वीकार करता है, तो मंज़ूरी देने पर आपके खाते से पैसे कट सकते हैं। अनुमति देने से पहले भुगतान स्क्रीन पर प्राप्तकर्ता और रकम जाँचें।',
        ],
        [
          'क्यूआर कोड स्कैन करने पर क्या होता है',
          'भुगतान का क्यूआर कोड स्कैन करने पर प्राप्तकर्ता का विवरण खुल सकता है। केवल स्कैन करने से हर बार भुगतान पूरा नहीं होता। पढ़ें कि ऐप आपसे किस बात की अनुमति माँग रहा है। पैसे पाने के लिए आपको किसी भुगतान को मंज़ूरी देने या किसी को अपना यूपीआई पिन बताने की ज़रूरत नहीं है।',
        ],
        [
          'रिफंड या कैशबैक का वादा',
          'मान लें कि विक्रेता रिफंड देने की बात करता है, लेकिन ऐप में उसी विक्रेता को पैसे भेजने का अनुरोध दिखता है। भुगतान की अनुमति न दें। अपने मूल ऑर्डर को खोलें और आधिकारिक ऐप या परिचित नंबर से पुष्टि करें। यूपीआई पिन या वन टाइम पासवर्ड (ओटीपी) किसी को न बताएँ, भले ही वह खुद को बैंक कर्मचारी कहे।',
        ],
        [
          'अगर खाते से पैसे कटने का संदेह हो',
          'अपने बैंक या भुगतान सेवा से उसके आधिकारिक माध्यम पर तुरंत संपर्क करें। भारत में वित्तीय साइबर धोखाधड़ी के लिए 1930 पर कॉल करें या राष्ट्रीय साइबर अपराध रिपोर्टिंग पोर्टल पर शिकायत करें। शिकायत के लिए लेनदेन का संदर्भ नंबर सँभालकर रखें। जल्दी रिपोर्ट करने से कार्रवाई में मदद मिल सकती है। पैसे वापस मिलने की गारंटी नहीं है।',
        ],
      ],
    },
  },
};
export const publishedArticles: readonly PublishedArticle[] = [upiArticle];
export function articlePath(article: PublishedArticle) {
  return '/awareness/' + article.slug;
}
export function searchArticles(query: string) {
  const terms = query.normalize('NFC').trim().toLowerCase().split(/\s+/);
  return publishedArticles.filter((article) => {
    const words = [
      ...article.keywords,
      ...Object.values(article.content).flatMap((c) => [c.title, c.summary]),
    ]
      .join(' ')
      .normalize('NFC')
      .toLowerCase();
    return terms.every((term) => words.includes(term));
  });
}
