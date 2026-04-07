import { NextRequest, NextResponse } from 'next/server'
import { verifyDownloadToken } from '@/lib/tokens'
import { getBookBySlug } from '@/lib/books'
import { readFile } from 'fs/promises'
import path from 'path'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const token = searchParams.get('token')

  if (!token) {
    return new NextResponse('Missing download token.', { status: 400 })
  }

  // Verify the signed JWT token
  const payload = await verifyDownloadToken(token)

  if (!payload) {
    return new NextResponse(
      'This download link has expired or is invalid. Please check your email for a fresh link, or contact support@aurorasystems.co.zw.',
      { status: 403 }
    )
  }

  const book = getBookBySlug(payload.bookSlug)
  if (!book) {
    return new NextResponse('Book not found.', { status: 404 })
  }

  // Build safe path — books are stored in /content/books/ (outside /public, never served statically)
  const booksDir = path.join(process.cwd(), 'content', 'books')
  const filePath = path.join(booksDir, book.file)

  // Prevent path traversal attacks
  if (!filePath.startsWith(booksDir)) {
    return new NextResponse('Forbidden.', { status: 403 })
  }

  let fileBuffer: Buffer
  try {
    fileBuffer = await readFile(filePath)
  } catch {
    console.error(`[download] File not found: ${filePath}`)
    return new NextResponse(
      'The file is temporarily unavailable. Please contact support@aurorasystems.co.zw.',
      { status: 503 }
    )
  }

  const filename = `${book.slug}.pdf`

  return new NextResponse(new Uint8Array(fileBuffer), {
    status: 200,
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${filename}"`,
      'Content-Length': String(fileBuffer.byteLength),
      // Prevent caching of download links
      'Cache-Control': 'no-store, no-cache, must-revalidate',
      'Pragma': 'no-cache',
    },
  })
}
