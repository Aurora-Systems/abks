/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Include PDFs stored outside /public in the serverless function bundle (Vercel)
    outputFileTracingIncludes: {
      '/api/download': ['./content/books/**'],
    },
  },
  images: {
    domains: ['books.aurorasystems.co.zw'],
  },
}

module.exports = nextConfig
