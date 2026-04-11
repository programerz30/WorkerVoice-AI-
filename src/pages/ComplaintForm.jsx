import React, { useState, useEffect } from 'react';
import { VIOLATION_TYPES, MIN_WAGES, ROUTE_MAP, STATES } from '../data/constants';

const LANG_OPTIONS = [
  { code: 'EN', label: 'EN' },
  { code: 'HI', label: 'हिंदी' },
  { code: 'ML', label: 'മലയാളം' },
  { code: 'TA', label: 'தமிழ்' },
];

export default function ComplaintForm({ initialViolation, setPage }) {
  const [step, setStep] = useState(1);
  const [lang, setLang] = useState('EN');

  // Step 1
  const [complaintText, setComplaintText] = useState('');
  const [selectedViolation, setSelectedViolation] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [anon, setAnon] = useState(false);
  const [alertNgo, setAlertNgo] = useState(true);
  const [collective, setCollective] = useState(true);

  // Step 2
  const [workerName, setWorkerName] = useState('');
  const [phone, setPhone] = useState('');
  const [state, setState] = useState('');
  const [employer, setEmployer] = useState('');
  const [hours, setHours] = useState('');
  const [payReceived, setPayReceived] = useState('');
  const [jobType, setJobType] = useState('unskilled');
  const [period, setPeriod] = useState('');

  const [caseId, setCaseId] = useState('');

  // Apply initial violation from homepage card click
  useEffect(() => {
    if (initialViolation) {
      const v = VIOLATION_TYPES.find(x => x.id === initialViolation);
      if (v) setSelectedViolation(v.label);
    }
  }, [initialViolation]);

  // Wage calculator derived values
  const mwData = MIN_WAGES[state];
  const hoursNum = parseFloat(hours) || 0;
  const payNum = parseFloat(payReceived) || 0;
  const days = hoursNum / 8;
  const owed = mwData && hoursNum > 0 ? Math.round(days * mwData.daily) : 0;
  const stolen = owed > 0 ? Math.max(0, owed - payNum) : 0;

  function toggleVoice() {
    setIsListening(true);
    setTimeout(() => {
      setIsListening(false);
      setComplaintText('My employer deducted ₹3,000 from my salary this month without any explanation. When I asked for a payslip, they refused. This has happened for the last 3 months.');
    }, 3000);
  }

  function buildReview() {
    const violation = selectedViolation || 'Not specified';
    const route = ROUTE_MAP[violation] || 'Shram Suvidha Portal → State Labour Department';
    const displayName = anon ? 'Anonymous' : (workerName || 'Not provided');
    const summary = complaintText.substring(0, 160) + (complaintText.length > 160 ? '...' : '');
    return { violation, route, displayName, summary };
  }

  function submitComplaint() {
    const id = 'WV-2025-' + (1248 + Math.floor(Math.random() * 100));
    setCaseId(id);
    setStep('success');
  }

  function resetForm() {
    setStep(1);
    setComplaintText('');
    setSelectedViolation('');
    setWorkerName('');
    setPhone('');
    setState('');
    setEmployer('');
    setHours('');
    setPayReceived('');
    setPeriod('');
    setAnon(false);
    setAlertNgo(true);
    setCollective(true);
  }

  const stepLabels = ['Your situation', 'Wage details', 'Submit'];

  const StepIndicator = () => (
    <div className="step-indicator">
      {[1, 2, 3].map((n, i) => (
        <React.Fragment key={n}>
          <div className="step">
            <div className={`step-num ${step > n ? 'done' : step === n ? 'current' : ''}`}>
              {step > n ? '✓' : n}
            </div>
            <div className={`step-label ${step === n ? 'current' : ''}`}>{stepLabels[i]}</div>
          </div>
          {i < 2 && <div className="step-line" />}
        </React.Fragment>
      ))}
    </div>
  );

  const LangBar = () => (
    <div className="lang-bar">
      {LANG_OPTIONS.map(l => (
        <button key={l.code} className={`lang-btn${lang === l.code ? ' active' : ''}`} onClick={() => setLang(l.code)}>
          {l.label}
        </button>
      ))}
    </div>
  );

  const review = step === 3 ? buildReview() : null;

  return (
    <div className="complaint-page">
      {step !== 'success' && (
        <>
          <div className="page-title">File Complaint</div>
          <div className="page-subtitle">Complete in 3 steps — your rights, enforced automatically</div>
          <LangBar />
          <StepIndicator />
        </>
      )}

      {/* ── STEP 1 ── */}
      {step === 1 && (
        <>
          <div className="form-section">
            <div className="form-section-title">Describe your problem</div>

            <div className="voice-area" onClick={toggleVoice}>
              <div className={`voice-btn${isListening ? ' listening' : ''}`}>🎤</div>
              <div className="voice-label">
                {isListening ? 'Listening... speak your grievance' : 'Tap to speak your grievance in any language'}
              </div>
            </div>

            <div className="field">
              <label>Or type your complaint</label>
              <textarea
                value={complaintText}
                onChange={e => setComplaintText(e.target.value)}
                placeholder="Describe what happened — e.g., My employer deducted ₹3,000 from my salary without reason..."
              />
            </div>

            <div className="file-upload" onClick={() => document.getElementById('evidence-file').click()}>
              <div className="icon">📎</div>
              <p>Upload payslip, message, or screenshot as evidence</p>
              <p style={{ fontSize: '10px', marginTop: '4px', color: 'var(--text3)' }}>JPG, PNG, PDF — AI will extract details automatically</p>
              <input type="file" id="evidence-file" style={{ display: 'none' }} accept="image/*,.pdf" />
            </div>
          </div>

          <div className="form-section">
            <div className="form-section-title">Violation type</div>
            <div className="violation-grid">
              {VIOLATION_TYPES.map(v => (
                <div
                  key={v.id}
                  className={`v-option${selectedViolation === v.label ? ' selected' : ''}`}
                  onClick={() => setSelectedViolation(v.label)}
                >
                  <span className="icon">{v.icon}</span>
                  <div>
                    <div className="text">{v.label}</div>
                    <div className="sub">{v.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="form-section">
            <div className="form-section-title">Filing options</div>
            <div className="toggle-row">
              <div className="toggle-info">
                <h4>File anonymously</h4>
                <p>Your name will not appear in the complaint</p>
              </div>
              <label className="toggle">
                <input type="checkbox" checked={anon} onChange={e => setAnon(e.target.checked)} />
                <div className="toggle-slider" />
              </label>
            </div>
            <div className="toggle-row">
              <div className="toggle-info">
                <h4>Alert NGO / union</h4>
                <p>Notify relevant labour organisations about this case</p>
              </div>
              <label className="toggle">
                <input type="checkbox" checked={alertNgo} onChange={e => setAlertNgo(e.target.checked)} />
                <div className="toggle-slider" />
              </label>
            </div>
            <div className="toggle-row">
              <div className="toggle-info">
                <h4>Join collective complaint</h4>
                <p>If 3+ workers report same employer, merge into stronger group complaint</p>
              </div>
              <label className="toggle">
                <input type="checkbox" checked={collective} onChange={e => setCollective(e.target.checked)} />
                <div className="toggle-slider" />
              </label>
            </div>
          </div>

          <button className="submit-btn" onClick={() => setStep(2)}>Continue →</button>
        </>
      )}

      {/* ── STEP 2 ── */}
      {step === 2 && (
        <>
          <div className="form-section">
            <div className="form-section-title">Your details</div>
            <div className="field-row">
              <div className="field">
                <label>Your name</label>
                <input value={workerName} onChange={e => setWorkerName(e.target.value)} placeholder={anon ? '(optional — filing anonymously)' : 'Your full name'} />
              </div>
              <div className="field">
                <label>Phone / WhatsApp</label>
                <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="+91 xxxxx xxxxx" />
              </div>
            </div>
            <div className="field-row">
              <div className="field">
                <label>State</label>
                <select value={state} onChange={e => setState(e.target.value)}>
                  <option value="">Select state...</option>
                  {STATES.map(s => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label>Employer name</label>
                <input value={employer} onChange={e => setEmployer(e.target.value)} placeholder="Company or person name" />
              </div>
            </div>
          </div>

          <div className="form-section">
            <div className="form-section-title">⚡ Wage theft calculator</div>
            <div className="field-row">
              <div className="field">
                <label>Hours worked</label>
                <input type="number" value={hours} onChange={e => setHours(e.target.value)} placeholder="e.g. 192" />
              </div>
              <div className="field">
                <label>Pay received (₹)</label>
                <input type="number" value={payReceived} onChange={e => setPayReceived(e.target.value)} placeholder="e.g. 8000" />
              </div>
            </div>
            <div className="field-row">
              <div className="field">
                <label>Job type</label>
                <select value={jobType} onChange={e => setJobType(e.target.value)}>
                  <option value="unskilled">Unskilled worker</option>
                  <option value="semiskilled">Semi-skilled</option>
                  <option value="skilled">Skilled worker</option>
                  <option value="gig">Gig / delivery</option>
                </select>
              </div>
              <div className="field">
                <label>Month / period</label>
                <input value={period} onChange={e => setPeriod(e.target.value)} placeholder="e.g. March 2025" />
              </div>
            </div>

            <div className="calc-result">
              <div className="calc-row">
                <span className="label">Minimum wage (daily)</span>
                <span className="value">{mwData ? `₹${mwData.daily}/day` : 'Select state'}</span>
              </div>
              <div className="calc-row">
                <span className="label">Amount legally owed</span>
                <span className="value">{owed > 0 ? `₹${owed.toLocaleString('en-IN')}` : '—'}</span>
              </div>
              <div className="calc-row">
                <span className="label">You received</span>
                <span className="value">{payNum > 0 ? `₹${payNum.toLocaleString('en-IN')}` : '—'}</span>
              </div>
              <div className="calc-row">
                <span className="label">🚨 Wages stolen</span>
                {stolen > 0 ? (
                  <span className="stolen">₹{stolen.toLocaleString('en-IN')}</span>
                ) : (
                  <span className="safe">{owed > 0 ? 'None detected' : '—'}</span>
                )}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button className="btn-ghost" style={{ flex: '0 0 auto' }} onClick={() => setStep(1)}>← Back</button>
            <button className="submit-btn" style={{ flex: 1, marginTop: 0 }} onClick={() => setStep(3)}>Continue →</button>
          </div>
        </>
      )}

      {/* ── STEP 3 – REVIEW ── */}
      {step === 3 && review && (
        <>
          <div className="form-section">
            <div className="form-section-title">Review & submit</div>
            <div style={{ display: 'grid', gap: '6px', fontSize: '13px', color: 'var(--text2)', lineHeight: 1.7 }}>
              <div><span style={{ color: 'var(--text3)' }}>Violation:</span> <strong style={{ color: 'var(--text)' }}>{review.violation}</strong></div>
              <div>
                <span style={{ color: 'var(--text3)' }}>Worker:</span>{' '}
                <strong style={{ color: 'var(--text)' }}>{review.displayName}</strong>{' '}
                {anon && <span style={{ color: 'var(--orange)', fontSize: '11px' }}>(anonymous)</span>}
              </div>
              <div><span style={{ color: 'var(--text3)' }}>Employer:</span> <strong style={{ color: 'var(--text)' }}>{employer || 'Not specified'}</strong></div>
              <div><span style={{ color: 'var(--text3)' }}>State:</span> <strong style={{ color: 'var(--text)' }}>{state || 'Not specified'}</strong></div>
              {stolen > 0 && (
                <div><span style={{ color: 'var(--text3)' }}>Wages stolen:</span> <strong style={{ color: 'var(--red)' }}>₹{stolen.toLocaleString('en-IN')}</strong></div>
              )}
              <div style={{ marginTop: '6px', paddingTop: '6px', borderTop: '0.5px solid var(--border)' }}>
                <span style={{ color: 'var(--text3)' }}>Complaint summary:</span><br />
                <span style={{ color: 'var(--text)' }}>{review.summary || '(Voice input transcribed)'}</span>
              </div>
            </div>
          </div>

          <div className="form-section">
            <div className="form-section-title">Routing destination</div>
            <div style={{ fontSize: '13px', color: 'var(--text)', lineHeight: 1.7 }}>{review.route}</div>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button className="btn-ghost" style={{ flex: '0 0 auto' }} onClick={() => setStep(2)}>← Back</button>
            <button className="submit-btn" style={{ flex: 1, marginTop: 0 }} onClick={submitComplaint}>🚀 Submit Complaint</button>
          </div>
        </>
      )}

      {/* ── SUCCESS ── */}
      {step === 'success' && (
        <div className="success-screen">
          <div className="success-icon">✅</div>
          <div className="success-title">Complaint Filed Successfully</div>
          <div className="success-case">{caseId}</div>
          <div className="success-meta">
            Your complaint has been drafted, legally referenced, and submitted to the relevant authority.<br />
            An NGO has been alerted. You'll receive updates on your WhatsApp / phone.
          </div>
          <div className="success-actions">
            <button className="btn-primary" onClick={() => setPage('status')}>Track This Case →</button>
            <button className="btn-ghost" onClick={resetForm}>File Another</button>
          </div>
        </div>
      )}
    </div>
  );
}
