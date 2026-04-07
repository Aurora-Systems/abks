import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-aurora-border/60 mt-24">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <p className="font-display font-bold text-aurora-text text-base tracking-tight mb-4">
              AI Knowledge, Simplified.
            </p>
            <p className="font-body text-aurora-muted text-sm leading-relaxed">
              Practical AI education from Aurora Systems — empowering everyone to thrive in an AI-powered world.
            </p>
          </div>

          {/* Books */}
          <div>
            <p className="font-display font-semibold text-aurora-text text-sm mb-4 uppercase tracking-widest">Books</p>
            <ul className="space-y-2">
              <li>
                <Link href="/books/life-gets-easier-after-65" className="font-body text-aurora-muted hover:text-aurora-text text-sm transition-colors hover-underline">
                  Life Gets Easier After 65
                </Link>
              </li>
              <li>
                <Link href="/books/understanding-artificial-intelligence" className="font-body text-aurora-muted hover:text-aurora-text text-sm transition-colors hover-underline">
                  Understanding Artificial Intelligence
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <p className="font-display font-semibold text-aurora-text text-sm mb-4 uppercase tracking-widest">Company</p>
            <ul className="space-y-2">
              <li>
                <Link href="https://aurorasystems.co.zw" target="_blank" className="font-body text-aurora-muted hover:text-aurora-text text-sm transition-colors hover-underline">
                  Aurora Systems
                </Link>
              </li>
              <li>
                <Link href="https://aurorasystems.co.zw/contact_us" target="_blank" className="font-body text-aurora-muted hover:text-aurora-text text-sm transition-colors hover-underline">
                  Contact Us
                </Link>
              </li>
              <li>
                <a href="mailto:support@aurorasystems.co.zw" className="font-body text-aurora-muted hover:text-aurora-text text-sm transition-colors hover-underline">
                  support@aurorasystems.co.zw
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-aurora-border/40 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-aurora-muted text-xs">
            © {new Date().getFullYear()} Aurora Systems. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-aurora-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
            <span className="font-body text-aurora-muted text-xs">Secure checkout powered by Stripe</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
