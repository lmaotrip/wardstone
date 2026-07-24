# Wardstone — Essential Eight Self-Assessment

Free self-assessment for Australian small businesses against the ASD Essential Eight, with a paid formal report (findings, 30-day remediation plan, step-by-step fix appendix, attestation page).

## Run locally
npm install
npm run dev

## Deploy
Push to GitHub and import into Vercel (framework preset: Vite). No environment variables required.

## Configuration
All site settings live in `src/config.js`: contact email, Formspree endpoint
(email capture), and site URL. After deploying, replace
`https://wardstone.vercel.app` in `index.html` and `src/config.js` with the
live URL.
