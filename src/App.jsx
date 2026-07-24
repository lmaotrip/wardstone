import { useState } from "react";
import { CONTACT_EMAIL } from "./config.js";
import EmailCapture from "./components/EmailCapture.jsx";

// ————————————————————————————————————————————————
// V4 — report engine upgrades: how-to appendix, attestation page,
// verified ASD stats, posture-code re-assessment comparison
// Final name pending ASIC/IPA/domain checks (Wardstone / Gatecheck):
const BRAND = "WARDSTONE";
const TAGLINE = "CYBER BASELINE ASSESSMENT";
const CONTACT = CONTACT_EMAIL;
// Verified: ASD Annual Cyber Threat Report 2024–25
const STAT_COST = "$56,600";
const STAT_FREQ = "every six minutes";
// ————————————————————————————————————————————————

const INK = "#070B15";
const PANEL = "#101A30";
const PANEL2 = "#0B1322";
const PAPER = "#EEEBE1";
const MUTED = "#93A0B8";
const TEAL = "#4FD8C8";
const BLUE = "#7C9CFF";
const AMBER = "#F0A93F";
const GREEN = "#4FC28E";
const RED = "#E4574E";
const LINE = "rgba(238,235,225,0.10)";
const GRAD = `linear-gradient(120deg, ${BLUE}, ${TEAL})`;

