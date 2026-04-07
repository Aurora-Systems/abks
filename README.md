# Aurora Books — books.aurorasystems.co.zw

A Next.js 14 e-commerce site for selling Aurora Systems AI books, with Stripe Checkout, Resend email receipts, and secure token-based PDF downloads.

---

## Tech Stack

| Layer | Tool |
|---|---|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| Payments | Stripe Checkout |
| Email | Resend |
| Token signing | `jose` (JWT, HS256) |
| Hosting | Vercel / any Node host |

---

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy the example file and fill in your values:

```bash
cp .env.local.example .env.local
```

Open `.env.local` and add:

| Variable | Where to get it |
|---|---|
| `STRIPE_SECRET_KEY` | Stripe Dashboard → Developers → API keys |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Same as above (publishable key) |
| `STRIPE_WEBHOOK_SECRET` | After running `stripe listen` (see below) |
| `RESEND_API_KEY` | resend.com → API Keys |
| `EMAIL_FROM` | Your verified Resend sender, e.g. `Aurora Systems <books@aurorasystems.co.zw>` |
| `NEXT_PUBLIC_BASE_URL` | `https://books.aurorasystems.co.zw` (or `http://localhost:3000` locally) |
| `DOWNLOAD_TOKEN_SECRET` | Generate with: `openssl rand -hex 32` |

### 3. Add your book files

Place the PDF files inside `/public/books/`:

```
public/
  books/
    life-gets-easier-after-65.pdf
    understanding-artificial-intelligence.pdf
```

> ⚠️ These are served **only** via the secure `/api/download` route. They are NOT publicly accessible.

### 4. Add cover art

Place cover images inside `/public/covers/`:

```
public/
  covers/
    life-gets-easier.png       ← Book 1 cover (600×800px recommended)
    understanding-ai.png       ← Book 2 cover
```

Then update `app/books/[slug]/page.tsx` and `components/BookCard.tsx` to use `<Image>` with these paths.

### 5. Run locally

```bash
npm run dev
```

### 6. Set up Stripe webhook (local testing)

Install the Stripe CLI, then:

```bash
stripe login
stripe listen --forward-to localhost:3000/api/webhook
```

Copy the webhook secret printed by the CLI into `STRIPE_WEBHOOK_SECRET` in `.env.local`.

---

## Book URLs

Each book has a shareable direct purchase link:

| Book | URL |
|---|---|
| Life Gets Easier After 65 | `https://books.aurorasystems.co.zw/books/life-gets-easier-after-65` |
| Understanding Artificial Intelligence | `https://books.aurorasystems.co.zw/books/understanding-artificial-intelligence` |

These can be shared directly in ads, emails, WhatsApp, etc.

---

## Purchase Flow

```
User clicks "Buy Now"
  → POST /api/checkout (creates Stripe Checkout Session)
  → Redirect to Stripe hosted checkout
  → User pays
  → Stripe redirects to /success?session_id=cs_xxx
  → /success calls /api/verify-session (validates payment, creates download token)
  → User sees download button + consultation CTA
  → Stripe webhook fires → /api/webhook → sends receipt email via Resend
  → Email contains download link (/api/download?token=xxx) + consultation offer
```

---

## Deploying to Production

### Option A: Vercel (Recommended)

1. Push to GitHub
2. Import into Vercel
3. Add all environment variables in Vercel dashboard
4. Set up Stripe webhook endpoint in Stripe Dashboard:
   - URL: `https://books.aurorasystems.co.zw/api/webhook`
   - Event: `checkout.session.completed`
5. Add subdomain DNS: `books.aurorasystems.co.zw` → Vercel

### Option B: VPS / Self-hosted

```bash
npm run build
npm start
```

Use Nginx as a reverse proxy for the subdomain.

---

## Adding a New Book

1. Add the entry to `lib/books.ts`
2. Drop the PDF in `public/books/`
3. Drop the cover in `public/covers/`
4. That's it — the book page, cards, and checkout are all dynamic

---

## Support

Email: support@aurorasystems.co.zw  
Website: https://aurorasystems.co.zw
