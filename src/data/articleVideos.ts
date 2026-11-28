export interface ArticleVideoLink {
  title: string;
  titleHi: string;
  source: string;
  url: string;
}

const ytSearch = (q: string) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;

export const ARTICLE_VIDEOS: Record<string, ArticleVideoLink[]> = {
  'home-auto-1': [
    {
      title: 'How to Shut Off Main Water, Gas & Electrical Breaker Panel',
      titleHi: 'आपातकाल में पानी, गैस और मुख्य बिजली बंद करने का तरीका',
      source: 'YouTube',
      url: ytSearch('how to shut off main water gas electrical panel emergency'),
    },
    {
      title: 'This Old House: Plumbing & Valve Tutorials',
      titleHi: 'This Old House: प्लंबिंग और वॉल्व ट्यूटोरियल',
      source: 'This Old House',
      url: 'https://www.thisoldhouse.com/plumbing',
    },
  ],
  'home-auto-2': [
    {
      title: 'How to Jump Start a Car & Change a Flat Tire Safely',
      titleHi: 'कार बैटरी जम्प-स्टार्ट और पंचर टायर बदलने का सुरक्षित तरीका',
      source: 'YouTube',
      url: ytSearch('how to jump start a car battery and change flat tire safely'),
    },
    {
      title: 'NHTSA Roadside & Tire Safety Video Guides',
      titleHi: 'NHTSA सड़क और टायर सुरक्षा वीडियो गाइड',
      source: 'NHTSA',
      url: 'https://www.nhtsa.gov/equipment/tires',
    },
  ],
  'home-auto-3': [
    {
      title: 'Clear Sink P-Trap Clogs & Replace a Running Toilet Flapper',
      titleHi: 'सिंक पी-ट्रैप साफ़ करना और टॉयलेट फ्लैपर बदलना',
      source: 'YouTube',
      url: ytSearch('how to clean sink p trap and replace toilet flapper'),
    },
    {
      title: 'Preventing Frozen Burst Pipes in Winter',
      titleHi: 'सर्दियों में पाइप फटने से बचाने के उपाय',
      source: 'This Old House (YouTube)',
      url: ytSearch('This Old House how to prevent frozen pipes'),
    },
  ],
  'home-auto-4': [
    {
      title: 'How to Extinguish a Kitchen Grease Fire & Reset GFCI / Breakers',
      titleHi: 'रसोई की तेल की आग बुझाना और ट्रिप्ड ब्रेकर रीसेट करना',
      source: 'YouTube',
      url: ytSearch('how to put out kitchen grease fire safely NFPA'),
    },
    {
      title: 'NFPA Home Fire Safety & Smoke Alarm Guides',
      titleHi: 'NFPA होम फायर सेफ्टी और स्मोक अलार्म गाइड',
      source: 'NFPA',
      url: 'https://www.nfpa.org/education-and-research/home-fire-safety',
    },
  ],
  'home-auto-5': [
    {
      title: 'Dashboard Warning Lights Explained & Checking Oil / Tire Pressure',
      titleHi: 'कार डैशबोर्ड चेतावनी लाइट और इंजन ऑयल/टायर प्रेशर जांच',
      source: 'YouTube',
      url: ytSearch('car dashboard warning lights explained and check engine oil'),
    },
    {
      title: 'Consumer Reports Car Maintenance Basics',
      titleHi: 'Consumer Reports कार रखरखाव गाइड',
      source: 'Consumer Reports',
      url: 'https://www.consumerreports.org/cars/car-maintenance/',
    },
  ],
  'home-auto-6': [
    {
      title: 'What to Do Immediately After a Minor Car Accident',
      titleHi: 'छोटी कार दुर्घटना के तुरंत बाद क्या करें',
      source: 'YouTube',
      url: ytSearch('what to do after minor car accident insurance photos'),
    },
    {
      title: 'III Auto Collision Documentation Guide',
      titleHi: 'दुर्घटना बीमा दस्तावेज़ गाइड',
      source: 'Insurance Information Institute',
      url: 'https://www.iii.org/article/what-do-i-do-after-a-car-accident',
    },
  ],
  'first-aid-1': [
    {
      title: 'Stop the Bleed: Direct Pressure & Tourniquet Application',
      titleHi: 'तेज़ रक्तस्राव रोकना और टूर्निकेट बांधने की सही विधि',
      source: 'YouTube',
      url: ytSearch('Stop the Bleed tourniquet and direct pressure training video'),
    },
    {
      title: 'American Red Cross First Aid Training Videos',
      titleHi: 'रेड क्रॉस प्राथमिक उपचार प्रशिक्षण वीडियो',
      source: 'American Red Cross',
      url: 'https://www.redcross.org/take-a-class/resources/learn-first-aid',
    },
  ],
  'first-aid-2': [
    {
      title: 'AHA Hands-Only CPR & Stroke FAST Test Demonstration',
      titleHi: 'हैंड्स-ओनली सीपीआर (CPR) और स्ट्रोक FAST जांच प्रदर्शन',
      source: 'American Heart Association (YouTube)',
      url: ytSearch('American Heart Association Hands Only CPR training video'),
    },
    {
      title: 'Red Cross CPR & AED Instructional Resources',
      titleHi: 'रेड क्रॉस सीपीआर और एईडी प्रशिक्षण संसाधन',
      source: 'American Red Cross',
      url: 'https://www.redcross.org/take-a-class/cpr/performing-cpr/hands-only-cpr',
    },
  ],
  'first-aid-3': [
    {
      title: 'Choking First Aid: Back Blows, Abdominal Thrusts & Infant Protocol',
      titleHi: 'गला घुटने (चोकिंग) पर बैक ब्लो और एब्डॉमिनल थ्रस्ट विधि',
      source: 'YouTube',
      url: ytSearch('first aid choking adult and infant back blows abdominal thrusts'),
    },
    {
      title: 'Red Cross Conscious Choking Steps',
      titleHi: 'रेड क्रॉस चोकिंग प्राथमिक उपचार निर्देश',
      source: 'American Red Cross',
      url: 'https://www.redcross.org/take-a-class/resources/learn-first-aid/choking',
    },
  ],
  'first-aid-4': [
    {
      title: 'How to Use an Epinephrine Auto-Injector (EpiPen) for Anaphylaxis',
      titleHi: 'गंभीर एलर्जी (एनाफिलैक्सिस) में एपिनेफ्रिन ऑटो-इंजेक्टर का उपयोग',
      source: 'YouTube',
      url: ytSearch('how to use epinephrine auto injector anaphylaxis first aid'),
    },
    {
      title: 'FARE Anaphylaxis Emergency Action Guide',
      titleHi: 'FARE एनाफिलैक्सिस आपातकालीन गाइड',
      source: 'FoodAllergy.org',
      url: 'https://www.foodallergy.org/living-food-allergy/food-allergy-essentials/anaphylaxis',
    },
  ],
  'first-aid-5': [
    {
      title: 'Heat Exhaustion vs Heat Stroke & Treating Hypothermia Safely',
      titleHi: 'हीट स्ट्रोक बनाम हीट एग्जॉशन और हाइपोथर्मिया का सुरक्षित उपचार',
      source: 'YouTube',
      url: ytSearch('heat stroke vs heat exhaustion first aid and hypothermia'),
    },
    {
      title: 'CDC Extreme Heat & Cold First Aid Guidance',
      titleHi: 'CDC अत्यधिक गर्मी और ठंड प्राथमिक उपचार गाइड',
      source: 'CDC',
      url: 'https://www.cdc.gov/extreme-heat/signs-symptoms/index.html',
    },
  ],
  'first-aid-6': [
    {
      title: 'How to Splint a Suspected Fracture & Flush Chemical Eye Splashes',
      titleHi: 'फ्रैक्चर पर स्प्लिंट बांधना और आंखों में केमिकल धोने की विधि',
      source: 'YouTube',
      url: ytSearch('how to splint a broken bone and flush chemical eye splash first aid'),
    },
    {
      title: 'Mayo Clinic First Aid: Fractures & Eye Injuries',
      titleHi: 'मेयो क्लिनिक प्राथमिक उपचार: फ्रैक्चर और आंख की चोट',
      source: 'Mayo Clinic',
      url: 'https://www.mayoclinic.org/first-aid',
    },
  ],
  'mental-health-1': [
    {
      title: 'Physiological Sigh Breathing & 5-4-3-2-1 Grounding for Panic',
      titleHi: 'पैनिक अटैक शांत करने के लिए फिजियोलॉजिकल साई और ग्राउंडिंग',
      source: 'YouTube',
      url: ytSearch('physiological sigh breathing panic attack grounding 54321'),
    },
    {
      title: 'NIMH Anxiety & Panic Disorder Resources',
      titleHi: 'NIMH चिंता और पैनिक डिसऑर्डर संसाधन',
      source: 'NIMH',
      url: 'https://www.nimh.nih.gov/health/topics/panic-disorder',
    },
  ],
  'mental-health-2': [
    {
      title: 'Morning Sunlight, Circadian Rhythm & Recovering From Burnout',
      titleHi: 'सुबह की धूप, सर्कैडियन रिदम और बर्नआउट से उबरना',
      source: 'YouTube',
      url: ytSearch('circadian rhythm morning sunlight sleep burnout recovery science'),
    },
    {
      title: 'CDC Sleep Hygiene & Circadian Health',
      titleHi: 'CDC नींद और सर्कैडियन स्वास्थ्य गाइड',
      source: 'CDC',
      url: 'https://www.cdc.gov/sleep/about/index.html',
    },
  ],
  'mental-health-3': [
    {
      title: 'Cognitive Defusion & Scheduled Worry Time for Overthinking',
      titleHi: 'ओवरथिंकिंग रोकने के लिए कॉग्निटिव डिफ्यूजन और शेड्यूल्ड वरी',
      source: 'YouTube',
      url: ytSearch('cognitive defusion ACT stop rumination worry time'),
    },
    {
      title: 'NHS Every Mind Matters: Managing Worry',
      titleHi: 'NHS चिंता प्रबंधन वीडियो और अभ्यास',
      source: 'NHS',
      url: 'https://www.nhs.uk/every-mind-matters/',
    },
  ],
  'mental-health-4': [
    {
      title: 'How to Support Someone in Depression or Mental Health Crisis',
      titleHi: 'डिप्रेशन या मानसिक संकट में किसी की मदद कैसे करें',
      source: 'YouTube',
      url: ytSearch('how to help someone with depression active listening crisis support'),
    },
    {
      title: '988 Lifeline & Tele-MANAS Crisis Support Information',
      titleHi: 'मानसिक स्वास्थ्य संकट सहायता पोर्टल',
      source: '988 Lifeline',
      url: 'https://988lifeline.org/help-someone-else/',
    },
  ],
  'mental-health-5': [
    {
      title: 'Fixing Phone Distraction & Building Deep Focus Blocks',
      titleHi: 'फोन की लत कम करना और गहन एकाग्रता (डीप फोकस) बढ़ाना',
      source: 'YouTube',
      url: ytSearch('reduce phone addiction build deep focus attention span'),
    },
    {
      title: 'APA Science of Attention & Multitasking',
      titleHi: 'APA एकाग्रता और ध्यान विज्ञान गाइड',
      source: 'APA',
      url: 'https://www.apa.org/topics/cognition',
    },
  ],
  'mental-health-6': [
    {
      title: 'Understanding Grief Waves & Navigating Major Life Loss',
      titleHi: 'शोक की लहरों को समझना और कठिन बदलावों से निपटना',
      source: 'YouTube',
      url: ytSearch('dual process model of grief coping with loss'),
    },
    {
      title: 'Mental Health America: Coping With Grief',
      titleHi: 'MHA शोक और मानसिक लचीलेपन की गाइड',
      source: 'MHA',
      url: 'https://mhanational.org/bereavement-and-grief',
    },
  ],
  'social-1': [
    {
      title: 'Setting Healthy Boundaries Using Non-Violent Communication',
      titleHi: 'बिना कड़वाहट स्पष्ट व्यक्तिगत सीमाएँ तय करने का तरीका',
      source: 'YouTube',
      url: ytSearch('how to set healthy boundaries without hostility NVC'),
    },
    {
      title: 'TED Talks on Healthy Boundaries & Communication',
      titleHi: 'TED: स्पष्ट संवाद और सीमाओं पर वार्ता',
      source: 'TED',
      url: 'https://www.ted.com/topics/communication',
    },
  ],
  'social-2': [
    {
      title: 'How to Start Natural Conversations & Network Alone',
      titleHi: 'अकेले किसी कार्यक्रम में सहज बातचीत शुरू करने के तरीके',
      source: 'YouTube',
      url: ytSearch('how to network enter room alone ask better questions'),
    },
    {
      title: 'TED: 10 Ways to Have a Better Conversation',
      titleHi: 'TED: बेहतर बातचीत के 10 तरीके',
      source: 'TED',
      url: 'https://www.ted.com/talks/celeste_headlee_10_ways_to_have_a_better_conversation',
    },
  ],
  'social-3': [
    {
      title: 'The 4 Parts of a Genuine Apology & Conflict Repair',
      titleHi: 'सच्ची माफ़ी मांगने और विश्वास बहाल करने के 4 चरण',
      source: 'YouTube',
      url: ytSearch('how to give a genuine apology 4 steps repair trust'),
    },
    {
      title: 'Greater Good Science Center: Forgiveness & Repair',
      titleHi: 'रिश्तों में सुधार और क्षमा विज्ञान',
      source: 'UC Berkeley GGSC',
      url: 'https://greatergood.berkeley.edu/topic/forgiveness',
    },
  ],
  'social-4': [
    {
      title: 'Giving Direct, Constructive Feedback Without Defensiveness',
      titleHi: 'बिना बचाव की प्रतिक्रिया जगाए सार्थक फीडबैक देने का तरीका',
      source: 'YouTube',
      url: ytSearch('how to give constructive feedback SBI model'),
    },
    {
      title: 'Center for Creative Leadership: SBI Feedback Video Guide',
      titleHi: 'CCL फीडबैक मॉडल वीडियो गाइड',
      source: 'CCL',
      url: 'https://www.ccl.org/articles/leading-effectively-articles/closing-the-gap-between-intent-and-impact-sbii/',
    },
  ],
  'social-5': [
    {
      title: 'Maintaining Adult Friendships Amid Busy Work Schedules',
      titleHi: 'व्यस्त जीवन में गहरी दोस्ती बनाए रखने के व्यावहारिक तरीके',
      source: 'YouTube',
      url: ytSearch('how to maintain adult friendships busy schedule'),
    },
    {
      title: 'NPR Life Kit: Friendship & Connection',
      titleHi: 'NPR लाइफ किट: दोस्ती और जुड़ाव गाइड',
      source: 'NPR',
      url: 'https://www.npr.org/tags/776302280/friendship',
    },
  ],
  'social-6': [
    {
      title: 'Verbal De-escalation Techniques for Heated Arguments',
      titleHi: 'तीखी बहस और सार्वजनिक तनाव को शांत करने की तकनीक',
      source: 'YouTube',
      url: ytSearch('verbal de-escalation techniques conflict resolution'),
    },
    {
      title: 'Crisis Prevention Institute: De-escalation Basics',
      titleHi: 'तनाव और विवाद शांति के बुनियादी सिद्धांत',
      source: 'Crisis Prevention',
      url: 'https://www.crisisprevention.com/Blog/De-escalation-Tips',
    },
  ],
  'finance-1': [
    {
      title: 'Emergency Funds & Debt Avalanche vs Snowball Explained',
      titleHi: 'इमरजेंसी फंड और कर्ज़ मुक्ति (एवलांच बनाम स्नोबॉल) विधि',
      source: 'YouTube',
      url: ytSearch('emergency fund debt avalanche vs snowball explained'),
    },
    {
      title: 'Khan Academy: Saving & Budgeting Video Lessons',
      titleHi: 'खान अकादमी: बचत और बजट वीडियो पाठ',
      source: 'Khan Academy',
      url: 'https://www.khanacademy.org/college-careers-more/financial-literacy',
    },
  ],
  'finance-2': [
    {
      title: 'How Credit Scores Work & How to Place a Free Credit Freeze',
      titleHi: 'क्रेडिट स्कोर कैसे काम करता है और क्रेडिट फ्रीज़ कैसे लगाएँ',
      source: 'YouTube',
      url: ytSearch('how credit utilization works and how to freeze credit'),
    },
    {
      title: 'Khan Academy: Credit Scores & Reports',
      titleHi: 'खान अकादमी: क्रेडिट स्कोर और रिपोर्ट',
      source: 'Khan Academy',
      url: 'https://www.khanacademy.org/college-careers-more/financial-literacy/xa6995ea67a8e9fdd:credit-and-debt',
    },
  ],
  'finance-3': [
    {
      title: 'Automating Your Paycheck & Sinking Funds (50/30/20 System)',
      titleHi: 'सैलरी ऑटोमेशन और सिंकिंग फंड सिस्टम (50/30/20 नियम)',
      source: 'YouTube',
      url: ytSearch('automate paycheck 50 30 20 budget sinking funds'),
    },
    {
      title: 'Consumer.gov: Making a Budget Videos',
      titleHi: 'Consumer.gov बजट वीडियो गाइड',
      source: 'Consumer.gov',
      url: 'https://consumer.gov/managing-your-money/making-budget',
    },
  ],
  'finance-4': [
    {
      title: 'Index Funds, Compound Interest & Retirement Accounts Explained',
      titleHi: 'इंडेक्स फंड, चक्रवृद्धि ब्याज और रिटायरमेंट खातों की समझ',
      source: 'YouTube',
      url: ytSearch('index funds compounding retirement accounts explained simply'),
    },
    {
      title: 'Khan Academy: Investing & Compounding',
      titleHi: 'खान अकादमी: निवेश और चक्रवृद्धि ब्याज',
      source: 'Khan Academy',
      url: 'https://www.khanacademy.org/college-careers-more/financial-literacy/xa6995ea67a8e9fdd:investments',
    },
  ],
  'finance-5': [
    {
      title: 'Tax Withholding, Freelance Estimated Taxes & Avoiding Surprises',
      titleHi: 'टैक्स कटौती, फ्रीलांस अनुमानित कर और अचानक बिल से बचाव',
      source: 'YouTube',
      url: ytSearch('how tax withholding and freelance quarterly estimated taxes work'),
    },
    {
      title: 'IRS Video Portal: Tax Basics & Withholding',
      titleHi: 'आधिकारिक टैक्स और विदहोल्डिंग वीडियो पोर्टल',
      source: 'IRS Videos',
      url: 'https://www.irsvideos.gov/',
    },
  ],
  'finance-6': [
    {
      title: 'Negotiating Out-the-Door Car Prices & Spotting 0% APR Traps',
      titleHi: 'कार की कुल कीमत पर बातचीत और छिपे ब्याज जाल से बचाव',
      source: 'YouTube',
      url: ytSearch('negotiate out the door car price deferred interest trap'),
    },
    {
      title: 'CFPB Auto Loan Shopping Guide',
      titleHi: 'CFPB ऑटो लोन तुलना गाइड',
      source: 'CFPB',
      url: 'https://www.consumerfinance.gov/consumer-tools/auto-loans/',
    },
  ],
  'paperwork-1': [
    {
      title: 'How to Build a Grab-and-Go Emergency Document Binder',
      titleHi: 'आपातकालीन दस्तावेज़ वॉल्ट और ग्रैब-एंड-गो बाइंडर कैसे बनाएँ',
      source: 'YouTube',
      url: ytSearch('how to make emergency document binder grab and go vault'),
    },
    {
      title: 'Ready.gov Safeguarding Critical Documents Video',
      titleHi: 'Ready.gov महत्वपूर्ण दस्तावेज़ सुरक्षा गाइड',
      source: 'Ready.gov',
      url: 'https://www.ready.gov/financial-preparedness',
    },
  ],
  'paperwork-2': [
    {
      title: 'How to Request an Itemized Medical Bill & Appeal Insurance Denials',
      titleHi: 'आइटमाइज़्ड मेडिकल बिल मांगने और बीमा अस्वीकृति की अपील करने का तरीका',
      source: 'YouTube',
      url: ytSearch('how to dispute medical bill itemized EOB appeal insurance denial'),
    },
    {
      title: 'Patient Advocate Foundation Resource Videos',
      titleHi: 'मेडिकल बिल और बीमा सहायता वीडियो',
      source: 'Patient Advocate',
      url: 'https://www.patientadvocate.org/explore-our-resources/',
    },
  ],
  'paperwork-3': [
    {
      title: 'Auditing Auto, Home, Disability & Umbrella Insurance Coverage',
      titleHi: 'ऑटो, होम, विकलांगता और अम्ब्रेला बीमा की समीक्षा',
      source: 'YouTube',
      url: ytSearch('home auto disability umbrella insurance policy audit explained'),
    },
    {
      title: 'III Insurance Basics & Policy Videos',
      titleHi: 'बीमा नीति और कवरेज वीडियो गाइड',
      source: 'III',
      url: 'https://www.iii.org/insurance-basics',
    },
  ],
  'paperwork-4': [
    {
      title: 'POD/TOD Account Beneficiaries & Apple/Google Legacy Contacts',
      titleHi: 'बैंक नॉमिनी (POD/TOD) और डिजिटल लेगेसी कॉन्टैक्ट सेटअप',
      source: 'YouTube',
      url: ytSearch('payable on death beneficiary vs will and digital legacy contact'),
    },
    {
      title: 'Google Inactive Account Manager Setup Guide',
      titleHi: 'Google इनएक्टिव अकाउंट मैनेजर सेटअप गाइड',
      source: 'Google Support',
      url: 'https://support.google.com/accounts/answer/3036546',
    },
  ],
  'paperwork-5': [
    {
      title: 'Step-by-Step Guide to Replacing Lost IDs & Vital Records',
      titleHi: 'खोए हुए पहचान पत्र, जन्म प्रमाण पत्र और पासपोर्ट को दोबारा बनवाना',
      source: 'YouTube',
      url: ytSearch('how to replace lost birth certificate drivers license passport'),
    },
    {
      title: 'USA.gov Official Document Replacement Hub',
      titleHi: 'आधिकारिक दस्तावेज़ प्रतिस्थापन सहायता',
      source: 'USA.gov',
      url: 'https://www.usa.gov/replace-vital-documents',
    },
  ],
  'paperwork-6': [
    {
      title: 'Organizing Home Warranties, Receipts & 7-Year Tax Archives',
      titleHi: 'वारंटी, रसीदें और कर दस्तावेज़ों को व्यवस्थित रखने का तरीका',
      source: 'YouTube',
      url: ytSearch('how to organize receipts warranties tax documents digitally'),
    },
    {
      title: 'IRS How Long to Keep Tax Records',
      titleHi: 'टैक्स रिकॉर्ड कितने समय तक रखें — गाइड',
      source: 'IRS',
      url: 'https://www.irs.gov/businesses/small-businesses-self-employed/how-long-should-i-keep-records',
    },
  ],
  'cyber-1': [
    {
      title: 'Passkeys, Password Managers & Hardware 2FA Security Keys Explained',
      titleHi: 'पासकी, पासवर्ड मैनेजर और हार्डवेयर 2FA सुरक्षा कुंजी की समझ',
      source: 'YouTube',
      url: ytSearch('passkeys password manager and hardware security key 2FA explained'),
    },
    {
      title: 'CISA Secure Our World Training Videos',
      titleHi: 'CISA साइबर सुरक्षा प्रशिक्षण वीडियो',
      source: 'CISA',
      url: 'https://www.cisa.gov/secure-our-world',
    },
  ],
  'cyber-2': [
    {
      title: 'What to Do Immediately If Your Account or Device Is Hacked',
      titleHi: 'अकाउंट या डिवाइस हैक होने पर तुरंत उठाने वाले कदम',
      source: 'YouTube',
      url: ytSearch('what to do if your email or bank account is hacked'),
    },
    {
      title: 'FTC Identity Theft & Compromised Account Recovery',
      titleHi: 'FTC हैकिंग और पहचान चोरी रिकवरी गाइड',
      source: 'IdentityTheft.gov',
      url: 'https://www.identitytheft.gov/',
    },
  ],
  'cyber-3': [
    {
      title: 'How to Spot AI Voice Cloning, Caller-ID Spoofing & Phishing',
      titleHi: 'AI वॉइस क्लोन, फ़ेक कॉलर आईडी और फ़िशिंग घोटालों की पहचान',
      source: 'YouTube',
      url: ytSearch('how to spot AI voice cloning scams and phishing links'),
    },
    {
      title: 'FTC Avoiding Phishing & Imposter Scams',
      titleHi: 'फ़िशिंग और धोखाधड़ी कॉल से बचाव',
      source: 'FTC Consumer Advice',
      url: 'https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams',
    },
  ],
  'cyber-4': [
    {
      title: 'The 3-2-1 Backup Strategy Explained (Local SSD + Encrypted Cloud)',
      titleHi: '3-2-1 डेटा बैकअप नियम: लोकल ड्राइव व एन्क्रिप्टेड क्लाउड बैकअप',
      source: 'YouTube',
      url: ytSearch('3 2 1 backup strategy explained ransomware protection'),
    },
    {
      title: 'CISA Data Backup Best Practices',
      titleHi: 'CISA डेटा बैकअप सुरक्षा गाइड',
      source: 'CISA',
      url: 'https://www.cisa.gov/stopransomware',
    },
  ],
  'cyber-5': [
    {
      title: 'Securing Home Wi-Fi Routers, Guest Networks & Public Wi-Fi Safety',
      titleHi: 'होम वाई-फाई राउटर सुरक्षा, गेस्ट नेटवर्क और पब्लिक वाई-फाई सावधानियाँ',
      source: 'YouTube',
      url: ytSearch('how to secure home wifi router guest network IoT'),
    },
    {
      title: 'FTC Securing Your Home Network & Devices',
      titleHi: 'घर के वाई-फाई और स्मार्ट उपकरणों की सुरक्षा',
      source: 'FTC Consumer Advice',
      url: 'https://consumer.ftc.gov/articles/how-secure-your-home-wi-fi-network',
    },
  ],
  'cyber-6': [
    {
      title: 'Removing Yourself From Data Brokers & Using Email Aliases',
      titleHi: 'डेटा ब्रोकर्स से नाम हटाना और ईमेल अलियास का उपयोग',
      source: 'YouTube',
      url: ytSearch('how to opt out of data brokers use email aliases privacy'),
    },
    {
      title: 'Electronic Frontier Foundation Privacy Guides',
      titleHi: 'EFF डिजिटल गोपनीयता सुरक्षा गाइड',
      source: 'EFF Surveillance Self-Defense',
      url: 'https://ssd.eff.org/',
    },
  ],
  'legal-1': [
    {
      title: 'Know Your Rights During Traffic Stops & Police Questioning',
      titleHi: 'ट्रैफिक जांच और पुलिस पूछताछ के दौरान आपके कानूनी अधिकार',
      source: 'YouTube',
      url: ytSearch('know your rights traffic stop police encounter'),
    },
    {
      title: 'NALSA / Legal Rights Public Awareness Resources',
      titleHi: 'नागरिक कानूनी अधिकार और मुफ्त सहायता पोर्टल',
      source: 'ACLU / Legal Aid',
      url: 'https://www.aclu.org/know-your-rights/stopped-by-police',
    },
  ],
  'legal-2': [
    {
      title: 'How to Review a Rental Lease & Document Move-In for Deposit Return',
      titleHi: 'किराया अनुबंध जांचना और सिक्योरिटी डिपॉज़िट सुरक्षित रखना',
      source: 'YouTube',
      url: ytSearch('how to inspect apartment move in video protect security deposit'),
    },
    {
      title: 'HUD Tenant Rights & Rental Guidance',
      titleHi: 'किरायेदार अधिकार और आवास मार्गदर्शन',
      source: 'HUD',
      url: 'https://www.hud.gov/topics/rental_assistance/tenantrights',
    },
  ],
  'legal-3': [
    {
      title: 'How to Prepare & Win in Small Claims Court Without a Lawyer',
      titleHi: 'बिना वकील के स्मॉल क्लेम्स / उपभोक्ता अदालत में केस कैसे तैयार करें',
      source: 'YouTube',
      url: ytSearch('how to prepare evidence binder small claims court demand letter'),
    },
    {
      title: 'Nolo Small Claims Court & Demand Letter Guides',
      titleHi: 'डिमांड लेटर और कोर्ट तैयारी गाइड',
      source: 'Nolo Legal',
      url: 'https://www.nolo.com/legal-encyclopedia/small-claims-court',
    },
  ],
  'legal-4': [
    {
      title: 'Credit Card Chargebacks & Debt Validation Letters Explained',
      titleHi: 'क्रेडिट कार्ड चार्जबैक और कर्ज़ सत्यापन पत्र (Debt Validation)',
      source: 'YouTube',
      url: ytSearch('how to file credit card chargeback and debt validation letter'),
    },
    {
      title: 'CFPB Debt Collection & Billing Dispute Videos',
      titleHi: 'CFPB उपभोक्ता विवाद व बिलिंग अधिकार',
      source: 'CFPB',
      url: 'https://www.consumerfinance.gov/consumer-tools/debt-collection/',
    },
  ],
  'legal-5': [
    {
      title: 'Freelance Contracts, IP Assignment Clauses & Payment Terms',
      titleHi: 'फ्रीलांस अनुबंध, बौद्धिक संपदा (IP) और भुगतान शर्तों की जांच',
      source: 'YouTube',
      url: ytSearch('freelance contract IP assignment clause kill fee explained'),
    },
    {
      title: 'Freelancers Union Contract Checklist',
      titleHi: 'फ्रीलांसर अनुबंध चेकलिस्ट',
      source: 'Freelancers Union',
      url: 'https://www.freelancersunion.org/resources/',
    },
  ],
  'legal-6': [
    {
      title: 'Documenting Workplace Misconduct & Knowing Retaliation Protections',
      titleHi: 'कार्यस्थल पर अन्याय का रिकॉर्ड रखना और कानूनी सुरक्षा',
      source: 'YouTube',
      url: ytSearch('how to document workplace harassment retaliation off device'),
    },
    {
      title: 'EEOC Workplace Rights & Reporting Guides',
      titleHi: 'कार्यस्थल अधिकार और शिकायत मार्गदर्शन',
      source: 'EEOC',
      url: 'https://www.eeoc.gov/employees-job-applicants',
    },
  ],
  'career-1': [
    {
      title: 'How to Negotiate Salary, Signing Bonuses & Severance Calmly',
      titleHi: 'वेतन, बोनस और सेवरेंस पैकेज पर आत्मविश्वास से बातचीत करना',
      source: 'YouTube',
      url: ytSearch('how to negotiate job offer salary equity severance'),
    },
    {
      title: 'Harvard Business Review Salary Negotiation Guides',
      titleHi: 'HBR वेतन और ऑफर बातचीत गाइड',
      source: 'Harvard Business Review',
      url: 'https://hbr.org/topic/subject/negotiation',
    },
  ],
  'career-2': [
    {
      title: 'Writing High-Signal Resumes & Answering With the STAR Method',
      titleHi: 'प्रभावशाली रिज्यूमे लिखना और STAR विधि से इंटरव्यू देना',
      source: 'YouTube',
      url: ytSearch('STAR method behavioral interview and high signal resume bullets'),
    },
    {
      title: 'Indeed Career Guide: STAR Interview Technique',
      titleHi: 'STAR इंटरव्यू तकनीक वीडियो गाइड',
      source: 'Indeed Career Guide',
      url: 'https://www.indeed.com/career-advice/interviewing/how-to-use-the-star-interview-response-technique',
    },
  ],
  'career-3': [
    {
      title: 'How to Succeed in Your First 90 Days at a New Job',
      titleHi: 'नई नौकरी के पहले 90 दिनों में मजबूत प्रभाव कैसे बनाएँ',
      source: 'YouTube',
      url: ytSearch('first 90 days new job plan listening tour'),
    },
    {
      title: 'Harvard Business Review: Starting a New Role',
      titleHi: 'HBR नई भूमिका में शुरुआती 90 दिन गाइड',
      source: 'Harvard Business Review',
      url: 'https://hbr.org/topic/subject/career-planning',
    },
  ],
  'career-4': [
    {
      title: 'BLUF Executive Writing & Running Short Effective Meetings',
      titleHi: 'BLUF संक्षिप्त लेखन और प्रभावी मीटिंग संचालन',
      source: 'YouTube',
      url: ytSearch('BLUF bottom line up front communication and crisp meetings'),
    },
    {
      title: 'TED WorkLife: Fixing Meeting Overload',
      titleHi: 'बेहतर कार्यस्थल संचार व मीटिंग सुधार',
      source: 'TED',
      url: 'https://www.ted.com/playlists/637/talks_to_help_you_make_the_most_of_your_workday',
    },
  ],
  'career-5': [
    {
      title: 'Keeping a Career Brag Document & Warm Professional Network',
      titleHi: 'वीकली ब्रैग डॉक्यूमेंट बनाना और पेशेवर नेटवर्क बनाए रखना',
      source: 'YouTube',
      url: ytSearch('how to write a brag document career networking'),
    },
    {
      title: 'Julia Evans: Get Your Work Recognized (Brag Doc Guide)',
      titleHi: 'ब्रैग डॉक्यूमेंट टेम्पलेट और मार्गदर्शन',
      source: 'jvns.ca',
      url: 'https://jvns.ca/blog/brag-documents/',
    },
  ],
  'career-6': [
    {
      title: 'Navigating Layoffs, PIPs & Making a Clean Career Pivot',
      titleHi: 'लेऑफ़, PIP और करियर बदलाव को समझदारी से संभालना',
      source: 'YouTube',
      url: ytSearch('how to navigate layoff PIP and pivot careers cleanly'),
    },
    {
      title: 'Department of Labor Worker Transition Resources',
      titleHi: 'रोज़गार बदलाव व बेरोज़गारी सहायता गाइड',
      source: 'CareerOneStop',
      url: 'https://www.careeronestop.org/',
    },
  ],
  'travel-1': [
    {
      title: 'What to Do When Your Passport Is Lost or Flight Is Cancelled',
      titleHi: 'यात्रा में पासपोर्ट खोने, फ्लाइट रद्द होने और मेडिकल आपातकाल में मदद',
      source: 'YouTube',
      url: ytSearch('lost passport abroad cancelled flight rebooking travel emergency'),
    },
    {
      title: 'U.S. State Dept & Indian MEA Consular Emergency Guides',
      titleHi: 'आपातकालीन कांसुलर और यात्रा सहायता पोर्टल',
      source: 'Travel.State.gov',
      url: 'https://travel.state.gov/content/travel/en/international-travel/emergencies.html',
    },
  ],
  'travel-2': [
    {
      title: 'How to Download Offline Maps, Spot Scams & Pack Carry-On Redundancy',
      titleHi: 'ऑफ़लाइन मैप डाउनलोड करना, घोटालों से बचाव और कैरी-ऑन सुरक्षा',
      source: 'YouTube',
      url: ytSearch('how to download offline maps avoid travel scams dynamic currency conversion'),
    },
    {
      title: 'Google Maps Offline Navigation Help',
      titleHi: 'ऑफ़लाइन मानचित्र नेविगेशन सहायता',
      source: 'Google Help',
      url: 'https://support.google.com/maps/answer/6291838',
    },
  ],
  'travel-3': [
    {
      title: 'Beat Jet Lag With Morning Light & Prevent Traveler Stomach Illness',
      titleHi: 'सुबह की रोशनी से जेट लैग दूर करना और यात्रा में पेट के संक्रमण से बचाव',
      source: 'YouTube',
      url: ytSearch('how to beat jet lag sunlight and prevent travelers diarrhea'),
    },
    {
      title: 'CDC Travelers Health & Food/Water Safety',
      titleHi: 'CDC यात्री स्वास्थ्य और भोजन-जल सुरक्षा गाइड',
      source: 'CDC Travel Health',
      url: 'https://wwwnc.cdc.gov/travel/page/food-water-safety',
    },
  ],
  'travel-4': [
    {
      title: 'Rental Car Inspection Video Checklist & Avoiding Desk Upsells',
      titleHi: 'किराए की कार लेने से पहले वीडियो निरीक्षण और अनावश्यक शुल्क से बचाव',
      source: 'YouTube',
      url: ytSearch('how to inspect rental car video avoid extra fees insurance'),
    },
    {
      title: 'FTC Renting a Car Consumer Guide',
      titleHi: 'कार किराए पर लेने संबंधी उपभोक्ता गाइड',
      source: 'FTC Consumer Advice',
      url: 'https://consumer.ftc.gov/articles/renting-car',
    },
  ],
  'travel-5': [
    {
      title: 'One-Bag Carry-On Packing System & Capsule Travel Wardrobe',
      titleHi: 'केवल एक कैरी-ऑन बैग में हर मौसम के लिए हल्की पैकिंग',
      source: 'YouTube',
      url: ytSearch('one bag carry on packing capsule wardrobe travel tips'),
    },
    {
      title: 'TSA What Can I Bring Packing Guidelines',
      titleHi: 'हवाई यात्रा बैगेज व पैकिंग दिशा-निर्देश',
      source: 'TSA',
      url: 'https://www.tsa.gov/travel/security-screening/whatcanibring/all',
    },
  ],
  'travel-6': [
    {
      title: '30-Second Hotel Room Safety Check & Solo Travel Awareness',
      titleHi: 'होटल रूम 30-सेकंड सुरक्षा जांच और अकेले यात्रा की सावधानियाँ',
      source: 'YouTube',
      url: ytSearch('hotel room safety check solo travel awareness tips'),
    },
    {
      title: 'Smart Traveler Safety Checklist',
      titleHi: 'सुरक्षित एकल यात्रा और होटल जांच सूची',
      source: 'Travel.State.gov',
      url: 'https://travel.state.gov/content/travel/en/international-travel/before-you-go/travelers-checklist.html',
    },
  ],
};
