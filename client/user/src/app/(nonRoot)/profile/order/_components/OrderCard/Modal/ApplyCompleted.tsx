import { Button, Confirm, Icon } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'

export const ApplyCompleted = () => {
  const { closeModal } = useModal()
  return (
    <Confirm title="송신 주소 조회">
      <div className="text-center">
        <div className="flex flex-row">
          <Icon
            id="place"
            width={24}
            height={24}
            className="mx-2 text-blue-primary"
          />
          <span className="text-left body2">
            인천시 서구 서곶로 50 (우)22776 <br />
            204동 3005호
          </span>
        </div>
        <Button
          variant="primary"
          size="md"
          className="mt-4 w-full"
          onClick={() => closeModal()}
        >
          확인
        </Button>
      </div>
    </Confirm>
  )
}
