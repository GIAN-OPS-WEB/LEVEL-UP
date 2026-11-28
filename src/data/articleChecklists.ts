import { CategoryId } from '../types/guide';

export interface ChecklistItem {
  id: string;
  text: string;
  textHi: string;
}

export interface ArticleChecklist {
  title: string;
  titleHi: string;
  items: ChecklistItem[];
}

export const ARTICLE_CHECKLISTS: Record<string, ArticleChecklist> = {
  'home-auto-1': {
    title: 'Utility Emergency Shutoff Sequence',
    titleHi: 'आपातकालीन यूटिलिटी बंद करने का क्रम',
    items: [
      {
        id: 'ha1-1',
        text: 'Smell gas? Do NOT flip light switches or unplug appliances — evacuate immediately.',
        textHi: 'गैस की गंध आने पर कोई भी बिजली का स्विच न छुएँ — तुरंत घर से बाहर निकलें।',
      },
      {
        id: 'ha1-2',
        text: 'Call LPG leak helpline (1906) or emergency 112 from outdoors.',
        textHi: 'बाहर सुरक्षित स्थान से LPG रिसाव हेल्पलाइन (1906) या 112 पर कॉल करें।',
      },
      {
        id: 'ha1-3',
        text: 'Turn main water ball/gate valve clockwise (or lever 90° perpendicular) to stop flooding.',
        textHi: 'बाढ़ रोकने के लिए मुख्य पानी का वाल्व घड़ी की दिशा में (या लीवर को पाइप के आड़ा) घुमाएँ।',
      },
      {
        id: 'ha1-4',
        text: 'Shut off branch breakers first, then trip the Main Double-Pole MCB if water reaches outlets.',
        textHi: 'यदि पानी सॉकेट तक पहुँचे, तो पहले छोटे MCB और फिर मुख्य MCB बंद करें।',
      },
    ],
  },
  'home-auto-2': {
    title: 'Dead Battery Jump & Flat Tire Safety',
    titleHi: 'डेड बैटरी जंप-स्टार्ट व पंक्चर टायर सुरक्षा',
    items: [
      {
        id: 'ha2-1',
        text: 'Pull completely off traffic lanes, engage hazard lights & parking brake, place warning triangle.',
        textHi: 'वाहन को सड़क से दूर किनारे रोकें, हैज़र्ड लाइट व हैंडब्रेक लगाएँ, और चेतावनी त्रिकोण रखें।',
      },
      {
        id: 'ha2-2',
        text: 'Jump order: Red (+) Dead -> Red (+) Donor -> Black (-) Donor -> Unpainted metal ground on dead car.',
        textHi: 'जंप क्रम: लाल (+) डेड -> लाल (+) डोनर -> काला (-) डोनर -> डेड कार के अनपेंटेड धातु हिस्से पर।',
      },
      {
        id: 'ha2-3',
        text: 'For flat tire: crack lug nuts slightly BEFORE lifting car on the pinch-weld jack point.',
        textHi: 'टायर बदलने के लिए जैक उठाने से पहले ही व्हील नट्स को हल्का ढीला कर लें।',
      },
      {
        id: 'ha2-4',
        text: 'Tighten lug nuts in a star/crisscross pattern once lowered to ground.',
        textHi: 'कार को जमीन पर उतारने के बाद सभी नट्स को क्रिसक्रॉस (स्टार) क्रम में पूरा कसें।',
      },
    ],
  },
  'home-auto-4': {
    title: 'Kitchen Grease Fire Action Steps',
    titleHi: 'रसोई में तेल की आग बुझाने के कदम',
    items: [
      {
        id: 'ha4-1',
        text: 'NEVER pour water on burning oil — it explodes into a grease fireball.',
        textHi: 'जलते हुए तेल पर कभी भी पानी न डालें — इससे आग तेजी से भड़कती है।',
      },
      {
        id: 'ha4-2',
        text: 'Turn off the stove burner / gas regulator immediately if safe to reach.',
        textHi: 'यदि सुरक्षित हो, तो तुरंत गैस बर्नर या सिलेंडर रेगुलेटर बंद करें।',
      },
      {
        id: 'ha4-3',
        text: 'Slide a metal lid or baking sheet sideways over the pan to starve oxygen.',
        textHi: 'ऑक्सीजन रोकने के लिए कड़ाही के ऊपर किनारे से धातु का ढक्कन या प्लेट सरकाकर ढकें।',
      },
      {
        id: 'ha4-4',
        text: 'Use Class K / BC dry chemical extinguisher or baking soda (never flour) if needed.',
        textHi: 'जरूरत हो तो बेकिंग सोडा (आटा कभी नहीं) या फायर एक्सटिंग्विशर का उपयोग करें।',
      },
    ],
  },
  'first-aid-1': {
    title: 'Severe Bleeding & Burn Triage',
    titleHi: 'तेज़ रक्तस्राव और जलने का प्राथमिक उपचार',
    items: [
      {
        id: 'fa1-1',
        text: 'Call 108 / 112 immediately for spurting blood, large burns, or shock symptoms.',
        textHi: 'तेज़ रक्तस्राव या बड़े जलने पर तुरंत 108 / 112 पर एम्बुलेंस बुलाएँ।',
      },
      {
        id: 'fa1-2',
        text: 'Apply firm, continuous direct pressure with clean cloth/gauze; do NOT lift soaked dressings (add more on top).',
        textHi: 'साफ कपड़े से घाव पर लगातार सीधा दबाव डालें; खून से भीगा कपड़ा हटाएँ नहीं, ऊपर दूसरा रखें।',
      },
      {
        id: 'fa1-3',
        text: 'If limb bleeding persists, tighten a proper tourniquet 5–7 cm above the wound (note exact time).',
        textHi: 'यदि हाथ-पैर से खून न रुके तो घाव से 5–7 सेमी ऊपर टूर्निकेट कसें और समय नोट करें।',
      },
      {
        id: 'fa1-4',
        text: 'For thermal burns: cool under cool running tap water for 20 minutes (never ice, butter, or toothpaste).',
        textHi: 'जलने पर जले हिस्से को 20 मिनट तक बहते ठंडे नल के पानी के नीचे रखें (बर्फ, घी या टूथपेस्ट न लगाएँ)।',
      },
    ],
  },
  'first-aid-2': {
    title: 'Stroke FAST Check & Hands-Only CPR',
    titleHi: 'स्ट्रोक FAST जांच और हैंड्स-ओनली CPR',
    items: [
      {
        id: 'fa2-1',
        text: 'Check FAST for stroke: Face droop, Arm drift, Speech slurred -> Time to call 108/112 immediately.',
        textHi: 'FAST जांचें: चेहरा टेढ़ा, हाथ नीचे गिरना, बोली लड़खड़ाना -> तुरंत 108/112 पर कॉल करें।',
      },
      {
        id: 'fa2-2',
        text: 'If unresponsive and not breathing normally: shout for help, dial 112 on speaker, ask for AED.',
        textHi: 'बेहोश होने व सांस न चलने पर मदद के लिए चिल्लाएँ, स्पीकर पर 112 मिलाएँ और AED मँगाएँ।',
      },
      {
        id: 'fa2-3',
        text: 'Push hard and fast at center of chest (5–6 cm depth, 100–120 compressions/min, full recoil).',
        textHi: 'छाती के बीचों-बीच जोर से और तेजी से दबाएँ (5–6 सेमी गहराई, 100–120 बार/मिनट)।',
      },
    ],
  },
  'first-aid-3': {
    title: 'Choking Airway Rescue Checklist',
    titleHi: 'गला घुटने (चोकिंग) में बचाव कदम',
    items: [
      {
        id: 'fa3-1',
        text: 'Ask “Are you choking?” If they can cough forcefully, encourage coughing — do not slap back.',
        textHi: 'पूछें “क्या सांस अटक रही है?” यदि व्यक्ति जोर से खांस पा रहा है, तो खांसने दें।',
      },
      {
        id: 'fa3-2',
        text: 'Silent airway / clutching throat: give 5 sharp back blows between shoulder blades.',
        textHi: 'आवाज़ न निकलने पर कंधों के बीच 5 तेज़ बैक ब्लो (थपकियाँ) दें।',
      },
      {
        id: 'fa3-3',
        text: 'Alternate with 5 upward inward abdominal thrusts (Heimlich) above navel until cleared.',
        textHi: 'नाभि के ठीक ऊपर मुट्ठी रखकर 5 बार अंदर-ऊपर की ओर पेट का दबाव (Heimlich) दें।',
      },
    ],
  },
  'first-aid-4': {
    title: 'Anaphylaxis Epinephrine Response',
    titleHi: 'गंभीर एलर्जी (एनाफिलेक्सिस) प्रतिक्रिया',
    items: [
      {
        id: 'fa4-1',
        text: 'Check for swelling of lips/tongue, wheezing, hives + dizziness — act immediately.',
        textHi: 'होंठ/जीभ सूजन, सांस में घरघराहट या चक्कर आने पर तुरंत कार्रवाई करें।',
      },
      {
        id: 'fa4-2',
        text: 'Inject auto-injector firmly into OUTER MID-THIGH (through clothes if needed), hold 3–10 seconds.',
        textHi: 'ऑटो-इंजेक्टर को जांघ के बाहरी मध्य हिस्से पर सीधा 3–10 सेकंड तक दबाकर रखें।',
      },
      {
        id: 'fa4-3',
        text: 'Call 108 / 112 immediately and lay the person flat with legs elevated (recovery position if vomiting).',
        textHi: 'तुरंत 108/112 पर कॉल करें और मरीज को पैरों को ऊपर उठाकर लिटा दें।',
      },
    ],
  },
  'cyber-2': {
    title: 'UPI / Account Hack Rapid Containment',
    titleHi: 'UPI या खाता हैक होने पर त्वरित रोकथाम',
    items: [
      {
        id: 'cy2-1',
        text: 'Call National Cybercrime Helpline 1930 immediately (Golden Hour freeze) if money left your account.',
        textHi: 'यदि खाते से पैसे कटे हैं, तो तुरंत राष्ट्रीय साइबर हेल्पलाइन 1930 पर कॉल करें।',
      },
      {
        id: 'cy2-2',
        text: 'Call your bank fraud desk to block UPI ID, debit/credit cards, and net banking.',
        textHi: 'अपनी बैंक की फ्रॉड डेस्क पर कॉल कर UPI, डेबिट/क्रेडिट कार्ड और नेट बैंकिंग ब्लॉक कराएँ।',
      },
      {
        id: 'cy2-3',
        text: 'Change email & password-manager passwords from a CLEAN device; revoke unknown active sessions.',
        textHi: 'किसी सुरक्षित डिवाइस से ईमेल पासवर्ड बदलें और सभी अनजान लॉगिन सेशन लॉगआउट करें।',
      },
      {
        id: 'cy2-4',
        text: 'Screenshot transaction IDs, SMS alerts, and file formal complaint at cybercrime.gov.in.',
        textHi: 'ट्रांज़ैक्शन ID व SMS का स्क्रीनशॉट लेकर cybercrime.gov.in पर शिकायत दर्ज करें।',
      },
    ],
  },
  'legal-1': {
    title: 'Traffic Stop & Police Encounter Protocol',
    titleHi: 'ट्रैफिक रोक व पुलिस जांच प्रोटोकॉल',
    items: [
      {
        id: 'lg1-1',
        text: 'Pull over safely, turn off engine, turn on interior light at night, keep hands visible on steering wheel.',
        textHi: 'सुरक्षित किनारे रुकें, इंजन बंद करें, रात में अंदर की लाइट जलाएँ और हाथ स्टीयरिंग पर रखें।',
      },
      {
        id: 'lg1-2',
        text: 'Present driving license, RC, insurance, and PUC calmly (DigiLocker/mParivahan digital copies are valid).',
        textHi: 'ड्राइविंग लाइसेंस, RC, बीमा व PUC शांति से दिखाएँ (DigiLocker डिजिटल कॉपी मान्य है)।',
      },
      {
        id: 'lg1-3',
        text: 'Do not argue physically or offer bribes; request an official challan receipt or note badge/patrol number.',
        textHi: 'रिश्‍वत न दें और विवाद से बचें; आधिकारिक चालान रसीद मांगें या अधिकारी का नाम/बैज नंबर नोट करें।',
      },
    ],
  },
  'travel-1': {
    title: 'Lost Passport or Medical Crisis Abroad',
    titleHi: 'विदेश में पासपोर्ट खोने या चिकित्सा संकट के कदम',
    items: [
      {
        id: 'tv1-1',
        text: 'File an immediate local police report (FIR/Loss Report) — embassies & insurers require the copy.',
        textHi: 'सबसे पहले स्थानीय पुलिस रिपोर्ट (FIR/लॉस रिपोर्ट) दर्ज कराएँ — दूतावास और बीमा के लिए अनिवार्य है।',
      },
      {
        id: 'tv1-2',
        text: 'Contact nearest Indian Embassy/Consulate (or Passport Seva 1800-258-1800) for Emergency Certificate.',
        textHi: 'आपातकालीन यात्रा दस्तावेज़ के लिए नजदीकी भारतीय दूतावास या 1800-258-1800 से संपर्क करें।',
      },
      {
        id: 'tv1-3',
        text: 'Call travel insurance 24×7 assistance line BEFORE paying major hospital bills when possible.',
        textHi: 'बड़े अस्पताल बिल से पहले अपने ट्रैवल इंश्योरेंस की 24×7 हेल्पलाइन पर सूचित करें।',
      },
    ],
  },
};

