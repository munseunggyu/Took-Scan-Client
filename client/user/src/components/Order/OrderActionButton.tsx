'use client'

import { ApplyCompleted, OrderInfo } from '@/components'
import type { Order } from '@/types'
import { steps } from '@/utils/order'
import { Button, Icon } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import { devConsole } from '@tookscan/utils'
import { useRouter } from 'next/navigation'

export const OrderActionButton = ({
  data,
  guest,
}: {
  data: Order
  guest?: boolean
}) => {
  const { openModal } = useModal()
  const router = useRouter()
  const getVariant = (): 'primary' | 'tertiary' | 'disabled' => {
    switch (data.order_status) {
      case 'COMPANY_ARRIVED':
      case 'PAYMENT_COMPLETED':
        return 'primary'
      case 'ALL_COMPLETED':
      case 'APPLY_COMPLETED':
        return 'tertiary'
      case 'SCAN_IN_PROGRESS':
        return 'disabled'
      default:
        return 'disabled'
    }
  }

  const stepForButton = steps.find(
    (step) =>
      step.value.trim().toUpperCase() ===
      data.order_status?.trim().toUpperCase()
  )

  const handleCtaClick = () => {
    const status = data.order_status
    if (status === 'APPLY_COMPLETED') {
      openModal(<ApplyCompleted />)
    } else if (status === 'COMPANY_ARRIVED') {
      // TODO: 결제하기 기능 구현
    } else if (status === 'PAYMENT_COMPLETED') {
      router.push(`/apply/scan?order=${data.order_number}`)
    } else if (status === 'SCAN_IN_PROGRESS') {
      // 동작 없음
    } else if (status === 'ALL_COMPLETED') {
      alert('배송 정보 조회')
      // TODO: 배송 정보 조회 기능 구현
    } else {
      devConsole.log('status not matched')
    }
  }

  return (
    <div className="flex w-full flex-row justify-center gap-3">
      {!guest && (
        <Button
          variant="secondary"
          size="md"
          className="flex-1"
          onClick={() => openModal(<OrderInfo orderId={data.id} />)}
        >
          주문 상세
        </Button>
      )}
      <Button
        variant={getVariant()}
        size="md"
        className="flex-1"
        onClick={handleCtaClick}
      >
        {stepForButton ? (
          <>
            {stepForButton.ctaIcon && (
              <Icon
                id={stepForButton.ctaIcon}
                className="mr-2"
                width={16}
                height={16}
              />
            )}
            {stepForButton.cta}
          </>
        ) : (
          data.order_status
        )}
      </Button>
    </div>
  )
}
