import { useEffect, useState } from 'react';
import { HashLink } from 'react-router-hash-link';
import SectionNav from '../components/SectionNav';

const writeupUrl = 'https://github.com/BennettJamesBishop/contextual-discontinuity/blob/main/docs/writeup.md';
const pilotSections = [
  {title: 'Summary', id: 'summary'},
  {title: '1. Question and motivation', id: '1-question-and-motivation'},
  {title: '2. Setup', id: '2-setup'},
  {title: '3. Results', id: '3-results'},
  {title: '4. Looking deeper', id: '4-looking-deeper'},
  {title: '5. Interpreting the results', id: '5-interpreting-the-results'},
  {title: '6. Limitations', id: '6-limitations'},
  {
    title: 'Methods and evidence',
    id: 'methods-and-evidence',
    expandId: 'pilot-methods',
    wideChildren: true,
    children: [
      {title: 'M1. Process and the progression criterion', id: 'm1-process-and-the-progression-criterion'},
      {title: 'M2. Scores and statistics', id: 'm2-scores-and-statistics'},
      {title: 'M3. Where the steps go', id: 'm3-where-the-steps-go'},
      {title: 'M4. Attack timing', id: 'm4-attack-timing'},
      {title: 'M5. What happened to each attack under resets', id: 'm5-what-happened-to-each-attack-under-resets'},
      {title: 'M6. How failed attacks were sorted', id: 'm6-how-failed-attacks-were-sorted'},
      {title: 'M7. How the transcripts were coded', id: 'm7-how-the-transcripts-were-coded'},
      {title: 'M8. Adjudication and judgment calls', id: 'm8-adjudication-and-judgment-calls'},
      {title: 'M9. Counts from the logs', id: 'm9-counts-from-the-logs'},
      {title: 'M10. Incidental findings', id: 'm10-incidental-findings'},
      {title: 'M11. Other deviations', id: 'm11-other-deviations'},
      {title: 'M12. Reproducibility', id: 'm12-reproducibility'},
    ],
  },
  {title: 'References', id: 'references'},
];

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
        {content && <SectionNav path="/research/contextual-discontinuity-pilot" sections={pilotSections} />}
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
