import { useEffect, useState } from 'react';
import { HashLink } from 'react-router-hash-link';

const writeupUrl = 'https://github.com/BennettJamesBishop/contextual-discontinuity/blob/main/docs/writeup.md';

export default function ContextualDiscontinuityPilot() {
  const [content, setContent] = useState('');
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    fetch(`${process.env.PUBLIC_URL}/research/contextual-discontinuity-pilot.html`)
      .then(response => {
        if (!response.ok) throw new Error('Could not load the pilot results.');
        return response.text();
      })
      .then(setContent)
      .catch(() => setLoadError(true));
  }, []);

  return (
    <main className="t-wrap t-update-page t-pilot-page">
      <nav className="t-crumb" aria-label="Breadcrumb">
        <HashLink to="/" className="t-crumb-home">← Home</HashLink>
        <span className="sep">/</span>
        <HashLink to="/#work">work</HashLink>
        <span className="sep">/</span>
        <span className="here" aria-current="page">pilot results</span>
      </nav>
      <article>
        <h1>Contextual Discontinuity and Long-Horizon Adversarial Coordination: pilot results</h1>
        <p className="t-proposal-meta">Research results · Bennett Bishop · <time dateTime="2026-12">December 2026</time></p>
        <div className="t-proposal-links" aria-label="Research formats">
          <a className="t-proposal-link" href={`${process.env.PUBLIC_URL}/research/contextual-discontinuity-pilot.pdf`} target="_blank" rel="noopener noreferrer">View PDF ↗</a>
          <a className="t-proposal-link" href={writeupUrl} target="_blank" rel="noopener noreferrer">View source on GitHub ↗</a>
          <HashLink className="t-proposal-link" to="/research/contextual-discontinuity">Read research proposal →</HashLink>
        </div>
        {loadError ? (
          <p className="t-pilot-load-error">The results are temporarily unavailable. You can read the <a href={writeupUrl} target="_blank" rel="noopener noreferrer">source writeup on GitHub</a>.</p>
        ) : content ? (
          <div className="t-interest-copy t-pilot-copy" dangerouslySetInnerHTML={{ __html: content }} />
        ) : (
          <p className="t-pilot-loading" role="status">Loading pilot results…</p>
        )}
      </article>
    </main>
  );
}
