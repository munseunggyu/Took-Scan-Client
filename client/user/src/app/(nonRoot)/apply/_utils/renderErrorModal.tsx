// renderErrorModal.tsx
'use client'

import { Button } from '@tookscan/components'

interface ErrorModalProps {
  errorMessage: string
  closeModal: () => void
}

// 함수형 컴포넌트로 에러 모달을 만들어도 되고,
// 그냥 함수로 return JSX 해도 됩니다.
export function renderErrorModal({
  errorMessage,
  closeModal,
}: ErrorModalProps) {
  return (
    <div className="flex w-full flex-col">
      <div className="pt-6 text-center text-lg font-bold text-black">
        오류 발생
      </div>
      <div className="mt-4 h-[1px] w-full bg-gray-300" />
      <p className="whitespace-pre-line px-6 py-8 text-center text-red-500">
        {errorMessage}
      </p>
      <div className="flex gap-2 px-6 pb-6">
        <Button
          variant="primary"
          size="lg"
          className="w-full flex-1"
          onClick={closeModal}
        >
          닫기
        </Button>
      </div>
    </div>
  )
}
