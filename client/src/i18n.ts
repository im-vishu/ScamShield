export type InterfaceLanguage = 'en' | 'hi';
export type ExplanationLanguage = InterfaceLanguage | 'hinglish';

const english = {
  awareness: 'Awareness hub',
  privacyTitle: 'Privacy',
  about: 'About ScamShield',
  libraryIntro:
    'Learn how to check payment requests and where to turn if you suspect fraud.',
  searchArticles: 'Search articles',
  resetSearch: 'Reset search',
  articlesFound: 'Articles found:',
  emptyArticles: 'No articles match. Try “UPI” or reset your search.',
  backLibrary: 'Back to the awareness hub',
  officialGuidance: 'Official guidance',
  npciGuide: 'NPCI guidance on payment fraud',
  rbiGuide: 'Reserve Bank of India guidance on fraudulent messages',
  privacyIntro:
    'Messages you enter in the composer stay in this tab during the local workflow. Leave out passwords, one-time codes, UPI PINs and identifying details.',
  draftHeading: 'What happens to your draft',
  draftPolicy:
    'The frontend keeps your draft in memory. “Continue to scanner” carries it from Home to the scanner. Switching languages keeps it; clearing the field, opening an example, navigating away or reloading clears it. The composer does not send the message or save it to persistent browser storage.',
  examplesHeading: 'Languages and examples',
  languagePolicy:
    'You can choose an interface language and a separate explanation language. The example screens show fixed fictional messages. Your draft is never used to choose an example. This version has no real AI analysis, accounts or saved history.',
  productionHeading: 'Before a production release',
  policyLimits:
    'This page describes the current frontend. A production privacy policy still needs confirmed operator and contact details, hosting practices and the terms of any future data processing.',
  aboutIntro:
    'A message asking for money can leave little time to think. ScamShield helps people pause, read the request and verify it independently.',
  todayHeading: 'What you can do today',
  todayCopy:
    'Read a safety guide, check the length of a draft locally, or choose a fictional risk example. The interface is available in English and Hindi. Example explanations are available in English, Hindi and Hinglish.',
  scopeHeading: 'What the scanner can tell you',
  scopeCopy:
    'The scanner checks whether a draft is empty or over the length limit. It cannot determine whether a real message is fraudulent. Real message assessment is planned. If money is at risk, contact your bank or payment provider through its official channel.',

  example: 'Example assessment',
  exampleNotice:
    'This fictional example is for learning. It does not assess your message or establish whether a sender is genuine.',
  selectExample: 'Explore an example assessment',
  selectInstruction:
    'Choose a fictional example on the scanner page to see its explanation.',
  chooserHelp:
    'Choose a fixed scenario. Your draft is never used in these examples.',
  high: 'High risk',
  suspicious: 'Suspicious',
  low: 'Low risk detected',
  unavailable: 'Unable to assess',
  sampleMessage: 'Fictional message',
  interpretation: 'What this example shows',
  observations: 'Details to notice',
  missingContext: 'Missing context',
  nextSteps: 'What you can do',
  reporting: 'Reporting in India',
  financialHelp:
    'If you suspect financial cyber fraud, contact your bank or payment provider promptly and call the National Cyber Crime Helpline on 1930. You can also report it on the national portal.',
  reportPortal: 'National Cyber Crime Reporting Portal',
  backScanner: 'Return to scanner',
  emptyResult: 'No example selected',

  home: 'Home',
  scan: 'Scanner',
  menu: 'Menu',
  primary: 'Primary',
  skip: 'Skip to main content',
  brand: 'ScamShield home',
  language: 'Interface language',
  explanation: 'Explanation language',
  how: 'How It Works',
  headline: 'Think Before You Click.',
  homeTitle: 'ScamShield — Think Before You Click',
  intro:
    'Received an unexpected request for money or personal details? Pause and verify it through a contact you already trust.',
  quick: 'Check a message',
  scannerHeading: 'Message scanner',
  scannerIntro:
    'Prepare a message privately and choose a language for a future explanation.',
  privacy:
    'Remove passwords, one-time codes, UPI PINs and bank details before entering a message.',
  local:
    'Your draft stays in this tab. Real scam analysis is not available yet.',
  message: 'Message text',
  placeholder: 'Paste or type a message with personal details removed',
  limit: 'Message limit',
  characters: 'characters',
  clear: 'Clear message',
  next: 'Continue to scanner',
  check: 'Check draft',
  empty: 'Enter a message containing more than spaces.',
  long: 'Your message is over the limit. Shorten it to continue.',
  valid: 'Your draft is within the limit. No scam assessment has been made.',
  stepsIntro: 'Use these steps when a message asks you to act quickly.',
  pause: 'Pause before you act',
  pauseCopy: 'Give yourself time before replying, paying or opening a link.',
  verify: 'Verify independently',
  verifyCopy:
    'Contact the person or organisation using a number you already trust.',
  pressure: 'Check the request',
  pressureCopy: 'Look for pressure to send money or share a private code.',
  missing: 'Page not found',
  missingCopy:
    'This address does not lead to a ScamShield page. Return home for guidance on checking suspicious messages.',
  returnHome: 'Return Home',
};
export type Copy = typeof english;
const hindi: Copy = {
  awareness: 'जागरूकता केंद्र',
  privacyTitle: 'गोपनीयता',
  about: 'ScamShield के बारे में',
  libraryIntro: 'जानें कि भुगतान अनुरोध कैसे जाँचें और धोखाधड़ी का संदेह होने पर कहाँ मदद लें।',
  searchArticles: 'लेख खोजें',
  resetSearch: 'खोज साफ़ करें',
  articlesFound: 'मिले लेख:',
  emptyArticles: 'कोई लेख नहीं मिला। “यूपीआई” खोजें या खोज साफ़ करें।',
  backLibrary: 'जागरूकता केंद्र पर लौटें',
  officialGuidance: 'आधिकारिक मार्गदर्शन',
  npciGuide: 'भुगतान धोखाधड़ी पर एनपीसीआई का मार्गदर्शन',
  rbiGuide: 'धोखाधड़ी वाले संदेशों पर भारतीय रिज़र्व बैंक का मार्गदर्शन',
  privacyIntro:
    'स्थानीय जाँच के दौरान लिखा गया संदेश इसी टैब में रहता है। पासवर्ड, ओटीपी, यूपीआई पिन या पहचान बताने वाली जानकारी न लिखें।',
  draftHeading: 'आपके मसौदे का क्या होता है',
  draftPolicy:
    'मसौदा ब्राउज़र की अस्थायी मेमोरी में रहता है। होम से “स्कैनर पर जाएँ” चुनने पर मसौदा साथ जाता है। भाषा बदलने पर यह बना रहता है। संदेश मिटाने, उदाहरण खोलने, दूसरे पेज पर जाने या पेज फिर लोड करने पर यह हट जाता है। कंपोज़र संदेश भेजता नहीं है और उसे ब्राउज़र के स्थायी संग्रह में नहीं रखता।',
  examplesHeading: 'भाषाएँ और उदाहरण',
  languagePolicy:
    'इंटरफ़ेस और स्पष्टीकरण की भाषाएँ अलग चुन सकते हैं। उदाहरणों में तय काल्पनिक संदेश दिखते हैं। आपका मसौदा उदाहरण चुनने के लिए उपयोग नहीं होता। इस संस्करण में वास्तविक एआई विश्लेषण, खाते या सहेजा गया इतिहास उपलब्ध नहीं हैं।',
  productionHeading: 'सार्वजनिक सेवा शुरू करने से पहले',
  policyLimits:
    'यह पेज मौजूदा फ़्रंटएंड का व्यवहार बताता है। औपचारिक गोपनीयता नीति के लिए संचालक और संपर्क का पुष्ट विवरण, होस्टिंग की जानकारी और भविष्य में डेटा का उपयोग करने की शर्तें तय करनी होंगी।',
  aboutIntro:
    'पैसे माँगने वाला संदेश सोचने का कम समय दे सकता है। ScamShield आपको रुकने, अनुरोध समझने और अलग से पुष्टि करने में मदद करता है।',
  todayHeading: 'आज आप क्या कर सकते हैं',
  todayCopy:
    'सुरक्षा लेख पढ़ें, स्थानीय रूप से मसौदे की लंबाई जाँचें या जोखिम का काल्पनिक उदाहरण चुनें। इंटरफ़ेस अंग्रेज़ी और हिन्दी में है। उदाहरणों का स्पष्टीकरण अंग्रेज़ी, हिन्दी और हिंग्लिश में उपलब्ध है।',
  scopeHeading: 'स्कैनर क्या बता सकता है',
  scopeCopy:
    'स्कैनर जाँचता है कि मसौदा खाली है या तय सीमा से बड़ा है। यह किसी वास्तविक संदेश में धोखाधड़ी की पहचान नहीं करता। वास्तविक संदेश आकलन भविष्य की योजना है। पैसे जोखिम में हों तो अपने बैंक या भुगतान सेवा से आधिकारिक माध्यम पर संपर्क करें।',

  example: 'उदाहरण आकलन',
  exampleNotice:
    'यह काल्पनिक उदाहरण सीखने के लिए है। यह आपके संदेश का आकलन या भेजने वाले की पहचान की पुष्टि नहीं करता।',
  selectExample: 'आकलन का उदाहरण देखें',
  selectInstruction: 'स्पष्टीकरण देखने के लिए स्कैनर पर कोई काल्पनिक उदाहरण चुनें।',
  chooserHelp: 'एक तय परिदृश्य चुनें। इन उदाहरणों में आपका मसौदा इस्तेमाल नहीं होता।',
  high: 'उच्च जोखिम',
  suspicious: 'संदिग्ध',
  low: 'कम जोखिम के संकेत',
  unavailable: 'आकलन संभव नहीं',
  sampleMessage: 'काल्पनिक संदेश',
  interpretation: 'यह उदाहरण क्या दिखाता है',
  observations: 'ध्यान देने योग्य बातें',
  missingContext: 'अधूरा संदर्भ',
  nextSteps: 'आप क्या कर सकते हैं',
  reporting: 'भारत में रिपोर्ट कैसे करें',
  financialHelp:
    'वित्तीय साइबर धोखाधड़ी का संदेह हो तो तुरंत अपने बैंक या भुगतान सेवा से संपर्क करें और राष्ट्रीय साइबर अपराध हेल्पलाइन 1930 पर कॉल करें। आप राष्ट्रीय पोर्टल पर भी रिपोर्ट कर सकते हैं।',
  reportPortal: 'राष्ट्रीय साइबर अपराध रिपोर्टिंग पोर्टल',
  backScanner: 'स्कैनर पर लौटें',
  emptyResult: 'कोई उदाहरण नहीं चुना गया',

  home: 'होम',
  scan: 'स्कैनर',
  menu: 'मेन्यू',
  primary: 'मुख्य नेविगेशन',
  skip: 'सीधे मुख्य सामग्री पर जाएँ',
  brand: 'ScamShield होम',
  language: 'इंटरफ़ेस की भाषा',
  explanation: 'स्पष्टीकरण की भाषा',
  how: 'यह कैसे काम करता है',
  headline: 'क्लिक करने से पहले सोचें।',
  homeTitle: 'ScamShield — क्लिक करने से पहले सोचें',
  intro:
    'क्या अचानक पैसे या निजी जानकारी माँगने वाला संदेश आया है? रुकें और किसी भरोसेमंद संपर्क से पुष्टि करें।',
  quick: 'संदेश की जाँच करें',
  scannerHeading: 'संदेश स्कैनर',
  scannerIntro: 'अपना संदेश निजी रूप से तैयार करें और भविष्य के स्पष्टीकरण की भाषा चुनें।',
  privacy: 'संदेश दर्ज करने से पहले पासवर्ड, ओटीपी, यूपीआई पिन और बैंक विवरण हटा दें।',
  local:
    'आपका मसौदा इसी टैब में रहता है। अभी धोखाधड़ी का वास्तविक विश्लेषण उपलब्ध नहीं है।',
  message: 'संदेश का पाठ',
  placeholder: 'निजी जानकारी हटाकर अपना संदेश लिखें या चिपकाएँ',
  limit: 'संदेश की सीमा',
  characters: 'अक्षर',
  clear: 'संदेश मिटाएँ',
  next: 'स्कैनर पर जाएँ',
  check: 'मसौदा जाँचें',
  empty: 'कोई संदेश लिखें। केवल खाली जगह पर्याप्त नहीं है।',
  long: 'संदेश सीमा से बड़ा है। आगे बढ़ने के लिए इसे छोटा करें।',
  valid: 'आपका मसौदा सीमा के भीतर है। धोखाधड़ी का कोई आकलन नहीं किया गया है।',
  stepsIntro: 'यदि संदेश तुरंत कार्रवाई करने को कहे, तो ये कदम अपनाएँ।',
  pause: 'पहले रुकें',
  pauseCopy: 'जवाब देने, भुगतान करने या लिंक खोलने से पहले समय लें।',
  verify: 'स्वतंत्र रूप से पुष्टि करें',
  verifyCopy: 'व्यक्ति या संस्था से ऐसे नंबर पर संपर्क करें जिस पर आपको पहले से भरोसा है।',
  pressure: 'अनुरोध पर ध्यान दें',
  pressureCopy: 'देखें कि क्या पैसे भेजने या निजी कोड बताने का दबाव बनाया जा रहा है।',
  missing: 'पेज नहीं मिला',
  missingCopy:
    'इस पते पर कोई ScamShield पेज उपलब्ध नहीं है। संदिग्ध संदेशों की जाँच के बारे में जानने के लिए होम पर जाएँ।',
  returnHome: 'होम पर लौटें',
};
export const copy: Record<InterfaceLanguage, Copy> = { en: english, hi: hindi };
