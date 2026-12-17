import { Link } from 'react-router';

// Public home page at / for visitors who are not logged in.
// Aimed at real estate agencies first; other businesses are listed further down.
// Keep every claim true to what the product does today (no portal integrations,
// follow-ups are email only, no customer logos or testimonials yet).

const PROBLEMS = [
  { title: 'Enquiries wait for hours', text: 'You pay for listings and ads, then the enquiry sits in an inbox until someone has time.' },
  { title: 'Serious buyers look like everyone else', text: 'Agents spend the morning on time-wasters while a ready buyer goes cold.' },
  { title: 'Nobody follows up twice', text: 'One message, no reply, forgotten. Most buyers need more than one touch.' },
  { title: 'Leads are everywhere', text: 'Instagram, Facebook, WhatsApp, your website: no single list of who asked for what.' },
];

const STEPS = [
  { icon: '🔗', title: 'Share your enquiry link', text: 'Put it in your ads, Instagram bio, WhatsApp status or website. One link per channel, so you know what works.' },
  { icon: '🤖', title: 'AI scores every enquiry', text: 'Hot, Warm or Cold in seconds, with a one-line reason: budget, timeline, how specific they are.' },
  { icon: '⚡', title: 'Your agents act fast', text: 'The team is alerted instantly, and follow-up emails go out on their own until the buyer replies.' },
];

const FEATURES = [
  { icon: '🔔', title: 'Instant team alerts', text: 'Up to 5 agents are emailed the moment an enquiry arrives.' },
  { icon: '🔥', title: 'AI lead scoring', text: 'Know who to call first, with the reason written in plain words.' },
  { icon: '🔁', title: 'Automatic follow-ups', text: 'Personal emails on your schedule that stop the moment the lead replies.' },
  { icon: '📱', title: 'One-tap contact', text: 'Call, WhatsApp or email a lead straight from their page.' },
  { icon: '👥', title: 'Built for teams', text: 'Invite your agents. Everyone sees the same leads and history.' },
  { icon: '📊', title: 'Know your best channel', text: 'See which ads and pages bring you the most leads.' },
];

const PLAN_INCLUDES = [
  'Unlimited enquiry links and website forms',
  'AI scoring and follow-ups (100 AI actions a month)',
  'Instant alerts for up to 5 team emails',
  'Invite your whole team',
  'Help setting it up',
];

const ALSO_FOR = ['Clinics', 'Car dealers', 'Agencies', 'Course sellers', 'Any business running ads'];

const FAQ = [
  {
    q: 'Do I need a website?',
    a: 'No. LeadFlow gives you a ready enquiry page with its own link. Share it anywhere. If you do have a website, you can paste our form into it.',
  },
  {
    q: 'Does it work with WhatsApp?',
    a: 'Every lead has one-tap Call, WhatsApp and Email buttons, so your agents reply from their phone. Automatic follow-ups are sent by email.',
  },
  {
    q: 'How does the AI decide who is hot?',
    a: "It reads what the buyer asked for: budget, timeline, how specific the request is and whether they left a phone number. You always see the reason, so you're never guessing.",
  },
  {
    q: 'How long does setup take?',
    a: 'About 5 minutes: create your account, describe your agency, share your link. Invite your agents whenever you are ready.',
  },
  {
    q: 'Is my data safe?',
    a: "Each agency's leads are kept separate and visible only to its own team. Lead details are sent to our AI provider only to score leads and write follow-ups.",
  },
  {
    q: 'What does it cost?',
    a: "It's free during early access, with no credit card. We'll tell you well in advance before any paid plan starts.",
  },
];

// An example of what a new enquiry looks like in LeadFlow (illustration, not real data).
function LeadPreview() {
  return (
    <div className="lp-preview" aria-hidden="true">
      <div className="lp-preview-head">
        <span className="lp-dot" /> New enquiry · just now
      </div>
      <div className="lp-preview-name">Sara K.</div>
      <div className="lp-preview-meta">2-bed apartment · budget $350k · moving in 2 months</div>
      <div className="lp-preview-tags">
        <span className="badge lp-tag-hot">🔥 Hot · 88</span>
        <span className="badge lp-tag-src">Instagram ad</span>
      </div>
      <p className="lp-preview-reason">“Clear budget and timeline, left phone and email. Call today.”</p>
      <ul className="lp-preview-steps">
        <li>✅ 3 agents alerted in seconds</li>
        <li>✅ Scored by AI</li>
        <li>⏳ Follow-up email tomorrow if no reply</li>
      </ul>
    </div>
  );
}

