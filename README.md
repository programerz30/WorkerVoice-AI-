# WorkerVoice AI 🔶

**AI-powered labour rights platform for India's 500M+ unorganised workers.**

Built at NeoITO 11:11 Hackathon — Theme 2: AI Agentic Solutions (30-hour sprint)

---

## What it does

WorkerVoice AI is a multi-role platform connecting workers, HR, government, and businesses:

| Role | What they get |
|------|--------------|
| 👷 **Worker** | File complaints by voice/text in 4 languages, receive AI-generated legal action prompt, track status, know your rights |
| 🏢 **HR Officer** | Receive automatic email with complaint details and legal clause, review & resolve within dynamic deadline before govt escalation |
| ⚖️ **Govt Official** | Escalated cases, state-wise analytics, enforcement tools |
| 💼 **Business (BusinessVoice)** | Standalone B2B compliance dashboard — internal grievance log, AI advisor, audit PDF |

---

## Key Features

- 🎤 **Real voice input** — Web Speech API, supports Hindi, Malayalam, Tamil, English
- 📎 **Evidence upload** — payslip/screenshot upload with file reading
- ⚡ **Wage theft calculator** — auto-computes stolen wages by state minimum wage
- 🤖 **AI-generated legal action prompt** — n8n workflow analyses complaint and returns a personalised legal brief citing exact Indian labour law, shown to the worker immediately after submission
- 📧 **Automatic HR email** — professionally formatted complaint email sent to HR with case ID, violation type, description, applicable law, evidence, and resolution deadline
- ⏱️ **Dynamic escalation timelines** — deadline calibrated to violation severity:
  - Simple violations (payslip not given, minor deductions) → **7 days**
  - Moderate violations (wage theft, wrongful deductions) → **10 days**
  - Serious violations (unsafe conditions, termination, harassment, gig deactivation) → **15 days**
- 🔄 **Auto-escalation** — unresolved complaints auto-escalate to government after deadline
- 📊 **BusinessVoice B2B** — risk score, compliance calendar, AI advisor, PDF reports
- 🌐 **Multilingual** — EN / हिंदी / മലയാളം / தமிழ்
- 🔒 **Anonymous filing** — worker name withheld on request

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
├── pages/
│   ├── Home.jsx         # Landing page with how-it-works and violations
│   ├── ComplaintForm.jsx # 3-step complaint filing form
│   ├── StatusTracker.jsx # Case lookup and timeline tracker
│   └── KYRChat.jsx      # Know Your Rights chat interface
└── data/constants.js    # Wages, violations, KYR answers, routes
```

---

## n8n Webhook

The production webhook URL is set in `App.jsx`:

```js
const N8N_WEBHOOK = "https://aaronanu.app.n8n.cloud/webhook/abc0bf07-a105-4b2c-aa38-433e11de3383";
```

### What is sent to n8n (JSON)

Payload sent on every complaint submission:

```json
{
  "caseId": "WV-2025-1205",
  "workerName": "Anonymous or worker name",
  "phone": "9177783526",
  "employer": "Employer name",
  "state": "kerala",
  "violation": "Wage Theft",
  "description": "Worker's description of the problem",
  "filedAt": "2026-04-11T20:50:00.709Z",
  "deadlineEscalation": "2026-04-21T20:50:00.709Z",
  "wagesStolen": 3200,
  "anon": false,
  "evidenceFileName": "paycheck_history.pdf"
}
```

### What n8n must return

The n8n workflow should respond with a JSON object containing the AI-generated legal action prompt under one of these keys:

```json
{ "prompt": "Under Code on Wages 2019 §3, your employer owes you ₹3,200..." }
```

Accepted response keys (in order of priority): `prompt`, `output`, `message`, `text`, `result`

This prompt is displayed to the worker on the success screen immediately after filing.

### HR notification

After receiving the AI prompt, the app also fires a second webhook call with `event: "new_complaint_filed"` to notify HR. The n8n workflow should handle sending a formatted email to HR with the complaint details and deadline.

---

## Allowed Origins (CORS)

In the n8n webhook node, set **Allowed Origins** to:

```
*
```

This is required for browser-based requests from the frontend to reach n8n.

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

## Upcoming Features

- 📱 Android app (offline-first for low-connectivity workers)
- 💬 WhatsApp + USSD bot (file complaints without internet)
- 📄 AI legal document generator (auto-draft legal notices)
- 👥 Collective complaint merging (3+ workers, same employer → group case)
- ⚖️ Lawyer matchmaking (verified labour lawyers for escalated cases)
- 🏆 Real-time employer compliance score (public rating)
- 🔗 Direct govt API integration (Shram Suvidha + EPFO)

---

## SDG Alignment

SDG 1 · SDG 8 · SDG 10 · SDG 16 · SDG 17

Built in 25 hours at **NeoITO 11:11 Hackathon** 🚀
