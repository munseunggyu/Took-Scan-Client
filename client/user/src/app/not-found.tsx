'use client'

import { CommonLayout } from '@/app/_components'
import error from '@/assets/images/maintenance/404error.svg'
import { Button } from '@tookscan/components'
import Image from 'next/image'
import { useRouter } from 'next/navigation'

const NotFoundPage = () => {
  const router = useRouter()

  const handleGoHome = () => {
    router.push('/')
  }

  return (
    <CommonLayout>
      <div className="flex min-h-screen flex-col items-center justify-center bg-blue-shadow px-4 text-center">
        <Image
          src={error}
          alt="404 Not Found"
          width={280}
          height={280}
          className="mb-6"
        />

        <h1 className="text-lg font-bold text-gray-800">
          찾으시는 페이지가 없어요 🫥
        </h1>
        <p className="text-md mb-4 text-gray-500">
          방금까지 여기 있었는데... 혹시 시간여행 중이신가요? <br />
          주소가 잘못되었거나, 페이지가 삭제된 것 같아요
        </p>

        <Button size="lg" className="mt-4 w-full" onClick={handleGoHome}>
          홈으로
        </Button>
      </div>
    </CommonLayout>
  )
}

export default NotFoundPage
