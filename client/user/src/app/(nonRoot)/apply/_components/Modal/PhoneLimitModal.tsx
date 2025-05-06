'use client'

import { Button } from '@tookscan/components'

type PhoneLimitModalVariant = 'wrongAttempts' | 'timeout'

interface PhoneLimitModalProps {
  onClose: () => void
  variant?: PhoneLimitModalVariant
}

export const PhoneLimitModal = ({
  onClose,
  variant = 'wrongAttempts',
}: PhoneLimitModalProps) => {
  const title = '30분 뒤에 다시 시도해주세요.'

  const message =
    variant === 'timeout' ? (
      <>
        인증번호를 입력할 수 있는 시간이 초과됐어요.
        <br />
        보안을 위해 인증을 잠시 할 수 없어요.
        <br />
        30분 뒤에 다시 본인확인을 진행해주세요.
      </>
    ) : (
      <>
        인증번호를 5번 연속으로 잘못 입력했어요.
        <br />
        보안을 위해 인증을 잠시 할 수 없어요.
        <br />
        30분 뒤에 다시 본인확인을 진행해주세요.
      </>
    )

  return (
    <div className="flex w-full flex-col overflow-hidden rounded-t-[20px] bg-white">
      <div className="flex w-full flex-col items-center px-8 py-12">
        <h1 className="mb-4 font-bold h1">{title}</h1>
        <p className="text-black-800 body2">{message}</p>
      </div>
      <div className="flex w-full border-t border-black-100">
        <Button
          size="md"
          type="button"
          variant="primary"
          className="w-full rounded-none py-4 font-semibold h2"
          onClick={onClose}
        >
          확인
        </Button>
      </div>
    </div>
  )
}
