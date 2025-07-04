import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Checkbox, Button } from '@tookscan/components'
import { deleteUser } from '../../api/auth/apis'
import { useLogout } from '@tookscan/api/auth'
import { useBottomSheet } from '@tookscan/hooks'
import { OrderCancelModal } from './OrderCancelModal'
import { WithdrawNotAllowedModal } from './WithdrawNotAllowedModal'
import { DeliveryCheckModal } from './DeliveryCheckModal'
import { AllowModal } from './AllowModal'
import { getOrderList } from '@/api/order/apis'
import type { GetOrderStatusCount } from '@/api'
import { Icon } from '@tookscan/components'

const REASONS = [
  'PDF 품질이 아쉬워요',
  '소요되는 시간이 너무 오래 걸려요',
  '원본 보내는 과정이 너무 번거로워요',
  '본인 내 사용처와 맞지 않아요',
  '가격이 부담스러워요',
  '기타 (직접 입력)',
]

export const WithdrawModal = ({
  onClose,
  userId,
  statusCount,
}: {
  onClose?: () => void
  userId: string
  statusCount: GetOrderStatusCount
}) => {
  const [selectedReasons, setSelectedReasons] = useState<string[]>([])
  const [customReason, setCustomReason] = useState('')
  const [agree, setAgree] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { open: openSheet, close: closeSheet } = useBottomSheet()

  useEffect(() => {
    setMounted(true)
    return () => setMounted(false)
  }, [])

  const handleReasonChange = (reason: string) => {
    if (selectedReasons.includes(reason)) {
      setSelectedReasons(selectedReasons.filter((r) => r !== reason))
    } else {
      setSelectedReasons([...selectedReasons, reason])
    }
  }

  const isCustom = selectedReasons.includes('기타 (직접 입력)')

  // 탈퇴하기 버튼 클릭 핸들러
  const handleWithdraw = async () => {
    try {
      // 모든 주문을 가져와서 상태별로 분기
      const { data } = await getOrderList({
        page: 1,
        size: 100,
        sort: 'createdAt',
        orderStatus: 'all',
        searchDuration: 'all',
      })

      const orders = data.orders

      // 취소 가능한 상태 (APPLY_COMPLETED, PAYMENT_WAITING, PAYMENT_COMPLETED)
      const cancelableOrders = orders.filter((order) =>
        ['APPLY_COMPLETED', 'PAYMENT_WAITING', 'PAYMENT_COMPLETED'].includes(
          order.order_status
        )
      )

      // 탈퇴 불가능한 상태 (COMPANY_ARRIVED, SCAN_IN_PROGRESS, RECOVERY_IN_PROGRESS, POST_WAITING)
      const inProgressOrders = orders.filter((order) =>
        [
          'COMPANY_ARRIVED',
          'SCAN_IN_PROGRESS',
          'RECOVERY_IN_PROGRESS',
          'POST_WAITING',
        ].includes(order.order_status)
      )

      // 배송 확인 필요한 상태 (ALL_COMPLETED)
      const completedOrders = orders.filter(
        (order) => order.order_status === 'ALL_COMPLETED'
      )

      // 상태별 분기
      if (cancelableOrders.length > 0) {
        // 취소 가능한 주문이 있음
        openSheet(
          <OrderCancelModal
            onClose={closeSheet}
            onContinue={closeSheet}
            onCancel={closeSheet}
          />
        )
        return
      } else if (inProgressOrders.length > 0) {
        // 진행중인 주문이 있음
        openSheet(<WithdrawNotAllowedModal onClose={closeSheet} />)
        return
      } else if (completedOrders.length > 0) {
        // 완료된 주문이 있음
        openSheet(
          <DeliveryCheckModal
            onClose={closeSheet}
            onCheckDelivery={closeSheet}
          />
        )
        return
      } else {
        // 주문이 없거나 취소된 주문만 있음
        openSheet(<AllowModal onClose={closeSheet} />)
        return
      }
    } catch (e) {
      console.error('주문 상태 확인 실패', e)
      alert('주문 상태를 확인할 수 없습니다.')
    }
  }

  const modalContent = (
    <div className="pointer-events-auto fixed inset-0 z-[99998] flex h-screen max-h-none w-screen max-w-none flex-col overflow-y-auto">
      {/* 오버레이 */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      {/* 모달 본문 */}
      <div className="relative flex h-full flex-col bg-white">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <span className="h2 text-text-normal flex w-full justify-center font-semibold">
            회원 탈퇴 확인
          </span>
          <button
            onClick={onClose}
            className="mr-4 rounded-lg p-2 hover:bg-gray-100"
          >
            <Icon
              id="close"
              className="text-text-normal"
              width={20}
              height={20}
            />
          </button>
        </div>
        <div className="flex flex-1 flex-col gap-6 px-6 py-8">
          <div className="flex flex-col gap-1">
            <h1 className="title1">
              정말 툭스캔을
              <br />
              탈퇴하시겠어요?
            </h1>
            <p className="body1 text-text-alternative">
              탈퇴하게 되면 더이상 PDF를 스캔할 수 없어요.
            </p>
          </div>
          <div>
            <div className="h3 mb-4">
              탈퇴 사유 선택 <span className="text-blue-primary">*</span>
            </div>
            <div className="flex flex-col gap-2">
              {REASONS.filter((r) => r !== '기타 (직접 입력)').map((reason) => (
                <label
                  key={reason}
                  className="body2 text-text-normal flex items-center gap-2"
                >
                  <Checkbox
                    checked={selectedReasons.includes(reason)}
                    onChange={() => handleReasonChange(reason)}
                  />
                  <span>{reason}</span>
                </label>
              ))}
              {/* 기타 (직접 입력) 체크박스 + textarea 한 라벨로 묶기 */}

              <span className="flex items-center gap-2">
                <Checkbox
                  checked={isCustom}
                  onChange={() => handleReasonChange('기타 (직접 입력)')}
                />
                <span className="text-text-normal body2">기타 (직접 입력)</span>
              </span>
              <div className="flex flex-col gap-1 rounded border p-3">
                <div>
                  <textarea
                    className="body2 w-full resize-none bg-white focus:outline-none"
                    placeholder="탈퇴 사유 입력"
                    maxLength={200}
                    rows={4}
                    value={customReason}
                    onChange={(e) =>
                      isCustom && setCustomReason(e.target.value)
                    }
                    disabled={!isCustom}
                    style={{ resize: 'none' }}
                  />
                  <div className="mt-1 flex justify-end">
                    <span className="pointer-events-none select-none text-xs text-gray-400">
                      {customReason.length}/200
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-black-100 text-text-alternative flex flex-col gap-2 rounded p-3 text-xs">
            <div className="font-semibold">유의사항 (탈퇴 전 안내사항)</div>
            <ul className="list-disc pl-5">
              <li>
                탈퇴 시 주문 내역, 결제 내역, 스캔 이력, 회원 이름 등은 복구되지
                않아요.
              </li>
              <li>탈퇴 후 동일한 계정 정보로 재가입이 가능해요.</li>
              <li>진행 중인 주문이 있다면 탈퇴가 제한될 수 있어요.</li>
            </ul>
          </div>
          <div className="bg-black-100 text-text-alternative flex flex-col gap-2 rounded p-3 text-xs">
            <div className="text-text-alternative font-semibold">
              개인정보 및 데이터 삭제 안내
            </div>
            <ul className="list-disc pl-5">
              <li>
                회원 탈퇴 시 개인정보 및 주문/결제/스캔 이력 등은 모두
                데이터베이스에서 완전히 삭제돼요.
              </li>
              <li>
                관련 법령에 따라 일정 기간 보관이 필요한 정보는 별도 분리 보관
                후 파기돼요.
              </li>
              <li>자세한 내용은 개인정보 처리방침을 참고해 주세요.</li>
            </ul>
          </div>
          <label className="btn1 mt-2 flex items-center gap-2">
            <Checkbox checked={agree} onChange={() => setAgree(!agree)} />
            <span>해당 내용을 모두 확인했으며, 회원탈퇴에 동의합니다</span>
          </label>
        </div>
        <div className="flex w-full gap-2 bg-white px-4 py-3">
          <Button
            className="w-full flex-[1]"
            size="lg"
            variant="secondary"
            onClick={onClose}
          >
            취소
          </Button>
          <Button
            className="w-full flex-[2]"
            size="lg"
            onClick={handleWithdraw}
            disabled={
              !agree ||
              (selectedReasons.filter((r) => r !== '기타 (직접 입력)')
                .length === 0 &&
                (!isCustom || customReason.length === 0))
            }
          >
            탈퇴하기
          </Button>
        </div>
      </div>
    </div>
  )

  if (!mounted) return null
  return createPortal(modalContent, document.body)
}
