const STATS = [
  { number: '3×', label: 'more PRs per week since AI coding tools. QA throughput: still flat.' },
  { number: '16%', label: 'of all CI tests are flaky — one bad actor poisons the entire suite' },
  { number: '40%', label: 'of QA time spent maintaining old tests, not writing new coverage' },
  { number: '10×', label: 'more expensive to fix a production bug than catching it in CI' },
];

export default function StatsTicker() {
  return (
    <div className="border-t border-white/5 mt-auto" style={{ background: 'rgba(12,13,16,0.4)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {STATS.map((stat) => (
            <div key={stat.number} className="flex flex-col gap-1">
              <div className="text-2xl sm:text-3xl font-black tracking-tight gradient-text">
                {stat.number}
              </div>
              <div className="text-xs text-slate-500 leading-snug">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
