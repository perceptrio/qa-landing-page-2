import { useState, useEffect, useRef } from 'react';

const FEED = [
  {
    time: 'Mon 09:14',
    type: 'pr',
    primary: 'PR #312 opened · +847 / −12 · feature/checkout-discounts',
    secondary: 'No test file changes detected',
  },
  {
    time: 'Mon 14:31',
    type: 'fail',
    primary: 'CI failed · 3 tests broken',
    secondary: 'CheckoutForm.spec.ts:47 — Cannot find selector .discount-input',
  },
  {
    time: 'Mon 14:44',
    type: 'msg',
    primary: '"these look flaky, just re-run it"',
    secondary: 'alex · #eng-frontend',
  },
  {
    time: 'Mon 14:45',
    type: 'pass',
    primary: 'CI passed · re-run #3 · same code, different result',
    secondary: 'PR #312 merged to main',
  },
  { divider: 'Wednesday' },
  {
    time: 'Wed 15:02',
    type: 'incident',
    primary: 'INCIDENT · checkout broken for 14% of users',
    secondary: 'Regression traced to PR #312, merged 52 hours ago',
  },
  {
    time: 'Wed 15:11',
    type: 'msg',
    primary: '"who reviewed this? why did CI pass?"',
    secondary: 'CTO · #incidents',
  },
  {
    time: 'Thu 23:47',
    type: 'engineer',
    primary: 'maria · debugging stale test · hour 3',
    secondary: 'release ships in 9h · still blocked',
  },
  {
    time: 'Fri 02:00',
    type: 'cancel',
    primary: 'Deploy cancelled · second slip this sprint',
    secondary: 'moved to Monday',
  },
];

const TYPE = {
  pr:       { dot: '#818cf8' },
  fail:     { dot: '#ef4444' },
  pass:     { dot: '#22c55e', dimAll: true },
  msg:      { dot: '#475569', italic: true, dimPrimary: true },
  incident: { dot: '#ef4444', bold: true, redPrimary: true },
  engineer: { dot: '#f59e0b' },
  cancel:   { dot: '#ef4444', dimAll: true },
};

