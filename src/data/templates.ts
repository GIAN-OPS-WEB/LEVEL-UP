export interface TemplateField {
  key: string;
  label: string;
  labelHi: string;
  placeholder: string;
  defaultValue: string;
}

export interface DocumentTemplate {
  id: string;
  categoryLabel: string;
  categoryLabelHi: string;
  relatedArticleId: string;
  title: string;
  titleHi: string;
  summary: string;
  summaryHi: string;
  fields: TemplateField[];
  renderBody: (values: Record<string, string>) => string;
  renderBodyHi: (values: Record<string, string>) => string;
}

export const DOCUMENT_TEMPLATES: DocumentTemplate[] = [
  {
    id: 'security-deposit-notice',
    categoryLabel: 'Legal · Rent & Lease',
    categoryLabelHi: 'कानूनी · किराया व मकान मालिक',
    relatedArticleId: 'legal-2',
    title: 'Security Deposit Refund Demand Notice',
    titleHi: 'सिक्योरिटी डिपॉज़िट वापसी हेतु औपचारिक नोटिस',
    summary: 'Formal written notice requesting timely return of your rental security deposit with itemized deductions.',
    summaryHi: 'किराए की समाप्ति के बाद सिक्योरिटी डिपॉज़िट वापस पाने के लिए स्पष्ट लिखित नोटिस।',
    fields: [
      { key: 'tenantName', label: 'Your Name', labelHi: 'आपका नाम', placeholder: 'Aarav Sharma', defaultValue: '[Your Name]' },
      { key: 'landlordName', label: 'Landlord Name', labelHi: 'मकान मालिक का नाम', placeholder: 'Mr. Verma', defaultValue: '[Landlord Name]' },
      { key: 'propertyAddress', label: 'Rented Address', labelHi: 'किराए का पता', placeholder: 'Flat 204, Shankar Nagar, Raipur', defaultValue: '[Rented Property Address]' },
      { key: 'depositAmount', label: 'Deposit Amount (₹)', labelHi: 'जमा राशि (₹)', placeholder: '30,000', defaultValue: '30,000' },
      { key: 'moveOutDate', label: 'Move-Out Date', labelHi: 'मकान खाली करने की तिथि', placeholder: '10 Nov 2026', defaultValue: '[Move-Out Date]' },
    ],
    renderBody: (v) => `Subject: Formal Request for Refund of Security Deposit — ${v.propertyAddress}

Dear ${v.landlordName},

I vacated the rented premises at ${v.propertyAddress} on ${v.moveOutDate} and handed over all keys after completing the final walkthrough inspection. No unpaid rent or utility dues remain pending.

As per our rental agreement, I kindly request the full refund of my refundable security deposit of ₹${v.depositAmount} within 7 working days via bank transfer/UPI. If any deduction is proposed for repairs beyond normal wear and tear, please share an itemized bill and photographic proof prior to settlement.

Please confirm the transfer date in writing.

Sincerely,
${v.tenantName}`,
    renderBodyHi: (v) => `विषय: सिक्योरिटी डिपॉज़िट (₹${v.depositAmount}) की वापसी हेतु औपचारिक अनुरोध — ${v.propertyAddress}

प्रिय ${v.landlordName},

मैंने ${v.propertyAddress} स्थित किराए का आवास दिनांक ${v.moveOutDate} को खाली कर दिया है और सभी चाबियाँ अंतिम निरीक्षण के बाद सौंप दी हैं। किराया तथा बिजली-पानी के सभी बिल चुकता हैं।

हमारे किराया अनुबंध के अनुसार, कृपया मेरी ₹${v.depositAmount} की सिक्योरिटी डिपॉज़िट राशि 7 कार्यदिवसों के भीतर मेरे बैंक खाते/UPI में वापस करें। यदि सामान्य टूट-फूट से अलग किसी मरम्मत के लिए कटौती की जा रही है, तो कृपया पक्का बिल व फोटो प्रमाण साझा करें।

कृपया भुगतान की तिथि की लिखित पुष्टि करें।

भवदीय,
${v.tenantName}`,
  },
  {
    id: 'upi-fraud-bank-dispute',
    categoryLabel: 'Cyber & Finance · Fraud Freeze',
    categoryLabelHi: 'साइबर व वित्त · UPI धोखाधड़ी',
    relatedArticleId: 'cyber-2',
    title: 'Unauthorized UPI / Card Fraud Bank Dispute Letter',
    titleHi: 'अनाधिकृत UPI / कार्ड धोखाधड़ी बैंक शिकायत पत्र',
    summary: 'Immediate written escalation citing 1930 cyber complaint and RBI zero-liability reporting timeline.',
    summaryHi: '1930 हेल्पलाइन और RBI समय-सीमा के साथ बैंक में तुरंत राशि फ्रीज़ कराने का पत्र।',
    fields: [
      { key: 'accountHolder', label: 'Account Holder Name', labelHi: 'खाताधारक का नाम', placeholder: 'Priya Patel', defaultValue: '[Your Name]' },
      { key: 'bankName', label: 'Bank & Branch', labelHi: 'बैंक व शाखा', placeholder: 'SBI Civil Lines, Raipur', defaultValue: '[Bank & Branch Name]' },
      { key: 'accountLast4', label: 'Account / Card Last 4 Digits', labelHi: 'खाता/कार्ड के अंतिम 4 अंक', placeholder: '4821', defaultValue: 'XXXX' },
      { key: 'amount', label: 'Disputed Amount (₹)', labelHi: 'धोखाधड़ी राशि (₹)', placeholder: '14,500', defaultValue: '[Amount]' },
      { key: 'utrNumber', label: 'UTR / Transaction ID', labelHi: 'UTR / ट्रांज़ैक्शन ID', placeholder: '431209876543', defaultValue: '[Transaction ID]' },
    ],
    renderBody: (v) => `Subject: URGENT — Unauthorized Transaction Dispute & Lien Request (A/c ending ${v.accountLast4})

To The Branch Manager / Nodal Fraud Officer,
${v.bankName}

Dear Sir/Madam,

I am writing to report an unauthorized transaction of ₹${v.amount} debited from my account/card ending in ${v.accountLast4}. I did not authorize this transfer.

Transaction Reference / UTR: ${v.utrNumber}
Cybercrime Helpline Reported: 1930 / cybercrime.gov.in

Under RBI guidelines on limiting customer liability in unauthorized electronic banking transactions, I am reporting this within the immediate reporting window. Please temporarily block the affected UPI/card channel, raise a chargeback/lien mark with the beneficiary bank, and provide a written complaint acknowledgement number.

Thank you,
${v.accountHolder}`,
    renderBodyHi: (v) => `विषय: अति आवश्यक — अनाधिकृत ट्रांज़ैक्शन विवाद एवं राशि होल्ड करने का अनुरोध (खाता अंत: ${v.accountLast4})

सेवा में,
शाखा प्रबंधक / नोडल फ्रॉड अधिकारी,
${v.bankName}

महोदय/महोदया,

मेरे खाता/कार्ड संख्या (अंतिम अंक ${v.accountLast4}) से ₹${v.amount} की अनाधिकृत निकासी हुई है, जिसकी अनुमति मैंने नहीं दी थी।

ट्रांज़ैक्शन / UTR संख्या: ${v.utrNumber}
राष्ट्रीय साइबर हेल्पलाइन रिपोर्ट: 1930 / cybercrime.gov.in

RBI के दिशानिर्देशों के अंतर्गत मैं तय समय-सीमा में यह शिकायत दर्ज करा रहा/रही हूँ। कृपया संबंधित UPI/कार्ड को तुरंत अस्थायी रूप से ब्लॉक करें, प्राप्तकर्ता बैंक को लियन (Lien/Freeze) अनुरोध भेजें और मुझे लिखित शिकायत संख्या प्रदान करें।

धन्यवाद,
${v.accountHolder}`,
  },
  {
    id: 'lost-id-police-summary',
    categoryLabel: 'Paperwork & Travel · Lost IDs',
    categoryLabelHi: 'दस्तावेज़ व यात्रा · खोया पहचान पत्र',
    relatedArticleId: 'paperwork-5',
    title: 'Lost Passport / ID Card Police Report Summary',
    titleHi: 'खोए पासपोर्ट / पहचान पत्र की पुलिस रिपोर्ट सारांश',
    summary: 'Structured lost-document statement for local police station / online lost-article portal.',
    summaryHi: 'नजदीकी पुलिस थाने या ऑनलाइन गुमशुदगी पोर्टल के लिए स्पष्ट दस्तावेज़ विवरण।',
    fields: [
      { key: 'fullName', label: 'Full Name', labelHi: 'पूरा नाम', placeholder: 'Rohan Sahu', defaultValue: '[Full Name]' },
      { key: 'documentType', label: 'Lost Document(s)', labelHi: 'खोया हुआ दस्तावेज़', placeholder: 'Indian Passport & Driving License', defaultValue: 'Passport / Driving License / Aadhaar' },
      { key: 'docNumber', label: 'Document Number (if known)', labelHi: 'दस्तावेज़ नंबर (यदि ज्ञात हो)', placeholder: 'Z4829103', defaultValue: '[Document Number]' },
      { key: 'placeLost', label: 'Location & Date Lost', labelHi: 'खोने का स्थान व तिथि', placeholder: 'Raipur Railway Station, 12 Nov 2026', defaultValue: '[Location & Date]' },
    ],
    renderBody: (v) => `Subject: Loss Report Application for Misplaced Identity Document(s)

To The Station House Officer (SHO),

I, ${v.fullName}, wish to report the loss of my ${v.documentType} (Reference No: ${v.docNumber}), which was misplaced/lost near ${v.placeLost}. Despite a thorough search, the document(s) could not be traced.

I request that a Lost Article Report / Non-Cognizable Entry be issued so I can apply for official duplicate/re-issue copies and prevent any misuse.

Applicant: ${v.fullName}`,
    renderBodyHi: (v) => `विषय: खोए हुए पहचान दस्तावेज़ की गुमशुदगी रिपोर्ट दर्ज करने हेतु आवेदन

सेवा में,
थाना प्रभारी महोदय,

मैं ${v.fullName}, यह सूचित करना चाहता/चाहती हूँ कि मेरा ${v.documentType} (दस्तावेज़ संख्या: ${v.docNumber}) दिनांक व स्थान ${v.placeLost} के आसपास खो गया है। काफी खोजबीन के बाद भी यह नहीं मिला है।

कृपया इस संबंध में गुमशुदगी प्रमाण-पत्र (Lost Article Report) जारी करने की कृपा करें ताकि मैं नया/डुप्लीकेट दस्तावेज़ बनवा सकूँ और किसी दुरुपयोग से बच सकूँ।

आवेदक: ${v.fullName}`,
  },
  {
    id: 'salary-counter-offer',
    categoryLabel: 'Career · Negotiation',
    categoryLabelHi: 'करियर · वेतन बातचीत',
    relatedArticleId: 'career-1',
    title: 'Salary Counter-Offer & Joining Timeline Email',
    titleHi: 'वेतन काउंटर-ऑफ़र व जॉइनिंग तिथि ईमेल',
    summary: 'Collaborative, data-backed email to negotiate fixed pay or joining bonus without burning goodwill.',
    summaryHi: 'अच्छे संबंध बनाए रखते हुए वेतन या जॉइनिंग बोनस बढ़ाने का पेशेवर ईमेल।',
    fields: [
      { key: 'candidateName', label: 'Your Name', labelHi: 'आपका नाम', placeholder: 'Ananya Verma', defaultValue: '[Your Name]' },
      { key: 'recruiterName', label: 'Hiring Manager / HR', labelHi: 'HR / मैनेजर का नाम', placeholder: 'Neha', defaultValue: '[Hiring Manager Name]' },
      { key: 'roleTitle', label: 'Role Title', labelHi: 'पद का नाम', placeholder: 'Senior Product Analyst', defaultValue: '[Role Title]' },
      { key: 'targetComp', label: 'Target Compensation', labelHi: 'अपेक्षित वेतन (CTC)', placeholder: '₹18,50,000', defaultValue: '[Target Compensation]' },
    ],
    renderBody: (v) => `Subject: Offer Discussion — ${v.roleTitle} (${v.candidateName})

Hi ${v.recruiterName},

Thank you for extending the offer for the ${v.roleTitle} role—I am genuinely excited about the team and the problems ahead.

Before signing, I wanted to discuss the base compensation. Based on the scope of responsibilities and market benchmarks for similar experience, would there be flexibility to bring the fixed package closer to ${v.targetComp} (or bridge part of the gap with a joining bonus)?

Once aligned on this, I am ready to sign promptly and confirm my start date. Let me know a good time for a quick call.

Best regards,
${v.candidateName}`,
    renderBodyHi: (v) => `विषय: जॉब ऑफ़र चर्चा — ${v.roleTitle} (${v.candidateName})

नमस्ते ${v.recruiterName},

${v.roleTitle} पद के लिए ऑफ़र भेजने हेतु धन्यवाद — मैं आपकी टीम के साथ काम करने को लेकर बहुत उत्साहित हूँ।

हस्ताक्षर करने से पहले, मैं फिक्स्ड वेतन पर एक संक्षिप्त चर्चा करना चाहता/चाहती हूँ। भूमिका की जिम्मेदारियों और मेरे अनुभव के आधार पर, क्या फिक्स्ड पैकेज को ${v.targetComp} के करीब लाना (या जॉइनिंग बोनस जोड़ना) संभव होगा?

इस पर सहमति बनते ही मैं तुरंत ऑफ़र स्वीकार करने के लिए तैयार हूँ। कृपया बताएं कि छोटी कॉल के लिए कौन-सा समय उपयुक्त रहेगा।

सादर,
${v.candidateName}`,
  },
];
