export default function Home() {
  const faqs = [
    {
      q: 'What types of files can I upload?',
      a: 'You can upload PDF, DOCX, and plain text files. Each submission is checked against web sources, your previous submissions database, and AI-generated text patterns.'
    },
    {
      q: 'How accurate is the AI detection?',
      a: 'Our scoring engine combines web scraping similarity checks with statistical language model pattern analysis, giving you a reliable originality score without false positives.'
    },
    {
      q: 'Can I cancel my subscription anytime?',
      a: 'Yes. You can cancel at any time from your billing portal. Your access continues until the end of the current billing period.'
    }
  ]

  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          For Independent Teachers &amp; Small Schools
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Score Assignment Originality<br />
          <span className="text-[#58a6ff]">Without Enterprise Pricing</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Upload student submissions and instantly get originality scores checked against live web content, your past submissions, and AI-generated text patterns.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-base px-8 py-3 rounded-lg transition-colors"
        >
          Start for $8/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-4">No contracts. Cancel anytime.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-20">
        {[
          { icon: '🔍', title: 'Web Comparison', desc: 'Checks submissions against billions of indexed web pages in real time.' },
          { icon: '📂', title: 'Submission History', desc: 'Detects copy-paste between your own students across all past uploads.' },
          { icon: '🤖', title: 'AI Pattern Detection', desc: 'Flags text that matches statistical signatures of AI-generated content.' }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">{f.icon}</div>
            <h3 className="text-white font-semibold mb-1">{f.title}</h3>
            <p className="text-[#8b949e] text-sm">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple, Flat Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-3">Monthly Plan</p>
          <div className="text-5xl font-bold text-white mb-1">$8</div>
          <p className="text-[#8b949e] text-sm mb-6">per month, billed monthly</p>
          <ul className="text-left space-y-2 mb-8">
            {[
              'Unlimited submission uploads',
              'Web + AI + history checks',
              'Detailed originality reports',
              'Export results as PDF',
              'Email support'
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <h3 className="text-white font-semibold mb-2">{faq.q}</h3>
              <p className="text-[#8b949e] text-sm">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs border-t border-[#30363d] pt-8">
        &copy; {new Date().getFullYear()} PlagiarismScore. Built for educators.
      </footer>
    </main>
  )
}
