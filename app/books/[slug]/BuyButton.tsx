'use client'

import { useState, useCallback, useRef } from 'react'
import { loadStripe } from '@stripe/stripe-js'
import { EmbeddedCheckout, EmbeddedCheckoutProvider } from '@stripe/react-stripe-js'

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

interface Props {
  bookSlug?: string
  bundleSlug?: string
  label?: string
}

type Step = 'idle' | 'email' | 'checkout'

export default function BuyButton({ bookSlug, bundleSlug, label }: Props) {
  const [step, setStep] = useState<Step>('idle')
  const [email, setEmail] = useState('')
  const [emailError, setEmailError] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const emailRef = useRef<HTMLInputElement>(null)

  const fetchClientSecret = useCallback(async () => {
    const body = bundleSlug ? { bundleSlug, email } : { bookSlug, email }
    const res = await fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })

    if (!res.ok) {
      const data = await res.json()
      throw new Error(data.error ?? 'Failed to create checkout session')
    }

    const { clientSecret } = await res.json()
    return clientSecret
  }, [bookSlug, bundleSlug, email])

  const handleBuy = () => {
    setError(null)
    setEmailError(null)
    setStep('email')
    setTimeout(() => emailRef.current?.focus(), 50)
  }

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = email.trim()
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError('Please enter a valid email address.')
      return
    }
    setEmailError(null)
    setStep('checkout')
  }

  const handleClose = () => {
    setStep('idle')
    setEmail('')
    setEmailError(null)
    setError(null)
  }

  return (
    <div className="w-full">
      <button
        onClick={handleBuy}
        className="btn-primary w-full py-4 rounded-xl text-white"
      >
        <span className="flex items-center justify-center gap-2 font-display font-semibold text-base">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
          </svg>
          {label ?? 'Buy Now'}
        </span>
      </button>

      {error && (
        <p className="mt-3 text-xs text-red-500 text-center font-body">{error}</p>
      )}

      {(step === 'email' || step === 'checkout') && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-white/30 backdrop-blur-md p-4"
          onClick={(e) => { if (e.target === e.currentTarget) handleClose() }}
        >
          <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-xl">
            <button
              onClick={handleClose}
              className="absolute right-3 top-3 z-10 rounded-full bg-gray-100 p-1.5 text-gray-500 hover:bg-gray-200"
              aria-label="Close checkout"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {step === 'email' && (
              <form onSubmit={handleEmailSubmit} className="p-8">
                <h2 className="font-display font-bold text-xl text-aurora-text mb-1">
                  Where should we send your receipt?
                </h2>
                <p className="font-body text-sm text-aurora-muted mb-6">
                  Your download link will be emailed here right after payment.
                </p>

                <label className="block font-body text-sm font-medium text-aurora-text mb-1.5">
                  Email address
                </label>
                <input
                  ref={emailRef}
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full border border-aurora-border rounded-xl px-4 py-3 text-sm font-body text-aurora-text placeholder-aurora-muted focus:outline-none focus:ring-2 focus:ring-aurora-blue/40 mb-1.5"
                />
                {emailError && (
                  <p className="text-xs text-red-500 mb-4">{emailError}</p>
                )}

                <button
                  type="submit"
                  className="btn-primary w-full py-3 rounded-xl text-white font-display font-semibold text-sm mt-4"
                >
                  Continue to Payment
                </button>
              </form>
            )}

            {step === 'checkout' && (
              <EmbeddedCheckoutProvider
                stripe={stripePromise}
                options={{ fetchClientSecret }}
              >
                <EmbeddedCheckout />
              </EmbeddedCheckoutProvider>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
