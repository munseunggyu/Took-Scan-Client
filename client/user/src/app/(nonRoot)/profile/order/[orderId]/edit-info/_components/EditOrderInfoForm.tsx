'use client'

import { getUserSummaries, useOrderDetail, useUpdateOrderInfo } from '@/api'
import type { Address } from '@/types'
import { useQuery } from '@tanstack/react-query'
import { Icon, InputField } from '@tookscan/components'
import { useBottomSheet, useToast } from '@tookscan/hooks'
import { DELIVERY_OPTIONS } from '@tookscan/utils'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { Controller, FormProvider, useForm } from 'react-hook-form'
import { ActionButtons } from '../../../_components/ActionButtons'
import { OrderSummary } from '../../../_components/OrderSummary'
import { AddressInput } from '../../_components/AddressInput'
import { DeliveryRequestSelect } from '../../_components/DeleveryRequest'
import OrderEditBlockedModal from '../../_components/OrderEditBlockedModal'
import { EmailInput } from './form/EmailInput'

const formatPhone = (phone?: string): string => {
  if (!phone) return ''
  const raw = phone.replace(/\D/g, '').slice(0, 11)
  if (raw.length === 11) {
    return raw.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1-$2-$3')
  }
  return raw.replace(/^(\d{3})(\d{0,4})(\d{0,4})$/, (_, p1, p2, p3) =>
    [p1, p2, p3].filter(Boolean).join('-')
  )
}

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

  const { data: userInfo } = useQuery({
    queryKey: ['user'],
    queryFn: getUserSummaries,
  })

  const order = data?.data
  const isDeleveryOption = DELIVERY_OPTIONS.slice(1, -1).includes(
    order?.delivery_request || ' '
  )

  const methods = useForm<FormValues>({
    mode: 'onChange',
    defaultValues: {
      address: order?.address,
      phoneNumber: formatPhone(order?.phone_number),
      email: order?.email,
      deliveryRequest: isDeleveryOption
        ? order?.delivery_request
        : order?.delivery_request
          ? '직접 입력'
          : '선택안함',
      customDeliveryRequest: isDeleveryOption
        ? undefined
        : order?.delivery_request,
      sameAsMemberInfo: false,
    },
    values: order
      ? {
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
        }
      : undefined,
  })

  const {
    watch,
    setValue,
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
    if (order.order_status !== 'APPLY_COMPLETED') {
      return router.back()
    }
  }, [order, router])

  if (!order) return

  const hasSpecialRecoveryOption = order.documents.some(
    (doc) => doc.recovery_option === 'RAW' || doc.recovery_option === 'SPRING'
  )

  const handleUseUserInfoToggle = (checked: boolean) => {
    setValue('sameAsMemberInfo', checked)

    if (checked && userInfo) {
      if (userInfo.email) {
        setValue('email', userInfo.email, { shouldValidate: true })
      }
      if (userInfo.address) {
        setValue('address', userInfo.address, { shouldValidate: true })
      }
    }
  }

  const onSubmit = (data: FormValues) => {
    updateOrderInfo(
      {
        email: data.email,
        address: data.address,
        delivery_request:
          data.customDeliveryRequest || data.deliveryRequest === '선택안함'
            ? ''
            : data.deliveryRequest,
      },
      {
        onSuccess: () => {
          router.push(`/profile/order/${orderId}`)
        },
      }
    )
  }

  return (
    <div className="bg-blue-secondary">
      <div className="mb-4 mt-8 bg-white px-6 pb-8">
        <p className="btn1 text-text-normal mb-2">주문 정보</p>
        <OrderSummary order={order} />
      </div>
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mx-auto max-w-3xl bg-white px-6 py-8">
            <div className="space-y-8">
              <Controller
                name="sameAsMemberInfo"
                control={control}
                render={({ field: { value: checked, onChange } }) => (
                  <div className="flex items-center gap-2">
                    <label
                      className="flex cursor-pointer select-none items-center gap-2 py-1 text-sm"
                      role="checkbox"
                      aria-checked={checked}
                      tabIndex={0}
                      onClick={() => handleUseUserInfoToggle(!checked)}
                      onKeyDown={(e) => {
                        if (e.key === ' ' || e.key === 'Enter') {
                          e.preventDefault()
                          onChange(!checked)
                        }
                      }}
                    >
                      <div
                        className={`flex h-4 w-4 items-center justify-center rounded-full transition-colors ${
                          checked
                            ? 'bg-blue-primary text-white'
                            : 'border border-gray-300 bg-white'
                        }`}
                      >
                        {checked && <Icon id="check" className="text-white" />}
                      </div>
                      <span className="caption1 text-blue-primary">
                        회원 정보와 동일해요
                      </span>
                    </label>
                  </div>
                )}
              />

              <Controller
                control={control}
                name="phoneNumber"
                render={({ field }) => (
                  <div>
                    <label className="btn1 text-text-normal">휴대폰 번호</label>
                    <p className="caption1 text-text-alternative">
                      실시간으로 주문 및 PDF 배송 과정을 알려드려요.
                    </p>
                    <InputField
                      {...field}
                      type="phone"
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
                  <AddressInput disabled={useUserInfo} />
                  <DeliveryRequestSelect />
                </div>
              )}
            </div>
          </div>
          <ActionButtons
            cancelText="취소"
            confirmText="수정"
            onCancel={() => router.push(`/profile/order/${orderId}`)}
            disabled={!isValid}
          />
        </form>
      </FormProvider>
    </div>
  )
}
