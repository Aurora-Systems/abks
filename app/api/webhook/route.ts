import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { sendPurchaseReceiptEmail, sendBundleReceiptEmail } from '@/lib/email'
import { getBundleBySlug } from '@/lib/books'
import Stripe from 'stripe'

// Disable body parsing — Stripe needs the raw body for signature verification
export const config = {
  api: {
    bodyParser: false,
  },
}

export async function POST(req: NextRequest) {
  const body = await req.text()
  const sig = req.headers.get('stripe-signature')

  if (!sig) {
    return NextResponse.json({ error: 'Missing stripe-signature header' }, { status: 400 })
  }

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Webhook signature verification failed'
    console.error('[webhook] Signature error:', message)
    return NextResponse.json({ error: message }, { status: 400 })
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session

    const customerEmail = session.customer_details?.email
    const customerName = session.customer_details?.name ?? undefined

    if (!customerEmail) {
      console.error('[webhook] Missing customerEmail in session', session.id)
      return NextResponse.json({ error: 'Missing customer email' }, { status: 400 })
    }

    const { bookSlug, bundleSlug } = session.metadata ?? {}

    try {
      if (bundleSlug) {
        const bundle = getBundleBySlug(bundleSlug)
        if (!bundle) {
          console.error('[webhook] Bundle not found:', bundleSlug)
          return NextResponse.json({ error: 'Bundle not found' }, { status: 400 })
        }
        await sendBundleReceiptEmail({
          email: customerEmail,
          bundle,
          sessionId: session.id,
          customerName,
        })
        console.log(`[webhook] Bundle receipt sent to ${customerEmail} for ${bundleSlug}`)
      } else if (bookSlug) {
        await sendPurchaseReceiptEmail({
          email: customerEmail,
          bookSlug,
          sessionId: session.id,
          customerName,
        })
        console.log(`[webhook] Receipt sent to ${customerEmail} for ${bookSlug}`)
      } else {
        console.error('[webhook] No bookSlug or bundleSlug in session metadata', session.id)
      }
    } catch (emailErr) {
      // Log but don't fail the webhook — Stripe will retry on 5xx
      console.error('[webhook] Failed to send email:', emailErr)
    }
  }

  return NextResponse.json({ received: true })
}
