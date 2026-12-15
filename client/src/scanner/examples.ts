import type { ExplanationLanguage } from '../i18n';
import type { ExampleContent, ExampleId } from './types';

export const examples: Record<
  ExampleId,
  Record<ExplanationLanguage, ExampleContent>
> = {
  high: {
    en: {
      message:
        'You have been selected for a job. Pay the registration fee today to reserve your place.',
      explanation:
        'An unexpected job offer asks for money before the hiring process begins.',
      evidence:
        'The upfront fee and same-day deadline put pressure on the recipient to pay without checking.',
      action:
        'Pause the payment. Contact the employer through its independently listed recruitment office.',
    },
    hi: {
      message:
        'नौकरी के लिए आपका चयन हुआ है। अपनी जगह पक्की करने के लिए आज ही पंजीकरण शुल्क दें।',
      explanation:
        'बिना आवेदन के मिली नौकरी की पेशकश में भर्ती शुरू होने से पहले पैसे माँगे गए हैं।',
      evidence:
        'अग्रिम शुल्क और आज की समय सीमा बिना जाँच किए भुगतान करने का दबाव बनाते हैं।',
      action: 'भुगतान रोकें। नियोक्ता के भर्ती कार्यालय का संपर्क अलग से खोजकर पुष्टि करें।',
    },
    hinglish: {
      message:
        'Job ke liye aap select ho gaye hain. Apni jagah pakki karne ke liye aaj hi registration fee dein.',
      explanation:
        'Bina apply kiye job offer aaya hai aur hiring se pehle paise maange gaye hain.',
      evidence:
        'Advance fee aur aaj ki deadline bina jaanch ke payment karne ka dabaav banaati hain.',
      action:
        'Payment rok dein. Employer ke recruitment office ka contact alag se dhoondh kar poochhein.',
    },
  },
  suspicious: {
    en: {
      message:
        'A parcel is waiting. Reply with your delivery details to arrange collection.',
      explanation:
        'This could be a delivery update, but the message does not identify the parcel.',
      evidence:
        'The sender asks for personal details without naming a courier or providing an order reference.',
      action:
        'Check your original order in the official app before replying, paying or sharing an address.',
    },
    hi: {
      message: 'आपका पार्सल आया है। इसे लेने के लिए अपने पते की जानकारी भेजें।',
      explanation:
        'यह डिलीवरी की सूचना हो सकती है, लेकिन पार्सल की पहचान स्पष्ट नहीं है।',
      evidence: 'कूरियर का नाम या ऑर्डर का संदर्भ दिए बिना निजी जानकारी माँगी गई है।',
      action:
        'जवाब देने, भुगतान करने या पता बताने से पहले आधिकारिक ऐप में अपना मूल ऑर्डर जाँचें।',
    },
    hinglish: {
      message:
        'Ek parcel aaya hai. Collection ke liye apni delivery details bhejein.',
      explanation:
        'Yeh delivery update ho sakta hai, lekin kis parcel ki baat hai yeh saaf nahi hai.',
      evidence:
        'Courier ka naam ya order reference diye bina personal details maangi gayi hain.',
      action:
        'Reply, payment ya address share karne se pehle official app mein apna original order dekhein.',
    },
  },
  low: {
    en: {
      message:
        'The library reading group meets on Saturday. Bring a book if you would like to join.',
      explanation:
        'No significant warning signs appear in this fictional invitation. Low risk does not guarantee safety.',
      evidence:
        'The invitation contains no link, payment demand or request for private information.',
      action:
        'If you plan to attend, confirm the event with the library using a contact you already know.',
    },
    hi: {
      message:
        'पुस्तकालय का पाठक समूह शनिवार को मिलेगा। शामिल होना चाहें तो एक किताब लाएँ।',
      explanation:
        'इस काल्पनिक निमंत्रण में कोई प्रमुख चेतावनी संकेत नहीं दिखता। कम जोखिम सुरक्षा की गारंटी नहीं है।',
      evidence: 'इसमें कोई लिंक नहीं है और पैसे या निजी जानकारी नहीं माँगी गई है।',
      action: 'जाना चाहें तो पुस्तकालय के परिचित संपर्क से आयोजन की पुष्टि करें।',
    },
    hinglish: {
      message:
        'Library ka reading group Saturday ko milega. Shaamil hona chaahein toh ek kitaab laayein.',
      explanation:
        'Is kalpanik invitation mein koi bada warning sign nahi dikhta. Low risk safety ki guarantee nahi hai.',
      evidence:
        'Koi link nahi hai aur paise ya private details nahi maangi gayi hain.',
      action:
        'Jaane se pehle library ke pehchaane hue contact se event confirm karein.',
    },
  },
  unavailable: {
    en: {
      message: 'About the arrangement we discussed…',
      explanation:
        'The example ends before it describes a request. There is too little context to assess risk.',
      evidence: 'The fragment gives no sender context or requested action.',
      action:
        'Pause before acting. Check what was requested through a separate, familiar contact.',
    },
    hi: {
      message: 'जिस व्यवस्था की हमने बात की थी, उसके बारे में…',
      explanation:
        'अनुरोध बताए जाने से पहले ही उदाहरण समाप्त हो जाता है। जोखिम समझने के लिए संदर्भ अपर्याप्त है।',
      evidence: 'इस अंश में भेजने वाले का संदर्भ या अपेक्षित कार्रवाई नहीं बताई गई है।',
      action:
        'कार्रवाई से पहले रुकें। किसी अलग, परिचित संपर्क से पूछें कि क्या अनुरोध किया गया था।',
    },
    hinglish: {
      message: 'Jis intezaam ki humne baat ki thi, uske baare mein…',
      explanation:
        'Request batane se pehle hi example khatam ho jaata hai. Risk samajhne ke liye context kam hai.',
      evidence:
        'Is tukde mein sender ka context ya karne wala kaam nahi diya hai.',
      action:
        'Kuch karne se pehle rukein. Kisi alag, pehchaane hue contact se request confirm karein.',
    },
  },
};
