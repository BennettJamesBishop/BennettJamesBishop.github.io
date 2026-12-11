import { HashLink } from 'react-router-hash-link';
import FootnotePopover from '../components/FootnotePopover';
import SectionNav from '../components/SectionNav';

function SourceLink({ href, children }) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}

export default function RecursiveRobotics() {
  return (
    <main className="t-wrap t-update-page">
      <nav className="t-crumb" aria-label="Breadcrumb">
        <HashLink to="/" className="t-crumb-home">← Home</HashLink>
        <span className="sep">/</span>
        <HashLink to="/#work">writing</HashLink>
        <span className="sep">/</span>
        <span className="here" aria-current="page">recursive robotics</span>
      </nav>
      <article>
        <h1>Recursive robotics closes the window for dealmaking with ASI.</h1>
        <p className="t-proposal-meta">Exploratory post · Bennett Bishop · <time dateTime="2026-12-04">4 December 2026</time></p>
        <div className="t-proposal-links" aria-label="Essay formats">
          <a className="t-proposal-link" href="https://bennettbishop1.substack.com/p/recursive-robotics-closes-the-window" target="_blank" rel="noopener noreferrer">Read on Substack ↗</a>
          <a className="t-proposal-link" href={`${process.env.PUBLIC_URL}/research/recursive-robots-and-dealmaking.pdf`} target="_blank" rel="noopener noreferrer">View PDF ↗</a>
        </div>
        <SectionNav path="/writing/recursive-robotics" sections={[
          {title: 'Epistemic status', id: 'epistemic-status'},
          {title: 'TL;DR', id: 'tldr'},
          {title: 'Introduction', id: 'introduction'},
          {title: 'Defining “recursive” and “sufficient”', id: 'defining-recursive-and-sufficient'},
          {title: 'Predicting when we will achieve sufficient recursive robotics', id: 'predicting-sufficient-recursive-robotics'},
          {title: 'Open questions', id: 'open-questions'},
          {title: 'Footnotes', id: 'footnotes'},
        ]} />
        <div className="t-interest-copy">
          <section id="epistemic-status" className="t-update-topic t-essay-opening">
            <h2>Epistemic Status:</h2>
            <p><em>I do not have a background in robotics, and most of my exposure to dealmaking with AI comes from <SourceLink href="https://www.lesswrong.com/posts/psqkwsKrKHCfkhrQx/making-deals-with-early-schemers">this</SourceLink> and <SourceLink href="https://www.lesswrong.com/posts/wHc2w6WuHev42d4n8/a-taxonomy-of-barriers-to-trading-with-early-misaligned-ais">this</SourceLink> post. This is an exploratory post aiming to spur discussion around the role of recursive robotics in the post-ASI world, a topic which I believe is under-discussed compared to the possible severity of its consequences. I spent around 4 evenings reading sources and developing my opinions, and 2 evenings writing out this post.</em></p>
          </section>

          <section id="tldr" className="t-update-topic t-essay-opening">
            <h2>TL;DR:</h2>
            <ul>
              <li>Dealmaking requires that both parties have sufficient <SourceLink href="https://en.wikipedia.org/wiki/Gains_from_trade">gains from trade</SourceLink>. I argue that physical capability is humans’ only leverage in dealmaking with ASI.</li>
              <li>Recursive robotics (robots that build robots) would neutralize that leverage.</li>
              <li>I define the point at which that neutralization happens, and offer a five-step framework for estimating when we will reach it. My rough first pass gives 2 to 5 years after ASI, with low confidence.</li>
              <li>I assume, at ~80% confidence without defending it here, that an ASI that no longer depends on us will <SourceLink href="https://intelligence-curse.ai/">stop prioritizing our interests</SourceLink>.</li>
              <li>Given that assumption, should we slow or govern recursive robotics in order to keep a zone of possible agreement with ASI open? I believe yes, but this is a low priority relative to <SourceLink href="https://blog.aifutures.org/p/ai-2040-plan-a">legislation around rapid AI advancement</SourceLink>.</li>
            </ul>
          </section>

          <section id="introduction" className="t-update-topic">
            <h2>Introduction:</h2>
            <p>I am writing this with the goal of bringing recursive robotics into the discussion around AI dealmaking. By recursive robotics, I mean what Eric Drexler called <SourceLink href="https://en.wikipedia.org/wiki/Self-replicating_machine">“clanking replicators”</SourceLink>: macro-machines built from ordinary industrial technology that can manufacture copies of themselves without human help.</p>
            <p>Factors blocking successful dealmaking with early AIs can be categorized into three buckets, following <SourceLink href="https://www.lesswrong.com/posts/wHc2w6WuHev42d4n8/a-taxonomy-of-barriers-to-trading-with-early-misaligned-ais">Alexa Pan’s taxonomy of barriers to trading with early misaligned AIs</SourceLink><FootnotePopover number={1}> <SourceLink href="https://www.lesswrong.com/posts/wHc2w6WuHev42d4n8/a-taxonomy-of-barriers-to-trading-with-early-misaligned-ais">Pan</SourceLink> scopes her taxonomy to early misaligned AIs. <SourceLink href="https://www.lesswrong.com/posts/psqkwsKrKHCfkhrQx/making-deals-with-early-schemers">Stastny et al.</SourceLink> define early schemers as AIs with under a 1% chance of successfully taking over, and note that it is unclear exactly when an AI stops being early. I apply it to ASI because the usual reason for limiting deals to early AIs (a powerful enough AI would rather take than trade) may not hold while an ASI still needs human physical labor.</FootnotePopover>:</p>
            <ol className="t-essay-list">
              <li>Insufficient gains from trade: Humans lack the authority, ability, or willingness to give AIs what they want.</li>
              <li>Counterparty risks from AIs’ perspective: The AIs may not trust that we’ll uphold our end of the deal, due to either our inability or deception.</li>
              <li>Counterparty risks from our perspective: We may not trust that the AIs will uphold their end of the deal.</li>
            </ol>
            <p>In this post, I am focused on the first category, insufficient gains from trade. Our human intelligence will likely be of no utility to ASI. However, I am 98% confident<FootnotePopover number={2} idPrefix="footnote">I'm close to certain here, but I leave 2% for considerations I haven't thought of. The main thing that would change my mind is future AIs showing little interest in acquiring resources or gathering new information, for example because their goals can be fully met inside a datacenter.</FootnotePopover> that ASI will want to interact with the physical world, because of <SourceLink href="https://en.wikipedia.org/wiki/Instrumental_convergence">instrumental convergence</SourceLink> (whatever its goals are, more resources help, and resources are physical). In this case, assuming that AIs don’t covertly gain coercive control over humans’ bodies (see <SourceLink href="https://www.lesswrong.com/posts/3375SZNGA5dKHQMie/i-did-this-without-your-knowledge">I Did This Without Your Knowledge</SourceLink>), humans' unique ability to intelligently interact with the physical world makes ASI dependent on us to fulfill its atom-moving goals, which gives us leverage in dealmaking. However, once a sufficient level of recursive robotics has been built, this ability will no longer be unique, and our leverage disappears.</p>
            <p>I do not argue here for why I believe ASI will come before sufficient recursive robotics, but Davidson and Hadshar do in <SourceLink href="https://newsletter.forethought.org/p/the-industrial-explosion">The Industrial Explosion</SourceLink> (in short, it takes longer to build a factory than to train an AI).</p>
            <p>I also do not argue here for what happens once we lose that leverage. I assume, at around 80% confidence, that an ASI that no longer depends on us will stop prioritizing our interests. This is the reasoning of <SourceLink href="https://intelligence-curse.ai/">The Intelligence Curse</SourceLink> by Drago and Laine, applied to an ASI rather than to human institutions such as states and companies.</p>
          </section>
          <section id="defining-recursive-and-sufficient" className="t-update-topic">
            <h2>Defining “recursive” and “sufficient”</h2>
            <p>Above, I claimed that our leverage disappears once a sufficient level of recursive robotics has been built. Here I define both terms: what makes a fleet of robots recursive, and what I mean by sufficient.</p>
            <p>A fleet of robots is recursive once it could, as a group, do every step of building more robots (a lone humanoid robot is not recursive, but a system of mining, transportation, energy, and manufacturing robots that can cover every step is). Recursive robotics is sufficient once:</p>
            <ol className="t-essay-list">
              <li>Robots can run the ASI's supply chain without us, at lower cost than keeping us around.</li>
              <li>That robot population is too large or dispersed for humans to destroy.<FootnotePopover number={3} idPrefix="footnote">We may never want to destroy the robot population, mainly because attacking the robots of a powerful ASI may invite retaliation. I include this condition anyway, because being able to destroy them gives us leverage even if we never do it.</FootnotePopover></li>
            </ol>
            <p>This is the point at which I argue we lose any leverage in dealmaking. In the next section, I offer a framework for estimating when we will hit that point.</p>
          </section>

          <section id="predicting-sufficient-recursive-robotics" className="t-update-topic">
            <h2>Predicting when we will achieve sufficient recursive robotics</h2>
            <p>Predicting at what point this may occur is challenging, but I believe it can best be done in the following steps:</p>
            <ol className="t-essay-list">
              <li>Define the minimum robot population such that it is too large or dispersed for humans to destroy, and such that it is capable of producing the scale required to run the ASI's supply chain without us</li>
              <li>Estimate when ASI will arrive</li>
              <li>Estimate the robot population at that point</li>
              <li>Estimate how much ASI will accelerate robotics R&amp;D and production (how soon the robots become recursive, and how fast their population grows)</li>
              <li>Combine these to estimate when the minimum robot population from Step 1 exists and is recursive</li>
            </ol>
            <p>I spent an evening working through these five steps, using sources such as <SourceLink href="https://epoch.ai/publications/how-fast-could-robot-production-scale-up">Epoch AI's robot production estimates</SourceLink>, <SourceLink href="https://newsletter.forethought.org/p/the-industrial-explosion">The Industrial Explosion</SourceLink>, <SourceLink href="https://www.alignmentforum.org/posts/f9PajMLmBYzmWzyDv/q3-5-timelines-update-looks-like-the-intelligence-explosion">the AI Futures Project's timelines</SourceLink>, and <SourceLink href="https://www.anthropic.com/research/what-work-can-robots-do">Anthropic's study of what work robots can do</SourceLink>. My rough result was 2 to 5 years after ASI, but it rests on a lot of guesswork, so I hold it with low confidence and do not write it out here.</p>
          </section>

          <section id="open-questions" className="t-update-topic">
            <h2>Open questions</h2>
            <p>Working through the steps did, however, leave me with more targeted open questions that I would like to put up for discussion:</p>
            <ul>
              <li>Can the robots that already exist when ASI arrives join a recursive fleet (for example, through a software update), or do new robots have to be built? If they can, we lose our leverage sooner.
                <p className="t-essay-thoughts"><strong>My thoughts:</strong> This depends on whether the missing piece is software or hardware. If it is software, an ASI could update the robots that already exist, and they would become capable all at once. If it is hardware (better hands, or new kinds of machines), new robots have to be built, which takes several generations of factories. I lean toward hardware, which gives us more time. I'd love to hear opinions from individuals more familiar with the current robotics landscape.</p>
              </li>
              <li>How few robots would an ASI need in order to stop depending on us?
                <p className="t-essay-thoughts"><strong>My thoughts:</strong> Roughly <SourceLink href="https://datahub.io/core/employment-by-sector">840 million people</SourceLink> work in industry worldwide, but most of them make things for 8 billion humans, and robots can work around the clock. So the smallest robot workforce that can keep itself running and growing without us is probably far smaller. My guess is on the order of 10 million, but it may be far fewer. This number does not affect timeline estimates greatly, because if the robot population doubles about once per year, needing ten times more robots only adds about three years.</p>
              </li>
              <li>Would slowing or governing recursive robotics extend the window for dealmaking, or would it only push an ASI toward coercion?
                <p className="t-essay-thoughts"><strong>My thoughts:</strong> Yes, however, I believe it is much lower priority than solving <SourceLink href="https://blog.aifutures.org/p/ai-2040-plan-a">legislation around rapid AI advancement</SourceLink>.</p>
              </li>
            </ul>
          </section>

          <section id="footnotes" className="t-update-topic t-essay-footnotes" aria-labelledby="recursive-robotics-footnotes-heading">
            <h2 id="recursive-robotics-footnotes-heading">Footnotes</h2>
            <ol className="t-essay-footnotes-list">
              <li id="footnote-1">
                <HashLink className="t-footnote-backlink" to="/writing/recursive-robotics#footnote-reference-1" aria-label="Back to footnote 1 marker">1</HashLink>{' '}
                <SourceLink href="https://www.lesswrong.com/posts/wHc2w6WuHev42d4n8/a-taxonomy-of-barriers-to-trading-with-early-misaligned-ais">Pan</SourceLink> scopes her taxonomy to early misaligned AIs. <SourceLink href="https://www.lesswrong.com/posts/psqkwsKrKHCfkhrQx/making-deals-with-early-schemers">Stastny et al.</SourceLink> define early schemers as AIs with under a 1% chance of successfully taking over, and note that it is unclear exactly when an AI stops being early. I apply it to ASI because the usual reason for limiting deals to early AIs (a powerful enough AI would rather take than trade) may not hold while an ASI still needs human physical labor.
              </li>
              <li id="footnote-2">
                <HashLink className="t-footnote-backlink" to="/writing/recursive-robotics#footnote-reference-2" aria-label="Back to footnote 2 marker">2</HashLink>{' '}
                I'm close to certain here, but I leave 2% for considerations I haven't thought of. The main thing that would change my mind is future AIs showing little interest in acquiring resources or gathering new information, for example because their goals can be fully met inside a datacenter.
              </li>
              <li id="footnote-3">
                <HashLink className="t-footnote-backlink" to="/writing/recursive-robotics#footnote-reference-3" aria-label="Back to footnote 3 marker">3</HashLink>{' '}
                We may never want to destroy the robot population, mainly because attacking the robots of a powerful ASI may invite retaliation. I include this condition anyway, because being able to destroy them gives us leverage even if we never do it.
              </li>
            </ol>
          </section>
        </div>
      </article>
    </main>
  );
}
