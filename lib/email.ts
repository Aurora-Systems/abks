import { Resend } from 'resend'
import { createDownloadToken } from './tokens'
import { getBookBySlug, Bundle } from './books'

const resend = new Resend(process.env.RESEND_API_KEY)
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://books.aurorasystems.co.zw'

// ─── Single book receipt ────────────────────────────────────────────────────

export async function sendPurchaseReceiptEmail({
  email,
  bookSlug,
  sessionId,
  customerName,
}: {
  email: string
  bookSlug: string
  sessionId: string
  customerName?: string
}) {
  const book = getBookBySlug(bookSlug)
  if (!book) throw new Error(`Book not found: ${bookSlug}`)

  const downloadToken = await createDownloadToken({ bookSlug, sessionId, email })
  const downloadUrl = `${BASE_URL}/api/download?token=${encodeURIComponent(downloadToken)}`
  const consultationUrl = `https://aurorasystems.co.zw/contact_us?ref=book-purchase&book=${bookSlug}`
  const greeting = customerName ? `Hi ${customerName.split(' ')[0]},` : 'Hi there,'

  const html = buildReceiptHtml({
    greeting,
    title: book.title,
    subtitle: book.subtitle,
    priceDisplay: book.priceDisplay,
    consultationOffer: book.consultationOffer,
    consultationUrl,
    downloadRows: [{ label: book.title, downloadUrl }],
  })

  await resend.emails.send({
    from: process.env.EMAIL_FROM ?? 'Aurora Systems Books <books@aurorasystems.co.zw>',
    to: email,
    subject: `Your receipt & download: ${book.title}`,
    html,
  })
}

// ─── Bundle receipt ─────────────────────────────────────────────────────────

export async function sendBundleReceiptEmail({
  email,
  bundle,
  sessionId,
  customerName,
}: {
  email: string
  bundle: Bundle
  sessionId: string
  customerName?: string
}) {
  const consultationUrl = `https://aurorasystems.co.zw/contact_us?ref=book-purchase&book=${bundle.slug}`
  const greeting = customerName ? `Hi ${customerName.split(' ')[0]},` : 'Hi there,'

  const downloadRows = await Promise.all(
    bundle.bookSlugs.map(async (slug) => {
      const book = getBookBySlug(slug)!
      const downloadToken = await createDownloadToken({ bookSlug: slug, sessionId, email })
      const downloadUrl = `${BASE_URL}/api/download?token=${encodeURIComponent(downloadToken)}`
      return { label: book.title, downloadUrl }
    })
  )

  const html = buildReceiptHtml({
    greeting,
    title: bundle.title,
    subtitle: bundle.subtitle,
    priceDisplay: bundle.priceDisplay,
    consultationOffer: bundle.consultationOffer,
    consultationUrl,
    downloadRows,
  })

  await resend.emails.send({
    from: process.env.EMAIL_FROM ?? 'Aurora Systems Books <books@aurorasystems.co.zw>',
    to: email,
    subject: `Your receipt & downloads: ${bundle.title}`,
    html,
  })
}

// ─── Shared HTML builder ────────────────────────────────────────────────────

function buildReceiptHtml({
  greeting,
  title,
  subtitle,
  priceDisplay,
  consultationOffer,
  consultationUrl,
  downloadRows,
}: {
  greeting: string
  title: string
  subtitle: string
  priceDisplay: string
  consultationOffer: string
  consultationUrl: string
  downloadRows: { label: string; downloadUrl: string }[]
}) {
  const downloadButtons = downloadRows
    .map(
      ({ label, downloadUrl }) => `
      <p style="margin:0 0 10px;font-size:13px;color:#4B5563;">${label}</p>
      <a href="${downloadUrl}"
         style="display:inline-block;background:linear-gradient(135deg,#3B6FE8,#0284C7);color:#ffffff;font-weight:700;font-size:15px;padding:14px 32px;border-radius:8px;text-decoration:none;margin-bottom:18px;">
        ⬇ Download PDF
      </a>`
    )
    .join('')

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Your Purchase Receipt — Aurora Systems</title>
</head>
<body style="margin:0;padding:0;background:#F5F7FF;font-family:'DM Sans',Arial,sans-serif;color:#111827;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#F5F7FF;padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

          <!-- Header -->
          <tr>
            <td style="background:#1B2D6E;border-radius:12px 12px 0 0;padding:20px 28px;">
              <span style="font-size:20px;font-weight:700;color:#ffffff;letter-spacing:-0.5px;">Aurora Systems</span>
              <span style="font-size:13px;color:rgba(255,255,255,0.6);margin-left:8px;">Books</span>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="background:#ffffff;border:1px solid #DDE4F7;border-top:none;border-radius:0 0 12px 12px;padding:28px;">

              <!-- Greeting -->
              <p style="margin:0 0 6px;font-size:16px;color:#111827;">${greeting}</p>
              <p style="margin:0 0 24px;font-size:16px;color:#111827;">
                Thank you for your purchase! Your ${downloadRows.length > 1 ? 'books are' : 'book is'} ready to download below.
              </p>

              <!-- Purchase summary -->
              <div style="background:#F5F7FF;border:1px solid #DDE4F7;border-radius:10px;padding:20px;margin-bottom:24px;">
                <p style="margin:0 0 4px;font-size:12px;color:#3B6FE8;text-transform:uppercase;letter-spacing:1px;">Your Purchase</p>
                <p style="margin:0 0 4px;font-size:18px;font-weight:700;color:#111827;line-height:1.3;">${title}</p>
                <p style="margin:0 0 16px;font-size:14px;color:#4B5563;">${subtitle}</p>
                <table width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="font-size:14px;color:#4B5563;">Amount paid</td>
                    <td align="right" style="font-size:16px;font-weight:600;color:#111827;">${priceDisplay}</td>
                  </tr>
                </table>
              </div>

              <!-- Download links -->
              <p style="margin:0 0 14px;font-size:14px;color:#4B5563;">
                Your download link${downloadRows.length > 1 ? 's are' : ' is'} valid for <strong style="color:#111827;">48 hours</strong>. Please save your book${downloadRows.length > 1 ? 's' : ''} after downloading.
              </p>
              ${downloadButtons}

              <!-- Consultation -->
              <div style="background:#EEF2FF;border:1px solid #C7D2FE;border-radius:10px;padding:20px;margin-top:8px;">
                <p style="margin:0 0 6px;font-size:12px;color:#3B6FE8;text-transform:uppercase;letter-spacing:1px;">🎁 Included With Your Purchase</p>
                <p style="margin:0 0 6px;font-size:17px;font-weight:700;color:#111827;">Free 1-on-1 AI Consultation</p>
                <p style="margin:0 0 16px;font-size:14px;color:#4B5563;line-height:1.6;">
                  ${consultationOffer}
                </p>
                <a href="${consultationUrl}"
                   style="display:inline-block;border:1px solid #3B6FE8;color:#3B6FE8;font-weight:600;font-size:14px;padding:11px 24px;border-radius:8px;text-decoration:none;">
                  Book Your Free Consultation →
                </a>
              </div>

              <!-- Footer -->
              <p style="margin:24px 0 4px;font-size:13px;color:#4B5563;border-top:1px solid #DDE4F7;padding-top:20px;">
                Questions? Reply to this email or contact us at
                <a href="mailto:support@aurorasystems.co.zw" style="color:#3B6FE8;">support@aurorasystems.co.zw</a>
              </p>
              <p style="margin:6px 0 0;font-size:12px;color:#9CA3AF;">
                Aurora Systems · 258 Smuts Rd, Waterfalls, Harare, Zimbabwe
              </p>

            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim()
}
