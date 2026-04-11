# WorkerVoice AI 🔶

**AI-powered labour rights platform for India's 500M+ unorganised workers.**

Built at NeoITO 11:11 Hackathon — Theme 2: AI Agentic Solutions (30-hour sprint)

---

## What it does

WorkerVoice AI is a multi-role platform connecting workers, HR, government, and businesses:

| Role | What they get |
|------|--------------|
| 👷 **Worker** | File complaints by voice/text in 4 languages, track status, know your rights |
| 🏢 **HR Officer** | Review & resolve complaints within 10-day window before govt escalation |
| ⚖️ **Govt Official** | Escalated cases, state-wise analytics, enforcement tools |
| 💼 **Business (BusinessVoice)** | Standalone B2B compliance dashboard — internal grievance log, AI advisor, audit PDF |

---

## Key Features

- 🎤 **Real voice input** — Web Speech API, supports Hindi, Malayalam, Tamil, English
- 📎 **Evidence upload** — payslip/screenshot upload with file reading (Groq Vision in prod)
- ⚡ **Wage theft calculator** — auto-computes stolen wages by state minimum wage
- 🔄 **Auto-escalation** — unresolved HR complaints auto-escalate to govt after 10 days
- 🤖 **n8n agentic workflow** — complaint → analysis → draft → route → submit → NGO alert
- 📊 **BusinessVoice B2B** — risk score, compliance calendar, AI advisor, PDF reports
- 🌐 **Multilingual** — EN / हिंदी / മലയാളം / தமிழ்

---

## Getting Started

```bash
npm install
npm start
# Opens at http://localhost:3000
```

---

## Project Structure

```
src/
├── App.jsx              # Main app — all 4 roles in one file
├── index.js             # React entry
├── index.css            # Global styles
├── components/Nav.jsx   # Navbar
└── data/constants.js    # Wages, violations, KYR answers, routes
```

---

## n8n Webhook

Update this line in `App.jsx` with your teammate's n8n URL:

```js
const N8N_WEBHOOK = "https://your-n8n-instance/webhook/your-id";
```

Payload sent on every complaint submission:
```json
{
  "caseId": "WV-2025-1249",
  "violation": "Wage Theft",
  "employer": "...",
  "state": "kerala",
  "wagesStolen": 4200,
  "filedAt": "2025-04-11T...",
  "deadlineEscalation": "2025-04-21T..."
}
```

---

## Voice Input — Browser Support

| Browser | Supported |
|---------|-----------|
| Chrome | ✅ Full support |
| Edge | ✅ Full support |
| Firefox | ❌ Not supported |
| Safari | ⚠️ Partial |

Workers on Android Chrome will have the best experience.

---

## SDG Alignment

SDG 1 · SDG 8 · SDG 10 · SDG 16 · SDG 17

Built in 25 hours at **NeoITO 11:11 Hackathon** 🚀
