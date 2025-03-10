'use client'
import { Button, Icon } from '@tookscan/components'
import clsx from 'clsx'
import Link from 'next/link'
import { useEffect } from 'react'

const Onboarding = ({ onClose }: { onClose: () => void }) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [])

  return (
    <div
      className={clsx(
        'fixed inset-0 z-[9999] flex items-center justify-center',
        'bg-black bg-opacity-50 backdrop-blur-sm'
      )}
    >
      <div
        className={clsx(
          'flex w-full max-w-lg flex-col items-center justify-center gap-12 px-4'
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col items-center gap-6">
          <Icon
            id="blueLogo"
            className="h-[66px] w-[160px] text-blue-primary lg:h-[99px] lg:w-[240px]"
            width={240}
            height={99}
          />
          <div className="flex flex-col items-center gap-2 text-white">
            <p className="text-center title2">
              간편한 툭스캔과 함께 <br />
              신청서를 작성해볼까요?
            </p>
            <p className="text-center body1">
              회원가입과 로그인을 통해 몇 가지 정보를 입력하시면,
              <br /> 더욱 편리하게 서비스를 이용하고 조회하실 수 있어요!
            </p>
          </div>
        </div>
        <div className="flex w-full flex-col items-center gap-4">
          <Link href="/auth/login" className="w-full">
            <Button
              onClick={onClose}
              className="w-full btn1"
              variant="primary"
              size="md"
            >
              로그인
            </Button>
          </Link>
          <Button
            onClick={onClose}
            className="w-full btn1"
            variant="secondary"
            size="md"
          >
            비회원으로 계속하기
          </Button>
        </div>
      </div>
    </div>
  )
}

export default Onboarding
