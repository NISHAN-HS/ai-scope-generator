import React, { useState } from 'react';
import SectionCard from './SectionCard';

// ── Icons (inline SVG) ────────────────────────────────────
const GoalsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" />
  </svg>
);

const DeliverablesIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

const TimelineIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const RisksIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const TechIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
  </svg>
);

const CopyIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
);

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

// ── Section configs ───────────────────────────────────────
const SECTIONS = [
  { key: 'goals',        title: 'Goals',        icon: <GoalsIcon />,        accent: 'linear-gradient(135deg, #8b5cf6, #a78bfa)' },
  { key: 'deliverables', title: 'Deliverables', icon: <DeliverablesIcon />, accent: 'linear-gradient(135deg, #3b82f6, #60a5fa)' },
  { key: 'timeline',     title: 'Timeline',     icon: <TimelineIcon />,     accent: 'linear-gradient(135deg, #06b6d4, #22d3ee)' },
  { key: 'risks',        title: 'Risks',        icon: <RisksIcon />,        accent: 'linear-gradient(135deg, #f59e0b, #fbbf24)' },
  { key: 'techStack',    title: 'Tech Stack',   icon: <TechIcon />,         accent: 'linear-gradient(135deg, #10b981, #34d399)' },
];

const ACCENT_COLORS = {
  goals: '#8b5cf6',
  deliverables: '#3b82f6',
  timeline: '#06b6d4',
  risks: '#f59e0b',
  techStack: '#10b981',
};

// ── Renderers ─────────────────────────────────────────────
function renderGoals(items) {
  return (
    <ul className="scope-list">
      {items.map((g, i) => (
        <li key={i} className="scope-list-item">
          <span className="list-bullet" style={{ background: ACCENT_COLORS.goals }} />
          {g}
        </li>
      ))}
    </ul>
  );
}

function renderDeliverables(items) {
  return (
    <ul className="scope-list">
      {items.map((d, i) => (
        <li key={i} className="scope-list-item">
          <span className="list-bullet" style={{ background: ACCENT_COLORS.deliverables }} />
          {d}
        </li>
      ))}
    </ul>
  );
}

function renderTimeline(phases) {
  return (
    <div className="timeline">
      {phases.map((p, i) => (
        <div
          key={i}
          className="timeline-phase"
          style={{ borderLeftColor: ACCENT_COLORS.timeline }}
        >
          <div className="timeline-header">
            <span className="timeline-phase-name">{p.phase}</span>
            <span
              className="timeline-duration"
              style={{
                background: `rgba(6, 182, 212, 0.12)`,
                color: ACCENT_COLORS.timeline,
              }}
            >
              {p.duration}
            </span>
          </div>
          <ul className="timeline-tasks">
            {(p.tasks || []).map((t, j) => (
              <li key={j} className="timeline-task">{t}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function renderRisks(risks) {
  return (
    <div className="risks-list">
      {risks.map((r, i) => (
        <div key={i} className="risk-item">
          <div className="risk-header">
            <span className="risk-title">{r.risk}</span>
            <span className={`risk-badge ${(r.impact || '').toLowerCase()}`}>
              {r.impact}
            </span>
          </div>
          <p className="risk-mitigation">{r.mitigation}</p>
        </div>
      ))}
    </div>
  );
}

function renderTechStack(items) {
  return (
    <div className="tech-list">
      {items.map((t, i) => (
        <div key={i} className="tech-item">
          <div className="tech-category">{t.category}</div>
          <div className="tech-suggestion">{t.suggestion}</div>
          <p className="tech-reason">{t.reason}</p>
        </div>
      ))}
    </div>
  );
}

const RENDERERS = {
  goals: renderGoals,
  deliverables: renderDeliverables,
  timeline: renderTimeline,
  risks: renderRisks,
  techStack: renderTechStack,
};

// ── Main Component ────────────────────────────────────────
export default function ScopeOutput({ data }) {
  const [copied, setCopied] = useState(false);

  if (!data) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(data, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
      const ta = document.createElement('textarea');
      ta.value = JSON.stringify(data, null, 2);
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="scope-output">
      <div className="scope-output-header">
        <h2 className="scope-output-title">Project Scope</h2>
        <button className="copy-btn" onClick={handleCopy}>
          {copied ? <><CheckIcon /> Copied!</> : <><CopyIcon /> Copy JSON</>}
        </button>
      </div>

      {SECTIONS.map((sec, i) => {
        const sectionData = data[sec.key];
        if (!sectionData) return null;
        const renderer = RENDERERS[sec.key];
        return (
          <SectionCard
            key={sec.key}
            title={sec.title}
            icon={sec.icon}
            accentColor={sec.accent}
            delay={i * 100}
          >
            {renderer(sectionData)}
          </SectionCard>
        );
      })}
    </div>
  );
}
