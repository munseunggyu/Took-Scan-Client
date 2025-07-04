import { Button } from '@tookscan/components'
import Link from 'next/link'
import { Icon } from '@tookscan/components'

export const WithdrawNotAllowedModal = ({
  onClose,
}: {
  onClose?: () => void
}) => {
  return (
    <div className="flex w-full flex-col">
      <div className="flex w-full flex-col items-center">
        <div className="w-full bg-white px-6 py-8">
          <h1 className="h1 mb-4">
            진행중인 주문이 있어서 <br />
            지금은 탈퇴할 수 없어요.
          </h1>
          <p className="text-text-normal body2">
            툭스캔에서는 회원님이 주문하신 작업을 진행하고 있어요. 작업이
            완료되면 탈퇴가 가능하니 조금만 기다려주세요.
          </p>
          <div className="btn2 text-text-alternative flex flex-row">
            <Link href="/profile/order">내 주문목록 확인하기</Link>
            <Icon id="chevron-right" width={16} height={16} />
          </div>
        </div>
      </div>
      <div className="flex w-full px-6">
        <Button
          size="md"
          type="button"
          variant="primary"
          className="h2 w-full flex-1 rounded-none py-4"
          onClick={onClose}
        >
          확인
        </Button>
      </div>
    </div>
  )
}
