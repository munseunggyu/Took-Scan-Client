'use client'

import ConvertPDF from '@/assets/images/signup/convert-pdf.png'
import Method from '@/assets/images/signup/method.svg'
import Success from '@/assets/images/signup/success.png'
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
        <p className="title1 text-text-normal mb-12">
          회원가입 완료!
          <br />
          이제 툭스캔을 이용해 보세요
        </p>
        <Image
          src={Success}
          alt="success"
          width={253}
          className="mx-auto mb-8"
        />
        <Link
          href="/apply"
          className="mb-4 flex h-[110px] w-full items-center justify-between rounded-2xl bg-[#DBE9FF] pl-5 pr-9"
        >
          <p className="text-blue-primary h3">
            지금 바로 PDF <br /> 주문하러 가기
          </p>
          <Image src={ConvertPDF} alt="convert-pdf" width={76} />
        </Link>
        <Link href="/introduce/howTouse">
          <Image src={Method} alt="searching" className="w-full" />
        </Link>
      </div>
      <div className="p-6">
        <Button
          type="button"
          variant="secondary"
          size="md"
          className="w-full"
          onClick={moveToHome}
        >
          홈으로 이동
        </Button>
      </div>
    </div>
  )
}

export default SuccessPage
