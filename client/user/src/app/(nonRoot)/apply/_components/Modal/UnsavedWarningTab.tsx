'use client'
import { Button } from '@tookscan/components'

interface UnsavedWarningTabProps {
  onClose: () => void
  onConfirmExit: () => void
}

export const UnsavedWarningTab = ({
  onClose,
  onConfirmExit,
}: UnsavedWarningTabProps) => {
  return (
    <div className="flex w-full flex-col gap-5">
      <div className="flex flex-col gap-2">
        <h1 className="btn1 font-bold">작성중인 주문을 중단하시겠어요?</h1>
        <hr className="-px-8 bg-black-100 h-[1px] w-full" />
        <p className="text-black-800 caption1">
          지금 화면을 벗어나게 되면 <br /> 작성하신 내용이 모두 사라져서
          <br /> 처음부터 다시 작성해야 해요.
        </p>
      </div>
      <div className="flex w-full flex-row gap-2">
        <Button variant="secondary" className="w-full" onClick={onClose}>
          주문 계속하기
        </Button>
        <Button variant="primary" className="w-full" onClick={onConfirmExit}>
          주문 중단하고 나가기
        </Button>
      </div>
    </div>
  )
}
