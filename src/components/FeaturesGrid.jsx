import { useScrollAnimation } from '../hooks/useScrollAnimation';

const CARD = { background: '#0c0d10', border: '1px solid rgba(255,255,255,0.06)' };
const ICON_BOX = { background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.15)' };

function IconBox({ children }) {
  return (
    <div className="w-9 h-9 rounded-lg flex items-center justify-center mb-4 flex-shrink-0" style={ICON_BOX}>
      {children}
    </div>
  );
}

export default function FeaturesGrid() {
  const { ref, isVisible } = useScrollAnimation(0.06);

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto" ref={ref}>

        {/* Header */}
        <div className={`mb-10 fade-up ${isVisible ? 'visible' : ''}`}>
          <span className="font-mono text-xs tracking-widest text-indigo-400 uppercase">Features</span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-black tracking-tight text-white">
            Built for teams that actually ship.
          </h2>
        </div>

        <div className={`space-y-3 fade-up ${isVisible ? 'visible' : ''} delay-200`}>

          {/* ── Row 1: large + small ─────────────────────────── */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">

            {/* Jira-Aware Intelligence — wide */}
            <div className="md:col-span-2 p-6 rounded-xl"
              style={{ background: '#0c0d10', border: '1px solid rgba(99,102,241,0.2)' }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={ICON_BOX}>
                  <svg className="w-5 h-5" style={{ color: '#818cf8' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                  </svg>
                </div>
                <h3 className="font-semibold text-white">Jira-Aware Intelligence</h3>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed mb-5">
                Zeroflake doesn't just read your code — it reads your{' '}
                <em className="text-slate-300 not-italic font-medium">intent</em>. Jira ticket context produces
                measurably better tests than diff-only approaches. Every generated test understands{' '}
                <em className="text-indigo-400 not-italic">why</em> the code changed.
              </p>
              <div className="flex items-stretch gap-3">
                <div className="flex-1 p-3 rounded-lg text-xs font-mono leading-5"
                  style={{ background: '#06060a', border: '1px solid rgba(255,255,255,0.06)' }}>
                  <div className="text-[10px] font-sans font-medium mb-2" style={{ color: 'rgba(255,255,255,0.2)' }}>JIRA TICKET</div>
                  <div style={{ color: '#818cf8' }}>PROJ-1847</div>
                  <div style={{ color: 'rgba(255,255,255,0.45)' }}>Add discount code</div>
                  <div style={{ color: 'rgba(255,255,255,0.45)' }}>at checkout</div>
                  <div className="mt-1.5" style={{ color: 'rgba(255,255,255,0.2)' }}>AC: Valid code shows</div>
                  <div style={{ color: 'rgba(255,255,255,0.2)' }}>discounted total</div>
                </div>
                <div className="flex items-center">
                  <svg className="w-5 h-5" style={{ color: '#22c55e' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
                <div className="flex-1 p-3 rounded-lg text-xs font-mono leading-5"
                  style={{ background: '#06060a', border: '1px solid rgba(34,197,94,0.15)' }}>
                  <div className="text-[10px] font-sans font-medium mb-2" style={{ color: '#22c55e' }}>GENERATED TESTS</div>
                  <div style={{ color: '#22c55e' }}>✓ applies 20% discount</div>
                  <div style={{ color: '#22c55e' }}>✓ rejects expired codes</div>
                  <div style={{ color: '#22c55e' }}>✓ prevents stacking</div>
                  <div style={{ color: '#22c55e' }}>✓ validates $25 minimum</div>
                  <div style={{ color: '#22c55e' }}>✓ real-time preview</div>
                </div>
              </div>
            </div>

            {/* Self-Healing Tests */}
            <div className="p-6 rounded-xl" style={CARD}>
              <IconBox>
                <svg className="w-5 h-5" style={{ color: '#818cf8' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </IconBox>
              <h3 className="font-semibold text-white mb-2">Self-Healing Tests</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                When your UI changes, Zeroflake updates selectors automatically. Stop writing tests that break on every design iteration.
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs" style={{ color: '#22c55e' }}>
                <div className="w-2 h-2 rounded-full bg-green-500" style={{ animation: 'pulse 2s infinite' }} />
                Tests always current
              </div>
            </div>
          </div>

          {/* ── Row 2 (was row 3): Human / Traceability / Flaky — uneven ── */}
          <div className="grid gap-3 bento-row-a">

            {/* Human-in-the-Loop — slightly wider */}
            <div className="p-6 rounded-xl" style={CARD}>
              <IconBox>
                <svg className="w-5 h-5" style={{ color: '#818cf8' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8zm4 0l2 2 4-4" />
                </svg>
              </IconBox>
              <h3 className="font-semibold text-white mb-2">Human-in-the-Loop</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Every generated test is a PR comment you approve. No tests merge without your sign-off. You stay in control.
              </p>
            </div>

            {/* Full Traceability */}
            <div className="p-6 rounded-xl" style={CARD}>
              <IconBox>
                <svg className="w-5 h-5" style={{ color: '#818cf8' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
                </svg>
              </IconBox>
              <h3 className="font-semibold text-white mb-2">Full Traceability</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Every test traces back to a Jira ticket, a PR, and an acceptance criterion. Compliance teams love this. So do post-mortems.
              </p>
            </div>

            {/* Zero Flaky Tolerance — slightly narrower */}
            <div className="p-6 rounded-xl" style={CARD}>
              <IconBox>
                <svg className="w-5 h-5" style={{ color: '#818cf8' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </IconBox>
              <h3 className="font-semibold text-white mb-2">Zero Flaky Tolerance</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                We don't generate tests that fail intermittently. Tests are validated against a clean environment before being proposed.
              </p>
            </div>
          </div>

          {/* ── Row 3 (was row 2): Zero Data / Lifecycle / Playwright — uneven ── */}
          <div className="grid gap-3 bento-row-b">

            {/* Zero Data Egress — slightly narrower */}
            <div className="p-6 rounded-xl" style={CARD}>
              <IconBox>
                <svg className="w-5 h-5" style={{ color: '#818cf8' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </IconBox>
              <h3 className="font-semibold text-white mb-2">Zero Data Egress</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Self-hosted on your GitHub Actions runners. Source code never leaves your security boundary. GDPR-safe.
              </p>
              <div className="mt-4 px-2.5 py-1 rounded-md text-xs inline-block font-mono font-medium"
                style={{ background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.2)', color: '#818cf8' }}>
                SOC2 · ISO 27001
              </div>
            </div>

            {/* Full Lifecycle — wider */}
            <div className="p-6 rounded-xl" style={CARD}>
              <IconBox>
                <svg className="w-5 h-5" style={{ color: '#818cf8' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m8.66-13l-.87.5M4.21 16.5l-.87.5M20.66 16.5l-.87-.5M4.21 7.5l-.87-.5M21 12h-1M4 12H3" />
                </svg>
              </IconBox>
              <h3 className="font-semibold text-white mb-2">Full Lifecycle</h3>
              <p className="text-sm text-slate-500 leading-relaxed mb-4">
                Generate → Execute → Monitor → Maintain. One tool for the entire e2e test lifecycle.
              </p>
              <div className="flex items-center gap-1 flex-wrap">
                {['Generate', 'Execute', 'Monitor', 'Maintain'].map((step, i, arr) => (
                  <span key={step} className="flex items-center gap-1">
                    <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded"
                      style={{ background: 'rgba(99,102,241,0.1)', color: '#818cf8' }}>
                      {step}
                    </span>
                    {i < arr.length - 1 && (
                      <svg className="w-3 h-3 flex-shrink-0" style={{ color: 'rgba(255,255,255,0.2)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    )}
                  </span>
                ))}
              </div>
            </div>

            {/* Works with Playwright */}
            <div className="p-6 rounded-xl" style={CARD}>
              <IconBox>
                <svg className="w-5 h-5" style={{ color: '#818cf8' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </IconBox>
              <h3 className="font-semibold text-white mb-2">Works with Playwright</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Drop into your existing Playwright setup in 15 minutes. No migration required.
              </p>
              <div className="mt-4 text-xs font-mono" style={{ color: 'rgba(255,255,255,0.2)' }}>
                Cypress support coming soon
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
