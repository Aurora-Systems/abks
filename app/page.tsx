import Link from 'next/link'
import BookCard from '@/components/BookCard'
import { BOOKS, BUNDLES } from '@/lib/books'

export default function HomePage() {
  return (
    <div className="relative">
      {/* Grid background */}
      <div className="fixed inset-0 grid-bg pointer-events-none" />

      {/* Hero radial glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-radial-glow pointer-events-none opacity-60" />

      {/* ── HERO ── */}
      <section className="relative max-w-6xl mx-auto px-6 pt-24 pb-20 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 border border-aurora-blue/30 bg-aurora-blue/5 rounded-full px-4 py-1.5 mb-8 animate-fade-up">
          <span className="w-2 h-2 rounded-full bg-aurora-cyan animate-glow-pulse" />
          <span className="font-mono text-aurora-cyan text-xs tracking-widest uppercase">
            By Aurora Systems
          </span>
        </div>

        <h1 className="animate-fade-up animate-delay-100 font-display font-extrabold text-5xl md:text-7xl leading-[1.05] tracking-tight text-aurora-text mb-6">
          AI Knowledge,{' '}
          <span className="gradient-text text-glow">Simplified.</span>
        </h1>

        <p className="animate-fade-up animate-delay-200 font-body text-aurora-muted text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Practical guides on artificial intelligence — written for real people. 
          Whether you're 65 or 25, these books will change how you see the world.
        </p>

        <div className="animate-fade-up animate-delay-300 flex flex-wrap items-center justify-center gap-4">
          <Link href="#books" className="btn-primary px-8 py-3.5 rounded-xl text-aurora-bg">
            <span className="font-display font-semibold">Browse Books</span>
          </Link>
          <Link href="https://aurorasystems.co.zw" target="_blank" className="btn-outline px-8 py-3.5 rounded-xl text-sm">
            About Aurora Systems
          </Link>
        </div>

        {/* Stats row */}
        <div className="animate-fade-up animate-delay-400 mt-16 flex flex-wrap justify-center gap-8 md:gap-16">
          {[
            { label: 'Books Available', value: '2' },
            { label: 'USD per book', value: '$10' },
            { label: 'AI Consultation', value: 'Free' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display font-bold text-3xl gradient-text">{stat.value}</div>
              <div className="font-body text-aurora-muted text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── BOOKS GRID ── */}
      <section id="books" className="relative max-w-6xl mx-auto px-6 pb-24">
        <div className="text-center mb-14">
          <p className="font-mono text-aurora-blue text-xs tracking-widest uppercase mb-3">Our Library</p>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-aurora-text">
            Choose Your Guide
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto mb-8">
          {BOOKS.map((book, i) => (
            <BookCard key={book.slug} book={book} index={i} />
          ))}
        </div>

        {/* Bundle card — spans full width of the grid */}
        <div className="max-w-3xl mx-auto">
          {BUNDLES.map((bundle) => (
            <div key={bundle.slug} className="animate-fade-up animate-delay-500 bg-[#1B2D6E] rounded-2xl p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-6">
              <div className="flex-1">
                <div className="inline-flex items-center gap-1.5 bg-white/15 text-white text-xs font-display font-bold px-3 py-1 rounded-full mb-3">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6z" />
                  </svg>
                  {bundle.savingsDisplay} — Bundle Deal
                </div>
                <h3 className="font-display font-bold text-white text-xl md:text-2xl mb-1">{bundle.title}</h3>
                <p className="font-body text-white/70 text-sm leading-relaxed">{bundle.description}</p>
              </div>
              <div className="flex items-center gap-4 md:flex-col md:items-end md:gap-2 flex-shrink-0">
                <div className="flex items-baseline gap-2">
                  <span className="font-display font-extrabold text-white text-3xl">{bundle.priceDisplay}</span>
                  <span className="font-body text-white/50 text-sm line-through">{bundle.originalPriceDisplay}</span>
                </div>
                <Link
                  href={`/bundles/${bundle.slug}`}
                  className="inline-block bg-white text-[#1B2D6E] font-display font-bold text-sm px-6 py-3 rounded-xl hover:bg-white/90 transition-colors whitespace-nowrap"
                >
                  Get Both Books →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── BUNDLE (full detail) ── */}
      <section className="relative max-w-6xl mx-auto px-6 pb-16">
        {BUNDLES.map((bundle) => (
          <div key={bundle.slug} className="relative rounded-2xl overflow-hidden border border-aurora-blue/30 bg-gradient-to-br from-aurora-blue/8 to-aurora-cyan/5 p-8 md:p-12">
            {/* Savings badge */}
            <div className="inline-flex items-center gap-2 bg-aurora-blue text-white text-xs font-display font-bold px-3 py-1 rounded-full mb-6">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6z" />
              </svg>
              {bundle.savingsDisplay}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="font-display font-extrabold text-3xl md:text-4xl text-aurora-text leading-tight mb-3">
                  {bundle.title}
                </h2>
                <p className="font-body text-aurora-muted text-base mb-6 leading-relaxed">
                  {bundle.description}
                </p>
                <ul className="space-y-2 mb-8">
                  {bundle.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <svg className="w-4 h-4 text-aurora-blue mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      <span className="font-body text-aurora-muted text-sm">{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-2xl border border-aurora-border p-6 shadow-sm">
                <div className="flex items-baseline gap-3 mb-1">
                  <span className="font-display font-extrabold text-5xl gradient-text">{bundle.priceDisplay}</span>
                  <span className="font-body text-aurora-muted text-sm line-through">{bundle.originalPriceDisplay}</span>
                </div>
                <p className="font-body text-aurora-muted text-xs mb-6">both books, one payment</p>
                <Link
                  href={`/bundles/${bundle.slug}`}
                  className="btn-primary block text-center text-white font-display font-semibold text-sm py-4 px-6 rounded-xl mb-3"
                >
                  <span>Get Both Books — {bundle.priceDisplay}</span>
                </Link>
                <p className="text-center font-body text-aurora-muted text-xs">
                  Secure checkout · Instant download · Receipt by email
                </p>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* ── CONSULTATION BANNER ── */}
      <section className="relative max-w-6xl mx-auto px-6 pb-24">
        <div className="rounded-2xl bg-[#1B2D6E] p-10 md:p-14 text-center">
          <div className="w-14 h-14 mx-auto mb-6 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center">
            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
            </svg>
          </div>
          <p className="font-mono text-white/60 text-xs tracking-widest uppercase mb-3">Included With Every Purchase</p>
          <h3 className="font-display font-bold text-2xl md:text-3xl text-white mb-4">
            Free 1-on-1 AI Consultation
          </h3>
          <p className="font-body text-white/70 text-base md:text-lg max-w-xl mx-auto mb-8 leading-relaxed">
            Every book purchase comes with a complimentary session with an Aurora Systems AI specialist —
            personalised to your goals, your industry, or your life.
          </p>
          <Link href="https://aurorasystems.co.zw/contact_us" target="_blank" className="inline-block border border-white/40 text-white font-display font-semibold px-8 py-3.5 rounded-xl text-sm hover:bg-white/10 transition-colors">
            Learn More About Aurora Systems →
          </Link>
        </div>
      </section>

      {/* ── WHY AURORA ── */}
      <section className="relative max-w-6xl mx-auto px-6 pb-24">
        <div className="text-center mb-14">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-aurora-text">
            Why Aurora Systems?
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
              ),
              title: 'Expert Authors',
              desc: 'Written by Aurora Systems AI specialists with real-world experience building and deploying AI systems.',
            },
            {
              icon: (
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
              ),
              title: 'Plain-English Writing',
              desc: 'Zero jargon. These books were written to be understood by anyone, not just tech professionals.',
            },
            {
              icon: (
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
              ),
              title: 'Instant + Secure',
              desc: 'Buy once, download immediately. Secure Stripe checkout. Your PDF delivered right to your inbox.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-aurora-card border border-aurora-border rounded-2xl p-7 hover:border-aurora-blue/30 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-aurora-blue/10 border border-aurora-blue/20 flex items-center justify-center mb-5">
                <svg className="w-6 h-6 text-aurora-blue" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  {item.icon}
                </svg>
              </div>
              <h3 className="font-display font-bold text-aurora-text text-lg mb-2">{item.title}</h3>
              <p className="font-body text-aurora-muted text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
