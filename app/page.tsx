export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">

      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] text-[#58a6ff] text-xs font-semibold tracking-widest uppercase border border-[#30363d]">
          AI-Powered RPM Optimization
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Optimize Blog Content for{' '}
          <span className="text-[#58a6ff]">Maximum Ad Revenue</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Paste your blog URL or content and get an instant AI report on ad placement, content structure, and niche-specific monetization strategies that boost your RPM.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Optimizing — $10/mo
        </a>
        <p className="mt-4 text-xs text-[#6e7681]">Cancel anytime. No contracts.</p>

        {/* Feature highlights */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { title: 'Ad Placement Analysis', desc: 'Know exactly where to place ads for the highest viewability and CTR.' },
            { title: 'Content Length Scoring', desc: 'Find the ideal word count for your niche to maximize session RPM.' },
            { title: 'Topic Angle Suggestions', desc: 'Discover high-CPM angles and keywords your competitors are missing.' },
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <h3 className="text-[#58a6ff] font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-[#8b949e]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 text-center shadow-xl">
          <p className="text-xs uppercase tracking-widest text-[#58a6ff] font-semibold mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$10</p>
          <p className="text-[#6e7681] text-sm mb-6">/month · billed monthly</p>
          <ul className="text-sm text-[#c9d1d9] space-y-3 mb-8 text-left">
            {[
              'Unlimited blog analyses',
              'AI ad placement reports',
              'Niche RPM benchmarks',
              'Content length optimizer',
              'Topic angle suggestions',
              'Email delivery of reports',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-center"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: 'How does the analysis work?',
              a: 'You paste your blog URL or raw content. Our AI evaluates ad placement opportunities, content structure, and compares your niche against RPM benchmarks to generate a prioritized action report.',
            },
            {
              q: 'Which ad networks are supported?',
              a: 'Recommendations are network-agnostic and apply to Google AdSense, Mediavine, AdThrive, Ezoic, and most display ad networks.',
            },
            {
              q: 'Can I cancel anytime?',
              a: 'Yes. Your subscription is month-to-month with no long-term commitment. Cancel from your billing portal in seconds.',
            },
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <p className="font-semibold text-white mb-2">{item.q}</p>
              <p className="text-sm text-[#8b949e]">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#6e7681] pb-8">
        © {new Date().getFullYear()} Blog Monetization Optimizer. All rights reserved.
      </footer>
    </main>
  )
}
