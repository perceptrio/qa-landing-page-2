import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const AVATARS = [
  { src: 'https://i.pravatar.cc/64?img=11' },
  { src: 'https://randomuser.me/api/portraits/men/32.jpg' },
  { initials: 'TL', bg: '#059669' },
];

export default function CTASection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const { ref, isVisible } = useScrollAnimation(0.1);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section
      id="cta"
      className="py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      {/* ── Animated cloud background ─────────────────────── */}

      {/* Layer 1 — primary breathing bloom */}
      <div
        className="absolute inset-0 pointer-events-none cta-cloud-1"
        style={{
          background: 'radial-gradient(ellipse 65% 55% at 50% 50%, rgba(255,255,255,0.13) 0%, rgba(210,215,255,0.06) 45%, transparent 70%)',
        }}
      />
      {/* Layer 2 — drifting accent, offset center */}
      <div
        className="absolute inset-0 pointer-events-none cta-cloud-2"
        style={{
          background: 'radial-gradient(ellipse 48% 42% at 44% 58%, rgba(255,255,255,0.11) 0%, rgba(200,210,255,0.05) 40%, transparent 65%)',
        }}
      />
      {/* Layer 3 — counter-drift */}
      <div
        className="absolute inset-0 pointer-events-none cta-cloud-3"
        style={{
          background: 'radial-gradient(ellipse 40% 48% at 56% 42%, rgba(235,228,255,0.09) 0%, rgba(215,210,255,0.04) 42%, transparent 65%)',
        }}
      />
      {/* Layer 4 — wide diffuse halo */}
      <div
        className="absolute inset-0 pointer-events-none cta-cloud-4"
        style={{
          background: 'radial-gradient(ellipse 80% 70% at 50% 50%, rgba(255,255,255,0.05) 0%, transparent 60%)',
        }}
      />

      <div className="max-w-2xl mx-auto text-center relative" ref={ref}>
        <div className={`fade-up ${isVisible ? 'visible' : ''}`}>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight mb-5">
            Ship code. Not test debt.
          </h2>
          <p className="text-slate-400 text-lg mb-10 leading-relaxed">
            Join 200+ engineering teams on the early access list. We&rsquo;re
            onboarding in batches of 20.
          </p>
        </div>

        {/* Form */}
        <div className={`fade-up delay-200 ${isVisible ? 'visible' : ''}`}>
          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <div className="flex-1">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full px-4 py-3 rounded-lg text-sm font-mono text-slate-300 placeholder-slate-600 outline-none transition-all"
                  style={{
                    background: '#0c0d10',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                  onFocus={(e) => {
                    e.target.style.border = '1px solid rgba(99,102,241,0.5)';
                    e.target.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.08)';
                  }}
                  onBlur={(e) => {
                    e.target.style.border = '1px solid rgba(255,255,255,0.08)';
                    e.target.style.boxShadow = 'none';
                  }}
                />
                {error && (
                  <p className="text-red-400 text-xs mt-1.5 text-left font-mono">{error}</p>
                )}
              </div>
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-lg px-6 py-3 text-sm transition-colors whitespace-nowrap"
              >
                Request access →
              </button>
            </form>
          ) : (
            <div
              className="flex items-center justify-center gap-3 py-4 px-6 rounded-lg max-w-md mx-auto"
              style={{
                background: 'rgba(34,197,94,0.08)',
                border: '1px solid rgba(34,197,94,0.2)',
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span className="text-green-400 text-sm font-mono">
                You&apos;re on the list. We&apos;ll be in touch.
              </span>
            </div>
          )}
        </div>

        {/* Social proof */}
        <div className={`flex items-center justify-center gap-3 mt-8 fade-up delay-300 ${isVisible ? 'visible' : ''}`}>
          <div className="flex -space-x-2">
            {AVATARS.map((avatar, index) =>
              avatar.src ? (
                <img
                  key={index}
                  src={avatar.src}
                  alt="team member"
                  className="w-8 h-8 rounded-full border-2 border-[#08080a] object-cover"
                />
              ) : (
                <div
                  key={index}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[10px] font-bold border-2 border-[#08080a]"
                  style={{ background: avatar.bg }}
                >
                  {avatar.initials}
                </div>
              )
            )}
          </div>
          <p className="text-slate-500 text-sm">
            Backed by teams at{' '}
            <span className="text-slate-400">PostHog</span>,{' '}
            <span className="text-slate-400">Retool</span>,{' '}
            <span className="text-slate-400">Linear</span>
          </p>
        </div>
      </div>
    </section>
  );
}
