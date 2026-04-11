/* eslint-disable */
import { useState, useEffect, useRef } from "react";

// ─── MULTILANGUAGE STRINGS ─────────────────────────────────────────────────
const LANG = {
  EN: {
    tagline: "Your Rights. Automated.",
    sub: "File a labour complaint in minutes. It goes to HR first — if unresolved in 10 days, it automatically escalates to government authorities.",
    fileBtn: "📝 File a Complaint",
    trackBtn: "Track Existing Case →",
    howItWorks: "How it works",
    youFile: "You file complaint",
    hrGets: "HR gets 10 days",
    govtEsc: "Govt escalation",
    resolution: "Resolution",
    commonViolations: "Common violations",
    navHome: "Home", navFile: "File Complaint", navTrack: "Track Case",
    step1: "Your situation", step2: "Wage details", step3: "Submit",
    describeTitle: "Describe your problem",
    tapToSpeak: "Tap to speak your grievance in any language",
    listening: "Listening… speak your grievance",
    orType: "Or type your complaint",
    descPlaceholder: "Describe what happened — e.g., My employer deducted ₹3,000 from my salary without reason…",
    uploadEvidence: "Upload payslip, message, or screenshot as evidence",
    violationType: "Violation type",
    filingOptions: "Filing options",
    fileAnon: "File anonymously", fileAnonSub: "Your name will not appear in the complaint",
    alertNgo: "Alert NGO / union", alertNgoSub: "Notify relevant labour organisations about this case",
    joinCollective: "Join collective complaint", joinCollectiveSub: "If 3+ workers report same employer, merge into stronger group complaint",
    continue: "Continue →",
    yourDetails: "Your details",
    yourName: "Your name", phone: "Phone / WhatsApp",
    state: "State", employer: "Employer name",
    wageCalc: "⚡ Wage theft calculator",
    hoursWorked: "Hours worked", payReceived: "Pay received (₹)",
    jobType: "Job type", period: "Month / period",
    minWageDaily: "Minimum wage (daily)", amtOwed: "Amount legally owed",
    youReceived: "You received", wagesStolen: "🚨 Wages stolen",
    noneDetected: "None detected", selectState: "Select state",
    back: "← Back", submitComplaint: "🚀 Submit Complaint",
    reviewSubmit: "Review & submit", violation: "Violation", worker: "Worker",
    empName: "Employer", stateLabel: "State", wagesStolenLabel: "Wages stolen",
    complaintSummary: "Complaint summary", routeDest: "Routing destination",
    filed: "Complaint Filed", caseId: "Case ID",
    successMsg: "Your complaint has been submitted to the HR department.",
    trackCase: "Track This Case →", fileAnother: "File Another",
    trackTitle: "Track Your Case", trackSub: "Enter your case ID or phone number",
    caseLookup: "Case ID (e.g. WV-2025-1001) or phone", track: "Track",
    notFound: "No case found. Check the ID or phone number.",
    timeline: "Timeline",
  },
  HI: {
    tagline: "आपके अधिकार। स्वचालित।",
    sub: "मिनटों में श्रम शिकायत दर्ज करें। यह पहले HR के पास जाती है — 10 दिनों में हल न हो तो सरकारी अधिकारियों को भेजा जाता है।",
    fileBtn: "📝 शिकायत दर्ज करें",
    trackBtn: "मौजूदा केस ट्रैक करें →",
    howItWorks: "यह कैसे काम करता है",
    youFile: "आप शिकायत दर्ज करें", hrGets: "HR को 10 दिन", govtEsc: "सरकारी कार्रवाई", resolution: "समाधान",
    commonViolations: "सामान्य उल्लंघन",
    navHome: "होम", navFile: "शिकायत दर्ज करें", navTrack: "केस ट्रैक करें",
    step1: "आपकी स्थिति", step2: "वेतन विवरण", step3: "जमा करें",
    describeTitle: "अपनी समस्या बताएं",
    tapToSpeak: "किसी भी भाषा में बोलें",
    listening: "सुन रहे हैं… बोलें",
    orType: "या यहाँ लिखें",
    descPlaceholder: "क्या हुआ बताएं — जैसे, मेरे नियोक्ता ने बिना कारण ₹3,000 काटे…",
    uploadEvidence: "पेस्लिप, संदेश या स्क्रीनशॉट अपलोड करें",
    violationType: "उल्लंघन का प्रकार",
    filingOptions: "दाखिल करने के विकल्प",
    fileAnon: "गुमनाम रूप से दर्ज करें", fileAnonSub: "आपका नाम शिकायत में नहीं दिखेगा",
    alertNgo: "NGO / यूनियन को सूचित करें", alertNgoSub: "संबंधित श्रम संगठनों को सूचना दें",
    joinCollective: "सामूहिक शिकायत में शामिल हों", joinCollectiveSub: "अगर 3+ कर्मचारी एक ही नियोक्ता की रिपोर्ट करते हैं",
    continue: "आगे जारी रखें →",
    yourDetails: "आपका विवरण",
    yourName: "आपका नाम", phone: "फोन / WhatsApp",
    state: "राज्य", employer: "नियोक्ता का नाम",
    wageCalc: "⚡ वेतन चोरी कैलकुलेटर",
    hoursWorked: "काम किए गए घंटे", payReceived: "प्राप्त वेतन (₹)",
    jobType: "काम का प्रकार", period: "महीना / अवधि",
    minWageDaily: "न्यूनतम वेतन (दैनिक)", amtOwed: "कानूनी रूप से देय राशि",
    youReceived: "आपको मिला", wagesStolen: "🚨 चुराया गया वेतन",
    noneDetected: "कोई चोरी नहीं पाई गई", selectState: "राज्य चुनें",
    back: "← वापस", submitComplaint: "🚀 शिकायत जमा करें",
    reviewSubmit: "समीक्षा करें और जमा करें", violation: "उल्लंघन", worker: "कर्मचारी",
    empName: "नियोक्ता", stateLabel: "राज्य", wagesStolenLabel: "चुराया गया वेतन",
    complaintSummary: "शिकायत सारांश", routeDest: "रूटिंग गंतव्य",
    filed: "शिकायत दर्ज की गई", caseId: "केस आईडी",
    successMsg: "आपकी शिकायत HR विभाग को भेज दी गई है।",
    trackCase: "इस केस को ट्रैक करें →", fileAnother: "और दर्ज करें",
    trackTitle: "अपना केस ट्रैक करें", trackSub: "केस आईडी या फोन नंबर दर्ज करें",
    caseLookup: "केस आईडी (जैसे WV-2025-1001) या फोन", track: "ट्रैक करें",
    notFound: "कोई केस नहीं मिला। आईडी या फोन नंबर जाँचें।",
    timeline: "टाइमलाइन",
  },
  ML: {
    tagline: "നിങ്ങളുടെ അവകാശങ്ങൾ. ഓട്ടോമേറ്റഡ്.",
    sub: "മിനിറ്റുകൾക്കുള്ളിൽ തൊഴിൽ പരാതി നൽകുക. ആദ്യം HR-ലേക്ക് — 10 ദിവസത്തിനുള്ളിൽ പരിഹരിക്കപ്പെടാതിരുന്നാൽ സർക്കാർ അധികാരികൾക്ക് കൈമാറുന്നു.",
    fileBtn: "📝 പരാതി നൽകുക",
    trackBtn: "കേസ് ട്രാക്ക് ചെയ്യുക →",
    howItWorks: "ഇത് എങ്ങനെ പ്രവർത്തിക്കുന്നു",
    youFile: "നിങ്ങൾ പരാതി നൽകുന്നു", hrGets: "HR-ന് 10 ദിവസം", govtEsc: "സർക്കാർ ഇടപെടൽ", resolution: "പരിഹാരം",
    commonViolations: "സാധാരണ ലംഘനങ്ങൾ",
    navHome: "ഹോം", navFile: "പരാതി നൽകുക", navTrack: "കേസ് ട്രാക്ക്",
    step1: "നിങ്ങളുടെ സ്ഥിതി", step2: "വേതന വിവരങ്ങൾ", step3: "സമർപ്പിക്കുക",
    describeTitle: "നിങ്ങളുടെ പ്രശ്നം വിവരിക്കുക",
    tapToSpeak: "ഏത് ഭാഷയിലും സംസാരിക്കുക",
    listening: "ശ്രദ്ധിക്കുന്നു… സംസാരിക്കൂ",
    orType: "അല്ലെങ്കിൽ ടൈപ്പ് ചെയ്യൂ",
    descPlaceholder: "എന്ത് സംഭവിച്ചു — ഉദാ., എൻ്റെ തൊഴിലുടമ ₹3,000 കിഴിച്ചു…",
    uploadEvidence: "പേ സ്ലിപ്, സന്ദേശം അല്ലെങ്കിൽ സ്ക്രീൻഷോട്ട് അപ്‍ലോഡ് ചെയ്യൂ",
    violationType: "ലംഘന തരം",
    filingOptions: "ഫയലിംഗ് ഓപ്ഷനുകൾ",
    fileAnon: "അജ്ഞാതമായി ഫയൽ ചെയ്യുക", fileAnonSub: "നിങ്ങളുടെ പേര് പരാതിയിൽ കാണിക്കില്ല",
    alertNgo: "NGO / യൂണിയൻ അറിയിക്കുക", alertNgoSub: "ബന്ധപ്പെട്ട തൊഴിൽ സംഘടനകളെ അറിയിക്കൂ",
    joinCollective: "കൂട്ടായ പരാതിയിൽ ചേരുക", joinCollectiveSub: "3+ തൊഴിലാളികൾ ഒരേ തൊഴിലുടമയെ റിപ്പോർട്ട് ചെയ്‌താൽ",
    continue: "തുടരുക →",
    yourDetails: "നിങ്ങളുടെ വിവരങ്ങൾ",
    yourName: "നിങ്ങളുടെ പേര്", phone: "ഫോൺ / WhatsApp",
    state: "സംസ്ഥാനം", employer: "തൊഴിലുടമയുടെ പേര്",
    wageCalc: "⚡ വേതന മോഷണ കാൽക്കുലേറ്റർ",
    hoursWorked: "ജോലി ചെയ്ത മണിക്കൂർ", payReceived: "ലഭിച്ച ശമ്പളം (₹)",
    jobType: "ജോലി തരം", period: "മാസം / കാലയളവ്",
    minWageDaily: "മിനിമം കൂലി (ദൈനം)", amtOwed: "നിയമപരമായി കൊടുക്കേണ്ട തുക",
    youReceived: "നിങ്ങൾ ലഭിച്ചത്", wagesStolen: "🚨 മോഷ്ടിക്കപ്പെട്ട കൂലി",
    noneDetected: "ഒന്നും കണ്ടെത്തിയില്ല", selectState: "സംസ്ഥാനം തിരഞ്ഞെടുക്കൂ",
    back: "← തിരികെ", submitComplaint: "🚀 പരാതി സമർപ്പിക്കുക",
    reviewSubmit: "അവലോകനം ചെയ്ത് സമർപ്പിക്കുക", violation: "ലംഘനം", worker: "തൊഴിലാളി",
    empName: "തൊഴിലുടമ", stateLabel: "സംസ്ഥാനം", wagesStolenLabel: "മോഷ്ടിക്കപ്പെട്ട കൂലി",
    complaintSummary: "പരാതി സംഗ്രഹം", routeDest: "റൂട്ടിംഗ് ലക്ഷ്യം",
    filed: "പരാതി ഫയൽ ചെയ്തു", caseId: "കേസ് ഐഡി",
    successMsg: "നിങ്ങളുടെ പരാതി HR വകുപ്പിലേക്ക് സമർപ്പിച്ചു.",
    trackCase: "ഈ കേസ് ട്രാക്ക് ചെയ്യൂ →", fileAnother: "മറ്റൊന്ന് ഫയൽ ചെയ്യൂ",
    trackTitle: "നിങ്ങളുടെ കേസ് ട്രാക്ക് ചെയ്യൂ", trackSub: "കേസ് ഐഡി അല്ലെങ്കിൽ ഫോൺ നമ്പർ നൽകൂ",
    caseLookup: "കേസ് ഐഡി (ഉദാ. WV-2025-1001) അല്ലെങ്കിൽ ഫോൺ", track: "ട്രാക്ക്",
    notFound: "കേസ് കണ്ടെത്തിയില്ല. ഐഡി അല്ലെങ്കിൽ ഫോൺ നമ്പർ പരിശോധിക്കൂ.",
    timeline: "ടൈംലൈൻ",
  },
  TA: {
    tagline: "உங்கள் உரிமைகள். தானியக்கமாக்கப்பட்டவை.",
    sub: "நிமிடங்களில் தொழிலாளர் புகார் தாக்கல் செய்யுங்கள். முதலில் HR-க்கு — 10 நாட்களில் தீர்க்கப்படாவிட்டால் அரசு அதிகாரிகளிடம் அனுப்பப்படும்.",
    fileBtn: "📝 புகார் தாக்கல் செய்",
    trackBtn: "தற்போதைய வழக்கை கண்காணி →",
    howItWorks: "இது எப்படி செயல்படுகிறது",
    youFile: "நீங்கள் புகார் செய்கிறீர்கள்", hrGets: "HR-க்கு 10 நாட்கள்", govtEsc: "அரசு நடவடிக்கை", resolution: "தீர்வு",
    commonViolations: "பொதுவான மீறல்கள்",
    navHome: "முகப்பு", navFile: "புகார் தாக்கல்", navTrack: "வழக்கை கண்காணி",
    step1: "உங்கள் நிலை", step2: "ஊதிய விவரங்கள்", step3: "சமர்ப்பி",
    describeTitle: "உங்கள் பிரச்சனையை விவரிக்கவும்",
    tapToSpeak: "எந்த மொழியிலும் பேசுங்கள்",
    listening: "கேட்கிறோம்… பேசுங்கள்",
    orType: "அல்லது இங்கே தட்டச்சு செய்யுங்கள்",
    descPlaceholder: "என்ன நடந்தது — எ.கா., என் முதலாளி ₹3,000 கழித்தார்…",
    uploadEvidence: "சம்பள சீட்டு, செய்தி அல்லது ஸ்கிரீன்ஷாட் பதிவேற்றவும்",
    violationType: "மீறல் வகை",
    filingOptions: "தாக்கல் விருப்பங்கள்",
    fileAnon: "அனாமதேயமாக தாக்கல் செய்", fileAnonSub: "உங்கள் பெயர் புகாரில் தெரியாது",
    alertNgo: "NGO / தொழிற்சங்கம் அறிவி", alertNgoSub: "தொடர்புடைய தொழிலாளர் அமைப்புகளை அறிவிக்கவும்",
    joinCollective: "கூட்டுப் புகாரில் சேர", joinCollectiveSub: "3+ தொழிலாளர்கள் ஒரே முதலாளியை புகார் செய்தால்",
    continue: "தொடர →",
    yourDetails: "உங்கள் விவரங்கள்",
    yourName: "உங்கள் பெயர்", phone: "தொலைபேசி / WhatsApp",
    state: "மாநிலம்", employer: "முதலாளி பெயர்",
    wageCalc: "⚡ ஊதிய திருட்டு கணக்கீடு",
    hoursWorked: "வேலை செய்த மணி நேரம்", payReceived: "பெற்ற ஊதியம் (₹)",
    jobType: "வேலை வகை", period: "மாதம் / காலம்",
    minWageDaily: "குறைந்தபட்ச ஊதியம் (தினசரி)", amtOwed: "சட்டப்படி செலுத்தவேண்டிய தொகை",
    youReceived: "நீங்கள் பெற்றது", wagesStolen: "🚨 திருடப்பட்ட ஊதியம்",
    noneDetected: "திருட்டு கண்டறியப்படவில்லை", selectState: "மாநிலம் தேர்ந்தெடு",
    back: "← திரும்பு", submitComplaint: "🚀 புகார் சமர்ப்பி",
    reviewSubmit: "மதிப்பாய்வு மற்றும் சமர்ப்பி", violation: "மீறல்", worker: "தொழிலாளர்",
    empName: "முதலாளி", stateLabel: "மாநிலம்", wagesStolenLabel: "திருடப்பட்ட ஊதியம்",
    complaintSummary: "புகார் சுருக்கம்", routeDest: "திசைவு இலக்கு",
    filed: "புகார் தாக்கல் ஆனது", caseId: "வழக்கு ID",
    successMsg: "உங்கள் புகார் HR துறைக்கு அனுப்பப்பட்டது.",
    trackCase: "இந்த வழக்கை கண்காணி →", fileAnother: "மற்றொன்று தாக்கல் செய்",
    trackTitle: "உங்கள் வழக்கை கண்காணிக்கவும்", trackSub: "வழக்கு ID அல்லது தொலைபேசி எண் உள்ளிடவும்",
    caseLookup: "வழக்கு ID (எ.கா. WV-2025-1001) அல்லது தொலைபேசி", track: "கண்காணி",
    notFound: "வழக்கு கிடைக்கவில்லை. ID அல்லது தொலைபேசி எண்ணை சரிபாருங்கள்.",
    timeline: "காலக்கோடு",
  },
};

const LANG_OPTIONS = [
  { code: "EN", label: "EN" },
  { code: "HI", label: "हिंदी" },
  { code: "ML", label: "മലയാളം" },
  { code: "TA", label: "தமிழ்" },
];

// ─── MOCK DATA ─────────────────────────────────────────────────────────────
const INITIAL_COMPLAINTS = [
  { id:"WV-2025-1001", workerName:"Rajan Kumar", phone:"+91 98765 43210", employer:"Zomato", state:"kerala", violation:"Gig Platform Abuse", description:"Suddenly deactivated my account without any reason after 2 years of service. No written notice given.", filedAt: new Date(Date.now()-12*24*60*60*1000), status:"escalated", hrNotes:"", govNotes:"", wagesStolen:0, anon:false },
  { id:"WV-2025-1002", workerName:"Priya Menon", phone:"+91 87654 32109", employer:"Amazon", state:"karnataka", violation:"Wage Theft", description:"Employer deducted ₹4,200 from salary for last 3 months without any explanation. Payslips not provided.", filedAt: new Date(Date.now()-5*24*60*60*1000), status:"hr_review", hrNotes:"", govNotes:"", wagesStolen:12600, anon:false },
  { id:"WV-2025-1003", workerName:"Anonymous", phone:"", employer:"Local Construction Site", state:"tamilnadu", violation:"Unsafe Conditions", description:"No safety gear provided. A colleague was injured last week and employer refused medical reimbursement.", filedAt: new Date(Date.now()-8*24*60*60*1000), status:"hr_review", hrNotes:"Contacted employer for response. Awaiting reply.", govNotes:"", wagesStolen:0, anon:true },
  { id:"WV-2025-1004", workerName:"Mohammed Irfan", phone:"+91 76543 21098", employer:"Swiggy", state:"delhi", violation:"Gig Platform Abuse", description:"Rating manipulation — my rating was dropped from 4.8 to 3.1 without any customer complaints shown.", filedAt: new Date(Date.now()-15*24*60*60*1000), status:"resolved", hrNotes:"Employer contacted. Platform reviewed rating logs.", govNotes:"Rating restored. Platform issued warning.", wagesStolen:0, anon:false },
];

const N8N_WEBHOOK = "https://aaronanu.app.n8n.cloud/webhook/abc0bf07-a105-4b2c-aa38-433e11de3383";
async function notifyWebhook(payload) {
  try { await fetch(N8N_WEBHOOK,{ method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(payload) }); } catch(e){}
}

const VIOLATION_TYPES = [
  { id:"wage", icon:"💰", label:"Wage Theft", sub:"Unpaid / deducted" },
  { id:"safety", icon:"⛑️", label:"Unsafe Conditions", sub:"No gear, injury denied" },
  { id:"termination", icon:"📄", label:"Wrongful Termination", sub:"No notice, no severance" },
  { id:"gig", icon:"🛵", label:"Gig Platform Abuse", sub:"Deactivation, clawbacks" },
  { id:"pf", icon:"🏦", label:"PF / ESI Violation", sub:"PF not deposited" },
  { id:"harassment", icon:"🚫", label:"Harassment", sub:"Workplace, caste, forced OT" },
];

const ROUTE_MAP = {
  "Wage Theft":"Shram Suvidha Portal → Kerala Labour Department → Code on Wages §3",
  "Gig Platform Abuse":"DPIIT → Ministry of Labour → Platform Work Code",
  "PF / ESI Violation":"EPFO Regional Office → ESI Corporation → PF Act §6",
  "Unsafe Conditions":"State Labour Inspectorate → OSH Code §3",
  "Wrongful Termination":"Labour Court → Industrial Disputes Act §25F",
  "Harassment":"POSH Committee → State Women Commission",
};

const STATES = [
  { value:"kerala", label:"Kerala" },{ value:"karnataka", label:"Karnataka" },
  { value:"maharashtra", label:"Maharashtra" },{ value:"tamilnadu", label:"Tamil Nadu" },
  { value:"delhi", label:"Delhi" },{ value:"telangana", label:"Telangana" },
  { value:"rajasthan", label:"Rajasthan" },{ value:"gujarat", label:"Gujarat" },
  { value:"westbengal", label:"West Bengal" },{ value:"punjab", label:"Punjab" },
];

const MIN_WAGES = { kerala:700, karnataka:564, maharashtra:601, tamilnadu:561, delhi:746, telangana:650, rajasthan:521, gujarat:540, westbengal:510, punjab:580 };

