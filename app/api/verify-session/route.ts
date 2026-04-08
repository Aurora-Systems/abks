import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { createDownloadToken } from '@/lib/tokens'
import { getBookBySlug, getBundleBySlug } from '@/lib/books'
import { sendPurchaseReceiptEmail, sendBundleReceiptEmail } from '@/lib/email'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const sessionId = searchParams.get('session_id')

  if (!sessionId) {
    return NextResponse.json({ error: 'Missing session_id' }, { status: 400 })
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId)

    if (session.payment_status !== 'paid') {
      return NextResponse.json({ error: 'Payment not completed' }, { status: 402 })
    }

    const email = session.customer_details?.email
    if (!email) {
      return NextResponse.json({ error: 'Missing customer email' }, { status: 400 })
    }

    const { bookSlug, bundleSlug } = session.metadata ?? {}

    // ── Bundle ────────────────────────────────────────────────────────────
    if (bundleSlug) {
      const bundle = getBundleBySlug(bundleSlug)
      if (!bundle) {
        return NextResponse.json({ error: 'Bundle not found' }, { status: 404 })
      }

      const downloads = await Promise.all(
        bundle.bookSlugs.map(async (slug) => {
          const book = getBookBySlug(slug)!
          const downloadToken = await createDownloadToken({ bookSlug: slug, sessionId, email })
          return {
            book: {
              title: book.title,
              subtitle: book.subtitle,
              slug: book.slug,
              priceDisplay: book.priceDisplay,
            },
            downloadToken,
          }
        })
      )

      if (!session.metadata?.emailSent) {
        await stripe.checkout.sessions.update(sessionId, {
          metadata: { ...session.metadata, emailSent: 'true' },
        })
        sendBundleReceiptEmail({
          email,
          bundle,
          sessionId,
          customerName: session.customer_details?.name ?? undefined,
        }).catch((err) => console.error('[verify-session] Failed to send bundle email:', err))
      }

      return NextResponse.json({
        isBundle: true,
        bundleTitle: bundle.title,
        priceDisplay: bundle.priceDisplay,
        consultationOffer: bundle.consultationOffer,
        downloads,
        email,
        customerName: session.customer_details?.name ?? null,
      })
    }

    // ── Single book ───────────────────────────────────────────────────────
    if (!bookSlug) {
      return NextResponse.json({ error: 'Missing session metadata' }, { status: 400 })
    }

    const book = getBookBySlug(bookSlug)
    if (!book) {
      return NextResponse.json({ error: 'Book not found' }, { status: 404 })
    }

    const downloadToken = await createDownloadToken({ bookSlug, sessionId, email })

    if (!session.metadata?.emailSent) {
      await stripe.checkout.sessions.update(sessionId, {
        metadata: { ...session.metadata, emailSent: 'true' },
      })
      sendPurchaseReceiptEmail({
        email,
        bookSlug,
        sessionId,
        customerName: session.customer_details?.name ?? undefined,
      }).catch((err) => console.error('[verify-session] Failed to send email:', err))
    }

    return NextResponse.json({
      isBundle: false,
      bundleTitle: null,
      priceDisplay: book.priceDisplay,
      consultationOffer: book.consultationOffer,
      downloads: [
        {
          book: {
            title: book.title,
            subtitle: book.subtitle,
            slug: book.slug,
            priceDisplay: book.priceDisplay,
          },
          downloadToken,
        },
      ],
      email,
      customerName: session.customer_details?.name ?? null,
    })
  } catch (err: unknown) {
    console.error('[verify-session] Error:', err)
    const message = err instanceof Error ? err.message : 'Internal error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
