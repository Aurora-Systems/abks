import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="relative min-h-[70vh] flex items-center justify-center px-6">
      <div className="fixed inset-0 grid-bg pointer-events-none" />
      <div className="relative text-center">
        <p className="font-mono text-aurora-blue text-xs tracking-widest uppercase mb-4">404</p>
        <h1 className="font-display font-extrabold text-5xl text-aurora-text mb-4">Page Not Found</h1>
        <p className="font-body text-aurora-muted text-base mb-8 max-w-sm mx-auto">
          The page you're looking for doesn't exist. Try heading back to the bookstore.
        </p>
        <Link href="/" className="btn-primary inline-block px-8 py-3.5 rounded-xl text-aurora-bg">
          <span className="font-display font-semibold">Back to Bookstore</span>
        </Link>
      </div>
    </div>
  )
}
