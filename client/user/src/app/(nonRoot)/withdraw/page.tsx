'use client'

import { getOrderList } from '@/api/order/apis'
import { Button, Checkbox, Icon } from '@tookscan/components'
import { useBottomSheet, useToast } from '@tookscan/hooks'
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AllowModal } from '../../../components/Withdraw/AllowModal'
import { DeliveryCheckModal } from '../../../components/Withdraw/DeliveryCheckModal'
import { OrderCancelModal } from '../../../components/Withdraw/OrderCancelModal'
import { WithdrawNotAllowedModal } from '../../../components/Withdraw/WithdrawNotAllowedModal'

const REASONS = [
  'PDF 품질이 아쉬워요',
  '소요되는 시간이 너무 오래 걸려요',
  '원본 보내는 과정이 너무 번거로워요',
  '본인 내 사용처와 맞지 않아요',
  '가격이 부담스러워요',
  '기타 (직접 입력)',
]

export default function WithdrawPage() {
  const [selectedReasons, setSelectedReasons] = useState<string[]>([])
  const [customReason, setCustomReason] = useState('')
  const [agree, setAgree] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { open: openSheet, close: closeSheet } = useBottomSheet()
  const { showToast } = useToast()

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

      // 취소 가능한 상태 (APPLY_COMPLETED만)
      const cancelableOrders = orders.filter(
        (order) => order.order_status === 'APPLY_COMPLETED'
      )

      // 탈퇴 불가능한 상태 (COMPANY_ARRIVED, PAYMENT_WAITING, PAYMENT_COMPLETED, SCAN_IN_PROGRESS, SCAN_COMPLETED, RECOVERY_IN_PROGRESS)
      const inProgressOrders = orders.filter((order) =>
        [
          'COMPANY_ARRIVED',
          'PAYMENT_WAITING',
          'PAYMENT_COMPLETED',
          'SCAN_IN_PROGRESS',
          'SCAN_COMPLETED',
          'RECOVERY_IN_PROGRESS',
        ].includes(order.order_status)
      )

      // 배송 확인 필요한 상태 (POST_WAITING, ALL_COMPLETED)
      const completedOrders = orders.filter((order) =>
        ['POST_WAITING', 'ALL_COMPLETED'].includes(order.order_status)
      )

      // 우선순위에 따른 상태별 분기
      if (inProgressOrders.length > 0) {
        // 1순위: 진행중인 작업이 있어 탈퇴 불가능
        openSheet(<WithdrawNotAllowedModal onClose={closeSheet} />)
        return
      } else if (cancelableOrders.length > 0) {
        // 2순위: 취소 가능한 주문이 있음 (APPLY_COMPLETED만)
        openSheet(
          <OrderCancelModal
            onContinue={closeSheet}
            onCancel={() => {
              closeSheet()
              openSheet(
                <AllowModal
                  onClose={closeSheet}
                  onWithdrawSuccess={() => {
                    closeSheet()
                    showToast('탈퇴가 정상적으로 처리됐어요.')
                    // 탈퇴 성공 후 새로고침하면서 홈으로 이동
                    setTimeout(() => {
                      window.location.href = '/'
                      window.location.reload()
                    }, 500)
                  }}
                />
              )
            }}
          />
        )
        return
      } else if (completedOrders.length > 0) {
        // 3순위: 완료된 주문이 있음 (POST_WAITING, ALL_COMPLETED)
        openSheet(
          <DeliveryCheckModal
            onClose={() => {
              closeSheet()
              openSheet(
                <AllowModal
                  onClose={closeSheet}
                  onWithdrawSuccess={() => {
                    closeSheet()
                    showToast('탈퇴가 정상적으로 처리됐어요.')
                  }}
                />
              )
            }}
          />
        )
        return
      } else {
        // 주문이 없거나 취소된 주문만 있음
        openSheet(
          <AllowModal
            onClose={closeSheet}
            onWithdrawSuccess={() => {
              closeSheet()
              showToast('탈퇴가 정상적으로 처리됐어요.')
            }}
          />
        )
        return
      }
    } catch (e) {
      console.error('주문 상태 확인 실패', e)
      alert('주문 상태를 확인할 수 없습니다.')
    }
  }

  const modalContent = (
    <div className="pointer-events-auto fixed inset-0 z-[99999] flex h-screen max-h-none w-screen max-w-none flex-col">
      {/* 오버레이 */}
      <div className="absolute inset-0 bg-black/50" />
      {/* 모달 본문 */}
      <div className="relative flex h-full flex-1 flex-col overflow-y-auto bg-white pb-32">
        <div className="flex items-center border-b px-4 py-3">
          <div className="flex-1" />
          <span className="h2 text-text-normal font-semibold">
            회원 탈퇴 확인
          </span>
          <div className="flex flex-1 justify-end">
            <button
              onClick={() => window.history.back()}
              className="rounded-lg p-2 hover:bg-gray-100"
            >
              <Icon
                id="close"
                className="text-text-normal"
                width={20}
                height={20}
              />
            </button>
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-6 px-6 py-8">
          <div className="flex flex-col gap-1">
            <h1 className="title1">
              툭스캔 탈퇴를
              <br />
              진행하시겠어요?
            </h1>
            <p className="body1 text-text-alternative">
              탈퇴하게 되면 더이상 서비스를 이용할 수 없어요.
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
                    <span className="pointer-events-none select-none text-gray-400">
                      {customReason.length}/200
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-black-100 text-text-alternative flex flex-col gap-2 rounded p-3">
            <div className="btn2">유의사항 (탈퇴 전 안내사항)</div>
            <ul className="caption1 list-disc pl-5">
              <li>
                탈퇴 후에는 계정 정보, 스캔 결과물, 주문 이력은 복구되지
                않습니다.
              </li>
              <li>
                탈퇴 후 동일한 정보(전화번호/이메일)로 재가입은 가능하나, 기존
                정보는 이전되지 않습니다.
              </li>
              <li>
                관리자에 의해 강제 탈퇴된 경우에는 재가입이 제한될 수 있습니다.
              </li>
              <li>
                스캔 서비스가 완료되지 않은 상태에서는 탈퇴가 불가능합니다.
              </li>
            </ul>
          </div>
          <div className="bg-black-100 text-text-alternative flex flex-col gap-2 rounded p-3">
            <div className="text-text-alternative btn2">
              개인정보 및 데이터 삭제 안내
            </div>
            <div className="caption1">
              회원 탈퇴 시, 툭스캔에서 수집한 개인정보와 생성된 모든 데이터는
              삭제됩니다.단, 아래 항목은 관련 법령에 따라 일정 기간 동안 별도로
              보관됩니다.
            </div>
            <ul className="caption1 list-disc pl-5">
              <li>계약 및 결제 내역: 5년 (전자상거래법 제6조)</li>
              <li>소비자 불만 및 분쟁 처리 기록: 3년 </li>
              <li>결제 및 환불 관련 기록: 5년</li>
              <li>서비스 보안 및 시스템 로그: 3개월 (통신비밀보호법)</li>
              <li>스캔 파일: 서비스 완료일 기준 7일 이후 자동 삭제</li>
              <li>
                워터마크: 툭스캔은 불법 복제 및 유포 방지를 위해 워터마크(식별용
                코드)가 삽입될 수 있으며,이 정보는 탈퇴 이후에도 추적 목적에
                한해 보관될 수 있습니다.
              </li>
            </ul>
          </div>
          <label className="btn1 mt-2 flex items-center gap-2">
            <Checkbox checked={agree} onChange={() => setAgree(!agree)} />
            <span>해당 내용을 모두 확인했으며, 회원탈퇴에 동의합니다</span>
          </label>

          {/* 하단 버튼들 */}
          <div className="flex w-full gap-2 bg-white px-4 py-3">
            <Button
              className="w-full flex-[1]"
              size="lg"
              variant="secondary"
              onClick={() => window.history.back()}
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
    </div>
  )

  if (!mounted) return null
  return createPortal(modalContent, document.body)
}
