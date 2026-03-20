import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const PLANS = [
  {
    name: 'Starter',
    monthly: 49,
    annual: 39,
    per: '/dev/mo',
    tagline: 'For teams getting started with automated QA.',
    popular: false,
    cta: 'Start free trial',
    ctaStyle: 'outline',
    features: [
      'Up to 5 developers',
      '1 repository',
      'Playwright test generation',
      'PR comments & reporting',
      // 'GitHub Actions integration',
      'Community support',
    ],
  },
  {
    name: 'Team',
    monthly: 499,
    annual: 399,
    per: '/repo/mo',
    tagline: 'For engineering teams serious about release velocity.',
    popular: true,
    cta: 'Get early access',
    ctaStyle: 'filled',
    features: [
      'Unlimited developers',
      'Up to 10 repositories',
      'Jira & Linear integration',
      'Self-healing selectors',
      'Traceable test output',
      'Slack notifications',
      'Priority support',
    ],
  },
  {
    name: 'Enterprise',
    monthly: null,
    annual: null,
    per: '',
    tagline: 'For organizations that need guarantees.',
    popular: false,
    cta: 'Talk to us',
    ctaStyle: 'outline',
    features: [
      'Unlimited repositories',
      'Self-hosted deployment',
      'SOC 2 compliance artifacts',
      'SSO / SAML',
      'Custom SLA',
      'Dedicated support engineer',
    ],
  },
];

