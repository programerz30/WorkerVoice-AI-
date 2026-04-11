// constants.js — all static data for WorkerVoice AI

export const MIN_WAGES = {
  kerala: { daily: 700, label: 'Kerala' },
  karnataka: { daily: 564, label: 'Karnataka' },
  maharashtra: { daily: 601, label: 'Maharashtra' },
  tamilnadu: { daily: 561, label: 'Tamil Nadu' },
  delhi: { daily: 746, label: 'Delhi' },
  telangana: { daily: 650, label: 'Telangana' },
  rajasthan: { daily: 521, label: 'Rajasthan' },
  gujarat: { daily: 540, label: 'Gujarat' },
  'west bengal': { daily: 510, label: 'West Bengal' },
  punjab: { daily: 580, label: 'Punjab' },
};

export const EMPLOYERS = {
  amazon: { risk: 'high', count: 87, recent: 12, since: 'Jan 2024', violations: ['Wage Theft', 'Forced Overtime', 'PF Violation', 'No Safety Gear'] },
  zomato: { risk: 'high', count: 134, recent: 23, since: 'Nov 2023', violations: ['Gig Deactivation', 'Rating Manipulation', 'Bonus Clawback', 'No Insurance'] },
  swiggy: { risk: 'high', count: 98, recent: 18, since: 'Dec 2023', violations: ['Deactivation', 'Underpayment', 'Bonus Clawback'] },
  uber: { risk: 'med', count: 41, recent: 5, since: 'Mar 2024', violations: ['Arbitrary Deactivation', 'Algorithm Bias'] },
  ola: { risk: 'med', count: 34, recent: 4, since: 'Apr 2024', violations: ['Underpayment', 'Penalty Deductions'] },
  bigbasket: { risk: 'low', count: 8, recent: 1, since: 'Aug 2024', violations: ['Minor Wage Dispute'] },
  default: { risk: 'low', count: 2, recent: 0, since: 'Feb 2025', violations: ['Minor Wage Dispute'] },
};

export const VIOLATION_TYPES = [
  { id: 'wage', icon: '💰', label: 'Wage Theft', sub: 'Unpaid / deducted', law: 'Code on Wages §3' },
  { id: 'safety', icon: '⛑️', label: 'Unsafe Conditions', sub: 'No gear, injury denied', law: 'OSH Code §3' },
  { id: 'termination', icon: '📄', label: 'Wrongful Termination', sub: 'No notice, no severance', law: 'ID Act §25F' },
  { id: 'gig', icon: '🛵', label: 'Gig Platform Abuse', sub: 'Deactivation, clawbacks', law: 'SS Code 2020' },
  { id: 'pf', icon: '🏦', label: 'PF / ESI Violation', sub: 'PF not deposited', law: 'EPF Act §6' },
  { id: 'harassment', icon: '🚫', label: 'Harassment', sub: 'Workplace, caste, forced OT', law: 'POSH Act' },
];

export const ROUTE_MAP = {
  'Wage Theft': 'Shram Suvidha Portal → Kerala Labour Department → Code on Wages §3',
  'Gig Platform Abuse': 'DPIIT → Ministry of Labour → Platform Work Code',
  'PF/ESI Violation': 'EPFO Regional Office → ESI Corporation → PF Act §6',
  'Unsafe Conditions': 'State Labour Inspectorate → OSH Code §3',
  'Wrongful Termination': 'Labour Court → Industrial Disputes Act §25F',
  'Harassment': 'POSH Committee → State Women Commission',
};

