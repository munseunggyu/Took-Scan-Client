// Purchase.tsx
'use client'

import { useBookCost } from '@/app/(nonRoot)/apply/_hooks/useBookCost'
import { useOrderMutation } from '@/app/(nonRoot)/apply/_hooks/useOrderMutation'
import type { ShippingInfo } from '@/app/(nonRoot)/apply/_types/apply'
import { Icon } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import { formatWon } from '@tookscan/utils'
import clsx from 'clsx'
import { useRouter } from 'next/navigation'
import { useIsButtonDisabled } from '../../_hooks/useIsButtonDisabled'
import { useMakeOrderRequest } from '../../_hooks/useMakeOrderRequest'
import { usePurchaseTransition } from '../../_hooks/usePurchaseTransition'
import { useApplyFunnelStore } from '../../_stores/useApplyFunnelStore'
import type { ApplyStep } from '../../_types/funnel'
import {
  defaultShippingInfo,
  defaultTerms,
  isStep2,
  isStep3,
} from '../../_utils/purchaseUtils'
import { renderErrorModal } from '../../_utils/renderErrorModal'
import { PurchaseButton } from './PurchaseButton'
import { PurchaseCart } from './PurchaseCart'

interface PurchaseProps {
  step: ApplyStep
  goToPrevStep: () => void
  goToNextStep: () => void
  isDropdownOpen: boolean
  setIsDropdownOpen: (value: boolean) => void
}

export default function Purchase({
  step,
  goToPrevStep,
  goToNextStep,
  isDropdownOpen,
  setIsDropdownOpen,
}: PurchaseProps) {
  // Zustand 스토어에서 상태 및 업데이트 함수 가져오기
  const { context, setStep, reset } = useApplyFunnelStore()
  const { openModal, closeModal } = useModal()
  const router = useRouter()

  // books 데이터 (없으면 빈 배열)
  const { books = [] } = context

  // 배송정보: Step2 또는 Step3에선 context의 shippingInfo, 아니면 기본값 사용
  const shippingInfo = (
    isStep2(context) || isStep3(context)
      ? context.shippingInfo
      : defaultShippingInfo
  ) as ShippingInfo

  // 비용 계산
  const { finalCost } = useBookCost({ books })

  // 화면 전환 및 드롭다운 관련 로직
  usePurchaseTransition(step, isDropdownOpen, setIsDropdownOpen)

  // 버튼 비활성화 판단 (step 및 context에 따라)
  const isButtonDisabled = useIsButtonDisabled(step, context)

  // 주문 요청 로직 (useOrderMutation 훅 활용)
  const orderMutation = useOrderMutation({
    onSuccess: (res) => {
      if (res?.success && res.data?.order_number) {
        router.push(
          `/apply/success?order=${res.data.order_number}&name=${shippingInfo.recipient}`
        )
        // 성공 후 상태 초기화 (reset)
        reset()
      } else {
        throw new Error('올바른 응답이 아닙니다.')
      }
    },
    onError: () => {
      closeModal()
      openModal(
        renderErrorModal({
          errorMessage: '알 수 없는 오류가 발생했습니다.',
          closeModal,
        })
      )
    },
  })

  // 주문 실행 함수
  const apply = () => {
    const orderRequest = useMakeOrderRequest(books, shippingInfo)
    orderMutation.mutate(orderRequest)
  }

  return (
    <div
      className={clsx(
        'z-40 flex w-full flex-col gap-6 rounded-t-3xl bg-white',
        'px-4 pb-8 pt-5 lg:p-8',
        'lg:static lg:shadow-none',
        'shadow-[0_-2px_12px_rgba(0,0,0,0.1)]',
        '[touch-action:none]',
        'h-full overflow-hidden lg:rounded-b-3xl',
        isDropdownOpen ? 'max-h-[75vh]' : ''
      )}
    >
      {/* 상단 영역: 총 금액 및 드롭다운 토글 버튼 */}
      <div
        className={clsx(
          'flex items-center justify-between',
          'px-3 font-bold lg:pb-4',
          isDropdownOpen
            ? 'border-b border-black-200 pb-4'
            : 'lg:border-b lg:border-black-200 lg:pb-4'
        )}
      >
        <h2 className="h3">예상 총 금액</h2>
        <div className="flex items-center gap-2">
          <p className="text-blue-primary h2">{formatWon(finalCost)}</p>
          <button
            className="block lg:hidden"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className={clsx(
                'h-6 w-6 transition-transform duration-200',
                isDropdownOpen && 'rotate-180'
              )}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* 재단비 안내 */}
      <div
        className={clsx(
          'flex w-full rounded-lg bg-black-100 px-4 py-3 text-black-600 opacity-70 btn2',
          isDropdownOpen ? 'block' : 'hidden lg:block'
        )}
      >
        <span className="flex flex-row items-center justify-start gap-2">
          <Icon id="warning-1-circle" width={24} height={24} />
          권당 기본재단비 1,000원이 책정돼요
        </span>
      </div>

      {/* 장바구니 목록 */}
      {books.length > 0 ? (
        <PurchaseCart
          books={books}
          isDropdownOpen={isDropdownOpen}
          goToPrevStep={goToPrevStep}
          goToNextStep={goToNextStep}
        />
      ) : (
        <div className="flex w-full flex-row items-center justify-center gap-2 py-12 text-black-400 btn1">
          <Icon id="cart1" width={24} height={24} />
          아직 담긴 상품이 없어요!
        </div>
      )}

      {/* 주문 버튼 */}
      <PurchaseButton
        step={step}
        goToNextStep={goToNextStep}
        context={context}
        openModal={openModal}
        closeModal={closeModal}
        setStep={setStep}
        isButtonDisabled={isButtonDisabled}
        isDropdownOpen={isDropdownOpen}
        setIsDropdownOpen={setIsDropdownOpen}
        apply={apply}
        defaultShippingInfo={defaultShippingInfo}
        defaultTerms={defaultTerms}
      />
    </div>
  )
}
