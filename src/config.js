// ─────────────────────────────────────────────────────────────
// Wardstone site config — the ONLY file you need to edit.
// ─────────────────────────────────────────────────────────────

// Contact address shown on the report attestation page and site footer.
// Replaces the old hello@yourdomain.com.au placeholder.
export const CONTACT_EMAIL = 'wardstone.au@gmail.com';

// Formspree endpoint for the email-capture form on the results screen.
// 1. Sign up free at https://formspree.io (use the Gmail above)
// 2. New Form → name it "Wardstone signups" → copy the endpoint URL
// 3. Paste it below, e.g. 'https://formspree.io/f/xabc1234'
//
// While this is still empty (''), the signup form simply doesn't render —
// the site works and deploys fine without it. Paste the URL, rebuild, done.
export const FORMSPREE_ENDPOINT = 'https://formspree.io/f/maqrpjng';

// Your live URL once deployed (used in copy/links if needed).
export const SITE_URL = 'https://wardstone.vercel.app';
