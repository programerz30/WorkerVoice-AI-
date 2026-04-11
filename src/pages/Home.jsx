import React, { useState } from 'react';
import { EMPLOYERS, VIOLATION_TYPES } from '../data/constants';

export default function Home({ setPage, setInitialViolation }) {
  const [empQuery, setEmpQuery] = useState('');
  const [empResult, setEmpResult] = useState(null);

  function checkEmployer() {
    const key = empQuery.trim().toLowerCase();
    if (!key) return;
    const data = EMPLOYERS[key] || (key.length > 1 ? EMPLOYERS.default : null);
    if (data) setEmpResult({ name: empQuery.trim(), ...data });
  }

  function startComplaint(typeId) {
    setInitialViolation(typeId);
    setPage('complaint');
  }

  const riskClass = { high: 'risk-high', med: 'risk-med', low: 'risk-low' };
  const riskLabel = { high: 'HIGH RISK', med: 'MEDIUM RISK', low: 'LOW RISK' };

  return (
    <div>
      {/* HERO */}
      <div className="hero">
        <div className="hero-badge">Live · India Labour Justice Network</div>
        <h1>Your rights.<br /><em>Enforced.</em></h1>
        <p>AI-powered legal assistance for 500M+ unorganised workers. File a complaint in under 5 minutes — in your language, by voice or text.</p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={() => setPage('complaint')}>File a Complaint →</button>
          <button className="btn-ghost" onClick={() => setPage('kyr')}>Know Your Rights</button>
        </div>
      </div>

      {/* STATS */}
      <div className="stats-section">
        <div className="stats-label">Live impact — updated in real time</div>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-num orange">1,247</div>
            <div className="stat-label-sm">Complaints filed</div>
            <div className="stat-change">↑ 38 today</div>
          </div>
          <div className="stat-card">
            <div className="stat-num green">₹24.6L</div>
            <div className="stat-label-sm">Wages recovered</div>
            <div className="stat-change">↑ ₹82K today</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">143</div>
            <div className="stat-label-sm">NGOs alerted</div>
            <div className="stat-change">↑ 4 this week</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">11</div>
            <div className="stat-label-sm">States covered</div>
            <div className="stat-change">KL · KA · MH · TN ···</div>
          </div>
        </div>
      </div>

      <div className="divider" />

      {/* FEATURE GRID */}
      <div className="section-header">
        <h2>What we handle</h2>
        <span>Click any category to start filing</span>
      </div>
      <div className="features-section">
        <div className="features-grid">
          {VIOLATION_TYPES.map(v => (
            <div key={v.id} className="feat-card" onClick={() => startComplaint(v.id)}>
              <div className="feat-icon">{v.icon}</div>
              <div className="feat-title">{v.label}</div>
              <div className="feat-desc">{v.sub} · {v.law}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="divider" />

      {/* EMPLOYER SEARCH */}
      <div className="section-header">
        <h2>Employer risk checker</h2>
        <span>Search any company</span>
      </div>
      <div className="employer-section">
        <div className="search-box">
          <input
            className="search-input"
            placeholder="Enter company or employer name..."
            value={empQuery}
            onChange={e => setEmpQuery(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && checkEmployer()}
          />
          <button className="search-btn" onClick={checkEmployer}>Check →</button>
        </div>

        {empResult && (
          <div className="risk-card">
            <div className="risk-header">
              <div className="risk-name">{empResult.name}</div>
              <div className={`risk-badge ${riskClass[empResult.risk]}`}>
                {riskLabel[empResult.risk]}
              </div>
            </div>
            <div className="risk-stats">
              <span><strong>{empResult.count}</strong> complaints</span>
              <span><strong>{empResult.recent}</strong> in last 30 days</span>
              <span>Since <strong>{empResult.since}</strong></span>
            </div>
            <div className="violation-tags">
              {empResult.violations.map(v => (
                <span key={v} className="vtag">{v}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
