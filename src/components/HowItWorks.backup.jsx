import { useScrollAnimation } from '../hooks/useScrollAnimation';

function JiraSnippet() {
  return (
    <div className="rounded-lg overflow-hidden text-xs font-mono mt-5" style={{ border: '1px solid rgba(255,255,255,0.07)', background: '#0d1117' }}>
      <div className="flex items-center gap-2 px-3 py-2 border-b" style={{ borderColor: 'rgba(255,255,255,0.06)', background: '#161b22' }}>
        <div className="w-2 h-2 rounded-sm" style={{ background: 'rgba(99,102,241,0.6)' }} />
        <span className="text-slate-500">PROJ-1847 · Add discount code at checkout</span>
      </div>
      <div className="px-3 py-3 space-y-1.5">
        <div className="text-slate-600 mb-1">Acceptance criteria:</div>
        {[
          { icon: '✓', color: '#22c55e', text: 'Apply valid discount code at checkout' },
          { icon: '✓', color: '#22c55e', text: 'Show inline error for invalid/expired codes' },
          { icon: '✓', color: '#22c55e', text: 'Prevent stacking multiple discount codes' },
          { icon: '⚠', color: '#f59e0b', text: 'Edge: concurrent discount application' },
        ].map((item, i) => (
          <div key={i} className="flex gap-2" style={{ color: 'rgba(255,255,255,0.5)' }}>
            <span className="flex-shrink-0" style={{ color: item.color }}>{item.icon}</span>
            <span>{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function DiffSnippet() {
  return (
    <div className="rounded-lg overflow-hidden text-xs font-mono mt-5" style={{ border: '1px solid rgba(255,255,255,0.07)', background: '#0d1117' }}>
      <div className="flex items-center justify-between px-3 py-2 border-b" style={{ borderColor: 'rgba(255,255,255,0.06)', background: '#161b22' }}>
        <span className="text-slate-500">CheckoutForm.tsx</span>
        <span className="text-slate-600">+47 / −3</span>
      </div>
      <div className="py-1">
        {[
          { type: 'remove', text: 'if (code) applyDiscount(code)' },
          { type: 'remove', text: '// TODO: validate before apply' },
          { type: 'add',    text: 'const valid = await validateCode(code)' },
          { type: 'add',    text: 'if (!valid) return setError(\'Invalid code\')' },
          { type: 'add',    text: 'if (hasDiscount) return setError(\'Already applied\')' },
        ].map((line, i) => (
          <div
            key={i}
            className="flex gap-2 px-3 py-0.5"
            style={{
              background: line.type === 'add' ? 'rgba(34,197,94,0.08)' : 'rgba(239,68,68,0.08)',
              color: line.type === 'add' ? '#86efac' : '#fca5a5',
            }}
          >
            <span className="select-none">{line.type === 'add' ? '+' : '-'}</span>
            <span>{line.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PRCommentSnippet() {
  return (
    <div className="rounded-lg overflow-hidden text-xs font-mono mt-5" style={{ border: '1px solid rgba(255,255,255,0.07)', background: '#0d1117' }}>
      <div className="flex items-center gap-2 px-3 py-2 border-b" style={{ borderColor: 'rgba(255,255,255,0.06)', background: '#161b22' }}>
        <div className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold" style={{ background: 'rgba(99,102,241,0.2)', color: '#818cf8' }}>P</div>
        <span className="text-slate-400 font-semibold">zeroflake-bot</span>
        <span className="text-slate-600 ml-auto">just now</span>
      </div>
      <div className="px-3 py-3 space-y-1.5">
        {[
          { icon: '✓', color: '#22c55e', text: 'checkout-discount.spec.ts committed' },
          { icon: '✓', color: '#22c55e', text: 'discount-stacking.spec.ts committed' },
          { icon: '✓', color: '#22c55e', text: 'concurrent-apply.edge.spec.ts committed' },
          { icon: '⚠', color: '#f59e0b', text: 'Bug caught at line 34 — review required' },
        ].map((item, i) => (
          <div key={i} className="flex gap-2" style={{ color: item.color }}>
            <span>{item.icon}</span>
            <span>{item.text}</span>
          </div>
        ))}
        <div className="pt-2 mt-1 border-t text-slate-600" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
          9 tests committed · traceable to PROJ-1847 · ready to merge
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

const PIPELINE = ['git push', 'PR opens', 'Zeroflake runs', 'Tests committed', 'Review & merge'];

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

        {/* Steps — 3-col grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {STEPS.map((step, i) => (
            <div
              key={i}
              className={`fade-up delay-${(i + 1) * 100} ${isVisible ? 'visible' : ''}`}
            >
              {/* Step number + connector */}
              <div className="flex items-center gap-4 mb-6">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    border: '1px solid rgba(99,102,241,0.35)',
                    background: 'rgba(99,102,241,0.08)',
                    boxShadow: '0 0 16px rgba(99,102,241,0.1)',
                  }}
                >
                  <span className="font-mono font-bold text-sm text-indigo-400">{step.number}</span>
                </div>
                {i < STEPS.length - 1 && (
                  <div
                    className="hidden lg:block flex-1 h-px"
                    style={{ background: 'linear-gradient(to right, rgba(99,102,241,0.25), transparent)' }}
                  />
                )}
              </div>

              <h3 className="text-lg font-bold text-white mb-2 leading-snug">{step.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{step.body}</p>
              {step.visual}
            </div>
          ))}
        </div>

        {/* Pipeline strip */}
        <div
          className={`mt-14 rounded-xl p-5 fade-up delay-400 ${isVisible ? 'visible' : ''}`}
          style={{ border: '1px solid rgba(255,255,255,0.06)', background: '#0c0d10' }}
        >
          <p className="text-[10px] font-mono text-slate-700 uppercase tracking-widest mb-4 text-center">CI/CD pipeline</p>
          <div className="flex items-center justify-center gap-2 flex-wrap">
            {PIPELINE.map((label, i) => (
              <div key={i} className="flex items-center gap-2">
                <div
                  className="px-3 py-1.5 rounded-md text-xs font-mono whitespace-nowrap"
                  style={label === 'Zeroflake runs'
                    ? { background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.3)', color: '#818cf8' }
                    : { background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.4)' }
                  }
                >
                  {label}
                </div>
                {i < PIPELINE.length - 1 && (
                  <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                    <path d="M0 5H10M7 1.5L10.5 5L7 8.5" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