export const KYR_ANSWERS = {
  'minimum wage': `Under the <strong>Code on Wages 2019</strong>, every state sets a floor wage. In Kerala, the minimum daily wage for unskilled workers is currently ₹700/day (₹18,200/month for 26 working days). Your employer is legally required to pay at least this amount. If they pay less, it is a criminal offence punishable under §54.`,
  'deduct': `No. Under <strong>Code on Wages 2019 §18</strong>, your employer cannot make deductions from your wages without your written consent, except for specific categories like PF, ESI, advance repayment, or court orders. Arbitrary deductions are illegal. Keep any written communication as evidence.`,
  'fired': `Under the <strong>Industrial Disputes Act §25F</strong>, if you have worked for 240+ days in the past year, your employer must give you: (1) one month written notice, (2) retrenchment compensation of 15 days wages per year of service, and (3) a service certificate. Firing you without this is illegal and you can file with the Labour Court.`,
  'swiggy': `Gig workers on platforms like Swiggy are protected under the emerging <strong>Code on Social Security 2020</strong>. Sudden deactivation without written reason is challengeable. You can file with: (1) DPIIT grievance portal, (2) National Consumer Helpline (1800-11-4000), (3) Labour Commissioner. Document everything — screenshots of your rating, earnings, and deactivation message.`,
  'zomato': `Gig workers on platforms like Zomato are protected under the emerging <strong>Code on Social Security 2020</strong>. Sudden deactivation without written reason is challengeable. You can file with: (1) DPIIT grievance portal, (2) National Consumer Helpline (1800-11-4000), (3) Labour Commissioner. Document everything — screenshots of your rating, earnings, and deactivation message.`,
  'uber': `Gig workers on platforms like Uber are protected under the emerging <strong>Code on Social Security 2020</strong>. Arbitrary deactivation or algorithm-based penalties are challengeable. File with DPIIT grievance portal and the Ministry of Labour. Keep all in-app communication as evidence.`,
  'pf': `Yes. Under the <strong>Employees Provident Fund Act</strong>, any establishment with 20+ employees must contribute 12% of basic wages to your PF account. If they deduct PF from your salary but don't deposit it with EPFO, it is a criminal offence. Check your UAN on the EPFO portal. You can file a complaint at epfigms.gov.in.`,
  'safety': `Under the <strong>Occupational Safety, Health and Working Conditions Code 2020</strong>, every employer must provide free personal protective equipment, safe machinery, and emergency medical care. If you were injured due to the employer's negligence, you are entitled to compensation under the Employees' Compensation Act. File with the State Labour Inspectorate.`,
  'overtime': `Under the <strong>Factories Act</strong>, no worker can be made to work more than 48 hours a week or 9 hours a day without overtime wages. Overtime must be paid at double the ordinary wage rate. If your employer forced overtime without pay, this is a violation of §59. File with your State Labour Commissioner.`,
  'contract': `Under Indian labour law, even contract workers and daily wage workers have full rights. The <strong>Contract Labour (Regulation & Abolition) Act</strong> requires all contractors to register and pay minimum wages, ESI, and PF. If you're on a contract and not getting these — file with the State Labour Department.`,
  'default': `Good question. Under Indian labour law, workers have strong protections that are often unenforced due to lack of awareness. Could you tell me more specifically what happened? I can guide you on which law applies, your exact rights, and how to file a complaint.`,
};

export const QUICK_QUESTIONS = [
  { label: 'Min wage in Kerala?', q: 'What is the minimum wage in Kerala for unskilled workers?' },
  { label: 'Illegal deductions?', q: 'Can my employer deduct salary without telling me?' },
  { label: 'Wrongful termination?', q: 'I was fired without notice. What are my rights?' },
  { label: 'Gig deactivation?', q: 'My Swiggy account was deactivated. What can I do?' },
  { label: 'PF rights?', q: 'Is my employer required to pay PF contributions?' },
];

export const STATES = [
  { value: 'kerala', label: 'Kerala' },
  { value: 'karnataka', label: 'Karnataka' },
  { value: 'maharashtra', label: 'Maharashtra' },
  { value: 'tamilnadu', label: 'Tamil Nadu' },
  { value: 'delhi', label: 'Delhi' },
  { value: 'telangana', label: 'Telangana' },
  { value: 'rajasthan', label: 'Rajasthan' },
  { value: 'gujarat', label: 'Gujarat' },
  { value: 'west bengal', label: 'West Bengal' },
  { value: 'punjab', label: 'Punjab' },
];
