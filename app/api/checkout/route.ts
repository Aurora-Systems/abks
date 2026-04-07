import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { getBookBySlug, getBundleBySlug } from '@/lib/books'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { bookSlug, bundleSlug, email } = body as { bookSlug?: string; bundleSlug?: string; email?: string }

    if (!bookSlug && !bundleSlug) {
      return NextResponse.json({ error: 'Missing bookSlug or bundleSlug' }, { status: 400 })
    }

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://books.aurorasystems.co.zw'

    // ── Bundle checkout ────────────────────────────────────────────────────
    if (bundleSlug) {
      const bundle = getBundleBySlug(bundleSlug)
      if (!bundle) {
        return NextResponse.json({ error: 'Bundle not found' }, { status: 404 })
      }

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        mode: 'payment',
        ui_mode: 'embedded',
        customer_email: email || undefined,
        line_items: [
          {
            price_data: {
              currency: 'usd',
              product_data: {
                name: bundle.title,
                description: bundle.subtitle,
              },
              unit_amount: bundle.price,
            },
            quantity: 1,
          },
        ],
        metadata: { bundleSlug: bundle.slug },
        customer_creation: 'always',
        return_url: `${baseUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
        allow_promotion_codes: true,
      })

      return NextResponse.json({ clientSecret: session.client_secret })
    }

    // ── Single book checkout ───────────────────────────────────────────────
    const book = getBookBySlug(bookSlug!)
    if (!book) {
      return NextResponse.json({ error: 'Book not found' }, { status: 404 })
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      ui_mode: 'embedded',
      customer_email: email || undefined,
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: book.title,
              description: book.subtitle,
              images: [`${baseUrl}${book.cover}`],
              metadata: { bookSlug: book.slug },
            },
            unit_amount: book.price,
          },
          quantity: 1,
        },
      ],
      metadata: { bookSlug: book.slug },
      customer_creation: 'always',
      return_url: `${baseUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      allow_promotion_codes: true,
    })

    return NextResponse.json({ clientSecret: session.client_secret })
  } catch (err: unknown) {
    console.error('[checkout] Error:', err)
    const message = err instanceof Error ? err.message : 'Internal server error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
