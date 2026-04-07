import Link from 'next/link'
import Image from 'next/image'
import type { Book } from '@/lib/books'
import { BUNDLES } from '@/lib/books'

interface BookCardProps {
  book: Book
  index: number
}

export default function BookCard({ book, index }: BookCardProps) {
  const delay = ['animate-delay-200', 'animate-delay-400'][index] ?? 'animate-delay-200'
  const bundle = BUNDLES.find((b) => b.bookSlugs.includes(book.slug))

  return (
    <div className={`book-card animate-fade-up ${delay} bg-aurora-card border border-aurora-border rounded-2xl overflow-hidden flex flex-col`}>
      {/* Cover */}
      <div className="relative bg-gradient-to-br from-aurora-glow/30 to-aurora-border aspect-[3/4] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-aurora-card/60 to-transparent z-10 pointer-events-none" />

        {/* Cover image */}
        <Image
          src={book.cover}
          alt={`${book.title} cover`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />

        {/* Price badge */}
        <div className="absolute top-4 right-4 z-20 bg-aurora-bg/80 backdrop-blur border border-aurora-border rounded-full px-3 py-1">
          <span className="font-display font-bold text-aurora-cyan text-sm">{book.priceDisplay}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1 gap-4">
        <div>
          <h2 className="font-display font-bold text-aurora-text text-xl leading-tight mb-1">
            {book.title}
          </h2>
          <p className="font-body text-aurora-blue text-sm leading-snug">{book.subtitle}</p>
        </div>

        <p className="font-body text-aurora-muted text-sm leading-relaxed flex-1">
          {book.description}
        </p>

        <span className="font-mono text-[10px] text-aurora-cyan bg-aurora-cyan/10 border border-aurora-cyan/20 rounded px-2 py-0.5 uppercase tracking-wider w-fit">
          {book.audience}
        </span>

        <Link
          href={`/books/${book.slug}`}
          className="btn-primary block text-center text-aurora-bg font-display font-semibold text-sm py-3 px-6 rounded-xl"
        >
          <span>Buy Now — {book.priceDisplay}</span>
        </Link>

        <Link
          href={`/books/${book.slug}`}
          className="text-center font-body text-aurora-muted hover:text-aurora-text text-xs transition-colors"
        >
          View details →
        </Link>

        {bundle && (
          <Link
            href={`/bundles/${bundle.slug}`}
            className="block text-center border border-aurora-blue/40 text-aurora-blue font-display font-semibold text-sm py-3 px-6 rounded-xl hover:bg-aurora-blue/5 transition-colors"
          >
            Get Both Books — {bundle.priceDisplay}
          </Link>
        )}
      </div>
    </div>
  )
}
