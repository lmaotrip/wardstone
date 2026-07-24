import { useState } from 'react';
import { FORMSPREE_ENDPOINT } from '../config.js';

/**
 * Email capture for the results screen.
 * <EmailCapture postureCode={code} /> — the posture code travels with each
 * signup, so the Formspree dashboard doubles as market data.
 * Renders nothing if FORMSPREE_ENDPOINT is unset in src/config.js.
 *
 * Styling mirrors the App.jsx design tokens (kept in sync by hand):
 */
const PANEL = '#101A30';
const PANEL2 = '#0B1322';
const PAPER = '#EEEBE1';
const MUTED = '#93A0B8';
const TEAL = '#4FD8C8';
const GREEN = '#4FC28E';
const RED = '#E4574E';
const LINE = 'rgba(238,235,225,0.10)';
const mono = { fontFamily: "'IBM Plex Mono', ui-monospace, Menlo, monospace" };

export default function EmailCapture({ postureCode }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | done | error

  if (!FORMSPREE_ENDPOINT) return null;

  async function submit() {
    if (!email || status === 'sending') return;
    setStatus('sending');
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          email,
          postureCode: postureCode || 'not provided',
          source: 'results-screen',
        }),
      });
      setStatus(res.ok ? 'done' : 'error');
    } catch {
      setStatus('error');
    }
  }

  return (
    <div style={{ border: `1px solid ${LINE}`, borderRadius: 10, padding: '15px 16px', margin: '14px 0 0', background: PANEL }}>
      {status === 'done' ? (
        <div role="status" style={{ ...mono, fontSize: 12, color: GREEN, letterSpacing: '0.08em', lineHeight: 1.7 }}>
          ON THE LIST — keep your posture code for the next re-assessment.
        </div>
      ) : (
        <>
          <div style={{ ...mono, fontSize: 10.5, color: MUTED, letterSpacing: '0.18em', marginBottom: 8 }}>
            BASELINE UPDATES — BY EMAIL
          </div>
          <p style={{ color: MUTED, fontSize: 13.5, lineHeight: 1.65, margin: '0 0 12px' }}>
            We'll flag when the ASD updates the Essential Eight, with a reminder to re-assess. No spam, unsubscribe any time.
          </p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <input
              type="email"
              required
              placeholder="you@business.com.au"
              aria-label="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && submit()}
              style={{ ...mono, flex: '1 1 200px', boxSizing: 'border-box', background: PANEL2, border: `1px solid ${LINE}`, borderRadius: 8, color: PAPER, padding: '11px 12px', fontSize: 13, letterSpacing: '0.04em' }}
            />
            <button
              onClick={submit}
              disabled={status === 'sending'}
              style={{ ...mono, background: 'rgba(79,216,200,0.10)', border: `1px solid ${TEAL}`, borderRadius: 8, color: TEAL, fontSize: 11.5, letterSpacing: '0.12em', padding: '11px 16px', whiteSpace: 'nowrap', cursor: status === 'sending' ? 'wait' : 'pointer', opacity: status === 'sending' ? 0.6 : 1 }}
            >
              {status === 'sending' ? 'ADDING…' : 'NOTIFY ME'}
            </button>
          </div>
          {status === 'error' && (
            <div role="alert" style={{ ...mono, fontSize: 10.5, color: RED, marginTop: 8 }}>
              That didn't go through — check the address and try again.
            </div>
          )}
          <div style={{ ...mono, fontSize: 10, color: MUTED, marginTop: 10, lineHeight: 1.7 }}>
            Your answers stay on your device. Only your email and posture code are sent.
          </div>
        </>
      )}
    </div>
  );
}