const CONTROLS = [
  {
    code: "E8-01",
    name: "Application control",
    short: "Application control",
    weight: 3,
    meaning:
      "Application control determines which software is permitted to run on company devices. Without it, any program a staff member is tricked into opening — including ransomware — runs with full effect.",
    fix: "Enable your operating system's built-in application allow-listing so that only approved software is permitted to run on company devices.",
    steps: [
      "On Windows 11, open Settings → Privacy & security → Windows Security → App & browser control, and turn on Smart App Control. If it is unavailable (it requires a new or reset installation), set SmartScreen to Block instead.",
      "Move all staff to standard (non-administrator) accounts — see the Restrict administrative privileges section — so unapproved software cannot be installed.",
      "Keep a one-page list of approved business software. Anything new requires owner sign-off before installation.",
    ],
    questions: [
      { q: "Are company devices configured so that only approved applications can be installed and run?", why: "Most ransomware arrives as a program a staff member unknowingly executes." },
      { q: "Would your business be alerted if unapproved software were installed on a company device?", why: "Visibility is the difference between an incident and a surprise." },
      { q: "Are staff prevented from executing files downloaded from the internet without prior approval?", why: "Downloads remain the most common malware delivery route." },
    ],
  },
  {
    code: "E8-02",
    name: "Patch applications",
    short: "Patch applications",
    weight: 4,
    meaning:
      "Attackers weaponise known flaws in everyday software within days of disclosure. Unpatched applications are the open windows of a business network.",
    fix: "Enable automatic updates for browsers, Microsoft Office and business-critical applications, and schedule a monthly verification that updates have applied successfully.",
    steps: [
      "In Microsoft Edge, open Settings → About Microsoft Edge — visiting this page applies any pending update. Chrome: Help → About Google Chrome does the same. Both then update automatically.",
      "In any Office application, open File → Account → Update Options and select Enable Updates.",
      "Enable automatic updates inside your accounting and other key business applications, and uninstall software no longer in use via Settings → Apps → Installed apps.",
      "Place a 15-minute recurring monthly appointment in the calendar to confirm updates have actually applied on each device.",
    ],
    questions: [
      { q: "Are business-critical applications — browsers, Office, accounting software — updated within two weeks of a new release?", why: "Known software flaws are weaponised within days of public disclosure." },
      { q: "Is the successful installation of updates verified, rather than assumed?", why: "Silent update failures are extremely common." },
      { q: "Has software that is no longer in use been removed from company devices?", why: "Forgotten software is unpatched software." },
    ],
  },
  {
    code: "E8-03",
    name: "Office macro settings",
    short: "Office macros",
    weight: 3,
    meaning:
      "Malicious macros hidden in ordinary-looking documents — invoices, CVs, statements — remain a leading intrusion method against small business. Blocking untrusted macros closes the door.",
    fix: "Block macros in files originating from the internet, and restrict macro use to staff with a demonstrated business need.",
    steps: [
      "In each Office application, open File → Options → Trust Center → Trust Center Settings → Macro Settings. Select 'Disable VBA macros with notification' (or stricter) and tick 'Block macros from running in Office files from the Internet'.",
      "If your business uses Microsoft 365 Business Premium, ask your IT provider to enforce this centrally through Intune policy so individual settings cannot be weakened.",
      "Instruct staff in writing: never click 'Enable Content' on a document you were not expecting — forward it to the owner or IT contact instead.",
    ],
    questions: [
      { q: "Are Microsoft Office macros blocked in documents received from the internet or by email?", why: "Malicious macros in invoices and CVs are a classic small-business attack." },
      { q: "Are staff instructed not to enable macros in documents they were not expecting?", why: "A single 'Enable content' click is all the attack requires." },
      { q: "Is macro usage restricted to approved staff with a demonstrated business need?", why: "If everyone can run macros, an attacker only needs to deceive one person." },
    ],
  },
  {
    code: "E8-04",
    name: "User application hardening",
    short: "App hardening",
    weight: 3,
    meaning:
      "The web browser is where a business meets the internet. Hardening it — current versions, no legacy plug-ins, malicious sites blocked — removes the easiest routes in.",
    fix: "Configure browsers to current security standards, remove legacy plug-ins, and block known malicious websites.",
    steps: [
      "In Microsoft Edge, open Settings → Privacy, search, and services and turn on Microsoft Defender SmartScreen and 'Enhance your security on the web'. In Chrome: Settings → Privacy and security → Safe Browsing → Enhanced protection.",
      "Uninstall Java, Flash and other legacy plug-ins from every device via Settings → Apps, unless a specific business system requires them.",
      "For network-wide protection at no cost, change your router's DNS servers to a malware-blocking resolver such as Quad9 (9.9.9.9) — your internet provider or IT contact can do this in minutes.",
      "Confirm no device still uses Internet Explorer or other unsupported browsers.",
    ],
    questions: [
      { q: "Are web browsers on company devices configured to current security standards, with legacy plug-ins such as Java and Flash removed?", why: "The browser is where your business meets the internet." },
      { q: "Are outdated or unsupported browsers, such as Internet Explorer, prohibited on company devices?", why: "Legacy browsers contain flaws that will never be fixed." },
      { q: "Is access to known malicious or high-risk websites blocked on company devices?", why: "Web filtering quietly prevents a large share of routine threats." },
    ],
  },
  {
    code: "E8-05",
    name: "Restrict administrative privileges",
    short: "Admin privileges",
    weight: 4,
    meaning:
      "Malware inherits the power of the account that runs it. When day-to-day work happens on administrator accounts, a single mistake hands an attacker the keys to everything.",
    fix: "Provide every staff member a standard account for daily work, and reserve administrator access for the few who genuinely require it.",
    steps: [
      "On each Windows device, open Settings → Accounts → Other users and set every daily-use account to Standard. Create one separate Administrator account, with a strong unique password, used only for installations and settings changes.",
      "In Microsoft 365, open admin.microsoft.com → Users → Active users, filter by admin roles, and remove Global Administrator from anyone without a demonstrated need — two administrators is a sensible target for a small business.",
      "Create a one-page departure checklist: on an employee's last day, disable their sign-in in Microsoft 365 or Google Workspace, change any shared passwords they knew, and recover company devices.",
    ],
    questions: [
      { q: "Do staff perform day-to-day work — email, browsing, documents — from standard accounts rather than administrator accounts?", why: "Malware inherits the privileges of the account that runs it." },
      { q: "Is administrative access limited to personnel with a demonstrated business need?", why: "Every additional administrator is another master key in circulation." },
      { q: "Is system access revoked promptly when an employee departs the business?", why: "Dormant accounts are a favoured route back into a network." },
    ],
  },
  {
    code: "E8-06",
    name: "Patch operating systems",
    short: "Patch OS",
    weight: 4,
    meaning:
      "Operating system flaws hand attackers control of the entire machine. Devices running unsupported systems will never receive another fix and cannot be defended.",
    fix: "Enable automatic operating system updates on every device, retire unsupported hardware, and include network equipment in the update routine.",
    steps: [
      "On Windows, open Settings → Windows Update → Advanced options and enable 'Receive updates for other Microsoft products' and 'Get the latest updates as soon as they're available'.",
      "On macOS, open System Settings → General → Software Update and enable all Automatic updates options.",
      "Identify any device running an unsupported system (Windows 7, 8, 8.1, or an old macOS). It must be upgraded, replaced, or permanently disconnected from the business network.",
      "Sign in to your router's administration page and apply any firmware update — or ask your internet provider to confirm in writing that it updates automatically.",
    ],
    questions: [
      { q: "Are operating system updates applied to all company devices within two weeks of release?", why: "Operating system flaws hand attackers control of the entire machine." },
      { q: "Are all company devices running vendor-supported operating systems?", why: "Unsupported systems will never receive another security fix." },
      { q: "Is network equipment — routers, servers, storage devices — included in your update routine?", why: "The router is a computer, and attackers know it is the forgotten one." },
    ],
  },
  {
    code: "E8-07",
    name: "Multi-factor authentication",
    short: "MFA",
    weight: 5,
    meaning:
      "Stolen passwords are the most common way into a business. Multi-factor authentication renders most of them useless, which is why it prevents the vast majority of account takeovers.",
    fix: "Enable multi-factor authentication for business email immediately, followed by banking, accounting, and all remote access.",
    steps: [
      "Microsoft 365: sign in to entra.microsoft.com as an administrator, open Identity → Overview → Properties → Manage security defaults, and set Security defaults to Enabled. Every user will then be prompted to set up the Microsoft Authenticator app.",
      "Google Workspace: open admin.google.com → Security → Authentication → 2-Step Verification, allow users to enrol, then set Enforcement to On.",
      "Enable two-factor authentication inside your banking portal and accounting software (Xero and MYOB support authenticator apps in their security settings).",
      "Require MFA on any remote access — VPN or remote desktop. If a provider manages this, ask them to confirm in writing that MFA is enforced.",
    ],
    questions: [
      { q: "Is multi-factor authentication enabled for business email accounts?", why: "Email is the master key to everything else your business owns." },
      { q: "Is multi-factor authentication enforced for banking, accounting and other critical business services?", why: "These are the accounts that move money." },
      { q: "Is multi-factor authentication required for all remote access to business systems?", why: "Remote access is where stolen credentials are used." },
    ],
  },
  {
    code: "E8-08",
    name: "Regular backups",
    short: "Backups",
    weight: 5,
    meaning:
      "Backups are the recovery plan for everything else failing. Isolated, tested backups are the difference between a difficult week and a closed business after a ransomware event.",
    fix: "Establish automatic backups of critical data, keep at least one copy isolated from primary systems, and test restoration regularly.",
    steps: [
      "On each PC, open OneDrive → Settings → Sync and backup → Manage backup and enable backup of Desktop, Documents and Pictures (Google Drive for desktop offers the equivalent).",
      "Create a second, isolated copy: once a month, copy critical business files to an external drive that is disconnected and stored safely after each backup, or subscribe to a separate cloud backup service.",
      "Run a test restoration this month: choose three important files, restore them from backup to a new folder, and confirm they open correctly. Record the date.",
      "Diarise a quarterly restore test — an untested backup is a hope, not a plan.",
    ],
    questions: [
      { q: "Are critical business data and systems backed up automatically on a regular schedule?", why: "Backups are the difference between a difficult day and a closed business." },
      { q: "Is at least one backup copy kept isolated from your primary systems?", why: "Ransomware targets connected backups first." },
      { q: "Has a restoration from backup been tested within the last twelve months?", why: "An untested backup is a hope, not a plan." },
    ],
  },
];

