import { useScrollAnimation } from '../hooks/useScrollAnimation';

function BotAvatar() {
  return (
    <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden" style={{ background: '#161b22', border: '1px solid rgba(255,255,255,0.1)' }}>
      <img src="/logo.webp" alt="Zeroflake" className="w-full h-full object-cover" />
    </div>
  );
}

export default function DemoSection() {
  const { ref, isVisible } = useScrollAnimation(0.06);

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8" style={{ background: '#0c0d10' }}>
      <div className="max-w-3xl mx-auto" ref={ref}>

        {/* Header */}
        <div className={`mb-6 fade-up ${isVisible ? 'visible' : ''}`}>
          <span className="font-mono text-xs tracking-widest text-indigo-400 uppercase">
            See it in action
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-black tracking-tight text-white">
            This is what Zeroflake adds to your PR.
          </h2>
          <p className="mt-2 text-base text-slate-500">
            Every generated test is traceable. Every bug caught is documented. No black box.
          </p>
        </div>

        {/* GitHub PR mockup */}
        <div className={`fade-up ${isVisible ? 'visible' : ''} delay-200`}>
          <div
            className="rounded-xl overflow-hidden"
            style={{ backgroundColor: '#0d1117', border: '1px solid #30363d', fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" }}
          >
            {/* PR header bar */}
            <div
              className="flex items-center gap-3 px-4 py-2 border-b text-[13px]"
              style={{ backgroundColor: '#161b22', borderColor: '#21262d' }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ color: '#8b949e', flexShrink: 0 }}>
                <path d="M5 3.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0zm0 2.122a2.25 2.25 0 1 0-1.5 0v.878A2.25 2.25 0 0 0 5.75 8.5h1.5v2.128a2.251 2.251 0 1 0 1.5 0V8.5h1.5a2.25 2.25 0 0 0 2.25-2.25v-.878a2.25 2.25 0 1 0-1.5 0v.878a.75.75 0 0 1-.75.75h-4.5A.75.75 0 0 1 5 6.25v-.878zm3.75 7.378a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0zm3-8.75a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0z" fill="currentColor"/>
              </svg>
              <span style={{ color: '#58a6ff' }}>feat/PROJ-1847-checkout-discounts</span>
              <span style={{ color: '#8b949e' }}>·</span>
              <span style={{ color: '#8b949e' }}>PR #312</span>
              <div className="ml-auto px-2 py-0.5 rounded-full text-xs font-medium" style={{ backgroundColor: 'rgba(56,139,253,0.15)', color: '#58a6ff', border: '1px solid rgba(56,139,253,0.4)' }}>
                Open
              </div>
            </div>

            {/* Comment */}
            <div className="p-4">
              {/* Comment header */}
              <div className="flex items-center gap-3 mb-3">
                <BotAvatar />
                <div className="flex items-center gap-2">
                  <span className="text-[13px] font-semibold" style={{ color: '#e6edf3' }}>zeroflake-bot</span>
                  <span className="px-1.5 py-0.5 text-[11px] rounded-full font-medium" style={{ backgroundColor: 'rgba(0,217,126,0.15)', color: '#00D97E', border: '1px solid rgba(0,217,126,0.3)' }}>
                    bot
                  </span>
                  <span className="text-[12px]" style={{ color: '#8b949e' }}>commented just now</span>
                </div>
              </div>

              {/* Comment body */}
              <div className="rounded-lg overflow-hidden" style={{ border: '1px solid #30363d', backgroundColor: '#161b22' }}>
                {/* Inner header */}
                <div
                  className="flex items-center gap-2 px-4 py-2.5 border-b text-[13px]"
                  style={{ borderColor: '#21262d', backgroundColor: '#1c2128' }}
                >
                  <img src="/logo.webp" alt="Zeroflake" className="w-5 h-5 rounded object-cover" />
                  <span className="font-semibold" style={{ color: '#e6edf3' }}>Zeroflake QA Review</span>
                  <span style={{ color: '#8b949e' }}>·</span>
                  <span style={{ color: '#8b949e' }}>PR #312</span>
                </div>

                <div className="p-4 space-y-3 text-[13px]" style={{ color: '#c9d1d9' }}>
                  {/* Context */}
                  <div
                    className="flex gap-3 p-3 rounded-md"
                    style={{ backgroundColor: 'rgba(56,139,253,0.08)', border: '1px solid rgba(56,139,253,0.2)' }}
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ marginTop: '2px', flexShrink: 0 }}>
                      <path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm6.5-.25A.75.75 0 0 1 7.25 7h1a.75.75 0 0 1 .75.75v2.75h.25a.75.75 0 0 1 0 1.5h-2a.75.75 0 0 1 0-1.5h.25v-2h-.25a.75.75 0 0 1-.75-.75zM8 6a1 1 0 1 1 0-2 1 1 0 0 1 0 2z" fill="#58a6ff"/>
                    </svg>
                    <div>
                      <div className="font-medium mb-0.5" style={{ color: '#58a6ff' }}>Captured context from PROJ-1847</div>
                      <div style={{ color: '#8b949e' }}>"Add discount code at checkout" · 5 acceptance criteria · 12 files changed · +847 / -203 lines</div>
                    </div>
                  </div>

                  {/* Generated tests */}
                  <div style={{ borderTop: '1px solid #21262d' }} className="pt-3">
                    <div className="font-semibold mb-2" style={{ color: '#e6edf3' }}>Generated tests:</div>
                    <div
                      className="rounded-md p-3 mb-3 font-mono text-[12px]"
                      style={{ backgroundColor: '#0d1117', border: '1px solid #21262d' }}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                          <path d="M2 2h6l4 4v6H2V2z" stroke="#58a6ff" strokeWidth="1.2" strokeLinejoin="round"/>
                          <path d="M8 2v4h4" stroke="#58a6ff" strokeWidth="1.2" strokeLinejoin="round"/>
                        </svg>
                        <span style={{ color: '#58a6ff' }}>tests/e2e/checkout-discounts.spec.ts</span>
                      </div>
                      <div className="space-y-1 pl-2" style={{ borderLeft: '2px solid #21262d' }}>
                        {[
                          'applies valid 20% discount code',
                          'rejects expired discount codes',
                          'prevents stacking multiple discounts',
                          'validates $25 minimum cart threshold',
                          'shows real-time price preview',
                        ].map((t) => (
                          <div key={t} className="flex gap-2">
                            <span style={{ color: '#3fb950' }}>✓</span>
                            <span style={{ color: '#8b949e' }}>{t}</span>
                          </div>
                        ))}
                        <div className="flex gap-2">
                          <span style={{ color: '#6e7681' }}>+</span>
                          <span style={{ color: '#6e7681' }}>4 more generated tests</span>
                        </div>
                      </div>
                    </div>

                    {/* Bug caught */}
                    <div
                      className="rounded-md p-3 mb-3"
                      style={{ backgroundColor: 'rgba(248,81,73,0.08)', border: '1px solid rgba(248,81,73,0.3)' }}
                    >
                      <div className="flex gap-2 items-start">
                        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" style={{ marginTop: '2px', flexShrink: 0 }}>
                          <path d="M6.457 1.047c.659-1.234 2.427-1.234 3.086 0l6.082 11.378A1.75 1.75 0 0 1 14.082 15H1.918a1.75 1.75 0 0 1-1.543-2.575Zm1.763.707a.25.25 0 0 0-.44 0L1.698 13.132a.25.25 0 0 0 .22.368h12.164a.25.25 0 0 0 .22-.368Zm.53 3.996v2.5a.75.75 0 0 1-1.5 0v-2.5a.75.75 0 0 1 1.5 0ZM9 11a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z" fill="#f85149"/>
                        </svg>
                        <div>
                          <div className="font-medium mb-0.5" style={{ color: '#f85149' }}>Bug caught before merge</div>
                          <div style={{ color: '#8b949e' }}>Discount applied before cart total check — <span className="font-mono" style={{ color: '#c9d1d9' }}>CheckoutForm.tsx:112</span></div>
                          <div className="mt-0.5 text-[11px]" style={{ color: '#6e7681' }}>Traced to: PROJ-1847 AC5 "Minimum cart value of $25 required"</div>
                        </div>
                      </div>
                    </div>

                    {/* Summary stats */}
                    <div
                      className="flex flex-wrap gap-3 p-3 rounded-md text-[12px]"
                      style={{ backgroundColor: '#0d1117', border: '1px solid #21262d' }}
                    >
                      <span className="flex items-center gap-1.5">
                        <span style={{ color: '#3fb950' }}>●</span>
                        <span style={{ color: '#8b949e' }}>9 tests committed</span>
                        <span className="font-mono" style={{ color: '#6e7681' }}>· a3f82c1</span>
                      </span>
                      <span style={{ color: '#21262d' }}>|</span>
                      <span style={{ color: '#8b949e' }}>coverage 67% → 81% <span style={{ color: '#3fb950' }}>↑ +14%</span></span>
                      <span style={{ color: '#21262d' }}>|</span>
                      <span style={{ color: '#8b949e' }}>CI <span style={{ color: '#3fb950' }}>passing</span></span>
                    </div>
                  </div>
                </div>

                {/* Action buttons */}
                <div
                  className="flex flex-wrap gap-2 px-4 py-3 border-t"
                  style={{ borderColor: '#21262d', backgroundColor: '#1c2128' }}
                >
                  <button
                    className="px-3 py-1.5 rounded-md text-[12px] font-medium"
                    style={{ backgroundColor: 'rgba(56,139,253,0.15)', border: '1px solid rgba(56,139,253,0.4)', color: '#58a6ff' }}
                  >
                    View generated tests ↗
                  </button>
                  <button
                    className="px-3 py-1.5 rounded-md text-[12px] font-medium"
                    style={{ backgroundColor: 'rgba(63,185,80,0.15)', border: '1px solid rgba(63,185,80,0.4)', color: '#3fb950' }}
                  >
                    Approve &amp; merge
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Caption */}
          <p className="text-center text-sm mt-5" style={{ color: '#475569' }}>
            <span style={{ color: '#334155' }}>Without Jira context, AI-generated tests cover happy paths only.</span>{' '}
            <span style={{ color: '#94a3b8' }}>With Zeroflake, every acceptance criterion becomes a test case.</span>
          </p>
        </div>

      </div>
    </section>
  );
}
