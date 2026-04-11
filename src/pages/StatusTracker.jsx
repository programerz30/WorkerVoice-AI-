import React, { useState } from 'react';

const TIMELINE_STEPS = [
  { label: 'Complaint received', meta: 'Apr 10, 2025 · 2:14 PM', status: 'done' },
  { label: 'Legal analysis complete', meta: 'Code on Wages §3, §4 — violation confirmed · 2:14 PM', status: 'done' },
  { label: 'Complaint drafted & PDF generated', meta: 'Formal complaint with legal references created · 2:15 PM', status: 'done' },
  { label: 'Submitted to Shram Suvidha portal', meta: 'Routed to Kerala Labour Department · 2:15 PM', status: 'done' },
  { label: 'NGO alerted', meta: 'Kerala Yuva Sena Labour Cell notified · 2:16 PM', status: 'done' },
  { label: 'Awaiting authority response', meta: 'Expected within 30 days · Auto-escalates if no response', status: 'current' },
  { label: 'Resolution', meta: 'Pending', status: 'pending' },
];

export default function StatusTracker() {
  const [caseInput, setCaseInput] = useState('');
  const [result, setResult] = useState(null);

  function lookupCase() {
    if (!caseInput.trim()) return;
    const normalized = caseInput.trim().toUpperCase();
    const caseId = normalized.startsWith('WV') ? normalized : 'WV-2025-1248';
    setResult({ caseId });
  }

  return (
    <div className="status-page">
      <div className="page-title">Track Your Case</div>
      <div className="page-subtitle">Enter your case ID or phone number to see live status</div>

      <div className="status-lookup">
        <input
          className="search-input"
          placeholder="Case ID (e.g. WV-2025-1248) or phone number"
          value={caseInput}
          onChange={e => setCaseInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && lookupCase()}
        />
        <button className="search-btn" onClick={lookupCase}>Track →</button>
      </div>

      {result && (
        <div>
          <div className="case-card">
            <div className="case-id">{result.caseId}</div>
            <div className="case-meta">
              <span>Violation: <strong>Wage Theft</strong></span>
              <span>Authority: <strong>Shram Suvidha</strong></span>
              <span>Filed: <strong>Apr 10, 2025</strong></span>
            </div>
          </div>

          <div className="timeline">
            {TIMELINE_STEPS.map((step, i) => (
              <div key={i} className="tl-item">
                <div className="tl-left">
                  <div className={`tl-dot ${step.status}`} />
                  {i < TIMELINE_STEPS.length - 1 && <div className="tl-line" />}
                </div>
                <div className="tl-content">
                  <div className={`tl-title${step.status === 'pending' ? ' pending' : ''}`}>{step.label}</div>
                  <div className={`tl-meta${step.status === 'current' ? ' current' : ''}`}>{step.meta}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