const OPTIONS = [
  { label: "Yes", value: 2, unsure: false, char: "Y" },
  { label: "Partially", value: 1, unsure: false, char: "P" },
  { label: "No", value: 0, unsure: false, char: "N" },
  { label: "Unsure", value: 0, unsure: true, char: "U" },
];

const ALL_QUESTIONS = CONTROLS.flatMap((c, ci) =>
  c.questions.map((q, qi) => ({ ...q, control: c, ci, qi }))
);

function controlScore(answers, ci) {
  let s = 0;
  for (let qi = 0; qi < 3; qi++) {
    const a = answers[ci * 3 + qi];
    s += a ? a.value : 0;
  }
  return s;
}
function statusFor(score) {
  if (score >= 5) return { label: "MANAGED", color: GREEN };
  if (score >= 3) return { label: "PARTIAL", color: AMBER };
  return { label: "EXPOSED", color: RED };
}
function encodeCode(answers) {
  return answers.map((a) => (a ? a.char : "N")).join("");
}
function decodeScores(code) {
  const clean = (code || "").toUpperCase().replace(/[^YPNU]/g, "");
  if (clean.length !== 24) return null;
  // U scores 0 like N, but is tracked separately — "unknown" and "no" are
  // different findings, and a re-assessment should show unknowns resolved.
  const vals = clean.split("").map((ch) => (ch === "Y" ? 2 : ch === "P" ? 1 : 0));
  const scores = [];
  for (let ci = 0; ci < 8; ci++) scores.push(vals[ci * 3] + vals[ci * 3 + 1] + vals[ci * 3 + 2]);
  const unsureTotal = clean.split("").filter((ch) => ch === "U").length;
  return { scores, unsureTotal };
}

