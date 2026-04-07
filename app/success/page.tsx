import { Suspense } from 'react'
import SuccessContent from './SuccessContent'

export default function SuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 rounded-full border-2 border-aurora-blue border-t-transparent animate-spin" />
            <p className="font-body text-aurora-muted text-sm">Verifying your purchase...</p>
          </div>
        </div>
      }
    >
      <SuccessContent />
    </Suspense>
  )
}
