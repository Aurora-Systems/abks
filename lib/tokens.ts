import { SignJWT, jwtVerify } from 'jose'

const secret = new TextEncoder().encode(
  process.env.DOWNLOAD_TOKEN_SECRET ?? 'dev-secret-change-in-production'
)

export interface DownloadPayload {
  bookSlug: string
  sessionId: string
  email: string
}

/**
 * Create a signed JWT download token valid for 48 hours
 */
export async function createDownloadToken(payload: DownloadPayload): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('48h')
    .sign(secret)
}

/**
 * Verify and decode a download token
 */
export async function verifyDownloadToken(token: string): Promise<DownloadPayload | null> {
  try {
    const { payload } = await jwtVerify(token, secret)
    return payload as unknown as DownloadPayload
  } catch {
    return null
  }
}
