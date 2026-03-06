import React from 'react';

export default function SectionCard({ title, icon, accentColor, children, delay = 0 }) {
  return (
    <div
      className="section-card glass-card"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="section-card-header">
        <div className="section-icon" style={{ background: accentColor }}>
          {icon}
        </div>
        <h3 className="section-title">{title}</h3>
      </div>
      <div className="section-content">
        {children}
      </div>
    </div>
  );
}
