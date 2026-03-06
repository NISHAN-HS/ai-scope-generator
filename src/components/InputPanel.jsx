import React, { useState } from 'react';

export default function InputPanel({ onGenerate, loading }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() && !loading) {
      onGenerate(text.trim());
    }
  };

  return (
    <div className="input-panel glass-card">
      <form onSubmit={handleSubmit}>
        <label className="input-label" htmlFor="project-idea">
          Describe Your Project Idea
        </label>
        <div className="input-wrapper">
          <textarea
            id="project-idea"
            className="input-textarea"
            placeholder="e.g. A mobile app that uses AI to analyze food photos and provide nutritional breakdowns, meal planning, and calorie tracking..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            disabled={loading}
            maxLength={2000}
          />
        </div>
        <div className="input-footer">
          <span className="char-count">{text.length} / 2,000</span>
          <button
            type="submit"
            className="generate-btn"
            disabled={loading || text.trim().length < 10}
          >
            {loading ? (
              <>
                <span className="btn-spinner" />
                Generating…
              </>
            ) : (
              <>
                <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
                Generate Scope
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
