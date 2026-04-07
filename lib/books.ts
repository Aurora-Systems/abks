export interface Book {
  slug: string
  title: string
  subtitle: string
  description: string
  longDescription: string
  price: number  // in cents
  priceDisplay: string
  cover: string  // path to cover image in /public/covers/
  file: string   // path to PDF in /public/books/ (served via API only)
  pages?: number
  highlights: string[]
  audience: string
  consultationOffer: string
}

export const BOOKS: Book[] = [
  {
    slug: 'life-gets-easier-after-65',
    title: 'Life Gets Easier After 65',
    subtitle: 'The Complete AI Guide for Adults 65+ Who Want to Stay Independent',
    description:
      'Discover how AI tools can help you live more independently, stay connected, and thrive — no tech experience needed.',
    longDescription:
      'This practical, jargon-free guide was written specifically for adults 65 and older who want to use AI to make everyday life easier. From asking questions to managing health information, staying in touch with family, and navigating the digital world with confidence — this book walks you through it all step by step. You don\'t need to be "good with technology" to benefit from AI. You just need this book.',
    price: 1000, // $10.00 in cents
    priceDisplay: '$10.00',
    cover: '/covers/life-gets-easier.png',
    file: 'life-gets-easier-after-65.pdf',
    highlights: [
      'Plain-English explanations — zero technical jargon',
      'Step-by-step guidance for using AI assistants',
      'Stay connected with family using smart tools',
      'Manage health & appointments with AI help',
      'Protect yourself from online scams',
      'Practical exercises at the end of every chapter',
    ],
    audience: 'Adults 65+ and their caregivers',
    consultationOffer:
      'Book a free 1-on-1 AI onboarding call with an Aurora Systems expert after purchase.',
  },
  {
    slug: 'understanding-artificial-intelligence',
    title: 'Understanding Artificial Intelligence',
    subtitle:
      'What It Is, Where It Came From, Where It Is Going, And How It Will Change Your Life Forever',
    description:
      'A definitive guide to AI — its history, how it works today, and the profound ways it will reshape every aspect of human life.',
    longDescription:
      'Artificial Intelligence is the most transformative technology in human history — and most people have no idea how it actually works, where it came from, or what it\'s about to do. This book changes that. Written for curious minds at every level, it traces AI from its academic origins to the tools shaping your world right now, and lays out a clear, honest picture of the future ahead. Whether you\'re in business, education, healthcare, or just want to be informed — this is the book you need.',
    price: 1000, // $10.00 in cents
    priceDisplay: '$10.00',
    cover: '/covers/understanding-ai.png',
    file: 'understanding-artificial-intelligence.pdf',
    highlights: [
      'The full history of AI — from Alan Turing to ChatGPT',
      'How machine learning and neural networks actually work',
      'AI in healthcare, finance, education, and law',
      'The ethics and risks of AI development',
      'What jobs will look like in 10 years',
      'How to position yourself for an AI-powered world',
    ],
    audience: 'Professionals, entrepreneurs, students & curious minds',
    consultationOffer:
      'Get a complimentary AI strategy session with Aurora Systems after purchase.',
  },
]

export function getBookBySlug(slug: string): Book | undefined {
  return BOOKS.find((b) => b.slug === slug)
}

// ─── Bundles ───────────────────────────────────────────────────────────────

export interface Bundle {
  slug: string
  title: string
  subtitle: string
  description: string
  bookSlugs: string[]   // slugs of included books
  price: number         // in cents
  priceDisplay: string
  originalPrice: number // combined individual prices, in cents
  originalPriceDisplay: string
  savingsDisplay: string
  highlights: string[]
  audience: string
  consultationOffer: string
}

export const BUNDLES: Bundle[] = [
  {
    slug: 'complete-ai-bundle',
    title: 'Complete AI Bundle',
    subtitle: 'Both Books — Everything You Need to Understand and Use AI',
    description:
      'Get both Aurora Books together and save $5. The perfect starting point whether you\'re 25 or 75.',
    bookSlugs: ['life-gets-easier-after-65', 'understanding-artificial-intelligence'],
    price: 1500,
    priceDisplay: '$15.00',
    originalPrice: 2000,
    originalPriceDisplay: '$20.00',
    savingsDisplay: 'Save $5',
    highlights: [
      'Life Gets Easier After 65 — AI for independent living',
      'Understanding Artificial Intelligence — the full story of AI',
      'Both PDFs delivered instantly after purchase',
      'Free 1-on-1 AI consultation included',
      'Lifetime access to both books',
    ],
    audience: 'Anyone who wants the full picture',
    consultationOffer:
      'Get a complimentary AI strategy session with Aurora Systems after purchase — covering both books.',
  },
]

export function getBundleBySlug(slug: string): Bundle | undefined {
  return BUNDLES.find((b) => b.slug === slug)
}
