'use client'
import { Button } from '@tookscan/components'

interface PhoenLimitWarningModalProps {
  onClose: () => void
}

export const PhoenLimitWarningModal = ({
  onClose,
}: PhoenLimitWarningModalProps) => {
  return (
    <div className="flex w-full flex-col overflow-hidden rounded-t-[20px] bg-white p-0">
      {/* 텍스트 박스 */}
      <div className="flex w-full flex-col items-center px-0 pb-0">
        <div className="w-full rounded-[16px] bg-white px-8 py-12 shadow">
          <h1 className="mb-4 font-bold h1">
            인증번호 재발송 기회 1번 남았어요
          </h1>
          <p className="text-black-800 body2">
            인증번호를 5번 연속으로 잘못 입력하면
            <br />
            30분간 인증을 할 수 없으니,
            <br />
            인증번호를 알맞게 입력해 주세요.
          </p>
        </div>
      </div>
      <div className="flex w-full flex-row gap-0 border-t border-black-100 pt-0">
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
