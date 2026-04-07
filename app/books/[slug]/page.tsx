import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { getBookBySlug, BOOKS } from '@/lib/books'
import BuyButton from './BuyButton'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  return BOOKS.map((b) => ({ slug: b.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const book = getBookBySlug(params.slug)
  if (!book) return {}
  return {
    title: book.title,
    description: book.description,
  }
}

export default function BookPage({ params }: Props) {
  const book = getBookBySlug(params.slug)
  if (!book) notFound()

  return (
    <div className="relative min-h-screen">
      {/* Background */}
      <div className="fixed inset-0 grid-bg pointer-events-none" />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-radial-glow pointer-events-none opacity-50" />

      <div className="relative max-w-6xl mx-auto px-6 py-16">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 mb-12 text-sm font-body text-aurora-muted">
          <Link href="/" className="hover:text-aurora-text transition-colors">Home</Link>
          <span>/</span>
          <Link href="/#books" className="hover:text-aurora-text transition-colors">Books</Link>
          <span>/</span>
          <span className="text-aurora-text truncate max-w-[200px]">{book.title}</span>
        </nav>

        {/* Main layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left — Cover mockup */}
          <div className="animate-fade-up">
            <div className="relative aspect-[3/4] max-w-md mx-auto lg:mx-0 rounded-2xl overflow-hidden border border-aurora-border glow-blue">
              <Image
                src={book.cover}
                alt={`${book.title} cover`}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>

            {/* Format badges */}
            <div className="flex items-center justify-center lg:justify-start gap-3 mt-6">
              {['PDF', 'Instant Download', 'Lifetime Access'].map((badge) => (
                <span key={badge} className="font-mono text-[10px] text-aurora-muted bg-aurora-card border border-aurora-border rounded px-2 py-1 uppercase tracking-wider">
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Right — Book details */}
          <div className="animate-fade-up animate-delay-200 flex flex-col gap-8">
            {/* Title block */}
            <div>
              <div className="inline-flex items-center gap-2 border border-aurora-blue/30 bg-aurora-blue/5 rounded-full px-3 py-1 mb-4">
                <span className="font-mono text-aurora-cyan text-[10px] tracking-widest uppercase">
                  {book.audience}
                </span>
              </div>
              <h1 className="font-display font-extrabold text-4xl md:text-5xl text-aurora-text leading-tight tracking-tight mb-3">
                {book.title}
              </h1>
              <p className="font-body text-aurora-blue text-lg leading-snug">
                {book.subtitle}
              </p>
            </div>

            {/* Description */}
            <p className="font-body text-aurora-muted text-base leading-relaxed border-l-2 border-aurora-blue/30 pl-5">
              {book.longDescription}
            </p>

            {/* What you'll get */}
            <div>
              <p className="font-display font-semibold text-aurora-text text-sm uppercase tracking-widest mb-4">
                What's Inside
              </p>
              <ul className="grid grid-cols-1 gap-3">
                {book.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3">
                    <div className="mt-0.5 w-5 h-5 rounded flex-shrink-0 bg-aurora-blue/10 border border-aurora-blue/20 flex items-center justify-center">
                      <svg className="w-3 h-3 text-aurora-cyan" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                    </div>
                    <span className="font-body text-aurora-muted text-sm leading-relaxed">{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Price + CTA */}
            <div className="bg-aurora-card border border-aurora-border rounded-2xl p-6">
              <div className="flex items-baseline gap-3 mb-1">
                <span className="font-display font-extrabold text-5xl gradient-text">{book.priceDisplay}</span>
                <span className="font-body text-aurora-muted text-sm">one-time payment</span>
              </div>
              <p className="font-body text-aurora-muted text-xs mb-6">
                Includes PDF download + free AI consultation offer
              </p>

              <BuyButton bookSlug={book.slug} />

              <div className="mt-4 flex items-center justify-center gap-6 text-xs text-aurora-muted">
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5 text-aurora-muted" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                  </svg>
                  Secure Stripe checkout
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5 text-aurora-muted" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                  </svg>
                  Instant download
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5 text-aurora-muted" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 9v.906a2.25 2.25 0 01-1.183 1.981l-6.478 3.488M2.25 9v.906a2.25 2.25 0 001.183 1.981l6.478 3.488m8.839 2.51l-4.66-2.51m0 0l-1.023-.55a2.25 2.25 0 00-2.134 0l-1.022.55m0 0l-4.661 2.51m16.5 1.615a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V8.844a2.25 2.25 0 011.183-1.981l7.5-4.039a2.25 2.25 0 012.134 0l7.5 4.039a2.25 2.25 0 011.183 1.98V19.5z" />
                  </svg>
                  Receipt by email
                </span>
              </div>
            </div>

            {/* Consultation offer */}
            <div className="bg-gradient-to-br from-aurora-blue/5 to-aurora-cyan/5 border border-aurora-blue/20 rounded-2xl p-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-aurora-cyan/10 border border-aurora-cyan/20 flex-shrink-0 flex items-center justify-center">
                  <span className="text-aurora-cyan text-lg">🎁</span>
                </div>
                <div>
                  <p className="font-display font-semibold text-aurora-text text-sm mb-1">
                    Free 1-on-1 AI Consultation
                  </p>
                  <p className="font-body text-aurora-muted text-sm leading-relaxed">
                    {book.consultationOffer}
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
