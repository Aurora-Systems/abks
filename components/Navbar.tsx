'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#1B2D6E]">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Brand name */}
        <Link href="/" className="font-display font-bold text-white text-lg tracking-tight leading-none">
          AI Knowledge, Simplified.
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/#books" className="font-body text-white/70 hover:text-white text-sm transition-colors hover-underline">
            Books
          </Link>
          <Link href="https://aurorasystems.co.zw" target="_blank" className="font-body text-white/70 hover:text-white text-sm transition-colors hover-underline">
            Aurora Systems
          </Link>
          <Link
            href="https://aurorasystems.co.zw/contact_us"
            target="_blank"
            className="border border-white/40 text-white font-display font-semibold px-4 py-2 rounded-lg text-sm hover:bg-white/10 transition-colors"
          >
            Get Consultation
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white/70 hover:text-white transition-colors p-2"
          aria-label="Toggle menu"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
            {open
              ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />
            }
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-white/10 bg-[#1B2D6E] px-6 py-4 flex flex-col gap-4">
          <Link href="/#books" onClick={() => setOpen(false)} className="font-body text-white/70 hover:text-white text-sm transition-colors">
            Books
          </Link>
          <Link href="https://aurorasystems.co.zw" target="_blank" onClick={() => setOpen(false)} className="font-body text-white/70 hover:text-white text-sm transition-colors">
            Aurora Systems
          </Link>
          <Link
            href="https://aurorasystems.co.zw/contact_us"
            target="_blank"
            onClick={() => setOpen(false)}
            className="border border-white/40 text-white font-display font-semibold px-4 py-2 rounded-lg text-sm text-center hover:bg-white/10 transition-colors"
          >
            Get Consultation
          </Link>
        </div>
      )}
    </nav>
  )
}
