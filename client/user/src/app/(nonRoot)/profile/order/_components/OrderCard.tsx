/* eslint-disable max-lines */
'use client'

import { useCancelOrder } from '@/api/order'
import { CheckoutPage, StatusMessage } from '@/components'
import type { Order } from '@/types'
import { Button, Divider, Icon } from '@tookscan/components'
import { useBottomSheet, useCopy, useModal, useToast } from '@tookscan/hooks'
import { formatWon, restoreOptions } from '@tookscan/utils'
import clsx from 'clsx'
import { useRouter } from 'next/navigation'
import { StatusSection, TrackingModal } from '.'

interface OrderCardProps {
  data: Order
  customerKey: string
}

export const OrderCard = ({ data, customerKey }: OrderCardProps) => {
  const { mutate: cancelOrder } = useCancelOrder()
  const copy = useCopy()
  const router = useRouter()
  const { openModal } = useModal()
  const { showToast } = useToast()
  const { open, close } = useBottomSheet()

  const handlePayment = () => {
    openModal(
      <CheckoutPage
        orderName={data.documents[0].name}
        orderNumber={data.order_number}
        paymentTotal={data.payment_total}
        customerEmail={data.delivery_info.email}
        customerName={data.delivery_info.receiver_name}
        customerMobilePhone={data.delivery_info.phone_number}
        customerKey={customerKey}
      />
    )
  }

  const handleCancelOrder = () => {
    open(
      <div className="">
        <div className="space-y-4 p-8">
          <strong className="h1">주문을 취소 하시겠어요?</strong>
          <p className="body2">
            주문을 취소하시면 작성하신 내용이 모두 사라져서 처음부터 다시
            작성해야 해요.
          </p>
        </div>
        <div className="flex gap-2 px-6 py-5">
          <Button
            onClick={close}
            variant="secondary"
            size="md"
            className="w-full"
          >
            유지하기
          </Button>
          <Button
            variant="primary"
            size="md"
            className="w-full"
            onClick={() => {
              cancelOrder(data.id, {
                onSuccess: () => {
                  close()
                  showToast('주문을 취소했어요')
                },
              })
            }}
          >
            취소하기
          </Button>
        </div>
      </div>
    )
  }

  const orderStatusSteps = [
    {
      label: '주문 완료',
      value: 'APPLY_COMPLETED',
      color: 'normal',
    },
    {
      label: '주문 완료',
      value: 'COMPANY_ARRIVED',
      color: 'normal',
    },
    {
      label: '결제 대기',
      value: 'PAYMENT_WAITING',
      color: 'error',
    },
    {
      label: '결제 완료',
      value: 'PAYMENT_COMPLETED',
      color: 'blue-primary',
    },
    {
      label: '결제 완료',
      value: 'SCAN_IN_PROGRESS',
      color: 'blue-primary',
    },
    {
      label: '결제 완료',
      value: 'SCAN_COMPLETED',
      color: 'blue-primary',
    },
    {
      label: '스캔 완료',
      value: 'POST_WAITING',
      color: 'success-dark',
    },
    {
      label: '스캔 완료',
      value: 'RECOVERY_IN_PROGRESS',
      color: 'success-dark',
    },
    {
      label: '스캔 완료',
      value: 'ALL_COMPLETED',
      color: 'success-dark',
    },
    {
      label: '주문 취소',
      value: 'CANCEL',
      color: 'text-assistive',
    },
  ]

  const renderStatusSection = (data: Order, handlePayment: () => void) => {
    switch (data.order_status) {
      case 'APPLY_COMPLETED':
        return (
          <StatusSection
            label="예상 금액"
            amount={data.payment_total}
            amountClass="text-error"
            messageColor="red"
            message={
              <span className="caption1 text-error self-center">
                {data.delivery_expiration_date} 까지 책을 꼭 보내주세요!
              </span>
            }
          />
        )
      case 'COMPANY_ARRIVED':
        return (
          <StatusSection
            label="예상 금액"
            amount={data.payment_total}
            amountClass="text-error"
            messageColor="blue"
            isTwoLine
            message={
              <span className="caption1 self-center text-[#3550FF]">
                <span className="btn2">
                  보내주신 책이 툭스캔 사무실에 잘 도착했어요.
                </span>
                <br />
                책을 확인하고 견적 금액을 보내드릴 예정이니, 조금만
                기다려주세요!
              </span>
            }
          />
        )
      case 'PAYMENT_WAITING':
        return (
          <div className="space-y-2">
            <Button onClick={handlePayment} size="md" className="btn1 w-full">
              {formatWon(data.payment_total)} 결제 하기
            </Button>
            <StatusMessage color="red">
              <span className="caption1 text-error self-center">
                {data.payment_expiration_date} 까지 꼭 결제해주세요!
              </span>
            </StatusMessage>
          </div>
        )
      default:
        return (
          <StatusSection
            label="결제 금액"
            amount={data.payment_total}
            amountClass="text-blue-primary"
            messageColor={undefined}
            message={
              data.is_delivery &&
              data.order_status === 'ALL_COMPLETED' && (
                <Button
                  className="h-[46px] w-full"
                  variant="secondary"
                  onClick={() => {
                    open(
                      <TrackingModal
                        tracking_number={data.delivery_info.tracking_number}
                        isDelivering={data.is_delivery}
                        close={close}
                      />
                    )
                  }}
                >
                  배송조회
                </Button>
              )
            }
          />
        )
    }
  }

  const statusUi = orderStatusSteps.find(
    (step) => step.value === data.order_status
  )
  const moveToDetail = () => {
    router.push(`/profile/order/${data.id}`)
  }

  return (
    <div className="w-full space-y-3 rounded-xl bg-white p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          <strong className={clsx('h3', `text-${statusUi?.color}`)}>
            {statusUi?.label}
          </strong>
          {data.order_status === 'PAYMENT_COMPLETED' ||
          data.order_status === 'SCAN_IN_PROGRESS' ||
          data.order_status === 'SCAN_COMPLETED' ? (
            <div className="text-success-dark btn2 rounded-[100px] bg-[#00E6761F]/20 px-2 py-0.5">
              스캔 중
            </div>
          ) : null}
        </div>
        {data.order_status === 'APPLY_COMPLETED' && (
          <button onClick={handleCancelOrder}>
            <Icon width={16} height={16} id="close" className="text-black" />
          </button>
        )}
      </div>

      <Divider />

      <div className="flex items-center justify-between">
        <span className="btn1 flex items-center gap-[2px]">
          {data.order_number}
          <button
            onClick={() => copy(data.order_number, '주문번호를 복사했어요')}
          >
            <Icon width={9} height={11} id="duplicate-2" />
          </button>
        </span>
        <button
          type="button"
          className="caption1 text-text-alternative flex items-center gap-[2px]"
          onClick={moveToDetail}
        >
          상세보기
          <Icon
            width={12}
            height={12}
            id="arrow"
            className={'rotate-[-90deg]'}
          />
        </button>
      </div>
      <ul
        className="body2 text-text-alternative list-none p-0"
        onClick={moveToDetail}
      >
        {data.documents?.slice(0, 5).map((document, index) => (
          <li key={index} className="">
            <div className="w-full truncate">
              {document.name} / {formatWon(document.page_count, false)}P /{' '}
              {document.recovery_option === 'SPRING'
                ? '스프링 제본'
                : restoreOptions().find(
                    (option) => option.type === document.recovery_option
                  )?.label}{' '}
              / {document.is_ocr_enabled ? 'OCR 사용' : 'OCR 미사용'}
            </div>
          </li>
        ))}
        {data.documents?.length > 5 && (
          <li>
            <p>외 {data.documents?.length - 5}권</p>
          </li>
        )}
      </ul>
      <Divider />
      {renderStatusSection(data, handlePayment)}
    </div>
  )
}
