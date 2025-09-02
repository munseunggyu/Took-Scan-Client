'use client'

import GoOrder from '@/assets/images/signup/goorder.svg'
import GoOrderPC from '@/assets/images/signup/goorder_pc.svg'
import Method from '@/assets/images/signup/method.svg'
import MethodPC from '@/assets/images/signup/method_pc.svg'

import Success from '@/assets/images/signup/success.svg'
import { Button } from '@tookscan/components'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

const SuccessPage = () => {
  const router = useRouter()

  const moveToHome = () => {
    router.push('/')
  }

  return (
    <div className="mx-auto w-full max-w-[375px] lg:max-w-xl">
      <div className="px-6 py-8">
        <p className="title2 text-text-normal mb-12">
          회원가입 완료!
          <br />
          이제 툭스캔을 이용해 보세요
        </p>
        <Image src={Success} alt="success" className="mx-auto mb-8 py-[48px]" />
        <div className="flex flex-col gap-4 lg:flex-row lg:gap-8">
          <Link href="/apply">
            <Image src={GoOrder} alt="searching" className="w-full lg:hidden" />
            <Image
              src={GoOrderPC}
              alt="searching"
              className="hidden w-full lg:block"
            />
          </Link>
          <Link href="/introduce/howTouse">
            <Image src={Method} alt="searching" className="w-full lg:hidden" />
            <Image
              src={MethodPC}
              alt="searching"
              className="hidden w-full lg:block"
            />
          </Link>
        </div>
      </div>
      <div className="p-6">
        <Button
          type="button"
          variant="secondary"
          className="mx-auto w-full lg:w-[327px]"
          onClick={moveToHome}
        >
          홈으로 이동
        </Button>
      </div>
    </div>
  )
}

export default SuccessPage