export default function CyberCheck() {
  const [screen, setScreen] = useState("intro"); // intro | quiz | results | report
  const [answers, setAnswers] = useState(Array(24).fill(null));
  const [idx, setIdx] = useState(0);
  const [bizName, setBizName] = useState("");
  const [prevCode, setPrevCode] = useState("");
  const [copied, setCopied] = useState(false);

  const start = () => {
    setAnswers(Array(24).fill(null));
    setIdx(0);
    setCopied(false);
    setScreen("quiz");
  };
  const answer = (opt) => {
    const next = [...answers];
    next[idx] = opt;
    setAnswers(next);
    setTimeout(() => {
      if (idx < 23) setIdx(idx + 1);
      else setScreen("results");
    }, 160);
  };
  const back = () => (idx > 0 ? setIdx(idx - 1) : setScreen("intro"));

  const mono = { fontFamily: "'IBM Plex Mono', ui-monospace, Menlo, monospace" };
  const disp = { fontFamily: "'Space Grotesk', -apple-system, sans-serif" };
  const page = {
    minHeight: "100vh",
    background: `radial-gradient(900px 480px at 15% -8%, rgba(124,156,255,0.16), transparent 60%),
                 radial-gradient(900px 520px at 95% 0%, rgba(79,216,200,0.12), transparent 55%),
                 ${INK}`,
    color: PAPER,
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  };
  const shell = { width: "100%", maxWidth: 560, padding: "0 20px 56px" };

  const css = (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap');
      button { cursor: pointer; -webkit-tap-highlight-color: transparent; }
      button:focus-visible, input:focus-visible { outline: 2px solid ${TEAL}; outline-offset: 2px; }
      @keyframes rise { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
      @keyframes fill { from { width: 0; } }
      .rise { animation: rise 340ms cubic-bezier(0.22,1,0.36,1) both; }
      .rise-1 { animation-delay: 40ms; } .rise-2 { animation-delay: 90ms; } .rise-3 { animation-delay: 140ms; }
      .bar-fill { animation: fill 700ms cubic-bezier(0.22,1,0.36,1) both; animation-delay: 250ms; }
      .opt { transition: border-color 140ms ease, background 140ms ease, transform 90ms ease; }
      .opt:hover { border-color: rgba(79,216,200,0.6) !important; }
      .opt:active { transform: scale(0.985); }
      .cta { transition: filter 140ms ease, transform 90ms ease; }
      .cta:hover { filter: brightness(1.08); }
      .cta:active { transform: scale(0.99); }
      .grad-text { background: ${GRAD}; -webkit-background-clip: text; background-clip: text; color: transparent; }
      @media (prefers-reduced-motion: reduce) { .rise, .bar-fill { animation: none; } .opt, .cta { transition: none; } }
      @media print {
        body { background: #fff !important; }
        .no-print { display: none !important; }
        .report-wrap { padding: 0 !important; max-width: none !important; }
        .sheet { box-shadow: none !important; border-radius: 0 !important; margin: 0 !important; }
        .page-break { page-break-before: always; }
      }
    `}</style>
  );

  const Wordmark = ({ sub }) => (
    <div style={{ padding: "40px 0 0" }}>
      <div className="grad-text" style={{ ...mono, fontSize: 13, letterSpacing: "0.3em", fontWeight: 600 }}>{BRAND}</div>
      <div style={{ ...mono, fontSize: 11, color: MUTED, marginTop: 7, letterSpacing: "0.1em" }}>{sub}</div>
    </div>
  );

  // ————————————————— INTRO —————————————————
  if (screen === "intro") {
    return (
      <div style={page}>
        {css}
        <div style={shell}>
          <div className="rise"><Wordmark sub={TAGLINE + " · ESSENTIAL EIGHT SELF-ASSESSMENT"} /></div>
          <h1 className="rise rise-1" style={{ ...disp, fontSize: 40, lineHeight: 1.08, fontWeight: 700, margin: "30px 0 16px" }}>
            Assess your business against Australia's cyber security <span className="grad-text">baseline</span>.
          </h1>
          <p className="rise rise-1" style={{ color: MUTED, fontSize: 16, lineHeight: 1.65, margin: "0 0 14px" }}>
            Twenty-four questions, in plain English, measured against the Australian Signals Directorate's Essential Eight — the controls that prevent the majority of cyber incidents affecting small business.
          </p>
          <p className="rise rise-1" style={{ color: MUTED, fontSize: 14, lineHeight: 1.65, margin: "0 0 22px" }}>
            The average cybercrime now costs an Australian small business {STAT_COST}, with a report lodged {STAT_FREQ} (ASD, 2024–25).
          </p>
          <div className="rise rise-2" style={{ ...mono, fontSize: 11, color: TEAL, letterSpacing: "0.14em", marginBottom: 22 }}>
            3 MINUTES · NO SIGN-UP · FREE
          </div>
          <button onClick={start} className="cta rise rise-2"
            style={{ ...disp, width: "100%", background: GRAD, color: INK, border: "none", borderRadius: 10, padding: "18px", fontSize: 17, fontWeight: 700, boxShadow: "0 10px 34px rgba(94,178,224,0.3)" }}>
            Begin assessment
          </button>
          <div className="rise rise-3" style={{ marginTop: 44 }}>
            <div style={{ ...mono, fontSize: 11, color: MUTED, letterSpacing: "0.2em", marginBottom: 12 }}>THE EIGHT CONTROLS</div>
            <div style={{ border: `1px solid ${LINE}`, borderRadius: 12, overflow: "hidden", boxShadow: "0 12px 40px rgba(0,0,0,0.4)" }}>
              {CONTROLS.map((c, i) => (
                <div key={c.code} style={{ display: "flex", alignItems: "center", gap: 14, padding: "13px 18px", background: i % 2 ? PANEL2 : PANEL, borderTop: i ? `1px solid ${LINE}` : "none" }}>
                  <span style={{ ...mono, fontSize: 12, color: TEAL, minWidth: 48 }}>{c.code}</span>
                  <span style={{ fontSize: 15 }}>{c.name}</span>
                </div>
              ))}
            </div>
          </div>
          <p style={{ ...mono, fontSize: 11, color: MUTED, lineHeight: 1.8, marginTop: 30 }}>
            A self-assessment guide informed by the ASD Essential Eight. Provided for general guidance only — not formal advice, an audit, or certification.
          </p>
        </div>
      </div>
    );
  }

  // ————————————————— QUIZ —————————————————
  if (screen === "quiz") {
    const q = ALL_QUESTIONS[idx];
    const pct = (idx / 24) * 100;
    return (
      <div style={page}>
        {css}
        <div style={{ width: "100%", height: 3, background: "rgba(238,235,225,0.07)" }}>
          <div style={{ width: `${pct}%`, height: "100%", background: GRAD, transition: "width 280ms cubic-bezier(0.22,1,0.36,1)" }} />
        </div>
        <div style={shell}>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "24px 0 6px" }}>
            <span style={{ ...mono, fontSize: 11, color: MUTED, letterSpacing: "0.14em" }}>QUESTION {String(idx + 1).padStart(2, "0")} OF 24</span>
            <span style={{ ...mono, fontSize: 11, color: MUTED, letterSpacing: "0.14em" }}>CONTROL {q.ci + 1} / 8</span>
          </div>
          <div key={idx} className="rise">
            <div style={{ ...mono, fontSize: 12, color: TEAL, letterSpacing: "0.18em", margin: "24px 0 14px" }}>
              {q.control.code} · {q.control.name.toUpperCase()}
            </div>
            <h2 style={{ ...disp, fontSize: 25, lineHeight: 1.3, fontWeight: 700, margin: "0 0 10px" }}>{q.q}</h2>
            <p style={{ color: MUTED, fontSize: 14, lineHeight: 1.65, margin: "0 0 28px" }}>{q.why}</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {OPTIONS.map((opt) => {
                const selected = answers[idx] && answers[idx].label === opt.label;
                return (
                  <button key={opt.label} onClick={() => answer(opt)} className="opt"
                    style={{ ...disp, textAlign: "left", background: selected ? "rgba(79,216,200,0.12)" : PANEL, color: PAPER, border: `1px solid ${selected ? TEAL : LINE}`, borderRadius: 10, padding: "16px 18px", fontSize: 16, fontWeight: 500 }}>
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
          <button onClick={back} style={{ ...mono, background: "none", border: "none", color: MUTED, fontSize: 12, letterSpacing: "0.12em", padding: "24px 0 0" }}>
            ← PREVIOUS
          </button>
        </div>
      </div>
    );
  }

  // ————— shared scoring —————
  const scores = CONTROLS.map((_, ci) => controlScore(answers, ci));
  const total = scores.reduce((a, b) => a + b, 0);
  const minScore = Math.min(...scores);
  const unsureCount = answers.filter((a) => a && a.unsure).length;
  const code = encodeCode(answers);
  const prevDecoded = decodeScores(prevCode);
  const prevScores = prevDecoded ? prevDecoded.scores : null;
  const prevUnsure = prevDecoded ? prevDecoded.unsureTotal : null;
  const prevTotal = prevScores ? prevScores.reduce((a, b) => a + b, 0) : null;

  let verdict, verdictColor, verdictLine;
  if (minScore >= 5) {
    verdict = "BASELINE MET";
    verdictColor = GREEN;
    verdictLine = "Every control is operating at a managed level. Your business is ahead of the majority of Australian small businesses — the task now is maintaining it.";
  } else if (minScore >= 3) {
    verdict = "APPROACHING BASELINE";
    verdictColor = AMBER;
    verdictLine = "No control is fully exposed, but material gaps remain. The Essential Eight is assessed by its weakest control — yours is holding the posture down.";
  } else {
    verdict = "BELOW BASELINE";
    verdictColor = RED;
    verdictLine = "At least one control is exposed, and an attacker requires only one open door. Begin with the priority actions below.";
  }

  const ranked = CONTROLS.map((c, ci) => ({ c, ci, score: scores[ci], urgency: c.weight * (6 - scores[ci]) })).sort((a, b) => b.urgency - a.urgency);
  const priorities = ranked.filter((p) => p.score < 5).slice(0, 3);
  const gaps = ranked.filter((p) => p.score < 5);
  const exposed = ranked.filter((p) => p.score <= 2);
  const partial = ranked.filter((p) => p.score >= 3 && p.score <= 4);
  const plan = [
    { period: "Week 1", title: "Close the exposed controls", items: exposed.slice(0, 2) },
    { period: "Week 2", title: "Continue critical remediation", items: exposed.slice(2) },
    { period: "Week 3", title: "Lift partially managed controls", items: partial },
    { period: "Week 4", title: "Verify and re-assess", items: [] },
  ];

  const Delta = ({ ci, light }) => {
    if (!prevScores) return null;
    const d = scores[ci] - prevScores[ci];
    if (d === 0) return <span style={{ ...mono, fontSize: 10.5, color: light ? "#8A93A6" : MUTED }}>—</span>;
    const up = d > 0;
    return (
      <span style={{ ...mono, fontSize: 10.5, color: up ? GREEN : RED, letterSpacing: "0.04em" }}>
        {up ? "▲" : "▼"}{Math.abs(d)}
      </span>
    );
  };

  // ————————————————— RESULTS —————————————————
  if (screen === "results") {
    return (
      <div style={page}>
        {css}
        <div style={shell}>
          <div className="rise"><Wordmark sub="ASSESSMENT RESULT" /></div>

          <div className="rise rise-1" style={{ border: `1px solid ${verdictColor}`, boxShadow: `0 0 44px ${verdictColor}22, 0 16px 48px rgba(0,0,0,0.45)`, borderRadius: 12, padding: "28px 24px", margin: "28px 0 0", background: PANEL2 }}>
            <div style={{ ...mono, fontSize: 11, color: MUTED, letterSpacing: "0.22em" }}>OVERALL POSTURE</div>
            <div style={{ ...disp, fontSize: 33, fontWeight: 700, color: verdictColor, margin: "10px 0 12px", lineHeight: 1.1 }}>{verdict}</div>
            <div style={{ color: MUTED, fontSize: 14, lineHeight: 1.65 }}>{verdictLine}</div>
            <div style={{ ...mono, fontSize: 12, color: PAPER, marginTop: 18, paddingTop: 14, borderTop: `1px solid ${LINE}`, letterSpacing: "0.1em" }}>
              SCORE {total} / 48 · WEAKEST CONTROL {minScore} / 6
              {prevTotal !== null && (
                <span style={{ color: total >= prevTotal ? GREEN : RED }}> · {total >= prevTotal ? "▲" : "▼"} {Math.abs(total - prevTotal)} VS LAST</span>
              )}
              {prevUnsure !== null && prevUnsure > unsureCount && (
                <span style={{ color: TEAL }}> · {prevUnsure - unsureCount} UNSURE VERIFIED</span>
              )}
            </div>
          </div>

          {/* Posture code */}
          <div className="rise rise-1" style={{ border: `1px solid ${LINE}`, borderRadius: 10, padding: "14px 16px", margin: "14px 0 0", background: PANEL }}>
            <div style={{ ...mono, fontSize: 10.5, color: MUTED, letterSpacing: "0.18em", marginBottom: 8 }}>POSTURE CODE — SAVE FOR YOUR NEXT ASSESSMENT</div>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <span style={{ ...mono, fontSize: 13, color: TEAL, letterSpacing: "0.14em", wordBreak: "break-all", flex: 1 }}>{code}</span>
              <button onClick={() => { try { navigator.clipboard.writeText(code); setCopied(true); } catch (e) { setCopied(true); } }}
                style={{ ...mono, background: "none", border: `1px solid ${LINE}`, borderRadius: 6, color: copied ? GREEN : MUTED, fontSize: 11, letterSpacing: "0.1em", padding: "8px 12px", whiteSpace: "nowrap" }}>
                {copied ? "COPIED" : "COPY"}
              </button>
            </div>
            <input value={prevCode} onChange={(e) => setPrevCode(e.target.value)} placeholder="Paste a previous code to compare progress"
              style={{ ...mono, width: "100%", boxSizing: "border-box", background: PANEL2, border: `1px solid ${prevCode && !prevScores ? RED : LINE}`, borderRadius: 8, color: PAPER, padding: "11px 12px", fontSize: 13, marginTop: 12, letterSpacing: "0.08em" }} />
            {prevCode && !prevScores && (
              <div style={{ ...mono, fontSize: 10.5, color: RED, marginTop: 6 }}>A valid code is 24 letters (Y, P, N, U).</div>
            )}
          </div>

          {/* Email capture */}
          <div className="rise rise-2">
            <EmailCapture postureCode={code} />
          </div>

          {unsureCount >= 3 && (
            <div className="rise rise-2" style={{ border: `1px solid ${LINE}`, borderLeft: `3px solid ${AMBER}`, borderRadius: 10, padding: "15px 17px", margin: "14px 0 0", background: PANEL, fontSize: 14, color: MUTED, lineHeight: 1.65 }}>
              You answered "unsure" {unsureCount} times. In an assessment, not knowing is itself a finding — these items warrant verification first.
            </div>
          )}

          <div className="rise rise-2" style={{ marginTop: 32 }}>
            <div style={{ ...mono, fontSize: 11, color: MUTED, letterSpacing: "0.2em", marginBottom: 12 }}>CONTROL LEDGER</div>
            <div style={{ border: `1px solid ${LINE}`, borderRadius: 12, overflow: "hidden", boxShadow: "0 12px 40px rgba(0,0,0,0.4)" }}>
              {CONTROLS.map((c, ci) => {
                const s = scores[ci];
                const st = statusFor(s);
                return (
                  <div key={c.code} style={{ padding: "13px 18px", background: ci % 2 ? PANEL2 : PANEL, borderTop: ci ? `1px solid ${LINE}` : "none" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <span style={{ ...mono, fontSize: 11, color: TEAL, minWidth: 44 }}>{c.code}</span>
                      <span style={{ fontSize: 14, flex: 1 }}>{c.short}</span>
                      <Delta ci={ci} />
                      <span style={{ ...mono, fontSize: 10.5, color: st.color, letterSpacing: "0.1em", border: `1px solid ${st.color}55`, background: `${st.color}14`, borderRadius: 6, padding: "4px 9px" }}>{st.label}</span>
                    </div>
                    <div style={{ height: 4, background: "rgba(238,235,225,0.07)", borderRadius: 2, marginTop: 10, overflow: "hidden" }}>
                      <div className="bar-fill" style={{ width: `${(s / 6) * 100}%`, height: "100%", background: st.color, borderRadius: 2 }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {priorities.length > 0 && (
            <div className="rise rise-3" style={{ marginTop: 32 }}>
              <div style={{ ...mono, fontSize: 11, color: MUTED, letterSpacing: "0.2em", marginBottom: 12 }}>PRIORITY ACTIONS</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {priorities.map((p, i) => (
                  <div key={p.c.code} style={{ border: `1px solid ${LINE}`, borderRadius: 12, padding: "17px 19px", background: PANEL }}>
                    <div style={{ display: "flex", gap: 12, alignItems: "baseline" }}>
                      <span style={{ ...mono, fontSize: 13, color: TEAL }}>0{i + 1}</span>
                      <span style={{ ...disp, fontSize: 16, fontWeight: 700 }}>{p.c.name}</span>
                    </div>
                    <p style={{ color: MUTED, fontSize: 14, lineHeight: 1.65, margin: "9px 0 0" }}>{p.c.fix}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="rise rise-3" style={{ marginTop: 34, border: `1px solid rgba(79,216,200,0.45)`, borderRadius: 12, padding: "24px 22px", background: "rgba(79,216,200,0.05)" }}>
            <div style={{ ...disp, fontSize: 19, fontWeight: 700, marginBottom: 8 }}>The complete report</div>
            <p style={{ color: MUTED, fontSize: 14, lineHeight: 1.65, margin: "0 0 14px" }}>
              Findings for every control, a prioritised 30-day remediation plan, step-by-step fix instructions for each gap, and a formal attestation page suitable for insurers and clients.
            </p>
            <input value={bizName} onChange={(e) => setBizName(e.target.value)} placeholder="Business name (appears on the report)"
              style={{ ...disp, width: "100%", boxSizing: "border-box", background: PANEL2, border: `1px solid ${LINE}`, borderRadius: 8, color: PAPER, padding: "13px 14px", fontSize: 15, marginBottom: 12 }} />
            <button onClick={() => setScreen("report")} className="cta"
              style={{ ...disp, width: "100%", background: GRAD, color: INK, border: "none", borderRadius: 8, padding: "15px", fontSize: 16, fontWeight: 700 }}>
              Generate the report
            </button>
            <p style={{ ...mono, fontSize: 10.5, color: MUTED, margin: "10px 0 0", lineHeight: 1.6 }}>
              Free while in early access.
            </p>
          </div>

          <button onClick={start} style={{ ...mono, width: "100%", background: "none", border: `1px solid ${LINE}`, borderRadius: 8, color: MUTED, fontSize: 12, letterSpacing: "0.14em", padding: "14px", marginTop: 14 }}>
            RUN THE ASSESSMENT AGAIN
          </button>

          <p style={{ ...mono, fontSize: 11, color: MUTED, lineHeight: 1.8, marginTop: 28 }}>
            A self-assessment guide informed by the ASD Essential Eight. Provided for general guidance only — not formal advice, an audit, or certification.
          </p>
        </div>
      </div>
    );
  }

  // ————————————————— REPORT —————————————————
  const today = new Date().toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric" });
  const name = bizName.trim() || "Your business";
  const sheet = {
    background: "#FFFFFF",
    color: "#17202E",
    borderRadius: 12,
    boxShadow: "0 24px 70px rgba(0,0,0,0.5)",
    padding: "38px 34px",
    margin: "20px 0",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  };
  const rMono = { fontFamily: "'IBM Plex Mono', ui-monospace, Menlo, monospace" };
  const rMuted = "#5B6675";
  const rLine = "1px solid #E3E1D9";
  const secLabel = { ...rMono, fontSize: 11, color: rMuted, letterSpacing: "0.2em", marginBottom: 16 };

  return (
    <div style={{ ...page }} className="report-wrap">
      {css}
      <div style={{ ...shell, maxWidth: 640 }}>
        <div className="no-print" style={{ display: "flex", gap: 10, padding: "24px 0 0" }}>
          <button onClick={() => setScreen("results")} style={{ ...mono, flex: 1, background: "none", border: `1px solid ${LINE}`, borderRadius: 8, color: MUTED, fontSize: 12, letterSpacing: "0.12em", padding: "13px" }}>← BACK</button>
          <button onClick={() => window.print()} className="cta" style={{ ...disp, flex: 2, background: GRAD, color: INK, border: "none", borderRadius: 8, padding: "13px", fontSize: 15, fontWeight: 700 }}>Download as PDF</button>
        </div>
        <p className="no-print" style={{ ...mono, fontSize: 10.5, color: MUTED, lineHeight: 1.6, margin: "10px 0 0" }}>
          Uses the browser print dialogue — choose "Save as PDF".
        </p>

        {/* PAGE 1 — cover + executive summary */}
        <div className="sheet" style={sheet}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span className="grad-text" style={{ ...rMono, fontSize: 13, letterSpacing: "0.28em", fontWeight: 600 }}>{BRAND}</span>
            <span style={{ ...rMono, fontSize: 10, color: rMuted, letterSpacing: "0.12em" }}>CYBER SECURITY POSTURE REPORT</span>
          </div>
          <div style={{ borderTop: rLine, margin: "16px 0 22px" }} />
          <div style={{ ...disp, fontSize: 30, fontWeight: 700, lineHeight: 1.15 }}>
            Essential Eight<br />Self-Assessment Report
          </div>
          <div style={{ ...rMono, fontSize: 12, color: rMuted, marginTop: 14, lineHeight: 2 }}>
            PREPARED FOR — {name.toUpperCase()}<br />
            DATE — {today.toUpperCase()}<br />
            FRAMEWORK — ASD ESSENTIAL EIGHT<br />
            POSTURE CODE — {code}
          </div>

          <div style={{ marginTop: 30 }}>
            <div style={secLabel}>EXECUTIVE SUMMARY</div>
            <div style={{ border: `2px solid ${verdictColor}`, borderRadius: 8, padding: "18px", marginBottom: 14 }}>
              <span style={{ ...disp, fontSize: 21, fontWeight: 700, color: verdictColor }}>{verdict}</span>
              <span style={{ ...rMono, fontSize: 12, color: rMuted, marginLeft: 12 }}>
                SCORE {total}/48 · WEAKEST CONTROL {minScore}/6
              </span>
            </div>
            <p style={{ fontSize: 13.5, lineHeight: 1.75, color: "#2A3442", margin: 0 }}>
              {name} was assessed against the eight mitigation strategies that the Australian Signals Directorate identifies as the baseline for protecting organisations against cyber threats. {verdictLine}{" "}
              {prevTotal !== null && ` Compared with the previous assessment, the overall score has ${total >= prevTotal ? "improved" : "declined"} from ${prevTotal}/48 to ${total}/48${prevUnsure !== null && prevUnsure > unsureCount ? `, and ${prevUnsure - unsureCount} previously-unsure ${prevUnsure - unsureCount === 1 ? "item has" : "items have"} since been verified` : ""}.`}{" "}
              {unsureCount >= 3 ? `The respondent answered "unsure" to ${unsureCount} of 24 questions; each of these items should be verified as a first step, as unknown controls cannot be relied upon. ` : ""}
              The stakes are material: the ASD's Annual Cyber Threat Report 2024–25 records the average self-reported cost of cybercrime for an Australian small business at {STAT_COST} per report, with a cybercrime report lodged {STAT_FREQ} nationally.
            </p>
          </div>

          <div style={{ marginTop: 26 }}>
            <div style={secLabel}>CONTROL SUMMARY</div>
            {CONTROLS.map((c, ci) => {
              const st = statusFor(scores[ci]);
              const d = prevScores ? scores[ci] - prevScores[ci] : null;
              return (
                <div key={c.code} style={{ display: "flex", alignItems: "center", gap: 12, padding: "9px 0", borderBottom: ci < 7 ? rLine : "none" }}>
                  <span style={{ ...rMono, fontSize: 11, color: rMuted, minWidth: 46 }}>{c.code}</span>
                  <span style={{ fontSize: 13.5, flex: 1 }}>{c.name}</span>
                  {d !== null && d !== 0 && (
                    <span style={{ ...rMono, fontSize: 10.5, color: d > 0 ? GREEN : RED }}>{d > 0 ? "▲" : "▼"}{Math.abs(d)}</span>
                  )}
                  <span style={{ ...rMono, fontSize: 10.5, color: st.color, letterSpacing: "0.08em" }}>{st.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* PAGE 2 — findings */}
        <div className="sheet page-break" style={sheet}>
          <div style={secLabel}>FINDINGS BY CONTROL</div>
          {ranked.map((p) => {
            const st = statusFor(p.score);
            return (
              <div key={p.c.code} style={{ marginBottom: 20, paddingBottom: 18, borderBottom: rLine }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                  <span style={{ ...rMono, fontSize: 11, color: rMuted }}>{p.c.code}</span>
                  <span style={{ ...disp, fontSize: 16, fontWeight: 700 }}>{p.c.name}</span>
                  <span style={{ ...rMono, fontSize: 10.5, color: st.color, marginLeft: "auto", letterSpacing: "0.08em" }}>{st.label} · {p.score}/6</span>
                </div>
                <p style={{ fontSize: 13, lineHeight: 1.7, color: "#2A3442", margin: "8px 0 6px" }}>{p.c.meaning}</p>
                {p.score < 5 && (
                  <p style={{ fontSize: 13, lineHeight: 1.7, color: "#2A3442", margin: 0 }}>
                    <strong>Recommended action —</strong> {p.c.fix} Step-by-step instructions are provided in the appendix.
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* PAGE 3 — 30-day plan */}
        <div className="sheet page-break" style={sheet}>
          <div style={secLabel}>30-DAY REMEDIATION PLAN</div>
          {plan.map((wk) => (
            <div key={wk.period} style={{ marginBottom: 20 }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
                <span style={{ ...rMono, fontSize: 12, color: BLUE, fontWeight: 600, minWidth: 62 }}>{wk.period}</span>
                <span style={{ ...disp, fontSize: 15, fontWeight: 700 }}>{wk.title}</span>
              </div>
              {wk.items.length > 0 ? (
                wk.items.map((p) => (
                  <p key={p.c.code} style={{ fontSize: 13, lineHeight: 1.7, color: "#2A3442", margin: "8px 0 0 74px" }}>
                    <strong>{p.c.name}.</strong> {p.c.fix}
                  </p>
                ))
              ) : (
                <p style={{ fontSize: 13, lineHeight: 1.7, color: "#2A3442", margin: "8px 0 0 74px" }}>
                  {wk.period === "Week 4"
                    ? "Confirm each completed action is operating as intended, re-run the assessment using your posture code to measure progress, and diarise a quarterly review. Where results have not improved, seek qualified assistance."
                    : "No items in this bucket — proceed to the next phase early."}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* PAGE 4 — how-to appendix (gaps only) */}
        {gaps.length > 0 && (
          <div className="sheet page-break" style={sheet}>
            <div style={secLabel}>APPENDIX — STEP-BY-STEP FIX INSTRUCTIONS</div>
            <p style={{ fontSize: 12.5, lineHeight: 1.7, color: rMuted, margin: "0 0 20px" }}>
              Instructions are provided for each control identified as below the managed level, ordered by priority. They assume common small-business environments (Windows devices with Microsoft 365 or Google Workspace); where your systems differ, provide this appendix to your IT contact as the work order.
            </p>
            {gaps.map((p) => (
              <div key={p.c.code} style={{ marginBottom: 22, paddingBottom: 18, borderBottom: rLine }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 8 }}>
                  <span style={{ ...rMono, fontSize: 11, color: rMuted }}>{p.c.code}</span>
                  <span style={{ ...disp, fontSize: 15, fontWeight: 700 }}>{p.c.name}</span>
                </div>
                <ol style={{ margin: 0, paddingLeft: 20 }}>
                  {p.c.steps.map((s, i) => (
                    <li key={i} style={{ fontSize: 13, lineHeight: 1.7, color: "#2A3442", marginBottom: 8 }}>{s}</li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        )}

        {/* PAGE 5 — attestation */}
        <div className="sheet page-break" style={sheet}>
          <div style={secLabel}>ATTESTATION OF SELF-ASSESSMENT</div>
          <p style={{ fontSize: 13.5, lineHeight: 1.8, color: "#2A3442" }}>
            This document records that <strong>{name}</strong> completed a structured cyber security self-assessment on <strong>{today}</strong>, comprising 24 questions across the eight mitigation strategies of the Australian Signals Directorate's Essential Eight framework.
          </p>
          <div style={{ border: "1px solid #E3E1D9", borderRadius: 8, padding: "16px 18px", margin: "14px 0" }}>
            <div style={{ ...rMono, fontSize: 12, color: rMuted, lineHeight: 2.1 }}>
              RESULT — <span style={{ color: verdictColor, fontWeight: 600 }}>{verdict}</span><br />
              SCORE — {total} / 48<br />
              WEAKEST CONTROL — {minScore} / 6<br />
              METHOD — STRUCTURED SELF-ASSESSMENT ({BRAND})<br />
              REFERENCE CODE — {code}
            </div>
          </div>
          <p style={{ fontSize: 13.5, lineHeight: 1.8, color: "#2A3442" }}>
            A prioritised 30-day remediation plan accompanies this assessment, with a re-assessment scheduled at quarterly intervals. This document may be provided to insurers, clients, and business partners as evidence that a cyber security self-assessment has been completed and that remediation is planned or underway.
          </p>
          <p style={{ fontSize: 12, lineHeight: 1.7, color: rMuted }}>
            Limitations: results reflect the respondent's answers at the date shown and have not been independently verified. This attestation is not an audit, a certification, or formal advice.
          </p>
          <div style={{ marginTop: 34, display: "flex", gap: 28 }}>
            <div style={{ flex: 1 }}>
              <div style={{ borderBottom: "1px solid #17202E", height: 34 }} />
              <div style={{ ...rMono, fontSize: 10.5, color: rMuted, marginTop: 6, letterSpacing: "0.1em" }}>NAME & TITLE</div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ borderBottom: "1px solid #17202E", height: 34 }} />
              <div style={{ ...rMono, fontSize: 10.5, color: rMuted, marginTop: 6, letterSpacing: "0.1em" }}>SIGNATURE & DATE</div>
            </div>
          </div>
          <div style={{ borderTop: rLine, marginTop: 30, paddingTop: 14 }}>
            <p style={{ ...rMono, fontSize: 10, color: rMuted, lineHeight: 1.8, margin: 0 }}>
              Generated from a self-assessment questionnaire informed by the ASD Essential Eight. Provided for general guidance and due-diligence support only. Statistics: ASD Annual Cyber Threat Report 2024–25. {BRAND} · {CONTACT}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
