import React from 'react';

const PAGES = [
  { id: 'home', label: 'Home' },
  { id: 'complaint', label: 'File Complaint' },
  { id: 'kyr', label: 'Know Your Rights' },
  { id: 'status', label: 'Track Case' },
];

export default function Nav({ currentPage, setPage }) {
  return (
    <nav>
      <div className="logo">Worker<span>Voice</span> AI</div>
      <div className="nav-links">
        {PAGES.map(p => (
          <button
            key={p.id}
            className={`nav-btn${currentPage === p.id ? ' active' : ''}`}
            onClick={() => setPage(p.id)}
          >
            {p.label}
          </button>
        ))}
      </div>
      <button className="nav-cta" onClick={() => setPage('complaint')}>File Now →</button>
    </nav>
  );
}