export const CATEGORY_FALLBACK_CHECKLISTS: Partial<Record<CategoryId, ArticleChecklist>> = {
  'home-auto': {
    title: 'Home & Auto Safety Quick Check',
    titleHi: 'घर व वाहन सुरक्षा त्वरित जांच',
    items: [
      {
        id: 'cat-ha-1',
        text: 'Isolate the hazard first (power breaker, water valve, or parking brake/hazard lights).',
        textHi: 'सबसे पहले खतरा रोकें (मुख्य MCB, पानी वाल्व, या वाहन की हैज़र्ड लाइट व हैंडब्रेक)।',
      },
      {
        id: 'cat-ha-2',
        text: 'Record exact location details in your Personal Field Note below for faster future access.',
        textHi: 'भविष्य की सुविधा के लिए नीचे व्यक्तिगत फील्ड नोट्स में मुख्य वाल्व/बॉक्स की जगह लिखें।',
      },
    ],
  },
  'first-aid': {
    title: 'First-Aid Scene Safety Check',
    titleHi: 'प्राथमिक उपचार त्वरित सुरक्षा जांच',
    items: [
      {
        id: 'cat-fa-1',
        text: 'Verify scene safety first (traffic, fire, electrical hazard) before approaching.',
        textHi: 'मदद से पहले आसपास की सुरक्षा (ट्रैफिक, करंट, आग) सुनिश्चित करें।',
      },
      {
        id: 'cat-fa-2',
        text: 'Call 108 / 112 early on speakerphone and keep victim warm and monitored.',
        textHi: 'समय रहते स्पीकरफोन पर 108 / 112 मिलाएँ और पीड़ित की सांस व होश पर नज़र रखें।',
      },
    ],
  },
};
