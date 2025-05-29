'use client'

import { getOrderDetail } from '@/api'
import type { Address } from '@/types'
import { useQuery } from '@tanstack/react-query'
import { Button } from '@tookscan/components'
import { DELIVERY_OPTIONS } from '@tookscan/utils'
import { useParams } from 'next/navigation'
import { FormProvider, useForm } from 'react-hook-form'
import { AddressInput } from '../../../_components/AddressInput'
import { DeliveryRequestSelect } from '../../../_components/DeleveryRequest'

export interface ShippingInfoFormValues {
  email: string
  address: Address
  deliveryRequest?: string
  customDeliveryRequest?: string
}

interface ShippingInfoFormProps {
  onSubmit: (data: ShippingInfoFormValues) => void
}

export default function ShippingInfoForm({ onSubmit }: ShippingInfoFormProps) {
  const params = useParams()
  const orderId = params.orderId as string

  const { data, isLoading } = useQuery({
    queryKey: ['order', orderId],
    ...(orderId && { queryFn: () => getOrderDetail(orderId) }),
    enabled: !!orderId,
  })

  const order = data?.data

  const isDeleveryOption = DELIVERY_OPTIONS.slice(1, -1).includes(
    order?.delivery_request || ' '
  )

  const methods = useForm<ShippingInfoFormValues>({
    defaultValues: {
      address: order?.address,
      email: order?.email,
      deliveryRequest: isDeleveryOption
        ? order?.delivery_request
        : order?.delivery_request
          ? '직접 입력'
          : '선택안함',
      customDeliveryRequest: isDeleveryOption
        ? undefined
        : order?.delivery_request,
    },
    mode: 'onChange',
  })

  if (isLoading) return <></>

  return (
    <div className="px-4 py-8">
      <div className="mx-2 mb-4 pb-4">
        <p className="title1 text-text-normal mb-1">
          스캔한 책을 받을
          <br /> 주소 정보를 확인해주세요
        </p>
        <p className="body2 text-text-alternative">
          선택하신 옵션(낱장 또는 스프링 제본)으로
          <br /> 책을 복원 후 아래 주소로 돌려드려요.
        </p>
      </div>
      <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(onSubmit)} className="mx-2">
          <AddressInput />
          <DeliveryRequestSelect />
          <div className="fixed bottom-0 left-0 w-full">
            <Button
              type="submit"
              variant="primary"
              className="h-[70px] w-full rounded-none"
              disabled={!methods.formState.isValid}
            >
              <span className="h2">배송지 확인 완료</span>
            </Button>
          </div>
        </form>
      </FormProvider>
    </div>
  )
}
