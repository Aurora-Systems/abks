'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'

interface DownloadItem {
  book: {
    title: string
    subtitle: string
    slug: string
    priceDisplay: string
  }
  downloadToken: string
}

interface SessionData {
  isBundle: boolean
  bundleTitle: string | null
  priceDisplay: string
  consultationOffer: string
  downloads: DownloadItem[]
  email: string
  customerName: string | null
}

type State =
  | { status: 'loading' }
  | { status: 'success'; data: SessionData }
  | { status: 'error'; message: string }

export default function SuccessContent() {
  const searchParams = useSearchParams()
  const sessionId = searchParams.get('session_id')
  const [state, setState] = useState<State>({ status: 'loading' })
  const [downloading, setDownloading] = useState<string | null>(null)

  useEffect(() => {
    if (!sessionId) {
      setState({ status: 'error', message: 'No session ID found. Please check your email for your download link.' })
      return
    }

    fetch(`/api/verify-session?session_id=${sessionId}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.error) {
          setState({ status: 'error', message: data.error })
        } else {
          setState({ status: 'success', data })
        }
      })
      .catch(() => {
        setState({ status: 'error', message: 'Failed to verify purchase. Please check your email or contact support.' })
      })
  }, [sessionId])

  const handleDownload = (token: string, slug: string) => {
    setDownloading(slug)
    const a = document.createElement('a')
    a.href = `/api/download?token=${encodeURIComponent(token)}`
    a.click()
    setTimeout(() => setDownloading(null), 2000)
  }

  // ── Loading ──
  if (state.status === 'loading') {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-2 border-aurora-blue border-t-transparent animate-spin" />
          <p className="font-body text-aurora-muted text-sm animate-pulse">Verifying your purchase...</p>
        </div>
      </div>
    )
  }

  // ── Error ──
  if (state.status === 'error') {
    return (
      <div className="relative min-h-[70vh] flex items-center justify-center px-6">
        <div className="fixed inset-0 grid-bg pointer-events-none" />
        <div className="relative max-w-md w-full text-center">
          <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-red-50 border border-red-200 flex items-center justify-center">
            <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
            </svg>
          </div>
          <h1 className="font-display font-bold text-2xl text-aurora-text mb-3">Something went wrong</h1>
          <p className="font-body text-aurora-muted text-sm mb-8 leading-relaxed">{state.message}</p>
          <a href="mailto:support@aurorasystems.co.zw" className="btn-outline inline-block px-6 py-3 rounded-xl text-sm">
            Contact Support
          </a>
        </div>
      </div>
    )
  }

  // ── Success ──
  const { data } = state
  const firstName = data.customerName?.split(' ')[0] ?? 'there'
  const consultationUrl = `https://aurorasystems.co.zw/contact_us?ref=book-purchase`

  return (
    <div className="relative">
      <div className="fixed inset-0 grid-bg pointer-events-none" />

      <div className="relative max-w-2xl mx-auto px-6 py-20 text-center">

        {/* Success icon */}
        <div className="animate-fade-up w-20 h-20 mx-auto mb-8 rounded-2xl bg-aurora-blue/10 border border-aurora-blue/20 glow-blue flex items-center justify-center">
          <svg className="w-10 h-10 text-aurora-blue" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>

        <h1 className="animate-fade-up animate-delay-100 font-display font-extrabold text-4xl md:text-5xl text-aurora-text leading-tight tracking-tight mb-3">
          You're all set, {firstName}!
        </h1>
        <p className="animate-fade-up animate-delay-200 font-body text-aurora-muted text-lg mb-2">
          Thank you for your purchase.
        </p>
        <p className="animate-fade-up animate-delay-200 font-body text-aurora-muted text-sm mb-10">
          A receipt and download {data.downloads.length > 1 ? 'links have' : 'link has'} been sent to{' '}
          <span className="text-aurora-text font-medium">{data.email}</span>
        </p>

        {/* Download cards */}
        <div className="animate-fade-up animate-delay-300 flex flex-col gap-4 mb-6">
          {data.downloads.map((item) => (
            <div key={item.book.slug} className="bg-aurora-card border border-aurora-border rounded-2xl p-6 text-left">
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <p className="font-mono text-aurora-cyan text-[10px] tracking-widest uppercase mb-1">
                    {data.isBundle ? 'Included in your bundle' : 'Your Book'}
                  </p>
                  <h2 className="font-display font-bold text-aurora-text text-lg leading-tight mb-0.5">
                    {item.book.title}
                  </h2>
                  <p className="font-body text-aurora-muted text-sm">{item.book.subtitle}</p>
                </div>
                {!data.isBundle && (
                  <span className="flex-shrink-0 font-display font-bold text-aurora-blue text-lg">{data.priceDisplay}</span>
                )}
              </div>

              <button
                onClick={() => handleDownload(item.downloadToken, item.book.slug)}
                disabled={downloading === item.book.slug}
                className="btn-primary w-full py-3.5 rounded-xl text-white disabled:opacity-70"
              >
                <span className="flex items-center justify-center gap-2 font-display font-semibold text-sm">
                  {downloading === item.book.slug ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
                      </svg>
                      Starting download...
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                      </svg>
                      Download PDF
                    </>
                  )}
                </span>
              </button>
            </div>
          ))}
        </div>

        <p className="font-body text-aurora-muted text-xs mb-8">
          Links expire in 48 hours — also sent to your email
        </p>

        {/* Consultation CTA */}
        <div className="animate-fade-up animate-delay-400 bg-aurora-blue/5 border border-aurora-blue/20 rounded-2xl p-6 mb-8 text-left">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-aurora-blue/10 border border-aurora-blue/20 flex-shrink-0 flex items-center justify-center text-xl">
              🎁
            </div>
            <div className="flex-1">
              <p className="font-mono text-aurora-cyan text-[10px] tracking-widest uppercase mb-1">Your Free Offer</p>
              <h3 className="font-display font-bold text-aurora-text text-lg mb-1">
                1-on-1 AI Consultation
              </h3>
              <p className="font-body text-aurora-muted text-sm leading-relaxed mb-4">
                {data.consultationOffer}
              </p>
              <a
                href={consultationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline inline-block px-5 py-2.5 rounded-xl text-sm"
              >
                Book Your Free Session →
              </a>
            </div>
          </div>
        </div>

        <div className="animate-fade-up animate-delay-500">
          <Link href="/" className="font-body text-aurora-muted hover:text-aurora-text text-sm transition-colors hover-underline">
            ← Back to the bookstore
          </Link>
        </div>
      </div>
    </div>
  )
}
