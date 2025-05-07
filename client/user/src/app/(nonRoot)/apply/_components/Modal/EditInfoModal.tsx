import { Button } from '@tookscan/components'

export function EditInfoModal({
  onConfirm,
  onCancel,
}: {
  onConfirm?: () => void
  onCancel?: () => void
}) {
  return (
    <div>
      <div className="px-8 pt-8 ">
        <div className="mb-2 h1">
          수정한 정보로
          <br />
          회원정보를 변경하시겠어요?
        </div>
        <div className="mb-8 text-gray-500 body2">
          회원 정보는 마이페이지에서 확인할 수 있어요.
        </div>
      </div>
      <div className="flex w-full border-t border-gray-100">
        <Button
          className="w-1/2 rounded-bl-2xl bg-gray-100 py-4 text-lg font-bold text-gray-400"
          onClick={onCancel}
        >
          아니요, 저장 안할게요
        </Button>
        <Button
          className="w-1/2 rounded-br-2xl bg-blue-primary py-4 text-lg font-bold text-blue-primary text-white"
          onClick={onConfirm}
        >
          네, 저장할게요
        </Button>
      </div>
    </div>
  )
}
