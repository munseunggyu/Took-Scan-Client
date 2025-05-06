'use client'
import { Button } from '@tookscan/components'
import { useBottomSheet } from '@tookscan/hooks/useBottomSheet'
import { useEffect } from 'react'

export const VerificationSendLimitModal = () => {
  const { open, close } = useBottomSheet()

  const handleConfirm = () => {
    close()
  }

  // showExitModal이 true가 되면 BottomSheet를 연다
  useEffect(() => {
    open(
      <div className="flex w-full flex-col overflow-hidden rounded-t-[20px] bg-white p-0">
        {/* 텍스트 박스 */}
        <div className="flex w-full flex-col items-center px-0 pb-0">
          <div className="w-full rounded-[16px] bg-white px-8 py-12 shadow">
            <h1 className="mb-4 font-bold h1">30분 뒤에 다시 시도해주세요.</h1>
            <p className="text-black-800 body2">
              인증번호를 5번 연속으로 잘못 입력했어요.
              <br />
              보안을 위해 인증을 잠시 할 수 없어요.
              <br />
              30분 뒤에 다시 본인확인을 진행해주세요.
            </p>
          </div>
        </div>
        <div className="flex w-full flex-row gap-0 border-t border-black-100 pt-0">
          <Button
            size="md"
            type="button"
            variant="primary"
            className="flex-1 rounded-none py-4 font-semibold h2"
            onClick={handleConfirm}
          >
            확인
          </Button>
        </div>
      </div>
    )
  }, [])
}