export default function ProblemSection() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setIsVisible(true); observer.disconnect(); } },
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const appear = (delay = 0) => isVisible
    ? { opacity: 1, transform: 'none', transition: `opacity 0.5s ease ${delay}s, transform 0.5s ease ${delay}s` }
    : { opacity: 0, transform: 'translateY(14px)' };

  return (
    <section id="problem" ref={sectionRef} className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">

        {/* Label + Headline */}
        <div style={appear(0)} className="mb-8">
          <span className="font-mono text-xs tracking-widest text-indigo-400 uppercase">
            Sound Familiar?
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-black tracking-tight text-white mb-2">
            Your QA process doesn't scale.
          </h2>
          <p className="text-base text-slate-500 max-w-lg">
            When velocity doubles, QA becomes the bottleneck. Here's how that week looks.
          </p>
        </div>

        {/* Activity feed */}
        <div style={appear(0.15)}>
          <div className="rounded-xl overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.07)' }}>

            {/* Chrome */}
            <div
              className="flex items-center justify-between px-4 py-2.5 border-b"
              style={{ background: '#0f1014', borderColor: 'rgba(255,255,255,0.06)' }}
            >
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  {[0,1,2].map(i => (
                    <div key={i} className="w-2 h-2 rounded-full" style={{ background: 'rgba(255,255,255,0.08)' }} />
                  ))}
                </div>
                <span className="text-[11px] font-mono" style={{ color: 'rgba(255,255,255,0.18)' }}>
                  acme/frontend · sprint-14
                </span>
              </div>
              <span className="text-[11px] font-mono" style={{ color: 'rgba(255,255,255,0.12)' }}>
                5 contributors
              </span>
            </div>

            {/* Rows */}
            <div style={{ background: '#09090c' }}>
              {FEED.map((item, i) => {
                if (item.divider) {
                  return (
                    <div
                      key={`d${i}`}
                      className="flex items-center gap-3 px-5 py-1.5"
                      style={isVisible
                        ? { opacity: 1, transition: `opacity 0.3s ease ${0.04 * i + 0.25}s` }
                        : { opacity: 0 }
                      }
                    >
                      <div className="h-px flex-1" style={{ background: 'rgba(255,255,255,0.05)' }} />
                      <span className="text-[10px] font-mono tracking-widest uppercase" style={{ color: 'rgba(255,255,255,0.18)' }}>
                        {item.divider}
                      </span>
                      <div className="h-px flex-1" style={{ background: 'rgba(255,255,255,0.05)' }} />
                    </div>
                  );
                }

                const t = TYPE[item.type] || {};
                const primaryColor = t.redPrimary ? '#fca5a5' : t.dimAll ? 'rgba(255,255,255,0.25)' : t.dimPrimary ? 'rgba(255,255,255,0.32)' : 'rgba(255,255,255,0.72)';
                const secondaryColor = t.dimAll ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.28)';

                return (
                  <div
                    key={i}
                    className="flex items-start gap-3 px-5 py-2"
                    style={{
                      borderBottom: '1px solid rgba(255,255,255,0.03)',
                      ...(isVisible
                        ? { opacity: 1, transform: 'none', transition: `opacity 0.3s ease ${0.04 * i + 0.25}s, transform 0.3s ease ${0.04 * i + 0.25}s` }
                        : { opacity: 0, transform: 'translateX(-5px)' }
                      ),
                    }}
                  >
                    <span
                      className="text-[11px] font-mono tabular-nums shrink-0 pt-0.5"
                      style={{ color: 'rgba(255,255,255,0.18)', width: '68px' }}
                    >
                      {item.time}
                    </span>
                    <div className="shrink-0 pt-[6px]">
                      <div
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ background: t.dot, boxShadow: `0 0 5px ${t.dot}60` }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p
                        className={`text-[13px] leading-snug ${t.italic ? 'italic' : ''}`}
                        style={{ color: primaryColor, fontWeight: t.bold ? 600 : 400 }}
                      >
                        {item.primary}
                      </p>
                      <p className="text-[11px] font-mono mt-0.5" style={{ color: secondaryColor }}>
                        {item.secondary}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>

        {/* Three findings — typographic rows, callbacks to feed events */}
        <div
          className="mt-6"
          style={{
            borderTop: '1px solid rgba(255,255,255,0.06)',
            ...appear(0.65),
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px" style={{ background: 'rgba(255,255,255,0.05)' }}>
            {[
              {
                anchor: '+847',
                anchorSub: '−0 tests',
                label: 'coverage gap',
                text: 'That PR added 847 lines and zero tests. It isn\'t an exception — it\'s the norm. Three PRs merge daily. One test gets written weekly. The gap has compounded every sprint since AI coding tools arrived.',
              },
              {
                anchor: 're-run',
                anchorSub: '#3',
                label: 'CI trust',
                text: '"Probably flaky — just re-run it" is now a valid incident response. The team stopped investigating CI failures because half vanish on the next run. Green no longer means passing.',
              },
              {
                anchor: 'Fri',
                anchorSub: '×3',
                label: 'engineer toil',
                text: 'Maria spent three Fridays this quarter on selector updates after design sprints. Zero features shipped. The same selectors will break again after the next refactor. They always do.',
              },
            ].map((item, i) => (
              <div key={i} className="flex flex-col gap-3 p-5" style={{ background: '#09090c' }}>
                <div>
                  <span className="font-mono font-black leading-none" style={{ fontSize: '20px', color: 'rgba(255,255,255,0.2)' }}>
                    {item.anchor}
                  </span>
                  <span className="font-mono text-[11px] ml-1.5" style={{ color: 'rgba(255,255,255,0.1)' }}>
                    {item.anchorSub}
                  </span>
                </div>
                <span className="text-[10px] font-mono font-semibold tracking-[0.18em] uppercase" style={{ color: 'rgba(255,255,255,0.22)' }}>
                  {item.label}
                </span>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
