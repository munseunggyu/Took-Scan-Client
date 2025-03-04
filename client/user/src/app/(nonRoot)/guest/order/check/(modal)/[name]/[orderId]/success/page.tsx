'use client'

import SuccessPage from '@/components/Payments/Toss/Success'
import { useRouter } from 'next/navigation'

export default function SuccessModal() {
  const router = useRouter()

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      onClick={() => router.replace('/guest/order/check')}
    >
      <div
        className="w-full max-w-md rounded-lg bg-white p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <SuccessPage />
      </div>
    </div>
  )
}
