import { useState, type CSSProperties, type FormEvent } from 'react';
import { Link } from '@tanstack/react-router';

const colLabel: CSSProperties = {
  fontSize: 14.5,
  fontWeight: 600,
  color: 'rgba(255,255,255,.66)',
  marginBottom: 14,
};
const colLink: CSSProperties = { color: 'rgba(255,255,255,.78)' };
const colWrap: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 10,
  fontSize: 14.5,
};

type NewsletterState = 'idle' | 'loading' | 'success' | 'error';

function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [submitState, setSubmitState] = useState<NewsletterState>('idle');
  const [message, setMessage] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitState === 'loading') return;

    const trimmedEmail = email.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setSubmitState('error');
      setMessage('Enter a valid email address.');
      return;
    }

    setSubmitState('loading');
    setMessage('');

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmedEmail }),
      });

      if (!response.ok) {
        throw new Error(`Newsletter signup failed with ${response.status}`);
      }

      setEmail('');
      setSubmitState('success');
      setMessage(`Thanks. ${trimmedEmail} is on the list.`);
    } catch {
      setSubmitState('error');
      setMessage('Could not subscribe right now. Please try again.');
    }
  }

  return (
    <div>
      <div style={colLabel}>Newsletter</div>
      <p style={{ fontSize: 14, lineHeight: 1.55, margin: '0 0 14px', color: 'rgba(255,255,255,.7)' }}>
        Reef keeping notes, product updates, and practical tank care tips.
      </p>
      <form noValidate onSubmit={handleSubmit} style={{ display: 'flex', gap: 8, alignItems: 'stretch' }}>
        <label htmlFor="newsletter-email" style={{ position: 'absolute', width: 1, height: 1, padding: 0, margin: -1, overflow: 'hidden', clip: 'rect(0, 0, 0, 0)', whiteSpace: 'nowrap', border: 0 }}>
          Email address
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="you@example.com"
          value={email}
          readOnly={submitState === 'loading'}
          onChange={(event) => {
            setEmail(event.target.value);
            if (submitState !== 'idle' && submitState !== 'loading') {
              setSubmitState('idle');
              setMessage('');
            }
          }}
          style={{
            minWidth: 0,
            flex: 1,
            border: '1px solid rgba(255,255,255,.16)',
            borderRadius: 'var(--radius-md)',
            background: 'rgba(255,255,255,.08)',
            color: '#fff',
            font: 'inherit',
            fontSize: 14,
            padding: '12px 13px',
            outlineColor: 'var(--teal-400)',
          }}
        />
        <button
          type="submit"
          disabled={submitState === 'loading'}
          style={{
            border: 'none',
            borderRadius: 'var(--radius-md)',
            background: '#fff',
            color: 'var(--ocean-700)',
            fontSize: 14,
            fontWeight: 800,
            padding: '0 15px',
            cursor: submitState === 'loading' ? 'wait' : 'pointer',
            whiteSpace: 'nowrap',
          }}
        >
          {submitState === 'loading' ? 'Joining...' : 'Join'}
        </button>
      </form>
      {message && (
        <p
          role="status"
          style={{
            margin: '10px 0 0',
            overflowWrap: 'anywhere',
            color: submitState === 'success' ? 'var(--teal-400)' : '#ffb4ab',
            fontSize: 13,
            lineHeight: 1.45,
            fontWeight: 700,
          }}
        >
          {message}
        </p>
      )}
    </div>
  );
}

/** Full site footer used on the landing page. */
export function Footer() {
  return (
    <footer style={{ background: 'var(--ocean-900)', color: 'rgba(255,255,255,.7)' }}>
      <div
        className="rk-footer-grid"
        style={{
          maxWidth: 1160,
          margin: '0 auto',
          padding: '56px clamp(20px, 4vw, 48px) 40px',
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 5fr) minmax(0, 7fr)',
          gap: '40px clamp(28px, 4vw, 56px)',
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <img
              src="/logo-mark.svg"
              alt=""
              style={{ width: 36, height: 36, borderRadius: 10 }}
            />
            <span style={{ fontSize: 19, fontWeight: 800, color: '#fff' }}>
              ReefKeeper
            </span>
          </div>
          <p style={{ fontSize: 14, lineHeight: 1.55, margin: '16px 0 0', maxWidth: 300 }}>
            The calm, fast way to keep every aquarium you own in safe range.
          </p>
          <div style={{ maxWidth: 360, marginTop: 32 }}>
            <NewsletterSignup />
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 28 }}>
          <div>
            <div style={colLabel}>Product</div>
            <div style={colWrap}>
              <Link to="/" hash="log" style={colLink}>
                iPhone app
              </Link>
              <Link to="/" hash="pricing" style={colLink}>
                Pricing
              </Link>
              <Link to="/blog/$slug" params={{ slug: 'reef-keeper-for-mac' }} style={colLink}>
                Mac app
              </Link>
            </div>
          </div>
          <div>
            <div style={colLabel}>Free tools</div>
            <div style={colWrap}>
              <Link to="/tools/water-change-calculator" style={colLink}>
                Water change calculator
              </Link>
              <Link to="/tools/aquarium-cycle-checker" style={colLink}>
                Cycle checker
              </Link>
              <Link to="/tools/aquarium-maintenance-schedule" style={colLink}>
                Maintenance planner
              </Link>
            </div>
          </div>
          <div>
            <div style={colLabel}>Resources</div>
            <div style={colWrap}>
              <Link to="/blog" style={colLink}>
                Blog
              </Link>
              <Link to="/" hash="faq" style={colLink}>
                FAQ
              </Link>
              <Link to="/contact" style={colLink}>
                Support
              </Link>
            </div>
          </div>
          <div>
            <div style={colLabel}>Company</div>
            <div style={colWrap}>
              <Link to="/privacy" style={colLink}>
                Privacy
              </Link>
              <Link to="/terms" style={colLink}>
                Terms
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div style={{ borderTop: '1px solid rgba(255,255,255,.12)' }}>
        <div
          style={{
            maxWidth: 1160,
            margin: '0 auto',
            padding: '20px clamp(20px, 4vw, 48px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            flexWrap: 'wrap',
            fontSize: 13,
            color: 'rgba(255,255,255,.66)',
          }}
        >
          <span>© 2026 ReefKeeper. Made for aquarists.</span>
        </div>
      </div>
    </footer>
  );
}

/** Slim footer used on blog pages. */
export function MiniFooter() {
  return (
    <footer style={{ background: 'var(--ocean-900)', color: 'rgba(255,255,255,.55)' }}>
      <div
        style={{
          maxWidth: 1160,
          margin: '0 auto',
          padding: '28px clamp(20px, 4vw, 48px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          flexWrap: 'wrap',
          fontSize: 13,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <img src="/logo-mark.svg" alt="" style={{ width: 30, height: 30, borderRadius: 8 }} />
          <span style={{ fontSize: 15, fontWeight: 700, color: '#fff' }}>ReefKeeper</span>
        </div>
        <span>© 2026 ReefKeeper. Made for aquarists.</span>
      </div>
    </footer>
  );
}
