'use client'

import { CheckoutPage, OrderInfo } from '@/components'
import type { Order } from '@/types'
import { steps } from '@/utils/order'
import { Button, Icon } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import { devConsole } from '@tookscan/utils'
import { useRouter } from 'next/navigation'
import { DeliveryTracking } from './'

export const OrderActionButton = ({
  data,
  guest,
}: {
  data: Order
  guest?: boolean
}) => {
  const { openModal } = useModal()
  const router = useRouter()
  const getVariant = () => {
    switch (data.order_status) {
      case 'SCAN_IN_PROGRESS':
      case 'PAYMENT_COMPLETED':
      case 'PAYMENT_WAITING':
        return 'primary'
      case 'ALL_COMPLETED':
        return 'tertiary'
      case 'APPLY_COMPLETED':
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
      // 동작 없음
    } else if (status === 'PAYMENT_WAITING') {
      openModal(
        <CheckoutPage
          data={data}
          lastPath={guest ? '/guest/order/check' : '/profile/order'}
        />
      )
    } else if (status === 'PAYMENT_COMPLETED') {
      router.push(
        `/apply/scan?order=${encodeURIComponent(data.order_number)}&name=${encodeURIComponent(data.receiver_name)}&id=${data.id}`
      )
    } else if (status === 'SCAN_IN_PROGRESS') {
      router.push(
        `/apply/scan/progress?order=${encodeURIComponent(data.order_number)}&name=${encodeURIComponent(data.receiver_name)}&id=${data.id}`
      )
    } else if (status === 'ALL_COMPLETED') {
      openModal(<DeliveryTracking orderData={data} isLogin={!guest} />)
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
