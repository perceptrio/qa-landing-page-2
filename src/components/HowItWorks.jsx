import { useScrollAnimation } from '../hooks/useScrollAnimation';

/* ── Jira Ticket ─────────────────────────────────────────────────────────── */
function JiraSnippet() {
  return (
    <div className="rounded-lg overflow-hidden text-xs mt-5" style={{ border: '1px solid rgba(255,255,255,0.08)', background: '#1d2125', fontFamily: 'Inter, sans-serif' }}>

      {/* Breadcrumb bar */}
      <div className="flex items-center gap-1.5 px-3 pt-2.5 pb-1.5" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <span style={{ color: '#579dff' }}>Projects</span>
        <span style={{ color: '#8590a2' }}>/</span>
        <span style={{ color: '#579dff' }}>PROJ</span>
        <span style={{ color: '#8590a2' }}>/</span>
        <span style={{ color: '#8590a2' }}>PROJ-1847</span>
      </div>

      <div className="px-3 py-2.5">
        {/* Issue type + key */}
        <div className="flex items-center gap-1.5 mb-1.5">
          {/* Story icon */}
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
            <rect width="16" height="16" rx="2" fill="#4bade8"/>
            <rect x="3" y="4" width="10" height="1.5" rx="0.75" fill="white"/>
            <rect x="3" y="7" width="7" height="1.5" rx="0.75" fill="white"/>
            <rect x="3" y="10" width="8" height="1.5" rx="0.75" fill="white"/>
          </svg>
          <span style={{ color: '#8590a2' }}>PROJ-1847</span>
        </div>

        {/* Title */}
        <div className="text-sm font-semibold mb-3 leading-snug" style={{ color: '#e6edf3' }}>
          Add discount code at checkout
        </div>

        {/* Meta row */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mb-3">
          <div className="flex items-center gap-1">
            <span style={{ color: '#8590a2' }}>Status</span>
            <span className="ml-1 px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide" style={{ background: '#0055cc', color: '#579dff' }}>In Progress</span>
          </div>
          <div className="flex items-center gap-1">
            <span style={{ color: '#8590a2' }}>Priority</span>
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none" className="ml-1"><path d="M8 2L14 14H2L8 2Z" fill="#e2483d"/></svg>
            <span style={{ color: '#e2483d' }}>High</span>
          </div>
          <div className="flex items-center gap-1">
            <span style={{ color: '#8590a2' }}>Assignee</span>
            <div className="ml-1 w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold" style={{ background: '#4bade8', color: '#1d2125' }}>AL</div>
            <span style={{ color: '#b6c2cf' }}>alex</span>
          </div>
          <div className="flex items-center gap-1">
            <span style={{ color: '#8590a2' }}>Sprint</span>
            <span style={{ color: '#b6c2cf' }} className="ml-1">Sprint 14</span>
          </div>
        </div>

        {/* Acceptance criteria */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }} className="pt-2">
          <div className="text-[10px] font-semibold uppercase tracking-wider mb-1.5" style={{ color: '#8590a2' }}>Acceptance criteria</div>
          {[
            { done: true,  text: 'Apply valid discount code at checkout' },
            { done: true,  text: 'Show inline error for invalid / expired codes' },
            { done: true,  text: 'Prevent stacking multiple discount codes' },
            { done: false, text: 'Edge: concurrent discount application' },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-1.5 mb-1">
              <div className="mt-0.5 w-3 h-3 rounded-sm flex-shrink-0 flex items-center justify-center"
                style={{ border: item.done ? 'none' : '1.5px solid #8590a2', background: item.done ? '#22a06b' : 'transparent' }}>
                {item.done && <svg width="8" height="8" viewBox="0 0 8 8" fill="none"><path d="M1 4L3 6L7 2" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>}
              </div>
              <span style={{ color: item.done ? '#8590a2' : '#b6c2cf', textDecoration: item.done ? 'line-through' : 'none' }}>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── GitHub Diff ─────────────────────────────────────────────────────────── */
function DiffSnippet() {
  const lines = [
    { type: 'meta',   text: '@@ -31,7 +31,10 @@ export function applyDiscount(code: string) {' },
    { type: 'ctx',    num: [31, null], text: '  const discount = await getDiscount(code)' },
    { type: 'remove', num: [32, null], text: '  if (code) applyDiscount(code)' },
    { type: 'remove', num: [33, null], text: '  // TODO: validate before apply' },
    { type: 'add',    num: [null, 32], text: '  const valid = await validateCode(code)' },
    { type: 'add',    num: [null, 33], text: '  if (!valid) return setError(\'Invalid code\')' },
    { type: 'add',    num: [null, 34], text: '  if (hasDiscount) return setError(\'Already applied\')' },
    { type: 'ctx',    num: [34, 35], text: '  applyToCart(discount)' },
  ];

  return (
    <div className="rounded-lg overflow-hidden text-xs font-mono mt-5" style={{ border: '1px solid rgba(255,255,255,0.08)', background: '#0d1117' }}>
      {/* File header */}
      <div className="flex items-center justify-between px-3 py-2" style={{ background: '#161b22', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="flex items-center gap-2">
          <svg width="13" height="13" viewBox="0 0 16 16" fill="#6e7681"><path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0113.25 16h-9.5A1.75 1.75 0 012 14.25zm1.75-.25a.25.25 0 00-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 00.25-.25V6h-2.75A1.75 1.75 0 018 4.25V1.5zm6.75.062V4.25c0 .138.112.25.25.25h2.688z"/></svg>
          <span style={{ color: '#e6edf3' }}>CheckoutForm.tsx</span>
        </div>
        <div className="flex gap-2">
          <span style={{ color: '#3fb950' }}>+47</span>
          <span style={{ color: '#f85149' }}>−3</span>
        </div>
      </div>
      {/* Diff lines */}
      <div>
        {lines.map((line, i) => (
          <div
            key={i}
            className="flex"
            style={{
              background: line.type === 'add' ? 'rgba(46,160,67,0.15)' : line.type === 'remove' ? 'rgba(248,81,73,0.15)' : line.type === 'meta' ? 'rgba(79,140,201,0.1)' : 'transparent',
            }}
          >
            {/* Line numbers */}
            <div className="flex select-none" style={{ minWidth: '52px' }}>
              <span className="w-6 text-right pr-1.5 py-0.5" style={{ color: 'rgba(255,255,255,0.15)' }}>
                {line.num?.[0] ?? ''}
              </span>
              <span className="w-6 text-right pr-1.5 py-0.5" style={{ color: 'rgba(255,255,255,0.15)' }}>
                {line.num?.[1] ?? ''}
              </span>
            </div>
            {/* Sign */}
            <span className="w-4 py-0.5 select-none flex-shrink-0" style={{ color: line.type === 'add' ? '#3fb950' : line.type === 'remove' ? '#f85149' : line.type === 'meta' ? '#79c0ff' : 'transparent' }}>
              {line.type === 'add' ? '+' : line.type === 'remove' ? '-' : line.type === 'meta' ? '@@' : ' '}
            </span>
            {/* Code */}
            <span className="py-0.5 pr-3" style={{ color: line.type === 'meta' ? '#79c0ff' : line.type === 'add' ? '#aff5b4' : line.type === 'remove' ? '#ffdcd7' : '#e6edf3' }}>
              {line.type === 'meta' ? ' ' + line.text.replace(/^@@\s*/, '') : line.text}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── GitHub PR Comment ───────────────────────────────────────────────────── */
function PRCommentSnippet() {
  return (
    <div className="rounded-lg overflow-hidden text-xs mt-5" style={{ border: '1px solid rgba(255,255,255,0.08)', background: '#0d1117', fontFamily: 'Inter, sans-serif' }}>
      {/* Comment header */}
      <div className="flex items-center gap-2 px-3 py-2" style={{ background: '#161b22', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <img src="/logo.webp" alt="Zeroflake" className="w-5 h-5 rounded object-cover flex-shrink-0" />
        <span className="font-semibold" style={{ color: '#e6edf3' }}>zeroflake-bot</span>
        <span className="px-1.5 py-0.5 rounded-full text-[9px] font-semibold" style={{ border: '1px solid rgba(99,102,241,0.4)', color: '#818cf8' }}>bot</span>
        <span className="ml-auto" style={{ color: '#8b949e' }}>commented just now</span>
      </div>

      {/* Comment body */}
      <div className="px-3 py-3">
        <div className="mb-2.5" style={{ color: '#e6edf3' }}>
          Generated <span className="font-mono" style={{ color: '#818cf8' }}>9 Playwright tests</span> for <span className="font-mono" style={{ color: '#818cf8' }}>PROJ-1847</span>
        </div>

        <div className="font-mono space-y-1 mb-3">
          {[
            { icon: '✓', color: '#3fb950', text: 'checkout-discount.spec.ts' },
            { icon: '✓', color: '#3fb950', text: 'discount-stacking.spec.ts' },
            { icon: '✓', color: '#3fb950', text: 'concurrent-apply.edge.spec.ts' },
            { icon: '⚠', color: '#d29922', text: 'Bug caught at line 34 — review required' },
          ].map((item, i) => (
            <div key={i} className="flex gap-2" style={{ color: item.color }}>{item.icon} {item.text}</div>
          ))}
        </div>

        <div className="flex items-center gap-2 pt-2.5" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <button className="px-2.5 py-1 rounded-md text-[11px] font-semibold" style={{ background: '#238636', color: '#ffffff', border: '1px solid rgba(35,134,54,0.4)' }}>
            Approve &amp; merge
          </button>
          <button className="px-2.5 py-1 rounded-md text-[11px]" style={{ background: 'rgba(255,255,255,0.06)', color: '#e6edf3', border: '1px solid rgba(255,255,255,0.1)' }}>
            Request changes
          </button>
          <span className="ml-auto font-mono" style={{ color: '#8b949e' }}>9 tests · 0 flaky</span>
        </div>
      </div>
    </div>
  );
}

const STEPS = [
  {
    number: '01',
    title: 'Reads what you\'re building',
    body: 'Zeroflake pulls your Jira ticket — the acceptance criteria, the edge cases, the done definition. It understands the intent behind the code, not just the code.',
    visual: <JiraSnippet />,
  },
  {
    number: '02',
    title: 'Understands what changed',
    body: 'It diffs the PR. Every new function, every edge case in the delta. It knows which paths are new, which are changed, and which existing tests already cover what.',
    visual: <DiffSnippet />,
  },
  {
    number: '03',
    title: 'Commits tests. Catches bugs.',
    body: 'Zeroflake generates Playwright tests, runs them in an isolated container, and commits passing tests to your branch. Flaky tests get fixed. Real bugs get flagged.',
    visual: <PRCommentSnippet />,
  },
];

const PIPELINE = [
  { label: 'git push',        active: false },
  { label: 'PR opens',        active: false },
  { label: 'Zeroflake runs',   active: true  },
  { label: 'Tests committed', active: false },
  { label: 'Review & merge',  active: false },
];

export default function HowItWorks() {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto" ref={ref}>

        {/* Header */}
        <div className={`mb-16 fade-up ${isVisible ? 'visible' : ''}`}>
          <p className="font-mono text-xs tracking-widest text-indigo-400 mb-4 uppercase">How it works</p>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-white mb-3">
            From Jira to tested. Before merge.
          </h2>
          <p className="text-lg text-slate-500 max-w-xl">
            One Integration. Zero configuration. Playwright tests committed to every PR.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {STEPS.map((step, i) => (
            <div key={i} className={`fade-up delay-${(i + 1) * 100} ${isVisible ? 'visible' : ''}`}>
              <div className="flex items-center gap-4 mb-5">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ border: '1px solid rgba(99,102,241,0.35)', background: 'rgba(99,102,241,0.08)', boxShadow: '0 0 16px rgba(99,102,241,0.1)' }}
                >
                  <span className="font-mono font-bold text-sm text-indigo-400">{step.number}</span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className="hidden lg:block flex-1 h-px" style={{ background: 'linear-gradient(to right, rgba(99,102,241,0.25), transparent)' }} />
                )}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{step.body}</p>
              {step.visual}
            </div>
          ))}
        </div>

        {/* Pipeline strip */}
        <div className={`mt-14 rounded-xl p-5 fade-up delay-400 ${isVisible ? 'visible' : ''}`}
          style={{ border: '1px solid rgba(255,255,255,0.06)', background: '#0c0d10' }}>
          <p className="text-[10px] font-mono text-slate-700 uppercase tracking-widest mb-5 text-center">
            CI/CD pipeline
          </p>
          <div className="flex items-center justify-center gap-1.5 flex-wrap">
            {PIPELINE.map((step, i) => (
              <div key={i} className="flex items-center gap-1.5">
                {step.active ? (
                  <div
                    className="px-3 py-1.5 rounded-md text-xs font-mono font-semibold whitespace-nowrap inline-flex items-center gap-1.5"
                    style={{
                      background: 'rgba(99,102,241,0.12)',
                      border: '1px solid rgba(99,102,241,0.4)',
                      color: '#a5b4fc',
                      boxShadow: '0 0 20px rgba(99,102,241,0.18)',
                    }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse flex-shrink-0" />
                    {step.label}
                  </div>
                ) : (
                  <div
                    className="px-3 py-1.5 rounded-md text-xs font-mono whitespace-nowrap"
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.35)' }}
                  >
                    {step.label}
                  </div>
                )}
                {i < PIPELINE.length - 1 && (
                  <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                    <path d="M0 5H10M7 1.5L10.5 5L7 8.5" stroke="rgba(255,255,255,0.15)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </div>
            ))}

            {/* Outcome — what the team actually gets */}
            <div className="flex items-center gap-1.5">
              <svg width="20" height="10" viewBox="0 0 20 10" fill="none">
                <path d="M0 5H16M12 1.5L16.5 5L12 8.5" stroke="rgba(34,197,94,0.4)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <div
                className="px-3 py-1.5 rounded-md text-xs font-mono whitespace-nowrap inline-flex items-center gap-2"
                style={{ background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.25)', color: '#86efac' }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 flex-shrink-0" />
                9 tests · coverage +14% · CI green
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
