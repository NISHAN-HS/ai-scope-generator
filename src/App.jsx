import React, { useState } from 'react';
import InputPanel from './components/InputPanel';
import ScopeOutput from './components/ScopeOutput';
import { generateScope } from './api/claude';
import './styles/index.css';

export default function App() {
  const [scopeData, setScopeData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGenerate = async (projectIdea) => {
    setLoading(true);
    setError(null);
    setScopeData(null);

    try {
      const data = await generateScope(projectIdea);
      setScopeData(data);
    } catch (err) {
      console.error('Scope generation failed:', err);
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="app-bg" />
      <div className="app-container">
        {/* Header */}
        <header className="app-header">
          <div className="app-logo">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          </div>
          <h1 className="app-title">AI Scope Generator</h1>
          <p className="app-subtitle">
            Describe your project idea and get an instant, structured scope document powered by AI.
          </p>
        </header>

        {/* Input */}
        <InputPanel onGenerate={handleGenerate} loading={loading} />

        {/* Error */}
        {error && (
          <div className="error-banner">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            {error}
          </div>
        )}

        {/* Output */}
        <ScopeOutput data={scopeData} />

        {/* Empty State */}
        {!scopeData && !loading && !error && (
          <div className="empty-state">
            <svg className="empty-state-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="12" y1="18" x2="12" y2="12" />
              <line x1="9" y1="15" x2="15" y2="15" />
            </svg>
            <p>Enter a project idea above to generate your scope document.</p>
          </div>
        )}
      </div>
    </>
  );
}
