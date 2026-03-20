import { useState, useEffect, useCallback } from 'react';

/* ─── Legal content ─────────────────────────────────────────── */
const LEGAL = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'March 18, 2026',
    sections: [
      {
        heading: 'Overview',
        text: `Zeroflake ("we", "us", "our") is committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your data when you use Zeroflake's AI-powered QA platform and this website.`,
      },
      {
        heading: 'Information We Collect',
        text: `We may collect the following categories of information:
• Account data: name, work email, company name, job title
• Usage data: feature interactions, test run metadata, CI/CD pipeline events
• Technical data: IP address, browser type, device identifiers, log files
• Integration data: Jira ticket metadata, GitHub/GitLab PR diffs, repository names (no source code is stored beyond what is needed to generate tests)`,
      },
      {
        heading: 'How We Use Your Information',
        text: `We use your information to:
• Provide, operate, and improve the Zeroflake platform
• Generate and maintain AI-driven E2E tests based on Jira context and PR diffs
• Send transactional emails, product updates, and security alerts
• Comply with legal obligations and enforce our Terms of Service
• Conduct internal analytics to improve product quality`,
      },
      {
        heading: 'Data Sharing',
        text: `We do not sell your personal data. We may share data with:
• Trusted sub-processors (cloud infrastructure, analytics, monitoring) under strict data processing agreements
• Legal authorities when required by applicable law
• Successors in the event of a merger or acquisition, with notice to you`,
      },
      {
        heading: 'Data Retention',
        text: `We retain your data for as long as your account is active or as needed to provide services. You may request deletion of your account and associated data at any time by contacting us at privacy@zeroflake.io.`,
      },
      {
        heading: 'Your Rights',
        text: `Depending on your jurisdiction, you may have the right to access, correct, delete, or port your personal data, and to object to or restrict certain processing. To exercise these rights, email privacy@zeroflake.io.`,
      },
      {
        heading: 'Security',
        text: `We implement industry-standard security measures including encryption in transit (TLS 1.2+), encryption at rest (AES-256), SOC 2-aligned practices, and regular security reviews. No system is 100% secure; please contact security@zeroflake.io to report vulnerabilities.`,
      },
      {
        heading: 'Changes to This Policy',
        text: `We may update this policy periodically. We will notify you of material changes via email or a prominent notice in the product. Continued use after changes constitutes acceptance.`,
      },
      {
        heading: 'Contact',
        text: `Zeroflake, Inc. · privacy@zeroflake.io`,
      },
    ],
  },
  terms: {
    title: 'Terms of Service',
    updated: 'March 18, 2026',
    sections: [
      {
        heading: 'Acceptance',
        text: `By accessing or using Zeroflake ("Service"), you agree to be bound by these Terms of Service. If you do not agree, do not use the Service.`,
      },
      {
        heading: 'Description of Service',
        text: `Zeroflake is an AI-powered QA platform that automatically generates, runs, and maintains Playwright end-to-end tests based on Jira acceptance criteria and pull request diffs. The Service integrates with your CI/CD pipeline and version control system.`,
      },
      {
        heading: 'Accounts',
        text: `You must provide accurate information when creating an account. You are responsible for maintaining the confidentiality of your credentials and for all activity under your account. Notify us immediately at hello@zeroflake.io if you suspect unauthorised access.`,
      },
      {
        heading: 'Acceptable Use',
        text: `You agree not to:
• Reverse-engineer, decompile, or attempt to extract the source code of the Service
• Use the Service to develop a competing product
• Transmit malicious code, spam, or illegal content through the Service
• Circumvent rate limits, access controls, or security measures
• Share account credentials with unauthorised users`,
      },
      {
        heading: 'Intellectual Property',
        text: `Zeroflake retains all rights to the platform, models, and underlying technology. You retain ownership of your source code and Jira data. Generated test files produced by the Service for your repositories are yours to use, modify, and distribute.`,
      },
      {
        heading: 'Pricing & Payment',
        text: `Paid plans are billed monthly or annually. All fees are non-refundable except as required by law or stated in our refund policy. Zeroflake reserves the right to change pricing with 30 days' notice.`,
      },
      {
        heading: 'Termination',
        text: `Either party may terminate the agreement at any time. Upon termination, your access to the Service will cease. We will provide a 30-day data export window before deletion.`,
      },
      {
        heading: 'Disclaimer of Warranties',
        text: `The Service is provided "as is" without warranties of any kind. Zeroflake does not guarantee that the Service will be error-free or that generated tests will catch all defects.`,
      },
      {
        heading: 'Limitation of Liability',
        text: `To the maximum extent permitted by law, Zeroflake's aggregate liability to you shall not exceed the fees paid by you in the twelve months preceding the claim.`,
      },
      {
        heading: 'Governing Law',
        text: `These Terms are governed by the laws of the State of Delaware, USA, without regard to conflict-of-law principles.`,
      },
      {
        heading: 'Contact',
        text: `Zeroflake, Inc. · hello@zeroflake.io`,
      },
    ],
  },
  cookies: {
    title: 'Cookie Policy',
    updated: 'March 18, 2026',
    sections: [
      {
        heading: 'What Are Cookies',
        text: `Cookies are small text files placed on your device by websites you visit. They are widely used to make websites work efficiently and to provide information to website owners.`,
      },
      {
        heading: 'Cookies We Use',
        text: `Strictly necessary cookies — required for the Service to function (e.g. session authentication, CSRF protection). These cannot be disabled.

Performance & analytics cookies — help us understand how visitors interact with our website (e.g. page views, error rates). We use privacy-respecting analytics and do not share this data with third-party ad networks.

Functional cookies — remember your preferences (e.g. theme, dismissed banners) to improve your experience.`,
      },
      {
        heading: 'Third-Party Cookies',
        text: `We may use limited third-party services (e.g. error monitoring, infrastructure providers) that set their own cookies. These are subject to the respective third parties' privacy policies.`,
      },
      {
        heading: 'Managing Cookies',
        text: `You can control or delete cookies through your browser settings. Disabling strictly necessary cookies will impact the functionality of the Service. Most browsers allow you to refuse new cookies, delete existing cookies, or be notified when new cookies are set.`,
      },
      {
        heading: 'Updates',
        text: `We may update this Cookie Policy as our practices change. Check back periodically or contact us at privacy@zeroflake.io for the latest version.`,
      },
      {
        heading: 'Contact',
        text: `Zeroflake, Inc. · privacy@zeroflake.io`,
      },
    ],
  },
};