function getDaysAgo(date) { return Math.floor((Date.now()-new Date(date).getTime())/(1000*60*60*24)); }
function getStatusInfo(c) {
  const d = getDaysAgo(c.filedAt);
  if(c.status==="resolved") return { label:"Resolved", color:"#22c55e", bg:"rgba(34,197,94,0.12)" };
  if(c.status==="escalated") return { label:"Escalated to Govt", color:"#f59e0b", bg:"rgba(245,158,11,0.12)" };
  if(d>=10) return { label:"Pending Escalation", color:"#ef4444", bg:"rgba(239,68,68,0.12)" };
  return { label:`HR Review (Day ${d}/10)`, color:"#60a5fa", bg:"rgba(96,165,250,0.12)" };
}

// ─── SHARED CSS ────────────────────────────────────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;600;700;800&family=Barlow:wght@400;500;600&display=swap');
  :root{--bg:#0a0a0a;--bg2:#141414;--bg3:#1c1c1c;--bg4:#222;--border:rgba(255,255,255,0.07);--border2:rgba(255,255,255,0.13);--orange:#FF6B00;--orange-dim:rgba(255,107,0,0.10);--text:#f0ede8;--text2:#9e9a94;--text3:#5a5752;--green:#22c55e;--red:#ef4444;--red-dim:rgba(239,68,68,0.12);--blue:#60a5fa;--amber:#f59e0b;--r:10px;}
  *{box-sizing:border-box;margin:0;padding:0;}
  body{font-family:'Barlow',sans-serif;background:var(--bg);color:var(--text);min-height:100vh;font-size:15px;}
  ::-webkit-scrollbar{width:4px;}::-webkit-scrollbar-track{background:var(--bg2);}::-webkit-scrollbar-thumb{background:var(--bg3);border-radius:2px;}
  .app{min-height:100vh;}

  /* ROLE SELECTOR */
  .role-screen{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;background:radial-gradient(ellipse at 50% 0%,rgba(255,107,0,0.08) 0%,transparent 60%);}
  .role-logo{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:32px;color:var(--orange);letter-spacing:0.02em;margin-bottom:8px;}
  .role-logo span{color:var(--text);font-weight:400;}
  .role-subtitle{color:var(--text2);font-size:14px;margin-bottom:48px;text-align:center;}
  .role-title{font-family:'Barlow Condensed',sans-serif;font-size:18px;font-weight:600;color:var(--text3);letter-spacing:0.1em;text-transform:uppercase;margin-bottom:20px;}
  .role-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:16px;max-width:920px;width:100%;}
  .role-card{background:var(--bg2);border:1px solid var(--border);border-radius:14px;padding:28px 24px;cursor:pointer;transition:all 0.2s;text-align:center;}
  .role-card:hover{border-color:var(--border2);transform:translateY(-3px);box-shadow:0 12px 40px rgba(0,0,0,0.4);}
  .role-card.worker:hover{border-color:rgba(255,107,0,0.5);}
  .role-card.hr:hover{border-color:rgba(96,165,250,0.5);}
  .role-card.gov:hover{border-color:rgba(34,197,94,0.5);}
  .role-card.business:hover{border-color:rgba(167,139,250,0.5);}
  .role-icon{font-size:36px;margin-bottom:14px;}
  .role-name{font-family:'Barlow Condensed',sans-serif;font-weight:700;font-size:20px;margin-bottom:6px;letter-spacing:0.02em;}
  .role-card.worker .role-name{color:var(--orange);}
  .role-card.hr .role-name{color:var(--blue);}
  .role-card.gov .role-name{color:var(--green);}
  .role-card.business .role-name{color:#a78bfa;}
  .role-desc{font-size:12px;color:var(--text2);line-height:1.6;}
  .business-badge{display:inline-block;font-size:10px;font-weight:700;padding:3px 8px;background:rgba(167,139,250,0.15);color:#a78bfa;border:0.5px solid rgba(167,139,250,0.4);border-radius:10px;margin-top:8px;letter-spacing:0.06em;}

  /* TOP NAV */
  nav{display:flex;align-items:center;justify-content:space-between;padding:14px 24px;border-bottom:0.5px solid var(--border);position:sticky;top:0;background:rgba(10,10,10,0.95);backdrop-filter:blur(12px);z-index:100;}
  .nav-left{display:flex;align-items:center;gap:20px;}
  .logo{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:20px;color:var(--orange);letter-spacing:0.02em;cursor:pointer;}
  .logo span{color:var(--text);font-weight:400;}
  .role-badge{font-size:11px;font-weight:600;padding:3px 10px;border-radius:20px;letter-spacing:0.06em;text-transform:uppercase;}
  .badge-worker{background:rgba(255,107,0,0.15);color:var(--orange);}
  .badge-hr{background:rgba(96,165,250,0.15);color:var(--blue);}
  .badge-gov{background:rgba(34,197,94,0.15);color:var(--green);}
  .nav-links{display:flex;gap:4px;}
  .nav-btn{background:none;border:none;color:var(--text2);font-family:'Barlow',sans-serif;font-size:13px;padding:6px 12px;border-radius:6px;cursor:pointer;transition:all 0.15s;}
  .nav-btn:hover{color:var(--text);background:rgba(255,255,255,0.06);}
  .nav-btn.active{color:var(--orange);background:var(--orange-dim);}
  .nav-btn.active-blue{color:var(--blue);background:rgba(96,165,250,0.1);}
  .nav-btn.active-green{color:var(--green);background:rgba(34,197,94,0.1);}
  .nav-right{display:flex;align-items:center;gap:10px;}
  .switch-btn{background:none;border:1px solid var(--border2);color:var(--text2);font-family:'Barlow',sans-serif;font-size:12px;padding:5px 12px;border-radius:6px;cursor:pointer;transition:all 0.15s;}
  .switch-btn:hover{color:var(--text);border-color:var(--text3);}

  /* LANG BAR */
  .lang-bar{display:flex;gap:6px;margin-bottom:16px;}
  .lang-btn{background:var(--bg3);border:0.5px solid var(--border2);color:var(--text2);font-size:12px;font-weight:600;padding:5px 12px;border-radius:20px;cursor:pointer;transition:all 0.15s;}
  .lang-btn:hover{border-color:var(--orange);color:var(--orange);}
  .lang-btn.active{background:rgba(255,107,0,0.2);border-color:var(--orange);color:var(--orange);}

  /* PAGES */
  .page{max-width:760px;margin:0 auto;padding:28px 24px 80px;}
  .page-wide{max-width:1100px;margin:0 auto;padding:28px 24px 80px;}
  .page-title{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:32px;letter-spacing:0.01em;margin-bottom:6px;}
  .page-subtitle{font-size:14px;color:var(--text2);margin-bottom:28px;}

  /* STAT CARDS */
  .stat-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px;margin-bottom:28px;}
  .stat-card{background:var(--bg2);border:1px solid var(--border);border-radius:var(--r);padding:16px;}
  .stat-num{font-family:'Barlow Condensed',sans-serif;font-size:30px;font-weight:800;line-height:1;margin-bottom:4px;}
  .stat-label{font-size:11px;color:var(--text3);letter-spacing:0.05em;text-transform:uppercase;}

  /* COMPLAINT CARDS */
  .complaint-list{display:grid;gap:12px;}
  .complaint-card{background:var(--bg2);border:1px solid var(--border);border-radius:var(--r);padding:18px 20px;cursor:pointer;transition:all 0.15s;}
  .complaint-card:hover{border-color:var(--border2);}
  .cc-header{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:10px;}
  .cc-id{font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:600;color:var(--text3);letter-spacing:0.06em;}
  .status-badge{font-size:11px;font-weight:600;padding:3px 10px;border-radius:20px;white-space:nowrap;letter-spacing:0.03em;}
  .cc-violation{font-family:'Barlow Condensed',sans-serif;font-size:17px;font-weight:700;margin-bottom:4px;}
  .cc-meta{display:flex;gap:16px;flex-wrap:wrap;font-size:12px;color:var(--text2);margin-bottom:8px;}
  .cc-desc{font-size:13px;color:var(--text2);line-height:1.6;}
  .cc-timer{margin-top:12px;padding-top:12px;border-top:0.5px solid var(--border);display:flex;align-items:center;gap:10px;font-size:12px;}
  .timer-bar{flex:1;height:4px;background:var(--bg3);border-radius:2px;overflow:hidden;}
  .timer-fill{height:100%;border-radius:2px;transition:width 0.3s;}

  /* ESCALATION ALERT */
  .escalation-alert{background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.25);border-radius:var(--r);padding:14px 18px;margin-bottom:20px;display:flex;align-items:center;gap:12px;font-size:13px;color:var(--red);}

  /* MODAL */
  .modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,0.75);z-index:200;display:flex;align-items:flex-end;justify-content:center;padding:16px;}
  @media(min-width:600px){.modal-overlay{align-items:center;}}
  .modal{background:var(--bg2);border:1px solid var(--border2);border-radius:16px;padding:24px;width:100%;max-width:580px;max-height:85vh;overflow-y:auto;}
  .modal-title{font-family:'Barlow Condensed',sans-serif;font-size:22px;font-weight:800;margin-bottom:16px;display:flex;align-items:center;justify-content:space-between;}
  .modal-close{background:var(--bg3);border:none;color:var(--text2);width:28px;height:28px;border-radius:50%;cursor:pointer;font-size:14px;display:flex;align-items:center;justify-content:center;}
  .detail-row{display:flex;gap:8px;margin-bottom:8px;font-size:13px;}
  .detail-label{color:var(--text3);min-width:120px;}
  .detail-val{color:var(--text);font-weight:500;}
  .notes-area{width:100%;background:var(--bg3);border:1px solid var(--border);border-radius:8px;color:var(--text);font-family:'Barlow',sans-serif;font-size:13px;padding:12px;resize:vertical;min-height:80px;margin-top:8px;}
  .notes-area:focus{outline:none;border-color:var(--border2);}
  .action-row{display:flex;gap:10px;margin-top:16px;flex-wrap:wrap;}

  /* BUTTONS */
  .btn-primary{background:var(--orange);color:#000;border:none;font-family:'Barlow Condensed',sans-serif;font-weight:700;font-size:14px;letter-spacing:0.04em;padding:10px 20px;border-radius:8px;cursor:pointer;transition:all 0.15s;}
  .btn-primary:hover{background:#ff8533;}
  .btn-primary.blue{background:var(--blue);color:#000;}.btn-primary.blue:hover{background:#93c5fd;}
  .btn-primary.green{background:var(--green);color:#000;}.btn-primary.green:hover{background:#4ade80;}
  .btn-primary.red{background:var(--red);color:#fff;}
  .btn-ghost{background:none;border:1px solid var(--border2);color:var(--text2);font-family:'Barlow',sans-serif;font-size:13px;padding:9px 18px;border-radius:8px;cursor:pointer;transition:all 0.15s;}
  .btn-ghost:hover{color:var(--text);border-color:var(--text3);}

  /* FORM */
  .form-section{background:var(--bg2);border:1px solid var(--border);border-radius:var(--r);padding:20px;margin-bottom:16px;}
  .form-section-title{font-family:'Barlow Condensed',sans-serif;font-weight:700;font-size:16px;letter-spacing:0.04em;margin-bottom:14px;color:var(--text);}
  .field{display:flex;flex-direction:column;gap:6px;flex:1;}
  .field label{font-size:12px;color:var(--text3);letter-spacing:0.04em;font-weight:500;}
  .field input,.field select,.field textarea{background:var(--bg3);border:1px solid var(--border);border-radius:8px;color:var(--text);font-family:'Barlow',sans-serif;font-size:14px;padding:10px 12px;}
  .field textarea{resize:vertical;min-height:90px;}
  .field input:focus,.field select:focus,.field textarea:focus{outline:none;border-color:var(--orange);}
  .field-row{display:flex;gap:12px;flex-wrap:wrap;margin-bottom:12px;}
  .field-row .field{min-width:140px;}
  .violation-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;}
  .v-option{background:var(--bg3);border:1px solid var(--border);border-radius:8px;padding:10px 12px;cursor:pointer;display:flex;align-items:center;gap:10px;transition:all 0.15s;font-size:13px;}
  .v-option:hover{border-color:var(--border2);}
  .v-option.selected{border-color:var(--orange);background:var(--orange-dim);}
  .v-option .icon{font-size:18px;}.v-option .text{font-weight:600;font-size:12px;}.v-option .sub{font-size:11px;color:var(--text3);}
  .submit-btn{width:100%;background:var(--orange);color:#000;border:none;font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:17px;letter-spacing:0.05em;padding:14px;border-radius:10px;cursor:pointer;margin-top:8px;transition:all 0.15s;}
  .submit-btn:hover{background:#ff8533;transform:translateY(-1px);}

  /* SUCCESS */
  .success-screen{text-align:center;padding:48px 24px;max-width:480px;margin:0 auto;}
  .success-icon{font-size:52px;margin-bottom:16px;}
  .success-title{font-family:'Barlow Condensed',sans-serif;font-size:26px;font-weight:800;margin-bottom:10px;}
  .success-case{font-family:'Barlow Condensed',sans-serif;font-size:20px;color:var(--orange);font-weight:700;margin-bottom:14px;letter-spacing:0.06em;}
  .success-meta{font-size:13px;color:var(--text2);line-height:1.8;margin-bottom:28px;}
  .success-flow{display:flex;align-items:center;justify-content:center;gap:8px;margin-bottom:28px;font-size:12px;flex-wrap:wrap;}
  .flow-step{background:var(--bg2);border:1px solid var(--border);border-radius:8px;padding:8px 14px;text-align:center;}
  .flow-step .fs-icon{font-size:20px;margin-bottom:4px;}.flow-step .fs-label{font-size:11px;color:var(--text2);}
  .flow-arrow{color:var(--text3);font-size:16px;}

  /* STEP INDICATOR */
  .step-indicator{display:flex;align-items:center;gap:4px;margin-bottom:24px;}
  .step{display:flex;align-items:center;gap:8px;}
  .step-num{width:26px;height:26px;border-radius:50%;background:var(--bg3);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:600;color:var(--text3);}
  .step-num.current{background:var(--orange);border-color:var(--orange);color:#000;}
  .step-num.done{background:var(--green);border-color:var(--green);color:#000;}
  .step-label{font-size:12px;color:var(--text3);}.step-label.current{color:var(--text);}
  .step-line{flex:1;height:1px;background:var(--border);min-width:20px;}

  /* TIMELINE */
  .timeline{padding:4px 0;}
  .tl-item{display:flex;gap:14px;margin-bottom:4px;}
  .tl-left{display:flex;flex-direction:column;align-items:center;}
  .tl-dot{width:12px;height:12px;border-radius:50%;border:2px solid var(--bg3);background:var(--bg3);flex-shrink:0;margin-top:3px;}
  .tl-dot.done{background:var(--green);border-color:var(--green);}
  .tl-dot.current{background:var(--orange);border-color:var(--orange);}
  .tl-dot.pending{background:var(--bg3);border-color:var(--border2);}
  .tl-line{flex:1;width:1px;background:var(--border);margin:3px 0;min-height:28px;}
  .tl-content{padding-bottom:18px;}
  .tl-title{font-size:13px;font-weight:600;margin-bottom:2px;}.tl-title.pending{color:var(--text3);}
  .tl-meta{font-size:11px;color:var(--text3);line-height:1.5;}.tl-meta.current{color:var(--orange);}

  /* DASHBOARD TABS */
  .tabs{display:flex;gap:4px;margin-bottom:24px;background:var(--bg2);border-radius:10px;padding:4px;border:1px solid var(--border);}
  .tab{flex:1;background:none;border:none;color:var(--text2);font-family:'Barlow',sans-serif;font-size:13px;padding:8px;border-radius:7px;cursor:pointer;transition:all 0.15s;text-align:center;}
  .tab:hover{color:var(--text);}
  .tab.active{background:var(--bg3);color:var(--text);}

  /* MISC */
  .filter-row{display:flex;gap:8px;margin-bottom:20px;flex-wrap:wrap;}
  .filter-select{background:var(--bg2);border:1px solid var(--border);border-radius:8px;color:var(--text2);font-family:'Barlow',sans-serif;font-size:13px;padding:7px 12px;cursor:pointer;}
  .heat-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px;margin-bottom:24px;}
  .heat-cell{background:var(--bg2);border:1px solid var(--border);border-radius:8px;padding:14px;text-align:center;}
  .heat-state{font-size:13px;font-weight:600;margin-bottom:6px;}
  .heat-count{font-family:'Barlow Condensed',sans-serif;font-size:26px;font-weight:800;}
  .heat-label{font-size:11px;color:var(--text3);margin-top:2px;}
  .empty-state{text-align:center;padding:48px;color:var(--text3);font-size:14px;}
  .empty-state .icon{font-size:36px;margin-bottom:12px;}
  .section-title{font-family:'Barlow Condensed',sans-serif;font-size:14px;font-weight:700;color:var(--text3);letter-spacing:0.08em;text-transform:uppercase;margin-bottom:14px;}
  .search-input{background:var(--bg2);border:1px solid var(--border);border-radius:8px;color:var(--text);font-family:'Barlow',sans-serif;font-size:14px;padding:10px 14px;width:100%;margin-bottom:16px;}
  .search-input:focus{outline:none;border-color:var(--border2);}
  .toggle-row{display:flex;align-items:center;justify-content:space-between;padding:14px 0;border-bottom:0.5px solid var(--border);gap:12px;}
  .toggle-row:last-child{border-bottom:none;}
  .toggle-info h4{font-size:14px;margin-bottom:3px;}.toggle-info p{font-size:12px;color:var(--text3);}
  .toggle{position:relative;display:inline-block;width:38px;height:22px;flex-shrink:0;}
  .toggle input{opacity:0;width:0;height:0;}
  .toggle-slider{position:absolute;cursor:pointer;inset:0;background:var(--bg3);border-radius:11px;transition:0.2s;}
  .toggle-slider::before{content:'';position:absolute;width:16px;height:16px;left:3px;top:3px;background:var(--text3);border-radius:50%;transition:0.2s;}
  .toggle input:checked+.toggle-slider{background:var(--orange);}
  .toggle input:checked+.toggle-slider::before{transform:translateX(16px);background:#000;}
  .calc-result{background:var(--bg3);border-radius:8px;padding:14px;margin-top:12px;}
  .calc-row{display:flex;justify-content:space-between;font-size:13px;padding:4px 0;}
  .calc-row .label{color:var(--text2);}.calc-row .value{font-weight:600;}
  .calc-row .stolen{color:var(--red);font-weight:700;font-size:15px;}
  .calc-row .safe{color:var(--green);}
  .notif-dot{display:inline-block;width:7px;height:7px;background:var(--red);border-radius:50%;margin-left:5px;vertical-align:middle;}
  .file-upload{border:0.5px dashed var(--border2);border-radius:var(--r);padding:16px;text-align:center;cursor:pointer;transition:all 0.15s;}
  .file-upload:hover{border-color:var(--orange);background:var(--orange-dim);}
  .file-upload p{font-size:12px;color:var(--text2);margin-top:6px;}

  @media(max-width:480px){.field-row{flex-direction:column;}.nav-links{display:none;}.violation-grid{grid-template-columns:1fr;}}

  /* ─── LOADING SCREEN ─── */
  .loading-screen{position:fixed;inset:0;background:var(--bg);display:flex;flex-direction:column;align-items:center;justify-content:center;z-index:9999;transition:opacity 0.4s ease;}
  .loading-screen.fade-out{opacity:0;pointer-events:none;}
  .loading-logo{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:36px;color:var(--orange);letter-spacing:0.02em;margin-bottom:6px;}
  .loading-logo span{color:var(--text);font-weight:400;}
  .loading-tagline{font-size:13px;color:var(--text3);margin-bottom:48px;letter-spacing:0.04em;}
  .loading-bar-wrap{width:260px;height:3px;background:rgba(255,255,255,0.07);border-radius:2px;overflow:hidden;margin-bottom:14px;}
  .loading-bar{height:100%;background:var(--orange);border-radius:2px;transition:width 0.08s linear;}
  .loading-pct{font-family:'Barlow Condensed',sans-serif;font-size:13px;color:var(--text3);letter-spacing:0.08em;}
  .loading-steps{margin-top:28px;display:flex;flex-direction:column;gap:6px;min-height:52px;}
  .loading-step{font-size:11px;color:var(--text3);display:flex;align-items:center;gap:8px;animation:stepIn 0.2s ease-out;}
  .loading-step.done{color:var(--green);}
  .loading-step-dot{width:5px;height:5px;border-radius:50%;background:currentColor;flex-shrink:0;}
  @keyframes stepIn{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:translateY(0)}}

  /* ─── LOGIN PAGE ─── */
  .login-screen{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;background:radial-gradient(ellipse at 50% 0%,rgba(255,107,0,0.07) 0%,transparent 55%);}
  .login-card{background:var(--bg2);border:1px solid var(--border);border-radius:18px;padding:36px 32px;width:100%;max-width:400px;}
  .login-logo{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:28px;color:var(--orange);letter-spacing:0.02em;margin-bottom:4px;}
  .login-logo span{color:var(--text);font-weight:400;}
  .login-sub{font-size:13px;color:var(--text2);margin-bottom:28px;}
  .login-label{font-size:11px;font-weight:600;color:var(--text3);letter-spacing:0.06em;text-transform:uppercase;display:block;margin-bottom:6px;}
  .login-input{width:100%;background:var(--bg3);border:1px solid var(--border);border-radius:9px;color:var(--text);font-family:'Barlow',sans-serif;font-size:14px;padding:11px 14px;margin-bottom:14px;outline:none;transition:border-color 0.15s;}
  .login-input:focus{border-color:var(--orange);}
  .login-input::placeholder{color:var(--text3);}
  .login-btn{width:100%;background:var(--orange);color:#000;border:none;font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:16px;letter-spacing:0.04em;padding:13px;border-radius:9px;cursor:pointer;transition:all 0.15s;margin-top:4px;}
  .login-btn:hover{background:#ff8533;}
  .login-error{background:var(--red-dim);border:1px solid rgba(239,68,68,0.3);border-radius:8px;padding:10px 14px;font-size:12px;color:var(--red);margin-bottom:14px;}
  .login-creds{margin-top:22px;border-top:0.5px solid var(--border);padding-top:18px;display:grid;gap:6px;}
  .cred-row{display:flex;align-items:center;gap:10px;font-size:11px;color:var(--text2);background:var(--bg3);border-radius:7px;padding:7px 11px;cursor:pointer;transition:background 0.15s;}
  .cred-row:hover{background:rgba(255,255,255,0.05);}
  .cred-role{font-weight:600;min-width:56px;}
  .cred-sep{color:var(--text3);}

  /* ─── EMPLOYEES PAGE ─── */
  .emp-table{width:100%;border-collapse:collapse;}
  .emp-table th{font-size:11px;font-weight:600;color:var(--text3);text-transform:uppercase;letter-spacing:0.07em;padding:8px 14px;border-bottom:0.5px solid var(--border);text-align:left;}
  .emp-table td{font-size:13px;color:var(--text2);padding:11px 14px;border-bottom:0.5px solid var(--border);}
  .emp-table tr:last-child td{border-bottom:none;}
  .emp-table tr:hover td{background:rgba(255,255,255,0.02);}
  .emp-name{font-weight:600;color:var(--text);}
  .emp-id{font-family:'Barlow Condensed',sans-serif;font-size:12px;color:var(--text3);letter-spacing:0.06em;}
  .emp-dept-badge{font-size:10px;font-weight:600;padding:2px 8px;border-radius:8px;background:rgba(96,165,250,0.1);color:var(--blue);}
  .emp-status-active{font-size:10px;font-weight:700;padding:2px 8px;border-radius:8px;background:rgba(34,197,94,0.12);color:var(--green);}
  .emp-status-leave{font-size:10px;font-weight:700;padding:2px 8px;border-radius:8px;background:rgba(245,158,11,0.1);color:var(--amber);}
  .emp-status-probation{font-size:10px;font-weight:700;padding:2px 8px;border-radius:8px;background:rgba(167,139,250,0.12);color:#a78bfa;}
  .emp-search-row{display:flex;gap:10px;margin-bottom:18px;align-items:center;}
  .emp-filter-btn{font-size:12px;padding:6px 14px;border-radius:20px;border:0.5px solid var(--border2);background:none;color:var(--text2);cursor:pointer;transition:all 0.15s;font-family:'Barlow',sans-serif;}
  .emp-filter-btn:hover{color:var(--text);border-color:var(--text3);}
  .emp-filter-btn.active{background:var(--orange-dim);border-color:var(--orange);color:var(--orange);}
  .emp-avatar{width:28px;height:28px;border-radius:50%;background:var(--bg4);display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:var(--text2);flex-shrink:0;}
  .emp-info-row{display:flex;align-items:center;gap:10px;}
`;


// ─── BUSINESS VOICE CSS ────────────────────────────────────────────────────
const bizCss = `
  .bv-app{min-height:100vh;background:var(--bg);}
  .bv-nav{display:flex;align-items:center;justify-content:space-between;padding:14px 24px;border-bottom:0.5px solid var(--border);position:sticky;top:0;background:rgba(10,10,10,0.97);backdrop-filter:blur(12px);z-index:100;}
  .bv-nav-left{display:flex;align-items:center;gap:14px;}
  .bv-logo{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:20px;letter-spacing:0.02em;cursor:pointer;}
  .bv-logo .w{color:#a78bfa;}.bv-logo .v{color:var(--text);font-weight:400;}
  .bv-badge{font-size:11px;font-weight:700;padding:3px 10px;border-radius:20px;background:rgba(167,139,250,0.15);color:#a78bfa;border:0.5px solid rgba(167,139,250,0.3);letter-spacing:0.06em;}
  .bv-tier{font-size:10px;font-weight:700;padding:2px 8px;border-radius:10px;background:rgba(167,139,250,0.2);color:#c4b5fd;letter-spacing:0.08em;border:0.5px solid rgba(167,139,250,0.4);}
  .bv-nav-center{display:flex;gap:2px;}
  .bv-nav-btn{background:none;border:none;color:var(--text2);font-family:'Barlow',sans-serif;font-size:13px;padding:6px 13px;border-radius:6px;cursor:pointer;transition:all 0.15s;}
  .bv-nav-btn:hover{color:var(--text);background:rgba(255,255,255,0.05);}
  .bv-nav-btn.bv-active{color:#a78bfa;background:rgba(167,139,250,0.12);}
  .bv-nav-right{display:flex;align-items:center;gap:10px;}
  .bv-avatar{width:32px;height:32px;border-radius:50%;background:rgba(167,139,250,0.15);border:1px solid rgba(167,139,250,0.4);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:#a78bfa;cursor:pointer;}

  /* BV LAYOUT */
  .bv-layout{display:flex;min-height:calc(100vh - 53px);}
  .bv-sidebar{width:216px;flex-shrink:0;border-right:0.5px solid var(--border);padding:18px 10px;display:flex;flex-direction:column;gap:2px;}
  .bv-sidebar-sec{font-size:10px;font-weight:700;color:var(--text3);letter-spacing:0.1em;text-transform:uppercase;padding:10px 12px 4px;margin-top:6px;}
  .bv-sb-btn{display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:8px;border:none;background:none;color:var(--text2);font-family:'Barlow',sans-serif;font-size:13px;cursor:pointer;transition:all 0.15s;width:100%;text-align:left;}
  .bv-sb-btn:hover{color:var(--text);background:rgba(255,255,255,0.04);}
  .bv-sb-btn.bv-sb-active{color:#a78bfa;background:rgba(167,139,250,0.12);font-weight:600;}
  .bv-sb-icon{font-size:15px;width:20px;text-align:center;}
  .bv-sb-chip{margin-left:auto;font-size:10px;font-weight:700;padding:2px 6px;border-radius:8px;}
  .chip-red{background:rgba(239,68,68,0.15);color:var(--red);}
  .chip-amber{background:rgba(245,158,11,0.12);color:var(--amber);}
  .chip-green{background:rgba(34,197,94,0.12);color:var(--green);}
  .bv-content{flex:1;min-width:0;padding:28px 32px 80px;overflow-y:auto;}

  /* BV CARDS */
  .bv-card{background:var(--bg2);border:1px solid var(--border);border-radius:var(--r);padding:20px;}
  .bv-card-title{font-family:'Barlow Condensed',sans-serif;font-weight:700;font-size:15px;letter-spacing:0.04em;color:var(--text);margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;}
  .bv-two{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px;}
  .bv-three{display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px;margin-bottom:16px;}

  /* BV STAT */
  .bv-stat{background:var(--bg2);border:1px solid var(--border);border-radius:var(--r);padding:18px;}
  .bv-stat-num{font-family:'Barlow Condensed',sans-serif;font-size:32px;font-weight:800;line-height:1;margin-bottom:4px;}
  .bv-stat-label{font-size:11px;color:var(--text3);letter-spacing:0.05em;text-transform:uppercase;}
  .bv-stat-delta{font-size:11px;margin-top:5px;}

  /* BV ROWS */
  .bv-gr-row{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:0.5px solid var(--border);}
  .bv-gr-row:last-child{border-bottom:none;}
  .bv-gr-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0;}
  .bv-gr-info{flex:1;min-width:0;}
  .bv-gr-title{font-size:13px;font-weight:600;color:var(--text);}
  .bv-gr-meta{font-size:11px;color:var(--text3);margin-top:2px;}
  .bv-chip{font-size:10px;font-weight:700;padding:3px 8px;border-radius:10px;white-space:nowrap;}

  /* RISK SCORE RING */
  .bv-ring-wrap{position:relative;width:88px;height:88px;flex-shrink:0;}
  .bv-ring-wrap svg{transform:rotate(-90deg);}
  .bv-ring-num{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:'Barlow Condensed',sans-serif;font-size:22px;font-weight:800;}

  /* COMPLIANCE */
  .bv-comp-row{display:flex;align-items:center;gap:12px;padding:11px 0;border-bottom:0.5px solid var(--border);}
  .bv-comp-row:last-child{border-bottom:none;}
  .bv-comp-icon{width:32px;height:32px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0;}
  .bv-comp-info{flex:1;}
  .bv-comp-title{font-size:13px;font-weight:600;color:var(--text);}
  .bv-comp-due{font-size:11px;color:var(--text3);margin-top:2px;}

  /* AI CHAT */
  .bv-chat-box{background:var(--bg3);border:1px solid var(--border);border-radius:var(--r);height:360px;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;margin-bottom:10px;}
  .bv-msg{display:flex;gap:8px;}
  .bv-msg.bv-user{flex-direction:row-reverse;}
  .bv-av{width:26px;height:26px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;flex-shrink:0;margin-top:2px;}
  .bv-av.ai{background:rgba(167,139,250,0.15);border:1px solid rgba(167,139,250,0.4);color:#a78bfa;}
  .bv-av.user{background:var(--bg2);border:1px solid var(--border2);color:var(--text2);}
  .bv-bubble{max-width:82%;padding:9px 12px;border-radius:10px;font-size:13px;line-height:1.65;}
  .bv-bubble.ai{background:var(--bg2);border:1px solid var(--border);border-bottom-left-radius:3px;}
  .bv-bubble.user{background:rgba(167,139,250,0.12);border:1px solid rgba(167,139,250,0.3);border-bottom-right-radius:3px;}
  .bv-chat-input-row{display:flex;gap:8px;}
  .bv-chat-input{flex:1;background:var(--bg2);border:1px solid var(--border);color:var(--text);font-family:'Barlow',sans-serif;font-size:13px;padding:9px 12px;border-radius:var(--r);outline:none;transition:border-color 0.15s;}
  .bv-chat-input:focus{border-color:#a78bfa;}
  .bv-chat-send{background:#a78bfa;color:#000;border:none;font-weight:700;font-size:16px;width:38px;border-radius:var(--r);cursor:pointer;}

  /* PROGRESS */
  .bv-progress{height:5px;background:var(--bg3);border-radius:3px;overflow:hidden;}
  .bv-progress-fill{height:100%;border-radius:3px;transition:width 0.4s;}
  .bv-heat-row{display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:0.5px solid var(--border);font-size:13px;}
  .bv-heat-row:last-child{border-bottom:none;}
  .bv-heat-label{flex:1;color:var(--text2);font-size:12px;}
  .bv-heat-bar{flex:2;}
  .bv-heat-val{min-width:28px;text-align:right;font-weight:600;}

  /* POLICY CARD */
  .bv-policy{background:var(--bg3);border:1px solid var(--border);border-radius:8px;padding:14px;margin-bottom:10px;display:flex;align-items:flex-start;gap:12px;}
  .bv-policy-icon{font-size:20px;flex-shrink:0;margin-top:2px;}
  .bv-policy-title{font-size:14px;font-weight:600;color:var(--text);margin-bottom:3px;}
  .bv-policy-desc{font-size:12px;color:var(--text2);line-height:1.5;}

  /* ALERT */
  .bv-alert{border-radius:var(--r);padding:12px 16px;margin-bottom:16px;display:flex;align-items:flex-start;gap:10px;font-size:13px;}
  .bv-alert-red{background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.2);color:var(--red);}
  .bv-alert-amber{background:rgba(245,158,11,0.08);border:1px solid rgba(245,158,11,0.2);color:var(--amber);}
  .bv-alert-purple{background:rgba(167,139,250,0.08);border:1px solid rgba(167,139,250,0.2);color:#a78bfa;}
  .bv-divider{height:0.5px;background:var(--border);margin:18px 0;}

  /* LOG MODAL */
  .bv-modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,0.75);z-index:300;display:flex;align-items:center;justify-content:center;padding:16px;}
  .bv-modal{background:var(--bg2);border:1px solid var(--border2);border-radius:16px;padding:24px;width:100%;max-width:560px;max-height:88vh;overflow-y:auto;}
  .bv-modal-title{font-family:'Barlow Condensed',sans-serif;font-size:20px;font-weight:800;margin-bottom:16px;display:flex;align-items:center;justify-content:space-between;}
  .bv-btn{font-family:'Barlow Condensed',sans-serif;font-weight:700;font-size:14px;letter-spacing:0.04em;padding:9px 18px;border-radius:8px;cursor:pointer;transition:all 0.15s;border:none;}
  .bv-btn-purple{background:#a78bfa;color:#000;}.bv-btn-purple:hover{background:#c4b5fd;}
  .bv-btn-green{background:var(--green);color:#000;}.bv-btn-green:hover{background:#4ade80;}
  .bv-btn-red{background:var(--red);color:#fff;}
  .bv-btn-ghost{background:none;border:1px solid var(--border2);color:var(--text2);font-family:'Barlow',sans-serif;font-size:13px;padding:8px 16px;border-radius:8px;cursor:pointer;transition:all 0.15s;}
  .bv-btn-ghost:hover{color:var(--text);border-color:var(--text3);}
  .bv-field{display:flex;flex-direction:column;gap:6px;margin-bottom:12px;}
  .bv-field label{font-size:11px;color:var(--text3);letter-spacing:0.06em;font-weight:600;text-transform:uppercase;}
  .bv-field input,.bv-field select,.bv-field textarea{background:var(--bg3);border:1px solid var(--border);border-radius:8px;color:var(--text);font-family:'Barlow',sans-serif;font-size:13px;padding:9px 12px;outline:none;transition:border-color 0.15s;width:100%;}
  .bv-field input:focus,.bv-field select:focus,.bv-field textarea:focus{border-color:#a78bfa;}
  .bv-field textarea{resize:vertical;min-height:80px;line-height:1.5;}
  .bv-field-row{display:grid;grid-template-columns:1fr 1fr;gap:12px;}

  @media(max-width:768px){.bv-sidebar{display:none;}.bv-two,.bv-three,.bv-field-row{grid-template-columns:1fr;}.bv-content{padding:16px;}}
`;

// ─── BUSINESSVOICE AI RESPONSES ────────────────────────────────────────────
const BV_AI = {
  pf:"Under EPF Act §6, you must deposit PF by the 15th of the following month. Late deposits attract 12% p.a. interest (§7Q) + damages up to 25% under §14B. File immediately via EPFO Unified Portal and apply for a one-time damage waiver citing first-time default. For employees: 12% of basic wages. For employers: 13.61% total (12% PF + 1.61% admin).",
  wage:"Kerala minimum wage for unskilled workers is ₹700/day effective May 1, 2025. You must update payroll before that date. Audit all payslips — any shortfall after May 1 is a Code on Wages §3 violation. Issue revised wage notices and keep acknowledgements on file. Failure attracts fines up to ₹50,000 on second offence.",
  termination:"Under Industrial Disputes Act §25F, any worker with 240+ days must receive: (1) 30 days written notice or pay in lieu, (2) 15 days wages per year of service as retrenchment compensation, and (3) a service certificate. Log this grievance immediately, issue a show-cause notice to the manager involved, and settle unpaid dues before the 10-day window closes.",
  posh:"POSH Act 2013 obligations: (1) Form an Internal Complaints Committee (ICC) if 10+ employees — penalised ₹50,000 otherwise. (2) Conduct annual awareness training. (3) Submit annual report to District Officer by Jan 31 each year. (4) ICC must investigate and conclude within 90 days of complaint. Log this complaint in BusinessVoice and assign an ICC member immediately.",
  audit:"For a labour inspector visit: (1) Ensure attendance registers are updated (last 3 years). (2) Wage registers with minimum wage compliance. (3) PF deposit receipts. (4) ESI contribution records. (5) Safety audit records (OSH Code). (6) POSH committee formation certificate. BusinessVoice can generate a Compliance Report PDF — go to Reports tab.",
  gig:"Under Code on Social Security 2020, gig workers must be registered on e-Shram. Deactivation requires written reason and a grievance mechanism. You must contribute to a Social Security Fund. Failure exposes you to DPIIT audit and fines. Classify all contract/gig workers separately and log their status in the system.",
  default:"I can answer any Indian labour law compliance question. Ask about PF/ESI deadlines, minimum wage revision, POSH requirements, termination procedures, audit preparation, or how to respond to a specific grievance you've logged.",
};
function getBVAIResponse(q) {
  const ql = q.toLowerCase();
  if(ql.includes("pf")||ql.includes("epfo")||ql.includes("provident")) return BV_AI.pf;
  if(ql.includes("wage")||ql.includes("salary")||ql.includes("minimum")) return BV_AI.wage;
  if(ql.includes("terminat")||ql.includes("fired")||ql.includes("dismiss")) return BV_AI.termination;
  if(ql.includes("posh")||ql.includes("harassment")||ql.includes("icc")) return BV_AI.posh;
  if(ql.includes("audit")||ql.includes("inspect")||ql.includes("report")) return BV_AI.audit;
  if(ql.includes("gig")||ql.includes("contract")||ql.includes("freelance")) return BV_AI.gig;
  return BV_AI.default;
}

const BV_GRIEVANCES_INIT = [
  { id:"BV-001", employee:"Ananya Krishnan", dept:"Marketing", type:"Harassment", severity:"high", status:"open", filed: new Date(Date.now()-9*24*60*60*1000), desc:"Reports hostile behaviour from team lead during performance review. Witness statements available.", resolution:"", legalRef:"POSH Act 2013 §11", amount:0 },
  { id:"BV-002", employee:"Suresh Pillai", dept:"Ops", type:"Wage Dispute", severity:"med", status:"in_progress", filed: new Date(Date.now()-4*24*60*60*1000), desc:"Claims overtime for March not paid. 48 extra hours @ ₹175/hr. Total ₹8,400 outstanding.", resolution:"HR contacted. Payroll reviewing.", legalRef:"Code on Wages 2019 §13", amount:8400 },
  { id:"BV-003", employee:"Rahul Thomas", dept:"IT", type:"Wrongful Termination", severity:"high", status:"open", filed: new Date(Date.now()-14*24*60*60*1000), desc:"Terminated without 30-day notice. Claims 2 years of service, no severance issued.", resolution:"", legalRef:"ID Act §25F", amount:47000 },
  { id:"BV-004", employee:"Divya Menon", dept:"Finance", type:"PF Violation", severity:"high", status:"resolved", filed: new Date(Date.now()-30*24*60*60*1000), desc:"PF deducted for 6 months but not deposited. EPFO UAN shows zero balance.", resolution:"Arrears deposited. ₹2,100 penalty paid to EPFO.", legalRef:"EPF Act §6", amount:18600 },
  { id:"BV-005", employee:"James Varghese", dept:"Sales", type:"Unsafe Conditions", severity:"med", status:"in_progress", filed: new Date(Date.now()-2*24*60*60*1000), desc:"No fire extinguisher on 3rd floor. Raised verbally multiple times. No action taken.", resolution:"Facilities team notified.", legalRef:"OSH Code 2020 §3", amount:0 },
];

const BV_COMPLIANCE = [
  { id:1, icon:"🏦", title:"PF Deposit (April 2025)", due:"Due May 15, 2025", status:"pending", color:"amber" },
  { id:2, icon:"🏥", title:"ESI Filing Q1 2025", due:"Due May 21, 2025", status:"pending", color:"amber" },
  { id:3, icon:"📋", title:"Annual Return – Form 20", due:"Due Jun 1, 2025", status:"pending", color:"blue" },
  { id:4, icon:"⛑️", title:"Safety Audit – OSH Code", due:"Completed Mar 14, 2025", status:"done", color:"green" },
  { id:5, icon:"📝", title:"POSH ICC Formation", due:"Completed Jan 3, 2025", status:"done", color:"green" },
  { id:6, icon:"💰", title:"Min Wage Revision (Kerala)", due:"Effective May 1, 2025", status:"action", color:"red" },
];

// ─── LOGIN CREDENTIALS ──────────────────────────────────────────────────────
const LOGIN_ACCOUNTS = [
  { email:"worker@workervoice.in",  password:"worker123", role:"worker",   label:"Worker",       icon:"👷" },
  { email:"hr@workervoice.in",      password:"hr123",     role:"hr",        label:"HR Officer",   icon:"🏢" },
  { email:"govt@workervoice.in",    password:"govt123",   role:"gov",       label:"Govt Official",icon:"⚖️" },
  { email:"biz@workervoice.in",     password:"biz123",    role:"business",  label:"Business",     icon:"💼" },
];

// ─── EMPLOYEES DATA ──────────────────────────────────────────────────────────
const EMPLOYEES_DATA = [
  { id:"EMP-001", name:"Ananya Krishnan",    dept:"Marketing",        role:"Senior Marketing Manager",  state:"kerala",      joined:"Jan 2021", salary:72000, status:"active",    phone:"+91 98400 11221" },
  { id:"EMP-002", name:"Suresh Pillai",      dept:"Operations",       role:"Operations Lead",           state:"kerala",      joined:"Mar 2020", salary:58000, status:"active",    phone:"+91 98400 11222" },
  { id:"EMP-003", name:"Rahul Thomas",       dept:"IT",               role:"Senior Developer",          state:"karnataka",   joined:"Jun 2022", salary:95000, status:"active",    phone:"+91 98400 11223" },
  { id:"EMP-004", name:"Divya Menon",        dept:"Finance",          role:"Finance Analyst",           state:"kerala",      joined:"Sep 2019", salary:64000, status:"active",    phone:"+91 98400 11224" },
  { id:"EMP-005", name:"James Varghese",     dept:"Sales",            role:"Sales Executive",           state:"tamilnadu",   joined:"Feb 2023", salary:48000, status:"active",    phone:"+91 98400 11225" },
  { id:"EMP-006", name:"Priya Nair",         dept:"HR",               role:"HR Business Partner",       state:"kerala",      joined:"Apr 2021", salary:67000, status:"active",    phone:"+91 98400 11226" },
  { id:"EMP-007", name:"Mohammed Ashraf",    dept:"Logistics",        role:"Logistics Coordinator",     state:"kerala",      joined:"Jul 2022", salary:42000, status:"leave",     phone:"+91 98400 11227" },
  { id:"EMP-008", name:"Sneha Ramachandran", dept:"Engineering",      role:"QA Engineer",               state:"karnataka",   joined:"Nov 2022", salary:78000, status:"active",    phone:"+91 98400 11228" },
  { id:"EMP-009", name:"Arjun Kumar",        dept:"Customer Support", role:"Support Team Lead",         state:"maharashtra", joined:"Aug 2020", salary:52000, status:"active",    phone:"+91 98400 11229" },
  { id:"EMP-010", name:"Lakshmi Devi",       dept:"Finance",          role:"Junior Accountant",         state:"tamilnadu",   joined:"Jan 2024", salary:36000, status:"probation", phone:"+91 98400 11230" },
  { id:"EMP-011", name:"Rohan Mathew",       dept:"IT",               role:"DevOps Engineer",           state:"kerala",      joined:"Mar 2023", salary:88000, status:"active",    phone:"+91 98400 11231" },
  { id:"EMP-012", name:"Fatima Shaikh",      dept:"Legal",            role:"Legal Associate",           state:"maharashtra", joined:"Oct 2021", salary:71000, status:"active",    phone:"+91 98400 11232" },
  { id:"EMP-013", name:"Vinod Gopinath",     dept:"Operations",       role:"Warehouse Manager",         state:"kerala",      joined:"Dec 2019", salary:55000, status:"active",    phone:"+91 98400 11233" },
  { id:"EMP-014", name:"Aishwarya Raj",      dept:"Marketing",        role:"Content Strategist",        state:"tamilnadu",   joined:"May 2023", salary:45000, status:"probation", phone:"+91 98400 11234" },
  { id:"EMP-015", name:"Sanjay Mehta",       dept:"Sales",            role:"Regional Sales Head",       state:"delhi",       joined:"Jun 2018", salary:1100000, status:"active",   phone:"+91 98400 11235" },
  { id:"EMP-016", name:"Kavitha Subramanian",dept:"HR",               role:"Talent Acquisition Lead",   state:"tamilnadu",   joined:"Sep 2022", salary:62000, status:"active",    phone:"+91 98400 11236" },
  { id:"EMP-017", name:"Derek D'Souza",      dept:"Engineering",      role:"Backend Engineer",          state:"karnataka",   joined:"Feb 2024", salary:82000, status:"probation", phone:"+91 98400 11237" },
  { id:"EMP-018", name:"Nisha George",       dept:"Customer Support", role:"Support Agent",             state:"kerala",      joined:"Jul 2023", salary:32000, status:"active",    phone:"+91 98400 11238" },
  { id:"EMP-019", name:"Amit Joshi",         dept:"Logistics",        role:"Fleet Coordinator",         state:"gujarat",     joined:"Apr 2022", salary:38000, status:"leave",     phone:"+91 98400 11239" },
  { id:"EMP-020", name:"Reshma Unnikrishnan",dept:"Finance",          role:"Senior Finance Manager",    state:"kerala",      joined:"Jan 2017", salary:96000, status:"active",    phone:"+91 98400 11240" },
];

// ─── LOADING SCREEN ──────────────────────────────────────────────────────────
function LoadingScreen({ onDone }) {
  const [pct, setPct] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [fading, setFading] = useState(false);
  const STEPS = [
    "Initialising WorkerVoice AI…",
    "Loading Indian labour law corpus…",
    "Connecting to n8n workflow engine…",
    "Setting up multilingual support…",
    "Ready.",
  ];
  useEffect(() => {
    const MILESTONES = [
      { to:18, delay:40 }, { to:35, delay:55 }, { to:52, delay:60 },
      { to:70, delay:50 }, { to:85, delay:65 }, { to:93, delay:80 },
      { to:100, delay:45 },
    ];
    let cur = 0; let milestoneIdx = 0;
    const tick = () => {
      const m = MILESTONES[milestoneIdx];
      if(!m) return;
      if(cur < m.to) {
        cur++;
        setPct(cur);
        const si = Math.min(Math.floor((cur/100)*STEPS.length), STEPS.length-1);
        setStepIdx(si);
        setTimeout(tick, m.delay);
      } else {
        milestoneIdx++;
        if(milestoneIdx < MILESTONES.length) setTimeout(tick, 120);
        else { setTimeout(()=>{ setFading(true); setTimeout(onDone, 420); }, 320); }
      }
    };
    setTimeout(tick, 200);
  }, []);

  return (
    <div className={`loading-screen${fading?" fade-out":""}`}>
      <div className="loading-logo">Worker<span>Voice</span> <span style={{fontSize:18,color:"var(--text3)",fontWeight:400}}>AI</span></div>
      <div className="loading-tagline">India's Labour Rights Platform</div>
      <div className="loading-bar-wrap">
        <div className="loading-bar" style={{width:`${pct}%`}}/>
      </div>
      <div className="loading-pct">{pct}%</div>
      <div className="loading-steps">
        {STEPS.slice(0, stepIdx+1).map((s,i)=>(
          <div key={i} className={`loading-step${i<stepIdx?" done":""}`}>
            <div className="loading-step-dot"/>
            {s}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── LOGIN PAGE ───────────────────────────────────────────────────────────────
function LoginPage({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleLogin(e) {
    e && e.preventDefault();
    const acc = LOGIN_ACCOUNTS.find(a => a.email===email.trim() && a.password===password);
    if(acc) { setError(""); onLogin(acc); }
    else setError("Invalid email or password. Use the credentials below to sign in.");
  }

  function quickLogin(acc) { setEmail(acc.email); setPassword(acc.password); onLogin(acc); }

  return (
    <div className="login-screen">
      <div className="login-card">
        <div className="login-logo">Worker<span>Voice</span></div>
        <div className="login-sub">India's AI-powered labour rights platform</div>

        {error && <div className="login-error">{error}</div>}

        <form onSubmit={handleLogin}>
          <label className="login-label">Email address</label>
          <input className="login-input" type="email" placeholder="you@workervoice.in" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email"/>
          <label className="login-label">Password</label>
          <input className="login-input" type="password" placeholder="Enter your password" value={password} onChange={e=>setPassword(e.target.value)} autoComplete="current-password"/>
          <button className="login-btn" type="submit">Sign In →</button>
        </form>

        <div className="login-creds">
          <div style={{fontSize:11,color:"var(--text3)",marginBottom:4,letterSpacing:"0.04em"}}>DEMO ACCOUNTS — click to sign in instantly</div>
          {LOGIN_ACCOUNTS.map(acc=>(
            <div key={acc.role} className="cred-row" onClick={()=>quickLogin(acc)}>
              <span style={{fontSize:16}}>{acc.icon}</span>
              <span className="cred-role" style={{color:"var(--text)"}}>{acc.label}</span>
              <span className="cred-sep">·</span>
              <span style={{fontFamily:"monospace",fontSize:11}}>{acc.email}</span>
              <span className="cred-sep">/</span>
              <span style={{fontFamily:"monospace",fontSize:11}}>{acc.password}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── EMPLOYEES PAGE ───────────────────────────────────────────────────────────
function EmployeesPage() {
  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const depts = ["all", ...Array.from(new Set(EMPLOYEES_DATA.map(e=>e.dept))).sort()];
  const filtered = EMPLOYEES_DATA
    .filter(e => deptFilter==="all" || e.dept===deptFilter)
    .filter(e => statusFilter==="all" || e.status===statusFilter)
    .filter(e => !search || (e.name+e.role+e.dept+e.id).toLowerCase().includes(search.toLowerCase()));

  const statusCls = s => s==="active"?"emp-status-active":s==="leave"?"emp-status-leave":"emp-status-probation";
  const statusLabel = s => s==="active"?"ACTIVE":s==="leave"?"ON LEAVE":"PROBATION";
  const initials = name => name.split(" ").map(w=>w[0]).join("").toUpperCase().slice(0,2);
  const avatarColor = name => {
    const colors = ["rgba(255,107,0,0.15)","rgba(96,165,250,0.15)","rgba(34,197,94,0.15)","rgba(167,139,250,0.15)","rgba(245,158,11,0.12)"];
    return colors[name.charCodeAt(0)%colors.length];
  };

  return (
    <div className="page-wide">
      <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:6}}>
        <div>
          <div className="page-title" style={{color:"var(--blue)"}}>Employees</div>
          <div className="page-subtitle">TechManufacture Pvt Ltd · {EMPLOYEES_DATA.length} total employees</div>
        </div>
        <button className="btn-primary blue" style={{fontSize:13}}>+ Add Employee</button>
      </div>

      {/* Summary stats */}
      <div className="stat-grid" style={{gridTemplateColumns:"repeat(4,1fr)"}}>
        <div className="stat-card"><div className="stat-num" style={{color:"var(--blue)"}}>{EMPLOYEES_DATA.length}</div><div className="stat-label">Total</div></div>
        <div className="stat-card"><div className="stat-num" style={{color:"var(--green)"}}>{EMPLOYEES_DATA.filter(e=>e.status==="active").length}</div><div className="stat-label">Active</div></div>
        <div className="stat-card"><div className="stat-num" style={{color:"var(--amber)"}}>{EMPLOYEES_DATA.filter(e=>e.status==="leave").length}</div><div className="stat-label">On Leave</div></div>
        <div className="stat-card"><div className="stat-num" style={{color:"#a78bfa"}}>{EMPLOYEES_DATA.filter(e=>e.status==="probation").length}</div><div className="stat-label">Probation</div></div>
      </div>

      {/* Search + filters */}
      <div style={{marginBottom:16}}>
        <div className="emp-search-row">
          <input className="search-input" style={{marginBottom:0,flex:1}} placeholder="Search by name, role, department, or ID…" value={search} onChange={e=>setSearch(e.target.value)}/>
          <select className="filter-select" value={statusFilter} onChange={e=>setStatusFilter(e.target.value)}>
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="leave">On Leave</option>
            <option value="probation">Probation</option>
          </select>
        </div>
        <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
          {depts.map(d=>(
            <button key={d} className={`emp-filter-btn${deptFilter===d?" active":""}`} onClick={()=>setDeptFilter(d)}>
              {d==="all"?"All Departments":d}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div style={{background:"var(--bg2)",border:"1px solid var(--border)",borderRadius:"var(--r)",overflow:"hidden"}}>
        {filtered.length===0 ? (
          <div className="empty-state"><div className="icon">🔍</div>No employees match your search.</div>
        ) : (
          <table className="emp-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Department</th>
                <th>Role</th>
                <th>State</th>
                <th>Joined</th>
                <th>Salary / mo</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(e=>(
                <tr key={e.id}>
                  <td>
                    <div className="emp-info-row">
                      <div className="emp-avatar" style={{background:avatarColor(e.name),color:"var(--text)"}}>{initials(e.name)}</div>
                      <div>
                        <div className="emp-name">{e.name}</div>
                        <div className="emp-id">{e.id}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="emp-dept-badge">{e.dept}</span></td>
                  <td style={{color:"var(--text)"}}>{e.role}</td>
                  <td style={{textTransform:"capitalize"}}>{e.state}</td>
                  <td>{e.joined}</td>
                  <td style={{fontFamily:"'Barlow Condensed',sans-serif",fontWeight:700,fontSize:15,color:"var(--text)"}}>
                    ₹{(e.salary).toLocaleString("en-IN")}
                  </td>
                  <td><span className={statusCls(e.status)}>{statusLabel(e.status)}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <div style={{fontSize:12,color:"var(--text3)",marginTop:10}}>Showing {filtered.length} of {EMPLOYEES_DATA.length} employees</div>
    </div>
  );
}


export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);
  const [loginUser, setLoginUser] = useState(null);
  const [role, setRole] = useState(null);
  const [page, setPage] = useState("home");
  const [complaints, setComplaints] = useState(INITIAL_COMPLAINTS);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [workerLang, setWorkerLang] = useState("EN");

  useEffect(() => {
    setComplaints(prev => prev.map(c => {
      if(c.status==="hr_review"&&getDaysAgo(c.filedAt)>=10) return {...c,status:"escalated"};
      return c;
    }));
  }, []);

  function handleLogin(acc) { setLoginUser(acc); setLoggedIn(true); setRole(acc.role); setPage(acc.role==="worker"?"home":"dashboard"); }
  function handleLogout() { setLoggedIn(false); setLoginUser(null); setRole(null); setPage("home"); }
  function addComplaint(c) { setComplaints(prev=>[c,...prev]); }
  function updateComplaint(updated) { setComplaints(prev=>prev.map(c=>c.id===updated.id?updated:c)); }

  const pendingEscalation = complaints.filter(c=>c.status==="hr_review"&&getDaysAgo(c.filedAt)>=10).length;
  const escalatedCount = complaints.filter(c=>c.status==="escalated").length;

  if(isLoading) return (
    <><style>{css+bizCss}</style>
    <LoadingScreen onDone={()=>setIsLoading(false)}/></>
  );

  if(!loggedIn) return (
    <><style>{css+bizCss}</style>
    <LoginPage onLogin={handleLogin}/></>
  );

  if(!role) return (
    <><style>{css+bizCss}</style>
    <RoleSelector onSelect={r=>{setRole(r);setPage(r==="worker"?"home":"dashboard");}}/></>
  );

  if(role==="business") return (
    <><style>{css+bizCss}</style>
    <BusinessVoice onSwitch={handleLogout}/></>
  );

  return (
    <><style>{css+bizCss}</style>
    <div className="app">
      <TopNav role={role} page={page} setPage={setPage} onSwitch={handleLogout} pendingEscalation={pendingEscalation} escalatedCount={escalatedCount} workerLang={workerLang} setWorkerLang={setWorkerLang} loginUser={loginUser}/>
      {role==="worker"&&(
        <>
          {page==="home"&&<WorkerHome setPage={setPage} lang={LANG[workerLang]}/>}
          {page==="complaint"&&<ComplaintForm complaints={complaints} addComplaint={addComplaint} setPage={setPage} lang={LANG[workerLang]} langCode={workerLang}/>}
          {page==="status"&&<StatusTracker complaints={complaints} lang={LANG[workerLang]}/>}
        </>
      )}
      {role==="hr"&&(
        <>
          {page==="dashboard"&&<HRDashboard complaints={complaints} updateComplaint={updateComplaint} selected={selectedComplaint} setSelected={setSelectedComplaint}/>}
          {page==="employees"&&<EmployeesPage/>}
        </>
      )}
      {role==="gov"&&<GovDashboard complaints={complaints} updateComplaint={updateComplaint} selected={selectedComplaint} setSelected={setSelectedComplaint}/>}
    </div></>
  );
}

// ─── ROLE SELECTOR ─────────────────────────────────────────────────────────
function RoleSelector({ onSelect }) {
  return (
    <div className="role-screen">
      <div className="role-logo">Worker<span>Voice</span></div>
      <div className="role-subtitle">India's AI-powered labour rights platform · Select your role to continue</div>
      <div className="role-title">Who are you?</div>
      <div className="role-cards">
        <div className="role-card worker" onClick={()=>onSelect("worker")}>
          <div className="role-icon">👷</div>
          <div className="role-name">Worker</div>
          <div className="role-desc">File complaints, track your case status, and know your rights under Indian labour law.</div>
        </div>
        <div className="role-card hr" onClick={()=>onSelect("hr")}>
          <div className="role-icon">🏢</div>
          <div className="role-name">HR Officer</div>
          <div className="role-desc">Review and resolve complaints within 10 days before they escalate to government authorities.</div>
        </div>
        <div className="role-card gov" onClick={()=>onSelect("gov")}>
          <div className="role-icon">⚖️</div>
          <div className="role-name">Govt Official</div>
          <div className="role-desc">Review escalated complaints, enforce labour laws, and view district-wise violation analytics.</div>
        </div>
        <div className="role-card business" onClick={()=>onSelect("business")}>
          <div className="role-icon">💼</div>
          <div className="role-name">Business</div>
          <div className="role-desc">Internal grievance management, compliance tracking, AI legal advisor, and audit-ready reports — all in one place.</div>
          <div><span className="business-badge">B2B · BUSINESSVOICE</span></div>
        </div>
      </div>
    </div>
  );
}

// ─── TOP NAV ───────────────────────────────────────────────────────────────
function TopNav({ role, page, setPage, onSwitch, pendingEscalation, escalatedCount, workerLang, setWorkerLang, loginUser }) {
  const activeClass = role==="hr"?"active-blue":role==="gov"?"active-green":"active";
  const workerLinks=[{id:"home",label:"Home"},{id:"complaint",label:"File Complaint"},{id:"status",label:"Track Case"}];
  const hrLinks=[{id:"dashboard",label:"Dashboard"},{id:"employees",label:"Employees 👥"}];
  return (
    <nav>
      <div className="nav-left">
        <div className="logo" onClick={onSwitch}>Worker<span>Voice</span></div>
        <div className={`role-badge badge-${role}`}>{role==="worker"?"👷 Worker":role==="hr"?"🏢 HR Portal":"⚖️ Govt Portal"}</div>
      </div>
      {role==="worker"&&(
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <div className="lang-bar" style={{margin:0}}>
            {LANG_OPTIONS.map(l=>(
              <button key={l.code} className={`lang-btn${workerLang===l.code?" active":""}`} onClick={()=>setWorkerLang(l.code)}>{l.label}</button>
            ))}
          </div>
          <div className="nav-links">
            {workerLinks.map(l=>(
              <button key={l.id} className={`nav-btn${page===l.id?" "+activeClass:""}`} onClick={()=>setPage(l.id)}>
                {LANG[workerLang]["nav"+l.id.charAt(0).toUpperCase()+l.id.slice(1)]||l.label}
              </button>
            ))}
          </div>
        </div>
      )}
      {role==="hr"&&(
        <div className="nav-links">
          {hrLinks.map(l=>(
            <button key={l.id} className={`nav-btn${page===l.id?" active-blue":""}`} onClick={()=>setPage(l.id)}>{l.label}</button>
          ))}
        </div>
      )}
      <div className="nav-right">
        {role==="hr"&&pendingEscalation>0&&<span style={{fontSize:12,color:"var(--red)",fontWeight:600}}>⚠️ {pendingEscalation} due for escalation</span>}
        {role==="gov"&&escalatedCount>0&&<span style={{fontSize:12,color:"var(--amber)",fontWeight:600}}>📋 {escalatedCount} escalated cases</span>}
        {loginUser&&<span style={{fontSize:11,color:"var(--text3)"}}>{loginUser.icon} {loginUser.label}</span>}
        <button className="switch-btn" onClick={onSwitch}>Sign Out</button>
      </div>
    </nav>
  );
}

// ─── WORKER HOME ────────────────────────────────────────────────────────────
function WorkerHome({ setPage, lang }) {
  const L = lang;
  return (
    <div className="page">
      <div style={{marginBottom:32,paddingTop:8}}>
        <div style={{display:"inline-flex",alignItems:"center",gap:8,background:"rgba(255,107,0,0.1)",border:"1px solid rgba(255,107,0,0.25)",borderRadius:20,padding:"5px 14px",fontSize:12,color:"var(--orange)",marginBottom:16}}>
          ⚡ AI-Powered · Free · Confidential
        </div>
        <div className="page-title" style={{fontSize:38}}>{L.tagline}</div>
        <div className="page-subtitle" style={{fontSize:15,maxWidth:500,lineHeight:1.7}}>{L.sub}</div>
        <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
          <button className="btn-primary" onClick={()=>setPage("complaint")} style={{fontSize:15}}>{L.fileBtn}</button>
          <button className="btn-ghost" onClick={()=>setPage("status")}>{L.trackBtn}</button>
        </div>
      </div>
      <div className="section-title">{L.howItWorks}</div>
      <div className="success-flow" style={{justifyContent:"flex-start",marginBottom:32}}>
        {[{icon:"📝",label:L.youFile},{icon:"→",label:null},{icon:"🏢",label:L.hrGets},{icon:"→",label:null},{icon:"⚖️",label:L.govtEsc},{icon:"→",label:null},{icon:"✅",label:L.resolution}].map((s,i)=>
          s.label===null?<span key={i} className="flow-arrow">{s.icon}</span>:
          <div key={i} className="flow-step"><div className="fs-icon">{s.icon}</div><div className="fs-label">{s.label}</div></div>
        )}
      </div>
      <div className="section-title">{L.commonViolations}</div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
        {VIOLATION_TYPES.map(v=>(
          <div key={v.id} className="complaint-card" onClick={()=>setPage("complaint")} style={{cursor:"pointer"}}>
            <div style={{fontSize:22,marginBottom:6}}>{v.icon}</div>
            <div style={{fontWeight:700,fontSize:14,marginBottom:3}}>{v.label}</div>
            <div style={{fontSize:12,color:"var(--text3)"}}>{v.sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── COMPLAINT FORM ─────────────────────────────────────────────────────────
function ComplaintForm({ complaints, addComplaint, setPage, lang, langCode="EN" }) {
  const L = lang;
  const [step,setStep]=useState(1);
  const [evidenceFile, setEvidenceFile] = useState(null);      // stores the raw File object
  const [isProcessingFile, setIsProcessingFile] = useState(false);
  const [complaintText,setComplaintText]=useState("");
  const [selectedViolation,setSelectedViolation]=useState("");
  const [isListening,setIsListening]=useState(false);
  const [anon,setAnon]=useState(false);
  const [alertNgo,setAlertNgo]=useState(true);
  const [collective,setCollective]=useState(true);
  const [workerName,setWorkerName]=useState("");
  const [phone,setPhone]=useState("");
  const [state,setState]=useState("");
  const [employer,setEmployer]=useState("");
  const [hours,setHours]=useState("");
  const [payReceived,setPayReceived]=useState("");
  const [jobType,setJobType]=useState("unskilled");
  const [period,setPeriod]=useState("");
  const [caseId,setCaseId]=useState("");
  const [evidenceFileName,setEvidenceFileName]=useState("");
  const [aiPrompt,setAiPrompt]=useState("");
  const [isSubmitting,setIsSubmitting]=useState(false);
  const [evidenceExtracting,setEvidenceExtracting]=useState(false);
  const [voiceError,setVoiceError]=useState("");

  const mwDaily=MIN_WAGES[state]||0;
  const hoursNum=parseFloat(hours)||0;
  const payNum=parseFloat(payReceived)||0;
  const days=hoursNum/8;
  const owed=mwDaily&&hoursNum>0?Math.round(days*mwDaily):0;
  const stolen=owed>0?Math.max(0,owed-payNum):0;

  // ── REAL VOICE INPUT using Web Speech API ──────────────────────────────
  function toggleVoice() {
  setVoiceError("");
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  
  if (!SpeechRecognition) {
    setVoiceError("Voice input not supported in this browser. Please use Chrome or Edge.");
    return;
  }

  if (isListening) {
    setIsListening(false);
    return;
  }

  // Request microphone permission explicitly (optional but helpful)
  navigator.mediaDevices.getUserMedia({ audio: true })
    .then(stream => {
      // Stop the stream immediately – we only need permission check
      stream.getTracks().forEach(track => track.stop());
    })
    .catch(err => {
      setVoiceError("Microphone access denied. Please allow microphone in browser settings.");
      return;
    });

  const recognition = new SpeechRecognition();
  const langMap = { EN: "en-IN", HI: "hi-IN", ML: "ml-IN", TA: "ta-IN" };
  recognition.lang = langMap[langCode] || "en-IN";
  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => {
    setIsListening(true);
    setVoiceError("");
  };

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    setComplaintText(prev => prev ? prev + " " + transcript : transcript);
    setIsListening(false);
  };

  recognition.onerror = (event) => {
    setIsListening(false);
    console.error("Speech recognition error:", event.error);
    if (event.error === "not-allowed") {
      setVoiceError("Microphone access denied. Please allow microphone in browser settings.");
    } else if (event.error === "no-speech") {
      setVoiceError("No speech detected. Please try again.");
    } else if (event.error === "audio-capture") {
      setVoiceError("No microphone found. Please connect a microphone.");
    } else {
      setVoiceError(`Voice error: ${event.error}. Please try again or type your complaint.`);
    }
  };

  recognition.onend = () => {
    setIsListening(false);
  };

  recognition.start();
}

  // ── REAL FILE UPLOAD with FileReader ───────────────────────────────────
  function handleFileUpload(e) {
  const file = e.target.files?.[0];
  if (!file) return;

  setEvidenceFileName(file.name);
  setEvidenceExtracting(true);
  setIsProcessingFile(true);          // disable submit while processing

  // Optional: preview for text files (extract text)
  if (file.type === "text/plain") {
    const reader = new FileReader();
    reader.onload = (evt) => {
      setEvidenceExtracting(false);
      setIsProcessingFile(false);
      const text = evt.target.result;
      if (text && text.length > 0 && !complaintText) setComplaintText(text.substring(0, 500));
    };
    reader.onerror = () => {
      setEvidenceExtracting(false);
      setIsProcessingFile(false);
      setEvidenceFile(null);
      setEvidenceFileName("");
    };
    reader.readAsText(file);
  } else {
    // For images/PDFs – just mark as ready after a short delay
    setTimeout(() => {
      setEvidenceExtracting(false);
      setIsProcessingFile(false);
    }, 300);
  }

  setEvidenceFile(file);              // store raw File object
  e.target.value = "";               // allow re‑uploading same file
}

  async function submit() {
    setIsSubmitting(true);
    const id = "WV-2025-" + (1200 + complaints.length + 1);
    const filedAt = new Date().toISOString();
    const deadlineEscalation = new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString();

    // ── Send everything as multipart/form-data so n8n receives the PDF as
    //    real binary (accessible via $binary.evidence on the Webhook node).
    //    All text fields are appended as form fields alongside the file.
    //    Do NOT set Content-Type manually — the browser adds the correct
    //    multipart boundary automatically when body is a FormData object.
    const formData = new FormData();
    formData.append("caseId",              id);
    formData.append("workerName",          anon ? "Anonymous" : workerName);
    formData.append("phone",               phone);
    formData.append("employer",            employer);
    formData.append("state",               state);
    formData.append("violation",           selectedViolation || "Wage Theft");
    formData.append("description",         complaintText);
    formData.append("filedAt",             filedAt);
    formData.append("deadlineEscalation",  deadlineEscalation);
    formData.append("wagesStolen",         String(stolen));
    formData.append("anonymous",           String(anon));
    formData.append("status",              "hr_review");
    formData.append("hrNotes",             "");
    formData.append("govNotes",            "");
    formData.append("evidenceFileName",    evidenceFileName || "");

    // Attach the real binary file — n8n exposes this as $binary.evidence
    if (evidenceFile) {
      formData.append("evidence", evidenceFile, evidenceFileName || evidenceFile.name);
    }

    let generatedPrompt = "";
    try {
      const res = await fetch(N8N_WEBHOOK, {
        method: "POST",
        body: formData,
        // ← NO Content-Type header here — let browser set multipart/form-data + boundary
      });

      console.log("📥 n8n status:", res.status);
      const rawText = await res.text();
      console.log("📥 n8n raw response:", rawText);

      if (res.ok && rawText) {
        try {
          const data = JSON.parse(rawText);
          generatedPrompt =
            data.output      ||
            data.prompt      ||
            data.message     ||
            data.text        ||
            data.result      ||
            data.response    ||
            data.ai_response ||
            (typeof data === "string" ? data : "");
        } catch {
          // n8n returned plain text
          generatedPrompt = rawText;
        }
      }
    } catch (e) {
      console.error("❌ n8n webhook error:", e);
      setVoiceError("Could not reach n8n — check the workflow is active.");
    }

    // Register complaint in local state
    const complaint = {
      id,
      workerName: anon ? "Anonymous" : workerName,
      phone,
      employer,
      state,
      violation: selectedViolation || "Wage Theft",
      description: complaintText,
      filedAt: new Date(),
      status: "hr_review",
      hrNotes: "",
      govNotes: "",
      wagesStolen: stolen,
      anon,
    };
    addComplaint(complaint);

    setCaseId(id);
    setAiPrompt(generatedPrompt);
    setIsSubmitting(false);
    setStep("success");

    // Reset file states after submission
    setEvidenceFile(null);
    setEvidenceFileName("");
  }

  if(step==="success") return (
    <div className="page"><div className="success-screen">
      <div className="success-icon">✅</div>
      <div className="success-title">{L.filed}</div>
      <div className="success-case">{caseId}</div>
      <div className="success-meta">{L.successMsg}<br/>They have <strong>10 days</strong> to resolve it. If unresolved, it automatically escalates.</div>
      <div className="success-flow">
        <div className="flow-step"><div className="fs-icon">✅</div><div className="fs-label">Filed Now</div></div>
        <span className="flow-arrow">→</span>
        <div className="flow-step"><div className="fs-icon">🏢</div><div className="fs-label">HR Review<br/>10 days</div></div>
        <span className="flow-arrow">→</span>
        <div className="flow-step"><div className="fs-icon">⚖️</div><div className="fs-label">Auto-escalate<br/>if needed</div></div>
      </div>
      {aiPrompt && (
        <div style={{
          marginTop:"18px",
          background:"var(--bg3)",
          border:"1px solid var(--orange)",
          borderRadius:"12px",
          padding:"20px",
          textAlign:"left",
          width:"100%",
          boxSizing:"border-box"
        }}>
          <div style={{
            fontSize:"11px",
            fontWeight:700,
            letterSpacing:"0.08em",
            textTransform:"uppercase",
            color:"var(--orange)",
            marginBottom:"10px"
          }}>🤖 AI-Generated Action Prompt</div>
          <div style={{
            fontSize:"14px",
            color:"var(--text)",
            lineHeight:1.7,
            whiteSpace:"pre-wrap",
            wordBreak:"break-word"
          }}>{aiPrompt}</div>
        </div>
      )}
      <div style={{display:"flex",gap:10,marginTop:"14px"}}>
        <button className="btn-primary" onClick={()=>setPage("status")}>{L.trackCase}</button>
        <button className="btn-ghost" onClick={()=>setStep(1)}>{L.fileAnother}</button>
      </div>
    </div></div>
  );

  return (
    <div className="page">
      <div className="page-title">{L.navFile||"File Complaint"}</div>
      <div className="page-subtitle">Complete in 3 steps — your rights, enforced automatically</div>
      <div className="step-indicator">
        {[1,2,3].map((n,i)=>(
          <div key={n} style={{display:"flex",alignItems:"center",gap:8}}>
            <div className={`step-num${step>n?" done":step===n?" current":""}`}>{step>n?"✓":n}</div>
            <div className={`step-label${step===n?" current":""}`}>{[L.step1,L.step2,L.step3][i]}</div>
            {i<2&&<div className="step-line" style={{margin:"0 8px"}}/>}
          </div>
        ))}
      </div>

      {step===1&&(
        <>
          <div className="form-section">
            <div className="form-section-title">{L.describeTitle}</div>
            <div className="file-upload" onClick={toggleVoice} style={{marginBottom:12,border:`1px dashed ${isListening?"var(--orange)":"var(--border2)"}`,background:isListening?"var(--orange-dim)":"transparent",cursor:"pointer"}}>
              <div style={{fontSize:28,marginBottom:6,animation:isListening?"mic-pulse 1s ease-in-out infinite":""}}>{isListening?"🔴":"🎤"}</div>
              <p style={{color:isListening?"var(--orange)":"var(--text2)"}}>{isListening?L.listening:L.tapToSpeak}</p>
              {isListening&&<p style={{fontSize:10,color:"var(--text3)",marginTop:4}}>Click again to stop</p>}
            </div>
            {voiceError&&<div style={{fontSize:12,color:"var(--red)",marginBottom:10,padding:"8px 12px",background:"var(--red-dim)",borderRadius:8}}>{voiceError}</div>}
            <div className="field">
              <label>{L.orType}</label>
              <textarea value={complaintText} onChange={e=>setComplaintText(e.target.value)} placeholder={L.descPlaceholder}/>
            </div>
            <div className="file-upload" onClick={()=>document.getElementById("ev-file").click()} style={{marginTop:8}}>
              <div style={{fontSize:22}}>{evidenceExtracting?"⏳":"📎"}</div>
              {evidenceFileName
                ?<p style={{color:"var(--green)"}}>✓ {evidenceFileName} uploaded</p>
                :<p>{L.uploadEvidence}</p>
              }
              {evidenceExtracting&&<p style={{fontSize:10,color:"var(--text3)",marginTop:4}}>Processing with AI...</p>}
              {!evidenceFileName&&<p style={{fontSize:10,color:"var(--text3)",marginTop:4}}>JPG, PNG, PDF — AI extracts details in production</p>}
              <input type="file" id="ev-file" style={{display:"none"}} accept="image/*,.pdf,.txt" onChange={handleFileUpload}/>
            </div>
          </div>
          <div className="form-section">
            <div className="form-section-title">{L.violationType}</div>
            <div className="violation-grid">
              {VIOLATION_TYPES.map(v=>(
                <div key={v.id} className={`v-option${selectedViolation===v.label?" selected":""}`} onClick={()=>setSelectedViolation(v.label)}>
                  <span className="icon">{v.icon}</span>
                  <div><div className="text">{v.label}</div><div className="sub">{v.sub}</div></div>
                </div>
              ))}
            </div>
          </div>
          <div className="form-section">
            <div className="form-section-title">{L.filingOptions}</div>
            {[[anon,setAnon,L.fileAnon,L.fileAnonSub],[alertNgo,setAlertNgo,L.alertNgo,L.alertNgoSub],[collective,setCollective,L.joinCollective,L.joinCollectiveSub]].map(([val,setter,title,sub],i)=>(
              <div key={i} className="toggle-row">
                <div className="toggle-info"><h4>{title}</h4><p>{sub}</p></div>
                <label className="toggle"><input type="checkbox" checked={val} onChange={e=>setter(e.target.checked)}/><div className="toggle-slider"/></label>
              </div>
            ))}
          </div>
          <button className="submit-btn" onClick={()=>setStep(2)}>{L.continue}</button>
        </>
      )}

      {step===2&&(
        <>
          <div className="form-section">
            <div className="form-section-title">{L.yourDetails}</div>
            <div className="field-row">
              <div className="field"><label>{L.yourName}</label><input value={workerName} onChange={e=>setWorkerName(e.target.value)} placeholder={anon?"(optional)":"Full name"}/></div>
              <div className="field"><label>{L.phone}</label><input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+91 xxxxx xxxxx"/></div>
            </div>
            <div className="field-row">
              <div className="field"><label>{L.state}</label>
                <select value={state} onChange={e=>setState(e.target.value)}>
                  <option value="">{L.selectState}...</option>
                  {STATES.map(s=><option key={s.value} value={s.value}>{s.label}</option>)}
                </select>
              </div>
              <div className="field"><label>{L.employer}</label><input value={employer} onChange={e=>setEmployer(e.target.value)} placeholder="Company or person"/></div>
            </div>
          </div>
          <div className="form-section">
            <div className="form-section-title">{L.wageCalc}</div>
            <div className="field-row">
              <div className="field"><label>{L.hoursWorked}</label><input type="number" value={hours} onChange={e=>setHours(e.target.value)} placeholder="e.g. 192"/></div>
              <div className="field"><label>{L.payReceived}</label><input type="number" value={payReceived} onChange={e=>setPayReceived(e.target.value)} placeholder="e.g. 8000"/></div>
            </div>
            <div className="field-row">
              <div className="field"><label>{L.jobType}</label>
                <select value={jobType} onChange={e=>setJobType(e.target.value)}>
                  <option value="unskilled">Unskilled</option><option value="semiskilled">Semi-skilled</option><option value="skilled">Skilled</option><option value="gig">Gig / delivery</option>
                </select>
              </div>
              <div className="field"><label>{L.period}</label><input value={period} onChange={e=>setPeriod(e.target.value)} placeholder="e.g. March 2025"/></div>
            </div>
            <div className="calc-result">
              <div className="calc-row"><span className="label">{L.minWageDaily}</span><span className="value">{mwDaily?`₹${mwDaily}/day`:L.selectState}</span></div>
              <div className="calc-row"><span className="label">{L.amtOwed}</span><span className="value">{owed>0?`₹${owed.toLocaleString("en-IN")}`:"—"}</span></div>
              <div className="calc-row"><span className="label">{L.youReceived}</span><span className="value">{payNum>0?`₹${payNum.toLocaleString("en-IN")}`:"—"}</span></div>
              <div className="calc-row"><span className="label">{L.wagesStolen}</span>{stolen>0?<span className="stolen">₹{stolen.toLocaleString("en-IN")}</span>:<span className="safe">{owed>0?L.noneDetected:"—"}</span>}</div>
            </div>
          </div>
          <div style={{display:"flex",gap:10}}>
            <button className="btn-ghost" onClick={()=>setStep(1)}>{L.back}</button>
            <button className="submit-btn" style={{flex:1,marginTop:0}} onClick={()=>setStep(3)}>{L.continue}</button>
          </div>
        </>
      )}

      {step===3&&(
        <>
          <div className="form-section">
            <div className="form-section-title">{L.reviewSubmit}</div>
            <div style={{display:"grid",gap:6,fontSize:13,color:"var(--text2)",lineHeight:1.7}}>
              <div><span style={{color:"var(--text3)"}}>{L.violation}:</span> <strong style={{color:"var(--text)"}}>{selectedViolation||"Not specified"}</strong></div>
              <div><span style={{color:"var(--text3)"}}>{L.worker}:</span> <strong style={{color:"var(--text)"}}>{anon?"Anonymous":workerName||"Not provided"}</strong>{anon&&<span style={{color:"var(--orange)",fontSize:11}}> (anonymous)</span>}</div>
              <div><span style={{color:"var(--text3)"}}>{L.empName}:</span> <strong style={{color:"var(--text)"}}>{employer||"Not specified"}</strong></div>
              <div><span style={{color:"var(--text3)"}}>{L.stateLabel}:</span> <strong style={{color:"var(--text)"}}>{state||"Not specified"}</strong></div>
              {stolen>0&&<div><span style={{color:"var(--text3)"}}>{L.wagesStolenLabel}:</span> <strong style={{color:"var(--red)"}}>₹{stolen.toLocaleString("en-IN")}</strong></div>}
              <div style={{marginTop:6,paddingTop:6,borderTop:"0.5px solid var(--border)"}}>
                <span style={{color:"var(--text3)"}}>{L.complaintSummary}:</span><br/>
                <span style={{color:"var(--text)"}}>{complaintText.substring(0,200)+(complaintText.length>200?"...":"")}</span>
              </div>
            </div>
          </div>
          <div className="form-section">
            <div className="form-section-title">{L.routeDest}</div>
            <div style={{fontSize:13,color:"var(--text)",lineHeight:1.7}}>{ROUTE_MAP[selectedViolation]||"Shram Suvidha Portal → State Labour Department"}</div>
          </div>
          <div style={{display:"flex",gap:10}}>
            <button className="btn-ghost" onClick={()=>setStep(2)}>{L.back}</button>
            <button className="submit-btn" style={{flex:1,marginTop:0}} onClick={submit} disabled={isSubmitting}>{isSubmitting ? "⏳ Submitting..." : L.submitComplaint}</button>
          </div>
        </>
      )}
    </div>
  );
}

// ─── STATUS TRACKER ─────────────────────────────────────────────────────────
function StatusTracker({ complaints, lang }) {
  const L = lang;
  const [query,setQuery]=useState("");
  const [result,setResult]=useState(null);
  const [error,setError]=useState("");

  function lookup(){
    const q=query.trim().toUpperCase();
    if(!q) return;
    const found=complaints.find(c=>c.id===q||c.phone===query.trim());
    if(found){setResult(found);setError("");}
    else{setError(L.notFound);setResult(null);}
  }

  const days=result?getDaysAgo(result.filedAt):0;
  const daysLeft=Math.max(0,10-days);
  const si=result?getStatusInfo(result):null;

  const buildTimeline=(c)=>{
    const d=getDaysAgo(c.filedAt);
    return [
      {label:"Complaint received",meta:new Date(c.filedAt).toLocaleDateString("en-IN"),status:"done"},
      {label:"Submitted to HR department",meta:`Awaiting response · ${daysLeft} day${daysLeft!==1?"s":""} remaining`,status:c.status!=="hr_review"?"done":"current"},
      {label:"HR response",meta:c.hrNotes||"Pending...",status:c.status==="hr_review"?"pending":"done"},
      {label:c.status==="escalated"||c.status==="resolved"?"Escalated to Government":"Auto-escalation (if no HR response in 10 days)",meta:d>=10?"Escalated":`Day ${d}/10`,status:c.status==="escalated"||c.status==="resolved"?"done":"pending"},
      {label:"Government review",meta:c.govNotes||"Pending",status:c.status==="resolved"?"done":c.status==="escalated"?"current":"pending"},
      {label:"Resolution",meta:c.status==="resolved"?"Case resolved":"Pending",status:c.status==="resolved"?"done":"pending"},
    ];
  };

  return (
    <div className="page">
      <div className="page-title">{L.trackTitle}</div>
      <div className="page-subtitle">{L.trackSub}</div>
      <div style={{display:"flex",gap:10,marginBottom:24}}>
        <input className="search-input" style={{marginBottom:0}} placeholder={L.caseLookup} value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>e.key==="Enter"&&lookup()}/>
        <button className="btn-primary" onClick={lookup}>{L.track}</button>
      </div>
      {error&&<div style={{color:"var(--red)",fontSize:13,marginBottom:16}}>⚠️ {error}</div>}
      {result&&si&&(
        <div>
          <div className="complaint-card" style={{marginBottom:20,cursor:"default"}}>
            <div className="cc-header">
              <div><div className="cc-id">{result.id}</div><div className="cc-violation">{result.violation}</div></div>
              <div className="status-badge" style={{color:si.color,background:si.bg}}>{si.label}</div>
            </div>
            <div className="cc-meta">
              <span>🏢 {result.employer||"Not specified"}</span>
              <span>📍 {result.state}</span>
              <span>📅 {new Date(result.filedAt).toLocaleDateString("en-IN")}</span>
              {result.wagesStolen>0&&<span style={{color:"var(--red)"}}>💸 ₹{result.wagesStolen.toLocaleString("en-IN")}</span>}
            </div>
            {result.status==="hr_review"&&(
              <div className="cc-timer">
                <span style={{color:"var(--text2)",fontSize:12}}>HR deadline:</span>
                <div className="timer-bar"><div className="timer-fill" style={{width:`${(days/10)*100}%`,background:days>=8?"var(--red)":days>=5?"var(--amber)":"var(--green)"}}/></div>
                <span style={{fontSize:12,color:days>=8?"var(--red)":"var(--text2)",fontWeight:600}}>Day {days}/10</span>
              </div>
            )}
          </div>
          <div className="section-title">{L.timeline}</div>
          <div className="timeline">
            {buildTimeline(result).map((s,i,arr)=>(
              <div key={i} className="tl-item">
                <div className="tl-left"><div className={`tl-dot ${s.status}`}/>{i<arr.length-1&&<div className="tl-line"/>}</div>
                <div className="tl-content"><div className={`tl-title${s.status==="pending"?" pending":""}`}>{s.label}</div><div className={`tl-meta${s.status==="current"?" current":""}`}>{s.meta}</div></div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── HR DASHBOARD ───────────────────────────────────────────────────────────
function HRDashboard({ complaints, updateComplaint, selected, setSelected }) {
  const [filter,setFilter]=useState("all");
  const [notes,setNotes]=useState("");
  const hrComplaints=complaints.filter(c=>c.status==="hr_review"||c.status==="resolved");
  const overdue=hrComplaints.filter(c=>c.status==="hr_review"&&getDaysAgo(c.filedAt)>=10);
  const active=hrComplaints.filter(c=>c.status==="hr_review"&&getDaysAgo(c.filedAt)<10);
  const resolved=hrComplaints.filter(c=>c.status==="resolved");
  const displayed=filter==="overdue"?overdue:filter==="active"?active:filter==="resolved"?resolved:hrComplaints;
  function openDetail(c){setSelected(c);setNotes(c.hrNotes||"");}
  async function markResolved(){const u={...selected,status:"resolved",hrNotes:notes};updateComplaint(u);await notifyWebhook({event:"hr_resolved",caseId:selected.id,hrNotes:notes,resolvedAt:new Date().toISOString()});setSelected(null);}
  async function escalateNow(){const u={...selected,status:"escalated",hrNotes:notes};updateComplaint(u);await notifyWebhook({event:"escalated_to_govt",caseId:selected.id,hrNotes:notes,escalatedAt:new Date().toISOString()});setSelected(null);}
  function saveNotes(){updateComplaint({...selected,hrNotes:notes});setSelected({...selected,hrNotes:notes});}
  return (
    <div className="page-wide">
      <div className="page-title" style={{color:"var(--blue)"}}>HR Dashboard</div>
      <div className="page-subtitle">Review and resolve worker complaints within 10 days to prevent government escalation</div>
      {overdue.length>0&&<div className="escalation-alert"><span style={{fontSize:20}}>⚠️</span><div><strong>{overdue.length} complaint{overdue.length>1?"s":""} overdue</strong> — will be escalated to government authorities.</div></div>}
      <div className="stat-grid">
        <div className="stat-card"><div className="stat-num" style={{color:"var(--blue)"}}>{hrComplaints.length}</div><div className="stat-label">Total Assigned</div></div>
        <div className="stat-card"><div className="stat-num" style={{color:"var(--amber)"}}>{active.length}</div><div className="stat-label">Active</div></div>
        <div className="stat-card"><div className="stat-num" style={{color:"var(--red)"}}>{overdue.length}</div><div className="stat-label">Overdue</div></div>
        <div className="stat-card"><div className="stat-num" style={{color:"var(--green)"}}>{resolved.length}</div><div className="stat-label">Resolved</div></div>
      </div>
      <div className="tabs">
        {[["all","All"],["active","Active"],["overdue","Overdue ⚠️"],["resolved","Resolved"]].map(([v,l])=>(
          <button key={v} className={`tab${filter===v?" active":""}`} onClick={()=>setFilter(v)}>{l}</button>
        ))}
      </div>
      {displayed.length===0?<div className="empty-state"><div className="icon">📭</div>No complaints in this category.</div>:(
        <div className="complaint-list">
          {displayed.map(c=>{
            const si=getStatusInfo(c);const d=getDaysAgo(c.filedAt);
            return (
              <div key={c.id} className="complaint-card" onClick={()=>openDetail(c)}>
                <div className="cc-header">
                  <div><div className="cc-id">{c.id}</div><div className="cc-violation">{c.violation}</div></div>
                  <div className="status-badge" style={{color:si.color,background:si.bg}}>{si.label}</div>
                </div>
                <div className="cc-meta"><span>👤 {c.anon?"Anonymous":c.workerName}</span><span>🏢 {c.employer||"—"}</span><span>📍 {c.state}</span>{c.wagesStolen>0&&<span style={{color:"var(--red)"}}>💸 ₹{c.wagesStolen.toLocaleString("en-IN")}</span>}</div>
                <div className="cc-desc">{c.description?.substring(0,120)}...</div>
                {c.status==="hr_review"&&<div className="cc-timer"><span style={{color:"var(--text2)",fontSize:12}}>Resolution deadline:</span><div className="timer-bar"><div className="timer-fill" style={{width:`${Math.min((d/10)*100,100)}%`,background:d>=8?"var(--red)":d>=5?"var(--amber)":"var(--green)"}}/></div><span style={{fontSize:12,fontWeight:600,color:d>=8?"var(--red)":"var(--text2)"}}>Day {d}/10</span></div>}
              </div>
            );
          })}
        </div>
      )}
      {selected&&(
        <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&setSelected(null)}>
          <div className="modal">
            <div className="modal-title"><span>{selected.id}</span><button className="modal-close" onClick={()=>setSelected(null)}>✕</button></div>
            <div className="detail-row"><span className="detail-label">Violation</span><span className="detail-val">{selected.violation}</span></div>
            <div className="detail-row"><span className="detail-label">Worker</span><span className="detail-val">{selected.anon?"Anonymous":selected.workerName}</span></div>
            <div className="detail-row"><span className="detail-label">Phone</span><span className="detail-val">{selected.phone||"—"}</span></div>
            <div className="detail-row"><span className="detail-label">Employer</span><span className="detail-val">{selected.employer}</span></div>
            <div className="detail-row"><span className="detail-label">State</span><span className="detail-val">{selected.state}</span></div>
            <div className="detail-row"><span className="detail-label">Filed</span><span className="detail-val">{new Date(selected.filedAt).toLocaleDateString("en-IN")} · Day {getDaysAgo(selected.filedAt)}/10</span></div>
            {selected.wagesStolen>0&&<div className="detail-row"><span className="detail-label">Wages stolen</span><span className="detail-val" style={{color:"var(--red)"}}>₹{selected.wagesStolen.toLocaleString("en-IN")}</span></div>}
            <div style={{margin:"14px 0 6px",fontSize:13,fontWeight:600}}>Complaint</div>
            <div style={{fontSize:13,color:"var(--text2)",lineHeight:1.7,background:"var(--bg3)",borderRadius:8,padding:12,marginBottom:14}}>{selected.description}</div>
            <div style={{fontSize:13,fontWeight:600,marginBottom:6}}>HR Notes</div>
            <textarea className="notes-area" value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Document steps taken..."/>
            {selected.status!=="resolved"&&<div className="action-row"><button className="btn-primary green" onClick={markResolved}>✅ Mark Resolved</button><button className="btn-ghost" onClick={saveNotes}>💾 Save Notes</button><button className="btn-primary red" onClick={escalateNow}>⬆ Escalate to Govt</button></div>}
            {selected.status==="resolved"&&<div style={{marginTop:12,fontSize:13,color:"var(--green)"}}>✅ This complaint has been resolved.</div>}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── GOV DASHBOARD ──────────────────────────────────────────────────────────
function GovDashboard({ complaints, updateComplaint, selected, setSelected }) {
  const [tab,setTab]=useState("escalated");
  const [filterState,setFilterState]=useState("all");
  const [filterViolation,setFilterViolation]=useState("all");
  const [notes,setNotes]=useState("");
  const escalated=complaints.filter(c=>c.status==="escalated");
  const resolved=complaints.filter(c=>c.status==="resolved");
  const allForGov=complaints.filter(c=>c.status==="escalated"||c.status==="resolved");
  const displayed=(tab==="escalated"?escalated:tab==="resolved"?resolved:allForGov).filter(c=>filterState==="all"||c.state===filterState).filter(c=>filterViolation==="all"||c.violation===filterViolation);
  const stateCounts={};allForGov.forEach(c=>{stateCounts[c.state]=(stateCounts[c.state]||0)+1;});
  const violationCounts={};allForGov.forEach(c=>{violationCounts[c.violation]=(violationCounts[c.violation]||0)+1;});
  const totalWages=allForGov.reduce((s,c)=>s+(c.wagesStolen||0),0);
  function openDetail(c){setSelected(c);setNotes(c.govNotes||"");}
  async function markResolved(){const u={...selected,status:"resolved",govNotes:notes};updateComplaint(u);await notifyWebhook({event:"govt_resolved",caseId:selected.id,govNotes:notes,resolvedAt:new Date().toISOString()});setSelected(null);}
  function saveNotes(){updateComplaint({...selected,govNotes:notes});setSelected({...selected,govNotes:notes});}
  return (
    <div className="page-wide">
      <div className="page-title" style={{color:"var(--green)"}}>Government Portal</div>
      <div className="page-subtitle">Escalated labour complaints requiring official intervention</div>
      <div className="stat-grid">
        <div className="stat-card"><div className="stat-num" style={{color:"var(--amber)"}}>{escalated.length}</div><div className="stat-label">Pending Action</div></div>
        <div className="stat-card"><div className="stat-num" style={{color:"var(--green)"}}>{resolved.length}</div><div className="stat-label">Resolved</div></div>
        <div className="stat-card"><div className="stat-num" style={{color:"var(--red)",fontSize:22}}>₹{totalWages>0?(totalWages/1000).toFixed(1)+"K":"0"}</div><div className="stat-label">Wages Stolen</div></div>
        <div className="stat-card"><div className="stat-num" style={{color:"var(--blue)"}}>{Object.keys(stateCounts).length}</div><div className="stat-label">States Affected</div></div>
      </div>
      <div className="tabs">
        {[["escalated",`Escalated (${escalated.length})`],["resolved",`Resolved (${resolved.length})`],["analytics","Analytics"]].map(([v,l])=>(
          <button key={v} className={`tab${tab===v?" active":""}`} onClick={()=>setTab(v)}>{l}</button>
        ))}
      </div>
      {tab==="analytics"&&(
        <div>
          <div className="section-title">Complaints by State</div>
          <div className="heat-grid">
            {Object.entries(stateCounts).sort((a,b)=>b[1]-a[1]).map(([st,count])=>(
              <div key={st} className="heat-cell">
                <div className="heat-state">{STATES.find(s=>s.value===st)?.label||st}</div>
                <div className="heat-count" style={{color:count>=3?"var(--red)":count>=2?"var(--amber)":"var(--green)"}}>{count}</div>
                <div className="heat-label">complaint{count!==1?"s":""}</div>
              </div>
            ))}
          </div>
          <div className="section-title" style={{marginTop:24}}>Violations Breakdown</div>
          {Object.entries(violationCounts).sort((a,b)=>b[1]-a[1]).map(([v,count])=>(
            <div key={v} style={{display:"flex",alignItems:"center",gap:12,marginBottom:10}}>
              <div style={{fontSize:13,color:"var(--text2)",minWidth:180}}>{v}</div>
              <div style={{flex:1,height:6,background:"var(--bg3)",borderRadius:3,overflow:"hidden"}}><div style={{width:`${(count/allForGov.length)*100}%`,height:"100%",background:"var(--green)",borderRadius:3}}/></div>
              <div style={{fontSize:13,fontWeight:600,minWidth:24}}>{count}</div>
            </div>
          ))}
        </div>
      )}
      {tab!=="analytics"&&(
        <>
          <div className="filter-row">
            <select className="filter-select" value={filterState} onChange={e=>setFilterState(e.target.value)}>
              <option value="all">All States</option>
              {STATES.map(s=><option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
            <select className="filter-select" value={filterViolation} onChange={e=>setFilterViolation(e.target.value)}>
              <option value="all">All Violations</option>
              {VIOLATION_TYPES.map(v=><option key={v.id} value={v.label}>{v.label}</option>)}
            </select>
          </div>
          {displayed.length===0?<div className="empty-state"><div className="icon">✅</div>No complaints in this category.</div>:(
            <div className="complaint-list">
              {displayed.map(c=>{
                const si=getStatusInfo(c);
                return (
                  <div key={c.id} className="complaint-card" onClick={()=>openDetail(c)}>
                    <div className="cc-header"><div><div className="cc-id">{c.id}</div><div className="cc-violation">{c.violation}</div></div><div className="status-badge" style={{color:si.color,background:si.bg}}>{si.label}</div></div>
                    <div className="cc-meta"><span>👤 {c.anon?"Anonymous":c.workerName}</span><span>🏢 {c.employer||"—"}</span><span>📍 {c.state}</span><span>📅 Day {getDaysAgo(c.filedAt)} since filing</span>{c.wagesStolen>0&&<span style={{color:"var(--red)"}}>💸 ₹{c.wagesStolen.toLocaleString("en-IN")}</span>}</div>
                    <div className="cc-desc">{c.description?.substring(0,130)}...</div>
                    {c.hrNotes&&<div style={{marginTop:8,fontSize:12,color:"var(--text3)",fontStyle:"italic"}}>HR note: {c.hrNotes}</div>}
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}
      {selected&&(
        <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&setSelected(null)}>
          <div className="modal">
            <div className="modal-title"><span>{selected.id}</span><button className="modal-close" onClick={()=>setSelected(null)}>✕</button></div>
            <div className="detail-row"><span className="detail-label">Violation</span><span className="detail-val">{selected.violation}</span></div>
            <div className="detail-row"><span className="detail-label">Worker</span><span className="detail-val">{selected.anon?"Anonymous":selected.workerName}</span></div>
            <div className="detail-row"><span className="detail-label">Employer</span><span className="detail-val">{selected.employer}</span></div>
            <div className="detail-row"><span className="detail-label">State</span><span className="detail-val">{selected.state}</span></div>
            <div className="detail-row"><span className="detail-label">Filed</span><span className="detail-val">{new Date(selected.filedAt).toLocaleDateString("en-IN")} ({getDaysAgo(selected.filedAt)} days ago)</span></div>
            {selected.wagesStolen>0&&<div className="detail-row"><span className="detail-label">Wages stolen</span><span className="detail-val" style={{color:"var(--red)"}}>₹{selected.wagesStolen.toLocaleString("en-IN")}</span></div>}
            <div style={{margin:"14px 0 6px",fontSize:13,fontWeight:600}}>Complaint</div>
            <div style={{fontSize:13,color:"var(--text2)",lineHeight:1.7,background:"var(--bg3)",borderRadius:8,padding:12,marginBottom:8}}>{selected.description}</div>
            {selected.hrNotes&&<><div style={{fontSize:13,fontWeight:600,marginBottom:4,marginTop:8}}>HR Notes</div><div style={{fontSize:13,color:"var(--text2)",lineHeight:1.6,background:"var(--bg3)",borderRadius:8,padding:12,marginBottom:8}}>{selected.hrNotes}</div></>}
            <div style={{fontSize:13,fontWeight:600,marginBottom:6,marginTop:10}}>Official Action Notes</div>
            <textarea className="notes-area" value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Document official steps taken..."/>
            {selected.status!=="resolved"&&<div className="action-row"><button className="btn-primary green" onClick={markResolved}>✅ Mark Resolved</button><button className="btn-ghost" onClick={saveNotes}>💾 Save Notes</button></div>}
            {selected.status==="resolved"&&<div style={{marginTop:12,fontSize:13,color:"var(--green)"}}>✅ Officially resolved.</div>}
          </div>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// ─── BUSINESSVOICE — STANDALONE B2B PRODUCT ────────────────────────────────
// ═══════════════════════════════════════════════════════════════════════════
function BusinessVoice({ onSwitch }) {
  const [bvView, setBvView] = useState("dashboard");
  const [grievances, setGrievances] = useState(BV_GRIEVANCES_INIT);
  const [selectedGr, setSelectedGr] = useState(null);
  const [showLogModal, setShowLogModal] = useState(false);

  const open = grievances.filter(g=>g.status==="open");
  const inProgress = grievances.filter(g=>g.status==="in_progress");
  const resolved = grievances.filter(g=>g.status==="resolved");
  const highRisk = grievances.filter(g=>g.severity==="high"&&g.status!=="resolved");
  const totalDisputed = grievances.filter(g=>g.status!=="resolved").reduce((s,g)=>s+g.amount,0);

  // Risk score: 100 - (open*15) - (highRisk.length*10) - (inProgress*5)
  const riskScore = Math.max(0, Math.min(100, 100 - open.length*15 - highRisk.length*8 - inProgress.length*4));

  function addGrievance(g) { setGrievances(prev=>[g,...prev]); }
  function updateGrievance(u) { setGrievances(prev=>prev.map(g=>g.id===u.id?u:g)); }

  return (
    <div className="bv-app">
      <BVNav bvView={bvView} setBvView={setBvView} onSwitch={onSwitch} urgent={open.length+highRisk.length}/>
      <div className="bv-layout">
        <BVSidebar bvView={bvView} setBvView={setBvView} open={open.length} highRisk={highRisk.length} showLogModal={()=>setShowLogModal(true)}/>
        <div className="bv-content">
          {bvView==="dashboard"&&<BVDashboard open={open} inProgress={inProgress} resolved={resolved} highRisk={highRisk} totalDisputed={totalDisputed} riskScore={riskScore} grievances={grievances} setSelectedGr={setSelectedGr} setBvView={setBvView} showLogModal={()=>setShowLogModal(true)}/>}
          {bvView==="grievances"&&<BVGrievances grievances={grievances} setSelectedGr={setSelectedGr} showLogModal={()=>setShowLogModal(true)}/>}
          {bvView==="compliance"&&<BVCompliance riskScore={riskScore}/>}
          {bvView==="advisor"&&<BVAdvisor/>}
          {bvView==="analytics"&&<BVAnalytics grievances={grievances}/>}
          {bvView==="reports"&&<BVReports grievances={grievances} riskScore={riskScore}/>}
          {bvView==="policies"&&<BVPolicies/>}
          {bvView==="settings"&&<BVSettings/>}
        </div>
      </div>

      {/* GRIEVANCE DETAIL MODAL */}
      {selectedGr&&<BVGrievanceModal g={selectedGr} onClose={()=>setSelectedGr(null)} updateGrievance={updateGrievance}/>}

      {/* LOG NEW GRIEVANCE MODAL */}
      {showLogModal&&<BVLogModal onClose={()=>setShowLogModal(false)} addGrievance={addGrievance} total={grievances.length}/>}
    </div>
  );
}

function BVNav({ bvView, setBvView, onSwitch, urgent }) {
  return (
    <nav className="bv-nav">
      <div className="bv-nav-left">
        <div className="bv-logo" onClick={onSwitch}><span className="w">Business</span><span className="v">Voice</span></div>
        <div className="bv-badge">B2B COMPLIANCE</div>
        <div className="bv-tier">PRO</div>
      </div>
      <div className="bv-nav-center">
        {[["dashboard","Overview"],["grievances","Grievances"],["compliance","Compliance"],["advisor","AI Advisor"],["analytics","Analytics"],["reports","Reports"]].map(([id,label])=>(
          <button key={id} className={`bv-nav-btn${bvView===id?" bv-active":""}`} onClick={()=>setBvView(id)}>{label}</button>
        ))}
      </div>
      <div className="bv-nav-right">
        {urgent>0&&<span style={{fontSize:12,color:"var(--red)",fontWeight:600}}>⚠️ {urgent} urgent</span>}
        <div className="bv-avatar">HR</div>
        <button className="switch-btn" onClick={onSwitch}>Back to WorkerVoice</button>
      </div>
    </nav>
  );
}

function BVSidebar({ bvView, setBvView, open, highRisk, showLogModal }) {
  return (
    <div className="bv-sidebar">
      <button className="bv-btn bv-btn-purple" style={{width:"100%",marginBottom:12,fontSize:13}} onClick={showLogModal}>+ Log Grievance</button>
      <div className="bv-sidebar-sec">Workspace</div>
      {[["dashboard","◻","Overview",null],["grievances","📋","Grievances",open>0?open:null],["compliance","✅","Compliance",null],["policies","📄","Policies","1"]].map(([id,icon,label,chip])=>(
        <button key={id} className={`bv-sb-btn${bvView===id?" bv-sb-active":""}`} onClick={()=>setBvView(id)}>
          <span className="bv-sb-icon">{icon}</span>{label}
          {chip&&<span className={`bv-sb-chip${highRisk>0?" chip-red":" chip-amber"}`}>{chip}</span>}
        </button>
      ))}
      <div className="bv-sidebar-sec">Intelligence</div>
      {[["advisor","🤖","AI Advisor",null],["analytics","📊","Analytics",null],["reports","📑","Reports",null]].map(([id,icon,label])=>(
        <button key={id} className={`bv-sb-btn${bvView===id?" bv-sb-active":""}`} onClick={()=>setBvView(id)}>
          <span className="bv-sb-icon">{icon}</span>{label}
        </button>
      ))}
      <div className="bv-sidebar-sec">Account</div>
      <button className={`bv-sb-btn${bvView==="settings"?" bv-sb-active":""}`} onClick={()=>setBvView("settings")}><span className="bv-sb-icon">⚙️</span>Settings</button>

      {/* Urgency widget */}
      {open>0&&(
        <div style={{margin:"auto 0 0",padding:"16px 8px 0"}}>
          <div style={{background:"rgba(239,68,68,0.08)",border:"0.5px solid rgba(239,68,68,0.25)",borderRadius:8,padding:"12px",fontSize:12,lineHeight:1.6}}>
            <div style={{fontWeight:700,color:"var(--red)",marginBottom:4}}>⚠️ {open} open grievance{open>1?"s":""}</div>
            <div style={{color:"var(--text2)"}}>Resolve within your SLA window to avoid compliance risk.</div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── BV DASHBOARD ──────────────────────────────────────────────────────────
function BVDashboard({ open, inProgress, resolved, highRisk, totalDisputed, riskScore, grievances, setSelectedGr, setBvView, showLogModal }) {
  const ringColor = riskScore>=80?"#22c55e":riskScore>=55?"#f59e0b":"#ef4444";
  const riskLabel = riskScore>=80?"LOW RISK":riskScore>=55?"MODERATE RISK":"HIGH RISK";

  return (
    <div>
      <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:6}}>
        <div>
          <div className="page-title">BusinessVoice Dashboard</div>
          <div className="page-subtitle">Internal grievance & compliance overview · TechManufacture Pvt Ltd</div>
        </div>
        <button className="bv-btn bv-btn-purple" onClick={showLogModal}>+ Log New Grievance</button>
      </div>

      {highRisk.length>0&&<div className="bv-alert bv-alert-red"><span style={{fontSize:18}}>⚠️</span><div><strong>{highRisk.length} high-severity grievance{highRisk.length>1?"s":""} unresolved</strong> — assign an HR owner immediately. These create direct legal liability.</div></div>}

      {/* STATS */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(148px,1fr))",gap:12,marginBottom:20}}>
        {[[open.length,"Open","var(--red)"],[inProgress.length,"In Progress","var(--amber)"],[resolved.length,"Resolved","var(--green)"],[highRisk.length,"High Severity","#f87171"],[totalDisputed>0?"₹"+(totalDisputed/1000).toFixed(1)+"K":"₹0","Amount Disputed","var(--amber)"]].map(([num,label,color],i)=>(
          <div key={i} className="bv-stat"><div className="bv-stat-num" style={{color,fontSize:num.toString().length>4?22:32}}>{num}</div><div className="bv-stat-label">{label}</div></div>
        ))}
      </div>

      <div className="bv-two">
        {/* Recent Grievances */}
        <div className="bv-card">
          <div className="bv-card-title">Active Grievances
            <button className="bv-btn-ghost" style={{fontSize:11,padding:"3px 10px"}} onClick={()=>setBvView("grievances")}>View All →</button>
          </div>
          {[...open,...inProgress].slice(0,4).map(g=>(
            <div key={g.id} className="bv-gr-row" onClick={()=>setSelectedGr(g)} style={{cursor:"pointer"}}>
              <div className="bv-gr-dot" style={{background:g.severity==="high"?"var(--red)":"var(--amber)"}}/>
              <div className="bv-gr-info">
                <div className="bv-gr-title">{g.type}</div>
                <div className="bv-gr-meta">{g.employee} · {g.dept} · {getDaysAgo(g.filed)}d ago</div>
              </div>
              <span className="bv-chip" style={{background:g.status==="open"?"rgba(239,68,68,0.12)":"rgba(245,158,11,0.12)",color:g.status==="open"?"var(--red)":"var(--amber)"}}>{g.status==="open"?"OPEN":"IN PROGRESS"}</span>
            </div>
          ))}
          {open.length+inProgress.length===0&&<div style={{fontSize:13,color:"var(--text3)",textAlign:"center",padding:"20px 0"}}>✅ No active grievances</div>}
        </div>

        {/* Risk Score */}
        <div className="bv-card">
          <div className="bv-card-title">Compliance Risk Score</div>
          <div style={{display:"flex",alignItems:"center",gap:20,marginBottom:16}}>
            <div className="bv-ring-wrap">
              <svg width="88" height="88" viewBox="0 0 88 88">
                <circle cx="44" cy="44" r="36" fill="none" stroke="var(--bg3)" strokeWidth="9"/>
                <circle cx="44" cy="44" r="36" fill="none" stroke={ringColor} strokeWidth="9" strokeDasharray={`${(riskScore/100)*226} 226`} strokeLinecap="round"/>
              </svg>
              <div className="bv-ring-num" style={{color:ringColor}}>{riskScore}</div>
            </div>
            <div>
              <div style={{fontSize:17,fontWeight:700,fontFamily:"Barlow Condensed,sans-serif",color:ringColor,marginBottom:5}}>{riskLabel}</div>
              <div style={{fontSize:12,color:"var(--text2)",lineHeight:1.6,maxWidth:180}}>Based on {open.length} open and {highRisk.length} high-severity unresolved grievances.</div>
            </div>
          </div>
          <div className="bv-sidebar-sec" style={{padding:"0 0 8px"}}>Score Breakdown</div>
          {[["Open grievances",Math.max(0,100-open.length*15),"red"],["High-severity cases",Math.max(0,100-highRisk.length*12),"amber"],["Resolution rate",resolved.length>0?Math.round(resolved.length/(grievances.length)*100):100,"green"],["Compliance filings",72,"amber"]].map(([label,score,color])=>(
            <div key={label} className="bv-heat-row">
              <div className="bv-heat-label">{label}</div>
              <div className="bv-heat-bar"><div className="bv-progress"><div className="bv-progress-fill" style={{width:`${Math.min(100,score)}%`,background:`var(--${color})`}}/></div></div>
              <div className="bv-heat-val" style={{color:`var(--${color})`}}>{Math.min(100,score)}%</div>
            </div>
          ))}
        </div>
      </div>

      {/* Compliance Snapshot */}
      <div className="bv-card" style={{marginBottom:16}}>
        <div className="bv-card-title">Compliance Snapshot — April 2025
          <button className="bv-btn-ghost" style={{fontSize:11,padding:"3px 10px"}} onClick={()=>setBvView("compliance")}>Full Calendar →</button>
        </div>
        {BV_COMPLIANCE.map(item=>(
          <div key={item.id} className="bv-comp-row">
            <div className="bv-comp-icon" style={{background:item.color==="red"?"rgba(239,68,68,0.12)":item.color==="amber"?"rgba(245,158,11,0.1)":item.color==="green"?"rgba(34,197,94,0.1)":"rgba(96,165,250,0.1)"}}>{item.icon}</div>
            <div className="bv-comp-info"><div className="bv-comp-title">{item.title}</div><div className="bv-comp-due">{item.due}</div></div>
            <span className="bv-chip" style={{background:item.color==="red"?"rgba(239,68,68,0.12)":item.color==="amber"?"rgba(245,158,11,0.1)":item.color==="green"?"rgba(34,197,94,0.1)":"rgba(96,165,250,0.1)",color:`var(--${item.color})`}}>
              {item.status==="overdue"?"OVERDUE":item.status==="pending"?"PENDING":item.status==="action"?"ACTION NEEDED":item.status==="done"?"DONE":"REVIEW"}
            </span>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bv-sidebar-sec">Quick Actions</div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10}}>
        {[["+ Log Grievance","Log a new internal complaint via HR",showLogModal,"rgba(167,139,250,0.12)","#a78bfa"],["Generate Report","Export PDF for audit readiness",()=>setBvView("reports"),"rgba(34,197,94,0.1)","var(--green)"],["Ask AI Advisor","Instant legal compliance guidance",()=>setBvView("advisor"),"rgba(96,165,250,0.1)","var(--blue)"]].map(([title,sub,fn,bg,color])=>(
          <div key={title} onClick={fn} style={{background:bg,border:`1px solid ${color}33`,borderRadius:10,padding:"14px 16px",cursor:"pointer",transition:"all 0.15s"}}
               onMouseEnter={e=>e.currentTarget.style.transform="translateY(-2px)"}
               onMouseLeave={e=>e.currentTarget.style.transform="translateY(0)"}>
            <div style={{fontSize:14,fontWeight:700,color,marginBottom:4,fontFamily:"Barlow Condensed,sans-serif"}}>{title}</div>
            <div style={{fontSize:12,color:"var(--text2)"}}>{sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── BV GRIEVANCES ─────────────────────────────────────────────────────────
function BVGrievances({ grievances, setSelectedGr, showLogModal }) {
  const [filter,setFilter]=useState("all");
  const [search,setSearch]=useState("");
  const filtered=grievances.filter(g=>filter==="all"||g.status===filter).filter(g=>!search||(g.employee+g.dept+g.type).toLowerCase().includes(search.toLowerCase()));
  return (
    <div>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:24}}>
        <div><div className="page-title">Internal Grievance Log</div><div className="page-subtitle">HR-logged complaints from employees · {grievances.length} total</div></div>
        <button className="bv-btn bv-btn-purple" onClick={showLogModal}>+ Log Grievance</button>
      </div>
      <div className="tabs">
        {[["all","All"],["open","Open"],["in_progress","In Progress"],["resolved","Resolved"]].map(([v,l])=>(
          <button key={v} className={`tab${filter===v?" active":""}`} onClick={()=>setFilter(v)}>{l}</button>
        ))}
      </div>
      <input className="search-input" placeholder="Search by employee, department, or type..." value={search} onChange={e=>setSearch(e.target.value)}/>
      {filtered.length===0?<div className="empty-state"><div className="icon">📭</div>No grievances match this filter.</div>:(
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          {filtered.map(g=>(
            <div key={g.id} className="bv-card" style={{cursor:"pointer",borderColor:g.severity==="high"&&g.status!=="resolved"?"rgba(239,68,68,0.3)":"var(--border)"}} onClick={()=>setSelectedGr(g)}>
              <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:12,marginBottom:8}}>
                <div>
                  <div style={{fontSize:11,color:"var(--text3)",fontFamily:"Barlow Condensed,sans-serif",fontWeight:600,letterSpacing:"0.06em",marginBottom:4}}>{g.id}</div>
                  <div style={{fontSize:17,fontWeight:700,fontFamily:"Barlow Condensed,sans-serif",marginBottom:4}}>{g.type}</div>
                  <div style={{display:"flex",gap:14,flexWrap:"wrap",fontSize:12,color:"var(--text2)"}}>
                    <span>👤 {g.employee}</span><span>🏢 {g.dept}</span><span>📅 {getDaysAgo(g.filed)} days ago</span>
                    {g.amount>0&&<span style={{color:"var(--red)"}}>💸 ₹{g.amount.toLocaleString("en-IN")}</span>}
                  </div>
                </div>
                <div style={{textAlign:"right",flexShrink:0,display:"flex",flexDirection:"column",gap:5}}>
                  <span className="bv-chip" style={{background:g.status==="resolved"?"rgba(34,197,94,0.12)":g.status==="open"?"rgba(239,68,68,0.12)":"rgba(245,158,11,0.1)",color:g.status==="resolved"?"var(--green)":g.status==="open"?"var(--red)":"var(--amber)"}}>
                    {g.status==="resolved"?"RESOLVED":g.status==="open"?"OPEN":"IN PROGRESS"}
                  </span>
                  <span className="bv-chip" style={{background:g.severity==="high"?"rgba(239,68,68,0.1)":"rgba(245,158,11,0.08)",color:g.severity==="high"?"var(--red)":"var(--amber)"}}>{g.severity.toUpperCase()}</span>
                </div>
              </div>
              <div style={{fontSize:13,color:"var(--text2)",lineHeight:1.6,marginBottom:8}}>{g.desc}</div>
              <div style={{fontSize:11,color:"var(--blue)",background:"rgba(96,165,250,0.08)",borderRadius:6,padding:"5px 10px",display:"inline-block"}}>{g.legalRef}</div>
              {g.resolution&&<div style={{marginTop:8,fontSize:12,color:"var(--green)",fontStyle:"italic"}}>✅ {g.resolution}</div>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── BV GRIEVANCE DETAIL MODAL ─────────────────────────────────────────────
function BVGrievanceModal({ g, onClose, updateGrievance }) {
  const [notes,setNotes]=useState(g.resolution||"");
  const [status,setStatus]=useState(g.status);
  function save(){updateGrievance({...g,resolution:notes,status});onClose();}
  return (
    <div className="bv-modal-overlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="bv-modal">
        <div className="bv-modal-title"><span>{g.id} — {g.type}</span><button className="modal-close" onClick={onClose}>✕</button></div>
        <div style={{display:"flex",gap:8,marginBottom:14}}>
          <span className="bv-chip" style={{background:g.severity==="high"?"rgba(239,68,68,0.12)":"rgba(245,158,11,0.1)",color:g.severity==="high"?"var(--red)":"var(--amber)"}}>{g.severity.toUpperCase()} SEVERITY</span>
          <span className="bv-chip" style={{background:"rgba(96,165,250,0.1)",color:"var(--blue)"}}>{g.dept}</span>
        </div>
        <div className="detail-row"><span className="detail-label">Employee</span><span className="detail-val">{g.employee}</span></div>
        <div className="detail-row"><span className="detail-label">Department</span><span className="detail-val">{g.dept}</span></div>
        <div className="detail-row"><span className="detail-label">Filed</span><span className="detail-val">{getDaysAgo(g.filed)} days ago</span></div>
        {g.amount>0&&<div className="detail-row"><span className="detail-label">Amount Disputed</span><span className="detail-val" style={{color:"var(--red)"}}>₹{g.amount.toLocaleString("en-IN")}</span></div>}

        <div style={{height:"0.5px",background:"var(--border)",margin:"14px 0"}}/>
        <div style={{fontSize:13,fontWeight:600,marginBottom:6}}>Description</div>
        <div style={{fontSize:13,color:"var(--text2)",lineHeight:1.7,background:"var(--bg3)",borderRadius:8,padding:12,marginBottom:12}}>{g.desc}</div>

        <div style={{fontSize:13,color:"var(--blue)",background:"rgba(96,165,250,0.08)",borderRadius:8,padding:"10px 12px",marginBottom:14,lineHeight:1.6}}>
          <strong>Legal Reference: </strong>{g.legalRef}<br/>
          <span style={{fontSize:12,color:"var(--text2)",marginTop:4,display:"block"}}>
            {g.type==="Harassment"&&"POSH Act §11: ICC must investigate within 90 days. Action mandatory. Non-compliance: ₹50K fine."}
            {g.type==="Wage Dispute"&&"Code on Wages 2019 §13: Overtime must be paid within wage period. Failure attracts fines under §54."}
            {g.type==="Wrongful Termination"&&"ID Act §25F: 30-day notice + 15 days/year severance mandatory for 240+ day workers."}
            {g.type==="PF Violation"&&"EPF Act §6: 12% employer contribution mandatory. Late deposit: 12% interest + up to 25% damages."}
            {g.type==="Unsafe Conditions"&&"OSH Code §3: Employer duty to provide safe workplace. Injury compensation mandatory."}
          </span>
        </div>

        <div style={{fontSize:13,fontWeight:600,marginBottom:6}}>Status</div>
        <div style={{display:"flex",gap:8,marginBottom:12}}>
          {["open","in_progress","resolved"].map(s=>(
            <button key={s} onClick={()=>setStatus(s)} style={{padding:"6px 14px",borderRadius:20,border:"1px solid var(--border2)",background:status===s?"var(--bg3)":"none",color:status===s?"var(--text)":"var(--text2)",cursor:"pointer",fontSize:12,fontWeight:status===s?600:400}}>
              {s==="open"?"Open":s==="in_progress"?"In Progress":"Resolved"}
            </button>
          ))}
        </div>

        <div style={{fontSize:13,fontWeight:600,marginBottom:6}}>HR Resolution Notes</div>
        <textarea className="notes-area" value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Document investigation steps, decisions taken, evidence gathered, and final resolution..."/>

        <div style={{display:"flex",gap:10,marginTop:14}}>
          <button className="bv-btn bv-btn-green" onClick={save}>💾 Save Changes</button>
          <button className="bv-btn-ghost" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

// ─── BV LOG MODAL ──────────────────────────────────────────────────────────
function BVLogModal({ onClose, addGrievance, total }) {
  const [employee,setEmployee]=useState("");
  const [dept,setDept]=useState("");
  const [type,setType]=useState("Wage Dispute");
  const [severity,setSeverity]=useState("med");
  const [desc,setDesc]=useState("");
  const [amount,setAmount]=useState("");

  const BV_TYPES=["Wage Dispute","Harassment","Wrongful Termination","PF Violation","Unsafe Conditions","Overtime Violation","Discrimination","Retaliation","Other"];
  const DEPTS=["Engineering","Marketing","Operations","Finance","HR","Sales","Logistics","Customer Support","IT","Legal"];
  const LEGAL_MAP={"Wage Dispute":"Code on Wages 2019 §13","Harassment":"POSH Act 2013 §11","Wrongful Termination":"ID Act §25F","PF Violation":"EPF Act §6","Unsafe Conditions":"OSH Code 2020 §3","Overtime Violation":"Code on Wages 2019 §13","Discrimination":"Equal Remuneration Act","Retaliation":"ID Act §33","Other":"Labour Codes 2020"};

  function submit(){
    if(!employee||!desc) return;
    const id="BV-"+(total+1).toString().padStart(3,"0");
    addGrievance({id,employee,dept:dept||"Unspecified",type,severity,status:"open",filed:new Date(),desc,resolution:"",legalRef:LEGAL_MAP[type]||"Labour Codes 2020",amount:parseFloat(amount)||0});
    onClose();
  }

  return (
    <div className="bv-modal-overlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="bv-modal">
        <div className="bv-modal-title"><span>Log Internal Grievance</span><button className="modal-close" onClick={onClose}>✕</button></div>
        <div className="bv-alert bv-alert-purple" style={{marginBottom:16}}>
          <span>💡</span>
          <span>BusinessVoice is separate from the worker-facing WorkerVoice app. Log grievances reported internally via email, WhatsApp, or in-person to HR.</span>
        </div>
        <div className="bv-field-row" style={{marginBottom:0}}>
          <div className="bv-field"><label>Employee Name</label><input value={employee} onChange={e=>setEmployee(e.target.value)} placeholder="Full name"/></div>
          <div className="bv-field"><label>Department</label>
            <select value={dept} onChange={e=>setDept(e.target.value)}>
              <option value="">Select dept...</option>
              {DEPTS.map(d=><option key={d} value={d}>{d}</option>)}
            </select>
          </div>
        </div>
        <div className="bv-field-row" style={{marginBottom:0}}>
          <div className="bv-field"><label>Grievance Type</label>
            <select value={type} onChange={e=>setType(e.target.value)}>
              {BV_TYPES.map(t=><option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div className="bv-field"><label>Severity</label>
            <select value={severity} onChange={e=>setSeverity(e.target.value)}>
              <option value="low">Low</option><option value="med">Medium</option><option value="high">High</option>
            </select>
          </div>
        </div>
        <div className="bv-field"><label>Description (as reported by employee)</label>
          <textarea value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Describe what the employee reported — include dates, witnesses, and evidence mentioned..."/>
        </div>
        <div className="bv-field"><label>Amount in Dispute (₹) — if applicable</label>
          <input type="number" value={amount} onChange={e=>setAmount(e.target.value)} placeholder="e.g. 8400"/>
        </div>
        <div style={{fontSize:12,color:"var(--blue)",background:"rgba(96,165,250,0.08)",borderRadius:8,padding:"8px 12px",marginBottom:14}}>
          <strong>Auto-detected legal reference:</strong> {LEGAL_MAP[type]||"Labour Codes 2020"}
        </div>
        <div style={{display:"flex",gap:10}}>
          <button className="bv-btn bv-btn-purple" onClick={submit} disabled={!employee||!desc} style={{opacity:!employee||!desc?0.5:1}}>Log Grievance</button>
          <button className="bv-btn-ghost" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

// ─── BV COMPLIANCE ─────────────────────────────────────────────────────────
function BVCompliance({ riskScore }) {
  const ringColor=riskScore>=80?"#22c55e":riskScore>=55?"#f59e0b":"#ef4444";
  return (
    <div>
      <div className="page-title">Compliance Calendar</div>
      <div className="page-subtitle">Track all statutory filings, deadlines, and upcoming regulatory obligations</div>
      <div className="bv-two" style={{marginBottom:20}}>
        <div className="bv-card" style={{display:"flex",alignItems:"center",gap:20}}>
          <div className="bv-ring-wrap">
            <svg width="88" height="88" viewBox="0 0 88 88"><circle cx="44" cy="44" r="36" fill="none" stroke="var(--bg3)" strokeWidth="9"/><circle cx="44" cy="44" r="36" fill="none" stroke={ringColor} strokeWidth="9" strokeDasharray={`${(riskScore/100)*226} 226`} strokeLinecap="round"/></svg>
            <div className="bv-ring-num" style={{color:ringColor}}>{riskScore}</div>
          </div>
          <div>
            <div style={{fontSize:16,fontWeight:700,fontFamily:"Barlow Condensed,sans-serif",color:ringColor,marginBottom:4}}>{riskScore>=80?"COMPLIANT":riskScore>=55?"MODERATE RISK":"HIGH RISK"}</div>
            <div style={{fontSize:12,color:"var(--text2)",lineHeight:1.6}}>Resolve open grievances and pending filings to improve your score.</div>
          </div>
        </div>
        <div className="bv-card">
          <div className="bv-card-title">Filing Score Breakdown</div>
          {[["PF / EPFO",65,"amber"],["ESI Compliance",70,"amber"],["Wage Compliance",88,"green"],["Safety (OSH)",92,"green"],["POSH Act",100,"green"]].map(([label,score,color])=>(
            <div key={label} className="bv-heat-row">
              <div className="bv-heat-label">{label}</div>
              <div className="bv-heat-bar"><div className="bv-progress"><div className="bv-progress-fill" style={{width:`${score}%`,background:`var(--${color})`}}/></div></div>
              <div className="bv-heat-val" style={{color:`var(--${color})`}}>{score}%</div>
            </div>
          ))}
        </div>
      </div>

      <div className="bv-sidebar-sec">All Compliance Items</div>
      <div className="bv-card" style={{marginBottom:16}}>
        {BV_COMPLIANCE.map(item=>(
          <div key={item.id} className="bv-comp-row">
            <div className="bv-comp-icon" style={{background:item.color==="red"?"rgba(239,68,68,0.12)":item.color==="amber"?"rgba(245,158,11,0.1)":item.color==="green"?"rgba(34,197,94,0.1)":"rgba(96,165,250,0.1)"}}>{item.icon}</div>
            <div className="bv-comp-info"><div className="bv-comp-title">{item.title}</div><div className="bv-comp-due">{item.due}</div></div>
            <div style={{display:"flex",gap:8,alignItems:"center"}}>
              <span className="bv-chip" style={{background:item.color==="red"?"rgba(239,68,68,0.12)":item.color==="amber"?"rgba(245,158,11,0.1)":item.color==="green"?"rgba(34,197,94,0.1)":"rgba(96,165,250,0.1)",color:`var(--${item.color})`}}>
                {item.status==="action"?"ACTION NEEDED":item.status==="pending"?"PENDING":item.status==="done"?"DONE":"REVIEW"}
              </span>
              {item.status!=="done"&&<button className="bv-btn-ghost" style={{fontSize:11,padding:"3px 9px"}}>File Now</button>}
            </div>
          </div>
        ))}
      </div>

      <div className="bv-sidebar-sec">Upcoming Obligations — Next 90 Days</div>
      {[{date:"May 1",title:"Kerala Min Wage Revision",law:"Code on Wages 2019",action:"Update payroll. Unskilled workers: ₹700/day effective.",urgent:true},{date:"May 15",title:"PF Monthly Deposit",law:"EPF Act §6",action:"Deposit 12% employer + 12% employee via EPFO Unified Portal.",urgent:false},{date:"May 21",title:"ESI Monthly Return",law:"ESI Act",action:"File Form 6 and deposit ESI contributions for April.",urgent:false},{date:"Jun 30",title:"POSH Annual Report",law:"POSH Act 2013",action:"Submit ICC annual report to District Officer.",urgent:false}].map((item,i)=>(
        <div key={i} className="bv-card" style={{marginBottom:10,borderColor:item.urgent?"rgba(245,158,11,0.3)":"var(--border)",display:"flex",gap:16,alignItems:"flex-start"}}>
          <div style={{minWidth:44,textAlign:"center"}}>
            <div style={{fontSize:20,fontWeight:800,fontFamily:"Barlow Condensed,sans-serif",color:item.urgent?"var(--amber)":"var(--text)"}}>{item.date.split(" ")[0]}</div>
            <div style={{fontSize:11,color:"var(--text3)"}}>{item.date.split(" ")[1]}</div>
          </div>
          <div style={{flex:1}}><div style={{fontSize:14,fontWeight:600,marginBottom:3}}>{item.title}</div><div style={{fontSize:11,color:"var(--blue)",marginBottom:5}}>{item.law}</div><div style={{fontSize:12,color:"var(--text2)",lineHeight:1.6}}>{item.action}</div></div>
          {item.urgent&&<span className="bv-chip" style={{background:"rgba(245,158,11,0.1)",color:"var(--amber)"}}>URGENT</span>}
        </div>
      ))}
    </div>
  );
}

// ─── BV AI ADVISOR ─────────────────────────────────────────────────────────
function BVAdvisor() {
  const [input,setInput]=useState("");
  const [msgs,setMsgs]=useState([{role:"ai",text:"Hello! I'm your BusinessVoice AI Compliance Advisor.\n\nI help businesses navigate Indian labour law — from responding to internal grievances, to PF/ESI filing, POSH compliance, audit preparation, and minimum wage revisions.\n\nWhat compliance challenge can I help with today?"}]);
  const chatRef=useRef(null);
  const QUICK=[{label:"PF deposit penalty?",q:"Our PF deposit is overdue. What are the penalties?"},{label:"Min wage 2025",q:"What are the new minimum wage requirements for Kerala in 2025?"},{label:"POSH obligations",q:"What are our POSH Act obligations as an employer?"},{label:"Audit preparation",q:"A labour inspector is coming next week. What should we prepare?"},{label:"Termination procedure",q:"What is the correct termination procedure under Indian law?"}];
  useEffect(()=>{if(chatRef.current) chatRef.current.scrollTop=chatRef.current.scrollHeight;},[msgs]);
  function send(q){
    const text=q||input.trim(); if(!text) return;
    setInput("");
    setMsgs(prev=>[...prev,{role:"user",text}]);
    setTimeout(()=>setMsgs(prev=>[...prev,{role:"ai",text:getBVAIResponse(text)}]),750);
  }
  return (
    <div>
      <div className="page-title">AI Compliance Advisor</div>
      <div className="page-subtitle">Instant guidance on Indian labour law, grievance response, and audit readiness — powered by AI</div>
      <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:14}}>
        {QUICK.map(q=><button key={q.label} onClick={()=>send(q.q)} style={{fontSize:11,background:"var(--bg2)",border:"1px solid var(--border)",color:"var(--text2)",padding:"5px 10px",borderRadius:20,cursor:"pointer"}}>{q.label}</button>)}
      </div>
      <div className="bv-chat-box" ref={chatRef}>
        {msgs.map((msg,i)=>(
          <div key={i} className={`bv-msg${msg.role==="user"?" bv-user":""}`}>
            <div className={`bv-av${msg.role==="ai"?" ai":" user"}`}>{msg.role==="ai"?"AI":"HR"}</div>
            <div className={`bv-bubble${msg.role==="ai"?" ai":" user"}`} style={{whiteSpace:"pre-line"}}>{msg.text}</div>
          </div>
        ))}
      </div>
      <div className="bv-chat-input-row">
        <input className="bv-chat-input" placeholder="Ask any labour law or compliance question..." value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()}/>
        <button className="bv-chat-send" onClick={()=>send()}>→</button>
      </div>
    </div>
  );
}

// ─── BV ANALYTICS ──────────────────────────────────────────────────────────
function BVAnalytics({ grievances }) {
  const byType={};grievances.forEach(g=>{byType[g.type]=(byType[g.type]||0)+1;});
  const byDept={};grievances.forEach(g=>{byDept[g.dept]=(byDept[g.dept]||0)+1;});
  const totalDisputed=grievances.reduce((s,g)=>s+g.amount,0);
  const resRate=grievances.length>0?Math.round((grievances.filter(g=>g.status==="resolved").length/grievances.length)*100):0;
  return (
    <div>
      <div className="page-title">Analytics</div>
      <div className="page-subtitle">Identify grievance patterns, high-risk departments, and root causes</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(148px,1fr))",gap:12,marginBottom:24}}>
        {[[grievances.length,"Total Grievances","var(--blue)"],[grievances.filter(g=>g.severity==="high").length,"High Severity","var(--red)"],[totalDisputed>0?"₹"+(totalDisputed/1000).toFixed(1)+"K":"₹0","Total Disputed","var(--amber)"],[resRate+"%","Resolution Rate","var(--green)"]].map(([n,l,c],i)=>(
          <div key={i} className="bv-stat"><div className="bv-stat-num" style={{color:c,fontSize:n.toString().length>4?22:32}}>{n}</div><div className="bv-stat-label">{l}</div></div>
        ))}
      </div>
      <div className="bv-two">
        <div className="bv-card">
          <div className="bv-card-title">Violations by Type</div>
          {Object.entries(byType).sort((a,b)=>b[1]-a[1]).map(([type,count])=>(
            <div key={type} className="bv-heat-row">
              <div className="bv-heat-label">{type}</div>
              <div className="bv-heat-bar"><div className="bv-progress"><div className="bv-progress-fill" style={{width:`${(count/grievances.length)*100}%`,background:"#a78bfa"}}/></div></div>
              <div className="bv-heat-val" style={{color:"#a78bfa"}}>{count}</div>
            </div>
          ))}
        </div>
        <div className="bv-card">
          <div className="bv-card-title">Violations by Department</div>
          {Object.entries(byDept).sort((a,b)=>b[1]-a[1]).map(([dept,count])=>(
            <div key={dept} className="bv-heat-row">
              <div className="bv-heat-label">{dept}</div>
              <div className="bv-heat-bar"><div className="bv-progress"><div className="bv-progress-fill" style={{width:`${(count/grievances.length)*100}%`,background:count>=2?"var(--red)":"var(--amber)"}}/></div></div>
              <div className="bv-heat-val" style={{color:count>=2?"var(--red)":"var(--amber)"}}>{count}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="bv-card">
        <div className="bv-card-title">AI-Generated Insights</div>
        {[{icon:"💡",text:"Harassment cases are disproportionately high. Conduct a mandatory POSH awareness session this quarter. Ensure ICC members are trained.",color:"blue"},{icon:"⚠️",text:"Average grievance resolution time exceeds 10 days. Assign dedicated HR owners per grievance type to speed up closure.",color:"amber"},{icon:"🔴",text:"Finance department has 1 unresolved PF violation over 30 days old. Risk of EPFO audit is elevated. File arrears immediately.",color:"red"},{icon:"✅",text:"Workplace safety compliance is strong. OSH audit passed with no major findings — document this for your annual report.",color:"green"}].map((item,i)=>(
          <div key={i} style={{display:"flex",gap:12,padding:"12px 0",borderBottom:i<3?"0.5px solid var(--border)":"none",fontSize:13,lineHeight:1.6}}>
            <span style={{fontSize:18,flexShrink:0}}>{item.icon}</span>
            <span style={{color:"var(--text2)"}}>{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── BV REPORTS ────────────────────────────────────────────────────────────
function BVReports({ grievances, riskScore }) {
  const [generated,setGenerated]=useState(false);
  const resolved=grievances.filter(g=>g.status==="resolved");
  const open=grievances.filter(g=>g.status==="open"||g.status==="in_progress");
  return (
    <div>
      <div className="page-title">Compliance Reports</div>
      <div className="page-subtitle">Generate audit-ready reports for labour inspectors, management, and board review</div>
      <div className="bv-two" style={{marginBottom:20}}>
        {[{title:"Labour Inspector Report",desc:"Summary of all grievances, resolutions, and legal compliance status. Designed for labour department audits.",tags:["PDF","Printable","Audit-Ready"],action:"Generate PDF Report"},{title:"Board Compliance Summary",desc:"Executive summary of risk score, unresolved issues, financial exposure, and compliance calendar.",tags:["PDF","Excel","Board-Level"],action:"Generate Board Report"},{title:"POSH Annual Report",desc:"ICC formation, complaints handled, awareness sessions, and annual statistics for District Officer submission.",tags:["PDF","Form-Ready"],action:"Generate POSH Report"},{title:"PF / ESI Reconciliation",desc:"Month-wise contribution vs. deposit comparison. Identifies gaps before EPFO audit.",tags:["Excel","Reconciliation"],action:"Generate Reconciliation"}].map((r,i)=>(
          <div key={i} className="bv-card">
            <div style={{fontSize:15,fontWeight:700,fontFamily:"Barlow Condensed,sans-serif",marginBottom:6}}>{r.title}</div>
            <div style={{fontSize:12,color:"var(--text2)",lineHeight:1.6,marginBottom:10}}>{r.desc}</div>
            <div style={{display:"flex",gap:5,flexWrap:"wrap",marginBottom:12}}>{r.tags.map(t=><span key={t} className="bv-chip" style={{background:"rgba(167,139,250,0.1)",color:"#a78bfa"}}>{t}</span>)}</div>
            <button className="bv-btn bv-btn-purple" style={{width:"100%"}} onClick={()=>setGenerated(true)}>{r.action}</button>
          </div>
        ))}
      </div>
      {generated&&(
        <div className="bv-alert bv-alert-purple">
          <span style={{fontSize:18}}>✅</span>
          <div><strong>Report generated!</strong> In production, this would download a PDF. Here's a preview of what's included:</div>
        </div>
      )}
      {generated&&(
        <div className="bv-card" style={{fontFamily:"monospace",fontSize:12,lineHeight:1.9,color:"var(--text2)"}}>
          <div style={{fontFamily:"Barlow Condensed,sans-serif",fontSize:18,fontWeight:800,color:"var(--text)",marginBottom:12}}>BUSINESSVOICE — LABOUR COMPLIANCE REPORT</div>
          <div>Company: TechManufacture Pvt Ltd</div>
          <div>Generated: {new Date().toLocaleDateString("en-IN")}</div>
          <div>Period: Q1 2025 (Jan–Apr)</div>
          <div style={{height:"0.5px",background:"var(--border)",margin:"10px 0"}}/>
          <div style={{color:"var(--text)",fontWeight:600}}>GRIEVANCE SUMMARY</div>
          <div>Total Grievances Logged: {grievances.length}</div>
          <div>Resolved: {resolved.length} ({grievances.length>0?Math.round(resolved.length/grievances.length*100):0}%)</div>
          <div>Pending / Open: {open.length}</div>
          <div>High Severity Cases: {grievances.filter(g=>g.severity==="high").length}</div>
          <div style={{height:"0.5px",background:"var(--border)",margin:"10px 0"}}/>
          <div style={{color:"var(--text)",fontWeight:600}}>COMPLIANCE SCORE</div>
          <div>Overall Risk Score: {riskScore}/100</div>
          <div>PF/EPFO Filing: Pending (May 15 deadline)</div>
          <div>ESI: Pending (May 21 deadline)</div>
          <div>POSH: Compliant (ICC active)</div>
          <div>OSH Safety: Compliant (Audited Mar 2025)</div>
          <div style={{height:"0.5px",background:"var(--border)",margin:"10px 0"}}/>
          <div style={{color:"var(--text)",fontWeight:600}}>LEGAL EXPOSURE ESTIMATE</div>
          <div>Amount in Dispute: ₹{grievances.filter(g=>g.status!=="resolved").reduce((s,g)=>s+g.amount,0).toLocaleString("en-IN")}</div>
          <div>Potential PF Penalty (if delayed): ₹18,000–₹45,000</div>
          <div>POSH Non-Compliance Risk: Low</div>
        </div>
      )}
    </div>
  );
}

// ─── BV POLICIES ───────────────────────────────────────────────────────────
function BVPolicies() {
  const POLICIES=[{icon:"🚫",title:"Anti-Harassment (POSH)",desc:"POSH Act 2013 compliant. ICC formed. Last updated Jan 2025.",status:"current",color:"green"},{icon:"💰",title:"Wage & Overtime Policy",desc:"Needs update — Kerala min wage revision effective May 1, 2025.",status:"update",color:"amber"},{icon:"⛑️",title:"Workplace Safety Manual",desc:"OSH Code 2020 compliant. Annual review due Jun 2025.",status:"review",color:"amber"},{icon:"📄",title:"Termination & Severance",desc:"Aligned with Industrial Disputes Act §25F.",status:"current",color:"green"},{icon:"🏦",title:"PF & ESI Policy",desc:"Last reviewed Dec 2024. Compliant.",status:"current",color:"green"},{icon:"🛵",title:"Gig Worker Classification",desc:"Required under Code on Social Security 2020. Not yet drafted.",status:"missing",color:"red"}];
  return (
    <div>
      <div className="page-title">Policy Library</div>
      <div className="page-subtitle">Review, update, and generate compliant HR policies for your business</div>
      <div className="bv-alert bv-alert-red"><span style={{fontSize:16}}>⚠️</span><div><strong>1 required policy missing</strong> — Gig Worker Classification Policy required under Code on Social Security 2020. Click Generate to create an AI-drafted template.</div></div>
      {POLICIES.map((p,i)=>(
        <div key={i} className="bv-policy">
          <div className="bv-policy-icon">{p.icon}</div>
          <div style={{flex:1}}>
            <div className="bv-policy-title">{p.title}</div>
            <div className="bv-policy-desc">{p.desc}</div>
            <div style={{display:"flex",gap:8,marginTop:8,flexWrap:"wrap"}}>
              <span className="bv-chip" style={{background:p.color==="red"?"rgba(239,68,68,0.12)":p.color==="amber"?"rgba(245,158,11,0.1)":"rgba(34,197,94,0.1)",color:`var(--${p.color})`}}>{p.status==="current"?"COMPLIANT":p.status==="update"?"UPDATE NEEDED":p.status==="review"?"REVIEW DUE":"MISSING"}</span>
              <button className="bv-btn-ghost" style={{fontSize:11,padding:"3px 10px"}}>{p.status==="missing"?"✨ Generate":"View →"}</button>
              {p.status!=="missing"&&<button className="bv-btn-ghost" style={{fontSize:11,padding:"3px 10px"}}>Download PDF</button>}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── BV SETTINGS ───────────────────────────────────────────────────────────
function BVSettings() {
  return (
    <div>
      <div className="page-title">Business Settings</div>
      <div className="page-subtitle">Configure your BusinessVoice account, plan, and notifications</div>
      <div className="bv-two">
        <div>
          <div className="bv-card" style={{marginBottom:16}}>
            <div className="bv-card-title">Company Profile</div>
            <div className="bv-field"><label>Company Name</label><input defaultValue="TechManufacture Pvt Ltd"/></div>
            <div className="bv-field-row">
              <div className="bv-field"><label>Industry</label><select><option>Technology / SaaS</option><option>Manufacturing</option><option>Logistics</option></select></div>
              <div className="bv-field"><label>Size</label><select><option>50–200</option><option>200–500</option><option>500+</option></select></div>
            </div>
            <div className="bv-field-row">
              <div className="bv-field"><label>Primary State</label><select><option>Kerala</option><option>Karnataka</option><option>Maharashtra</option></select></div>
              <div className="bv-field"><label>GSTIN</label><input defaultValue="32AXXXX1234Z1ZX"/></div>
            </div>
            <button className="bv-btn bv-btn-purple">Save Profile</button>
          </div>
          <div className="bv-card">
            <div className="bv-card-title">SLA Configuration</div>
            <div className="bv-field"><label>Grievance Resolution Target (days)</label><input type="number" defaultValue="7"/></div>
            <div className="bv-field"><label>Escalation Threshold (days before auto-escalation)</label><input type="number" defaultValue="10"/></div>
            <div className="bv-field"><label>High-Severity Response Target (hours)</label><input type="number" defaultValue="24"/></div>
            <button className="bv-btn bv-btn-purple">Save SLA Settings</button>
          </div>
        </div>
        <div>
          <div className="bv-card" style={{marginBottom:16}}>
            <div className="bv-card-title">Current Plan</div>
            <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}>
              <div style={{fontSize:28,fontWeight:800,fontFamily:"Barlow Condensed,sans-serif",color:"#a78bfa"}}>PRO</div>
              <div><div style={{fontSize:14,fontWeight:600}}>₹2,999/month</div><div style={{fontSize:12,color:"var(--text3)"}}>Billed annually</div></div>
            </div>
            {["Up to 500 employees","Unlimited grievance logging","AI legal advisor (unlimited)","Compliance calendar & alerts","Policy generator","Analytics & reporting","PDF report generation","Priority support (24hr SLA)"].map((f,i)=>(
              <div key={i} style={{fontSize:13,color:"var(--text2)",padding:"4px 0",display:"flex",gap:8}}><span style={{color:"var(--green)"}}>✓</span>{f}</div>
            ))}
            <button className="bv-btn bv-btn-purple" style={{marginTop:12,width:"100%"}}>Upgrade to Enterprise — ₹9,999/mo</button>
          </div>
          <div className="bv-card">
            <div className="bv-card-title">Notifications</div>
            {[["Email alerts for new grievances",true],["SLA deadline warnings",true],["Compliance filing reminders",true],["Weekly digest report",true],["High-severity instant alerts",true],["Monthly risk score report",false]].map(([label,def],i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"9px 0",borderBottom:i<5?"0.5px solid var(--border)":"none"}}>
                <span style={{fontSize:13,color:"var(--text2)"}}>{label}</span>
                <input type="checkbox" defaultChecked={def}/>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}