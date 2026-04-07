import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getBundleBySlug, getBookBySlug, BUNDLES } from '@/lib/books'
import BuyButton from '@/app/books/[slug]/BuyButton'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  return BUNDLES.map((b) => ({ slug: b.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const bundle = getBundleBySlug(params.slug)
  if (!bundle) return {}
  return {
    title: bundle.title,
    description: bundle.description,
  }
}

export default function BundlePage({ params }: Props) {
  const bundle = getBundleBySlug(params.slug)
  if (!bundle) notFound()

  const books = bundle.bookSlugs.map((s) => getBookBySlug(s)!)

  return (
    <div className="relative min-h-screen">
      <div className="fixed inset-0 grid-bg pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 py-16">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 mb-12 text-sm font-body text-aurora-muted">
          <Link href="/" className="hover:text-aurora-text transition-colors">Home</Link>
          <span>/</span>
          <span className="text-aurora-text">Bundle</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left — included books */}
          <div className="animate-fade-up flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 bg-aurora-blue text-white text-xs font-display font-bold px-3 py-1 rounded-full w-fit">
              {bundle.savingsDisplay}
            </div>
            <h1 className="font-display font-extrabold text-4xl md:text-5xl text-aurora-text leading-tight tracking-tight">
              {bundle.title}
            </h1>
            <p className="font-body text-aurora-muted text-lg leading-relaxed">
              {bundle.description}
            </p>

            <p className="font-display font-semibold text-aurora-text text-sm uppercase tracking-widest">
              What's Included
            </p>

            {books.map((book) => (
              <div key={book.slug} className="bg-aurora-card border border-aurora-border rounded-2xl p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-aurora-blue/10 border border-aurora-blue/20 flex-shrink-0 flex items-center justify-center">
                  <svg className="w-5 h-5 text-aurora-blue" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                  </svg>
                </div>
                <div>
                  <p className="font-display font-bold text-aurora-text text-base leading-tight mb-1">{book.title}</p>
                  <p className="font-body text-aurora-muted text-sm leading-snug">{book.subtitle}</p>
                  <Link href={`/books/${book.slug}`} className="font-body text-aurora-blue text-xs mt-2 inline-block hover:underline">
                    View details →
                  </Link>
                </div>
              </div>
            ))}

            {/* Highlights */}
            <div>
              <p className="font-display font-semibold text-aurora-text text-sm uppercase tracking-widest mb-4">
                What You Get
              </p>
              <ul className="grid grid-cols-1 gap-3">
                {bundle.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3">
                    <div className="mt-0.5 w-5 h-5 rounded flex-shrink-0 bg-aurora-blue/10 border border-aurora-blue/20 flex items-center justify-center">
                      <svg className="w-3 h-3 text-aurora-blue" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                    </div>
                    <span className="font-body text-aurora-muted text-sm leading-relaxed">{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right — price + CTA */}
          <div className="animate-fade-up animate-delay-200 flex flex-col gap-8">
            <div className="bg-aurora-card border border-aurora-border rounded-2xl p-6">
              <div className="flex items-baseline gap-3 mb-1">
                <span className="font-display font-extrabold text-5xl gradient-text">{bundle.priceDisplay}</span>
                <span className="font-body text-aurora-muted text-sm line-through">{bundle.originalPriceDisplay}</span>
              </div>
              <p className="font-body text-aurora-muted text-xs mb-1">one-time payment · both books</p>
              <p className="font-body text-aurora-blue text-xs font-semibold mb-6">{bundle.savingsDisplay} vs buying separately</p>

              <BuyButton bundleSlug={bundle.slug} label={`Get Both Books — ${bundle.priceDisplay}`} />

              <div className="mt-4 flex items-center justify-center gap-6 text-xs text-aurora-muted">
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                  </svg>
                  Secure Stripe checkout
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                  </svg>
                  Instant download
                </span>
              </div>
            </div>

            {/* Consultation offer */}
            <div className="bg-aurora-blue/5 border border-aurora-blue/20 rounded-2xl p-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-aurora-blue/10 border border-aurora-blue/20 flex-shrink-0 flex items-center justify-center text-xl">
                  🎁
                </div>
                <div>
                  <p className="font-display font-semibold text-aurora-text text-sm mb-1">
                    Free 1-on-1 AI Consultation
                  </p>
                  <p className="font-body text-aurora-muted text-sm leading-relaxed">
                    {bundle.consultationOffer}
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