/* ─── Legal Modal ────────────────────────────────────────────── */
function LegalModal({ type, onClose }) {
  const data = LEGAL[type];

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" />
      <div
        className="relative max-w-2xl w-full max-h-[82vh] overflow-y-auto rounded-2xl border p-8"
        style={{ background: '#0D0B13', borderColor: 'rgba(255,255,255,0.09)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-500 hover:text-slate-200 transition-colors text-lg leading-none"
          aria-label="Close"
        >
          ✕
        </button>

        <p className="text-xs font-mono text-slate-600 mb-1">Last updated: {data.updated}</p>
        <h2 className="text-white font-semibold text-xl mb-7">{data.title}</h2>

        <div className="space-y-6">
          {data.sections.map((s) => (
            <div key={s.heading}>
              <h3 className="text-sm font-semibold text-slate-300 mb-1.5">{s.heading}</h3>
              <p className="text-sm text-slate-500 leading-relaxed whitespace-pre-line">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Contact Modal ──────────────────────────────────────────── */
function ContactModal({ onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" />
      <div
        className="relative max-w-sm w-full rounded-2xl border p-8 text-center"
        style={{ background: '#0D0B13', borderColor: 'rgba(255,255,255,0.09)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-500 hover:text-slate-200 transition-colors text-lg leading-none"
          aria-label="Close"
        >
          ✕
        </button>

        {/* Spinner */}
        <div className="flex justify-center mb-5">
          <svg
            className="animate-spin"
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
          >
            <circle cx="16" cy="16" r="13" stroke="rgba(255,255,255,0.08)" strokeWidth="3" />
            <path
              d="M16 3a13 13 0 0 1 13 13"
              stroke="#818cf8"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <h2 className="text-white font-semibold text-lg mb-2">Contact page</h2>
        <p className="text-sm text-slate-500 leading-relaxed">
          Coming soon. In the meantime, reach us at{' '}
          <a
            href="mailto:hello@zeroflake.io"
            className="text-indigo-400 hover:text-indigo-300 transition-colors"
          >
            hello@zeroflake.io
          </a>
        </p>
      </div>
    </div>
  );
}

/* ─── Footer ─────────────────────────────────────────────────── */
export default function Footer() {
  const [lastUpdated, setLastUpdated] = useState(() => new Date());
  const [secondsAgo, setSecondsAgo] = useState(0);
  const [modal, setModal] = useState(null); // 'privacy' | 'terms' | 'cookies' | 'contact'

  /* Status indicator: refresh every 3–15 s randomly */
  useEffect(() => {
    let refreshTimeout;

    const scheduleRefresh = () => {
      const delay = Math.floor(Math.random() * (15000 - 3000 + 1)) + 3000;
      refreshTimeout = setTimeout(() => {
        setLastUpdated(new Date());
        setSecondsAgo(0);
        scheduleRefresh();
      }, delay);
    };

    scheduleRefresh();
    return () => clearTimeout(refreshTimeout);
  }, []);

  /* "X seconds ago" ticker */
  useEffect(() => {
    const tick = setInterval(() => {
      setSecondsAgo((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(tick);
  }, [lastUpdated]);

  const timeStr = lastUpdated.toLocaleTimeString(undefined, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  const openModal = useCallback((type) => setModal(type), []);
  const closeModal = useCallback(() => setModal(null), []);

  return (
    <>
      <footer
        className="border-t px-4 sm:px-6 lg:px-8 pt-6 pb-5"
        style={{ borderColor: 'rgba(255,255,255,0.05)' }}
      >
        <div className="max-w-6xl mx-auto space-y-4">

          {/* ── Row 1: Logo + tagline │ Legal links ── */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">

            {/* Left: logo + tagline — both vertically centered */}
            <div className="flex items-center gap-3">
              <a href="/" className="flex items-center gap-2 shrink-0">
                <img
                  src="/logo.webp"
                  alt="Zeroflake"
                  className="w-6 h-6 rounded-md object-cover"
                />
                <span className="text-white font-semibold text-sm tracking-tight">Zeroflake</span>
              </a>
              <span className="text-slate-800 text-xs">·</span>
              <p className="text-slate-600 text-xs font-mono leading-none">
                AI QA engineer in your CI/CD.{' '}
                <span className="text-slate-700">Context-aware, traceable, self-healing.</span>
              </p>
            </div>

            {/* Right: legal links */}
            <div className="flex items-center gap-6 shrink-0">
              {[
                { label: 'Privacy Policy', type: 'privacy' },
                { label: 'Terms of Service', type: 'terms' },
                { label: 'Cookies', type: 'cookies' },
                { label: 'Contact', type: 'contact' },
              ].map(({ label, type }) => (
                <button
                  key={type}
                  onClick={() => openModal(type)}
                  className="text-slate-600 hover:text-slate-400 text-xs transition-colors whitespace-nowrap"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* ── Divider ── */}
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }} />

          {/* ── Row 2: copyright │ status + social ── */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">

            {/* Left: copyright */}
            <p className="text-slate-600 text-xs font-mono whitespace-nowrap">
              &copy; 2026 Zeroflake. Built for engineers who ship.
            </p>

            {/* Right: status + social grouped */}
            <div className="flex items-center gap-4 shrink-0">
              <div className="flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span
                    className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                    style={{ background: '#22c55e' }}
                  />
                  <span
                    className="relative inline-flex rounded-full h-2 w-2"
                    style={{ background: '#22c55e' }}
                  />
                </span>
                <span className="text-xs font-mono text-slate-600 whitespace-nowrap">
                  All systems operational
                </span>
                <span className="text-slate-800 text-xs">·</span>
                <span className="text-xs font-mono text-slate-700 whitespace-nowrap">
                  {secondsAgo < 60
                    ? `updated ${secondsAgo}s ago`
                    : `updated ${Math.floor(secondsAgo / 60)}m ago`}{' '}
                  at {timeStr}
                </span>
              </div>
              <span className="text-slate-800 text-xs">·</span>
              {/* Social icons */}
              <a
                href="https://github.com/zeroflake"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-600 hover:text-slate-400 transition-colors"
                aria-label="GitHub"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.341-3.369-1.341-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                </svg>
              </a>
              <a
                href="https://twitter.com/zeroflake_io"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-600 hover:text-slate-400 transition-colors"
                aria-label="X / Twitter"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

        </div>
      </footer>


      {/* Modals */}
      {(modal === 'privacy' || modal === 'terms' || modal === 'cookies') && (
        <LegalModal type={modal} onClose={closeModal} />
      )}
      {modal === 'contact' && <ContactModal onClose={closeModal} />}
    </>
  );
}
