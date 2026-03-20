/* ── Hero ─────────────────────────────────────────────────────── */

/* ── Aurora background ───────────────────────────────────────── */
function AuroraBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">

      {/* Noise texture — adds premium grain like Vercel/Linear */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.035]">
        <filter id="heroNoise">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch"/>
          <feColorMatrix type="saturate" values="0"/>
        </filter>
        <rect width="100%" height="100%" filter="url(#heroNoise)"/>
      </svg>

      {/* Orb A — large indigo, top-left */}
      <div style={{
        position: 'absolute',
        top: '-200px', left: '-150px',
        width: '700px', height: '700px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 65%)',
        filter: 'blur(40px)',
        animation: 'auroraA 18s ease-in-out infinite',
      }}/>

      {/* Orb B — purple, center-right */}
      <div style={{
        position: 'absolute',
        top: '50px', right: '-200px',
        width: '600px', height: '600px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(139,92,246,0.14) 0%, transparent 65%)',
        filter: 'blur(60px)',
        animation: 'auroraB 22s ease-in-out infinite',
      }}/>

      {/* Orb C — deep blue, bottom-center */}
      <div style={{
        position: 'absolute',
        bottom: '-100px', left: '35%',
        width: '400px', height: '400px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(59,130,246,0.09) 0%, transparent 65%)',
        filter: 'blur(60px)',
        animation: 'auroraC 26s ease-in-out infinite',
      }}/>

      {/* Subtle dot grid */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'radial-gradient(circle, rgba(129,140,248,0.18) 1px, transparent 1px)',
        backgroundSize: '36px 36px',
        maskImage: 'radial-gradient(ellipse 80% 100% at 50% 50%, black 30%, transparent 100%)',
        WebkitMaskImage: 'radial-gradient(ellipse 80% 100% at 50% 50%, black 30%, transparent 100%)',
        opacity: 0.45,
      }}/>
    </div>
  );
}

/* ── Loom Video ───────────────────────────────────────────────── */
function LoomVideo() {
  return (
    <div className="relative">
      <div
        className="absolute -inset-10 rounded-3xl pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, rgba(99,102,241,0.2) 0%, transparent 65%)' }}
      />
      <div
        className="relative rounded-2xl overflow-hidden"
        style={{
          border: '1px solid rgba(255,255,255,0.1)',
          boxShadow: '0 0 0 1px rgba(99,102,241,0.15), 0 32px 80px rgba(0,0,0,0.5)',
        }}
      >
        <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0 }}>
          <iframe
            src="https://www.loom.com/embed/47e97d37b1554ef792105a467beaf34d?hide_owner=true&hide_share=true&hide_title=true&hideEmbedTopBar=true"
            frameBorder="0"
            allowFullScreen
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
            title="Zeroflake demo"
          />
        </div>
      </div>
    </div>
  );
}

/* ── Hero export ─────────────────────────────────────────────── */
export default function Hero() {
  const handleScrollToHowItWorks = (e) => {
    e.preventDefault();
    const el = document.querySelector('#how-it-works');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleScrollToCTA = (e) => {
    e.preventDefault();
    const el = document.querySelector('#cta');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden pt-16 flex-1 flex flex-col justify-center">
      <AuroraBackground />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left — text */}
          <div className="flex flex-col gap-5">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black leading-[1.05] tracking-tight">
              <span className="text-white">Your team ships 10×.</span>
              <br />
              <span className="gradient-text">Your tests cover&nbsp;3.</span>
            </h1>

            <p className="text-lg sm:text-xl leading-relaxed max-w-xl">
              <span className="text-slate-400">
                Zeroflake lives in your CI/CD. It reads your Jira tickets, reviews PR diffs, and commits Playwright tests before anything hits main.{' '}
              </span>
              <span className="text-slate-100">
                Your team writes features. Zeroflake ensures they don't break.
              </span>
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-1">
              <a
                href="#cta"
                onClick={handleScrollToCTA}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-lg px-6 py-3 transition-colors text-sm"
              >
                Get early access →
              </a>
              <a
                href="#how-it-works"
                onClick={handleScrollToHowItWorks}
                className="text-slate-400 hover:text-white text-sm font-medium transition-colors flex items-center gap-1.5"
              >
                See how it works
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8h10M9 4l4 4-4 4"/>
                </svg>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              {['Ships in 5 min', 'SOC2 compliant', 'We never see your data'].map((item) => (
                <div key={item} className="flex items-center gap-1.5 text-xs text-slate-500">
                  <svg className="w-3.5 h-3.5 shrink-0" style={{ color: '#818cf8' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7"/>
                  </svg>
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Right — Loom video */}
          <div className="relative lg:pl-4">
            <LoomVideo />
          </div>
        </div>
      </div>
    </section>
  );
}
