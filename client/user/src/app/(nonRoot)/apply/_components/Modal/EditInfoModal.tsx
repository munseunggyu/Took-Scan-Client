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
      <div className="px-8 pt-8">
        <div className="h1 mb-2">
          수정한 정보로
          <br />
          회원정보를 저장하시겠어요?
        </div>
        <div className="body2 mb-8 text-gray-500">
          회원 정보는 내정보에서 확인할 수 있어요.
        </div>
      </div>
      <div className="border-black-100 flex w-full flex-row gap-0 border-t pt-0">
        <Button
          size="md"
          type="button"
          variant="secondary"
          className="h2 w-1/2 flex-1 rounded-none py-4 font-semibold"
          onClick={onCancel}
        >
          아니오, 저장안할게요
        </Button>
        <Button
          size="md"
          type="button"
          variant="primary"
          className="h2 w-1/2 flex-1 rounded-none py-4 font-semibold"
          onClick={onConfirm}
        >
          네, 저장할게요
        </Button>
      </div>
    </div>
  )
}
