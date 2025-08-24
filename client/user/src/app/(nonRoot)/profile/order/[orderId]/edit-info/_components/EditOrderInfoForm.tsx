'use client'

import { useOrderDetail, useUpdateOrderInfo } from '@/api'
import type { Address } from '@/api/auth'
import { Button, InputField } from '@tookscan/components'
import { useBottomSheet, useToast } from '@tookscan/hooks'
import { DELIVERY_OPTIONS, formatPhone } from '@tookscan/utils'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { Controller, FormProvider, useForm } from 'react-hook-form'
import { ActionButtons } from '../../../_components/ActionButtons'
import { OrderSummary } from '../../../_components/OrderSummary'
import { AddressInput } from '../../_components/AddressInput'
import { DeliveryRequestSelect } from '../../_components/DeleveryRequest'
import OrderEditBlockedModal from '../../_components/OrderEditBlockedModal'
import { EmailInput } from './form/EmailInput'

type FormValues = {
  phoneNumber: string
  email: string
  address: Address
  deliveryRequest?: string
  customDeliveryRequest?: string
  sameAsMemberInfo?: boolean
}

interface Props {
  orderId: string
}

export default function EditOrderInfoForm({ orderId }: Props) {
  const router = useRouter()
  const { showToast } = useToast()
  const { open: openSheet } = useBottomSheet()

  const { data } = useOrderDetail(orderId)

  const order = data?.data
  const isDeleveryOption = DELIVERY_OPTIONS.slice(1, -1).includes(
    order?.delivery_request || ' '
  )

  const methods = useForm<FormValues>({
    mode: 'onChange',
    ...(order && {
      defaultValues: {
        address: order.address,
        phoneNumber: formatPhone(order.phone_number),
        email: order.email,
        deliveryRequest: isDeleveryOption
          ? order.delivery_request
          : order.delivery_request
            ? '직접 입력'
            : '선택안함',
        customDeliveryRequest: isDeleveryOption
          ? undefined
          : order.delivery_request,
        sameAsMemberInfo: false,
      },
      values: {
        address: order.address,
        phoneNumber: formatPhone(order.phone_number),
        email: order.email,
        deliveryRequest: isDeleveryOption
          ? order.delivery_request
          : order.delivery_request
            ? '직접 입력'
            : '선택안함',
        customDeliveryRequest: isDeleveryOption
          ? undefined
          : order.delivery_request,
        sameAsMemberInfo: false,
      },
    }),
  })

  const {
    watch,
    handleSubmit,
    control,
    formState: { isValid },
  } = methods

  const useUserInfo = watch('sameAsMemberInfo')

  const { mutate: updateOrderInfo } = useUpdateOrderInfo(orderId, {
    onError: (error) => {
      if (error.error.code === 40052) {
        openSheet(<OrderEditBlockedModal />)
      }
      showToast('주문 수정 중 오류가 발생했습니다.', 'default')
    },
  })

  useEffect(() => {
    if (!order) return

    const invalidOrderStatus = [
      'ALL_COMPLETED',
      'AS',
      'CANCEL',
      'RECOVERY_IN_PROGRESS',
      'POST_WAITING',
    ]

    if (invalidOrderStatus.includes(order.order_status)) {
      return router.back()
    }
  }, [order, router])

  if (!order) return

  const hasSpecialRecoveryOption = order.documents.some(
    (doc) => doc.recovery_option === 'RAW' || doc.recovery_option === 'SPRING'
  )

  const onSubmit = (data: FormValues) => {
    const payload =
      order.order_status === 'APPLY_COMPLETED'
        ? {
            email: data.email,
            address: data.address,
            delivery_request:
              data.customDeliveryRequest ||
              (data.deliveryRequest === '선택안함'
                ? ''
                : data.deliveryRequest) ||
              null,
          }
        : { email: data.email }

    updateOrderInfo(payload, {
      onSuccess: () => {
        showToast('주문 정보를 수정했어요.')
        router.push(`/profile/order/${orderId}`)
      },
    })
  }

  return (
    <div className="bg-black-100 mb-20">
      <div className="mx-auto max-w-3xl">
        <div className="mb-4 bg-white px-6 pb-8 pt-8">
          <p className="btn1 text-text-normal mb-2">주문 정보</p>
          <OrderSummary order={order} />
        </div>
      </div>
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mx-auto max-w-3xl bg-white px-6 py-8">
            <div className="space-y-8">
              <Controller
                control={control}
                name="phoneNumber"
                render={({ field }) => (
                  <div>
                    <label className="btn1 text-text-normal">휴대폰 번호</label>
                    <p className="caption1 text-text-alternative">
                      카카오 알림톡으로 주문 및 배송 안내를 보내드려요.
                    </p>
                    <InputField
                      {...field}
                      type="tel"
                      readOnly
                      className="mt-2 max-w-full"
                      helperText="휴대폰 번호는 수정할 수 없어요."
                    />
                  </div>
                )}
              />
              <EmailInput />
              {hasSpecialRecoveryOption && (
                <div>
                  <AddressInput
                    disabled={
                      useUserInfo || order.order_status !== 'APPLY_COMPLETED'
                    }
                  />
                  <DeliveryRequestSelect
                    disabled={
                      useUserInfo || order.order_status !== 'APPLY_COMPLETED'
                    }
                  />
                </div>
              )}
            </div>
          </div>
          <div className="hidden justify-center gap-2 bg-white pt-5 lg:flex">
            <Button
              type="button"
              className="w-[200px]"
              variant="secondary"
              onClick={() => router.push(`/profile/order/${orderId}`)}
            >
              취소
            </Button>
            <Button
              type="submit"
              variant="primary"
              className="w-[200px]"
              disabled={!isValid}
            >
              수정
            </Button>
          </div>
          <ActionButtons
            cancelText="취소"
            confirmText="수정"
            onCancel={() => router.push(`/profile/order/${orderId}`)}
            disabled={!isValid}
            className="lg:hidden"
          />
        </form>
      </FormProvider>
    </div>
  )
}