function Check({ popular }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0, marginTop: '2px' }}>
      <path
        d="M2.5 7L5.5 10L11.5 4"
        stroke={popular ? '#818cf8' : '#22c55e'}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function PricingSection() {
  const [annual, setAnnual] = useState(false);
  const { ref, isVisible } = useScrollAnimation(0.06);

  const handleCTAClick = (e) => {
    e.preventDefault();
    const el = document.querySelector('#cta');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto" ref={ref}>

        {/* Header */}
        <div className={`mb-10 fade-up ${isVisible ? 'visible' : ''}`}>
          <span className="font-mono text-xs tracking-widest text-indigo-400 uppercase">Pricing</span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-black tracking-tight text-white">
            Predictable cost. Measurable outcome.
          </h2>
          <p className="mt-2 text-base text-slate-500 max-w-lg">
            One Zeroflake-caught bug pays for months of service.
          </p>
        </div>

        {/* Billing toggle */}
        <div className={`flex items-center gap-4 mb-10 fade-up ${isVisible ? 'visible' : ''} delay-100`}>
          <span className={`text-sm transition-colors ${!annual ? 'text-white font-medium' : 'text-slate-500'}`}>Monthly</span>
          <button
            role="switch"
            aria-checked={annual}
            onClick={() => setAnnual(!annual)}
            className="relative w-11 h-6 rounded-full transition-colors duration-300 focus:outline-none"
            style={{
              background: annual ? '#6366f1' : 'rgba(255,255,255,0.08)',
              border: annual ? 'none' : '1px solid rgba(255,255,255,0.1)',
            }}
          >
            <span
              className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-300"
              style={{ transform: annual ? 'translateX(20px)' : 'translateX(0)' }}
            />
          </button>
          <span className={`text-sm transition-colors ${annual ? 'text-white font-medium' : 'text-slate-500'}`}>
            Annual
            <span
              className="ml-1.5 px-1.5 py-0.5 rounded-full text-[10px] font-mono font-bold"
              style={{ background: 'rgba(99,102,241,0.15)', color: '#818cf8', border: '1px solid rgba(99,102,241,0.25)' }}
            >
              −20%
            </span>
          </span>
        </div>

        {/* Cards */}
        <div className={`grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch fade-up ${isVisible ? 'visible' : ''} delay-200`}>
          {PLANS.map((plan, i) => (
            <div
              key={plan.name}
              className="relative rounded-xl flex flex-col"
              style={plan.popular ? {
                background: 'linear-gradient(#08080a, #08080a) padding-box, linear-gradient(135deg, rgba(99,102,241,0.6), rgba(255,255,255,0.08), rgba(99,102,241,0.3)) border-box',
                border: '1px solid transparent',
                boxShadow: '0 0 40px rgba(99,102,241,0.1)',
              } : {
                background: '#0c0d10',
                border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span
                    className="text-[10px] font-semibold px-3 py-1 rounded-full font-mono tracking-wide"
                    style={{ background: '#6366f1', color: 'white' }}
                  >
                    Most popular
                  </span>
                </div>
              )}

              <div className="p-6 flex flex-col flex-1">
                {/* Plan header */}
                <div className="mb-5">
                  <h3 className="text-white font-bold text-lg mb-1">{plan.name}</h3>
                  <p className="text-slate-500 text-sm">{plan.tagline}</p>
                </div>

                {/* Price */}
                <div className="mb-5 pb-5 border-b border-white/5">
                  {plan.monthly !== null ? (
                    <>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-4xl font-black text-white">
                          ${annual ? plan.annual : plan.monthly}
                        </span>
                        <span className="text-slate-500 text-sm">{plan.per}</span>
                      </div>
                      {annual && (
                        <p className="text-xs font-mono mt-1" style={{ color: '#818cf8' }}>
                          Billed annually · save ${(plan.monthly - plan.annual) * 12}/yr
                        </p>
                      )}
                    </>
                  ) : (
                    <span className="text-4xl font-black text-white">Custom</span>
                  )}
                </div>

                {/* Features */}
                <ul className="space-y-2.5 flex-1 mb-7">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check popular={plan.popular} />
                      <span className="text-sm text-slate-400">{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href="#cta"
                  onClick={handleCTAClick}
                  className="block text-center py-2.5 rounded-lg text-sm font-semibold transition-all"
                  style={plan.ctaStyle === 'filled' ? {
                    background: '#6366f1',
                    color: 'white',
                  } : {
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: 'rgba(255,255,255,0.6)',
                  }}
                >
                  {plan.cta}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Guarantee */}
        <div className={`mt-8 text-center fade-up ${isVisible ? 'visible' : ''} delay-300`}>
          <div
            className="inline-flex items-center gap-3 px-5 py-3 rounded-xl"
            style={{ border: '1px solid rgba(255,255,255,0.06)', background: '#0c0d10' }}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M9 1.5L2.25 4.5V9C2.25 12.73 5.19 16.22 9 17.25C12.81 16.22 15.75 12.73 15.75 9V4.5L9 1.5Z" stroke="#22c55e" strokeWidth="1.2" strokeLinejoin="round"/>
              <path d="M6 9L8 11L12 7" stroke="#22c55e" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <p className="text-sm text-slate-400">
              <span className="font-semibold text-white">Guarantee:</span>{' '}
              0 production regressions from covered PRs — or your money back.
            </p>
          </div>
        </div>

        {/* Competitor comparison */}
        <div className={`mt-8 p-6 rounded-xl fade-up ${isVisible ? 'visible' : ''} delay-400`}
          style={{ border: '1px solid rgba(255,255,255,0.06)', background: '#0c0d10' }}
        >
          <p className="text-[10px] font-mono text-slate-600 mb-4 uppercase tracking-widest">
            Why teams choose Zeroflake over alternatives
          </p>
          <div className="grid sm:grid-cols-3 gap-4 text-sm">
            {[
              { label: 'vs. Checksum / Octomind', diff: 'Jira context → catches edge cases competitors miss' },
              { label: 'vs. GitHub Copilot tests', diff: 'Runs in CI, executes & commits. Not just suggestions.' },
              { label: 'vs. Manual QA engineers', diff: '24/7 coverage at 1/20th the cost. No headcount.' },
            ].map((item) => (
              <div key={item.label} className="flex flex-col gap-1.5">
                <span className="text-slate-600 text-xs font-mono">{item.label}</span>
                <span className="text-slate-400 text-sm">{item.diff}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