export default function LandingPage() {
  return (
    <div className="lp">
      <header className="lp-hero">
        <nav className="lp-nav" aria-label="Main">
          <span className="brand">LeadFlow</span>
          <div className="lp-nav-links">
            <a href="#how">How it works</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQ</a>
            <Link className="lp-login" to="/login">Log in</Link>
          </div>
        </nav>
        <div className="lp-hero-body">
          <div>
            <p className="lp-eyebrow">For real estate agencies</p>
            <h1>Reply to every property enquiry in <span className="lp-hl">minutes, not hours.</span></h1>
            <p className="lp-lead">
              LeadFlow catches every enquiry from your ads, website and social pages, tells your agents which buyers
              are serious, alerts them instantly and follows up until the buyer replies.
            </p>
            <div className="lp-actions">
              <Link className="button primary lp-big" to="/signup">Start free</Link>
              <a className="button secondary lp-big" href="#how">See how it works</a>
            </div>
            <p className="lp-reassure">Free during early access · No credit card · Set up in 5 minutes</p>
          </div>
          <LeadPreview />
        </div>
      </header>

      <main>
        <section className="lp-stat" aria-label="Why speed matters">
          <div className="lp-stat-main">
            <strong>21×</strong>
            <span>
              more likely to qualify a lead when you respond within 5 minutes instead of 30.
              <cite>Lead Response Management Study (MIT / InsideSales)</cite>
            </span>
          </div>
          <div className="lp-stat-facts">
            <span><strong>Seconds</strong> from enquiry to agent alert</span>
            <span><strong>0</strong> forgotten follow-ups</span>
          </div>
        </section>

        <section className="lp-section">
          <h2>Where agencies lose deals</h2>
          <div className="lp-problems">
            {PROBLEMS.map((p) => (
              <div key={p.title} className="lp-problem">
                <h3>{p.title}</h3>
                <p className="muted">{p.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="lp-section" id="how">
          <h2>How it works</h2>
          <ol className="lp-steps">
            {STEPS.map((s, i) => (
              <li key={s.title} className="card">
                <span className="lp-step-num">{i + 1}</span>
                <span className="lp-icon" aria-hidden="true">{s.icon}</span>
                <h3>{s.title}</h3>
                <p className="muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="lp-section">
          <h2>Everything your team needs to close faster</h2>
          <div className="lp-features">
            {FEATURES.map((f) => (
              <div key={f.title} className="card">
                <span className="lp-icon" aria-hidden="true">{f.icon}</span>
                <h3>{f.title}</h3>
                <p className="muted">{f.text}</p>
              </div>
            ))}
          </div>
          <p className="lp-also muted">
            Also works for: {ALSO_FOR.join(' · ')}
          </p>
        </section>

        <section className="lp-section" id="pricing">
          <h2>Simple pricing</h2>
          <div className="lp-plan card">
            <div className="lp-plan-head">
              <span className="badge lp-plan-badge">Early access</span>
              <div className="lp-plan-price"><strong>Free</strong> <span className="muted">while in early access</span></div>
              <p className="muted">Join now as a founding agency and help shape what we build next.</p>
            </div>
            <ul className="lp-plan-list">
              {PLAN_INCLUDES.map((item) => <li key={item}>✓ {item}</li>)}
            </ul>
            <Link className="button primary lp-big lp-plan-cta" to="/signup">Start free</Link>
          </div>
        </section>

        <section className="lp-section" id="faq">
          <h2>Questions</h2>
          <div className="lp-faq">
            {FAQ.map((f) => (
              <details key={f.q} className="card">
                <summary>{f.q}</summary>
                <p className="muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="lp-section lp-cta card">
          <h2>Stop losing buyers you already paid for.</h2>
          <p className="muted">Share one link today. LeadFlow handles the rest.</p>
          <div className="lp-actions lp-center">
            <Link className="button primary lp-big" to="/signup">Start free</Link>
            <Link className="button secondary lp-big" to="/login">Log in</Link>
          </div>
        </section>
      </main>

      <footer className="lp-footer muted small">
        <span>⚡ LeadFlow</span>
        <a href="#faq">FAQ</a>
        <Link to="/login">Log in</Link>
        <span>© {new Date().getFullYear()}</span>
      </footer>
    </div>
  );
}
