import { Link } from 'react-router-dom';

export default function ControlSection() {
  return (
    <section id="work" className="t-wrap t-control">
      <h2 className="t-section-head">AI safety</h2>
      <p className="t-focus-statement">October 2026 Update: Shifting focus to AI Safety</p>
      <p className="t-update-summary">I've stepped away from fintech to focus on AI safety research.</p>
      <Link className="t-update-link" to="/updates/october-2026">Why AI Safety? →</Link>
      <article className="t-current-work">
        <div className="t-work-title"><h3>Current AI Safety work</h3></div>
        <div className="t-current-work-item">
          <h4>Contextual Discontinuity and Long-Horizon Adversarial Coordination</h4>
          <p>A research proposal exploring whether periodic context resets can disrupt an AI agent's multi-step attacks while preserving its ability to complete legitimate work, and how different handoff policies affect that tradeoff.</p>
          <Link className="t-proposal-link" to="/research/contextual-discontinuity">Read research proposal →</Link>
        </div>
        <div className="t-current-work-item">
          <h4>Contextual Discontinuity and Long-Horizon Adversarial Coordination: pilot results</h4>
          <p>I ran a small LinuxArena pilot to test whether periodic context resets could disrupt multi-step sabotage without costing too much legitimate work. The pilot found no reset setting that reduced sabotage while preserving legitimate-task performance: frequent resets harmed both, while less frequent resets preserved usefulness but left sabotage unchanged.</p>
          <Link className="t-proposal-link" to="/research/contextual-discontinuity-pilot">Read pilot results →</Link>
        </div>
        <div className="t-current-work-item">
          <h4>Recursive robotics closes the window for dealmaking with ASI.</h4>
          <p>A brief writeup on why recursive robotics may neutralize our only leverage in dealmaking with ASI.</p>
          <Link className="t-proposal-link" to="/writing/recursive-robotics">Read writeup →</Link>
        </div>
        <div className="t-current-work-item t-current-work-pending">
          <div className="t-current-work-pending-heading">
            <h4>Apart Research Hackathon</h4>
            <span className="t-current-work-pending-status">Writeup pending review</span>
          </div>
          <p>A writeup will follow after the information-hazard review is complete.</p>
        </div>
      </article>
    </section>
  );
}
