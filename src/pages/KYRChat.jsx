import React, { useState, useRef, useEffect } from 'react';
import { KYR_ANSWERS, QUICK_QUESTIONS } from '../data/constants';

const LANG_OPTIONS = [
  { code: 'EN', label: 'EN' },
  { code: 'HI', label: 'हिंदी' },
  { code: 'ML', label: 'മലയാളം' },
  { code: 'TA', label: 'தமிழ்' },
];

function getAnswer(q) {
  const ql = q.toLowerCase();
  for (const [key, val] of Object.entries(KYR_ANSWERS)) {
    if (key !== 'default' && ql.includes(key)) return val;
  }
  return KYR_ANSWERS.default;
}

export default function KYRChat() {
  const [lang, setLang] = useState('EN');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'ai',
      text: "Hello! I'm your legal aid assistant. Ask me anything about your rights under Indian labour law — the Code on Wages 2019, OSH Code, or the Industrial Disputes Act. I'll answer in your language. 🙏",
    },
  ]);
  const chatRef = useRef(null);

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages]);

  function sendMessage(q) {
    const text = q || input.trim();
    if (!text) return;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text }]);
    setTimeout(() => {
      const answer = getAnswer(text);
      setMessages(prev => [...prev, { role: 'ai', text: answer }]);
    }, 700);
  }

  return (
    <div className="kyr-page">
      <div className="page-title">Know Your Rights</div>
      <div className="page-subtitle">Ask any question about Indian labour law — answered instantly in your language</div>

      <div className="lang-bar">
        {LANG_OPTIONS.map(l => (
          <button key={l.code} className={`lang-btn${lang === l.code ? ' active' : ''}`} onClick={() => setLang(l.code)}>
            {l.label}
          </button>
        ))}
      </div>

      <div className="quick-qs">
        {QUICK_QUESTIONS.map(qq => (
          <button key={qq.label} className="quick-q" onClick={() => sendMessage(qq.q)}>
            {qq.label}
          </button>
        ))}
      </div>

      <div className="chat-container" ref={chatRef}>
        {messages.map((msg, i) => (
          <div key={i} className={`chat-msg${msg.role === 'user' ? ' user' : ''}`}>
            <div className={`avatar ${msg.role === 'ai' ? 'ai' : 'user'}`}>
              {msg.role === 'ai' ? 'W' : '👤'}
            </div>
            <div
              className={`bubble ${msg.role === 'ai' ? 'ai' : 'user'}`}
              dangerouslySetInnerHTML={{ __html: msg.text }}
            />
          </div>
        ))}
      </div>

      <div className="chat-input-row">
        <input
          className="chat-input"
          placeholder="Ask your question here..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && sendMessage()}
        />
        <button className="chat-send" onClick={() => sendMessage()}>→</button>
      </div>
    </div>
  );
}
