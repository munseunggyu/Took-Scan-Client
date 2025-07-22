'use client'

import type { InitialOrder, OrderDetail, RealDocument } from '@/api/orders'
import { InfoField } from '@/components/common'
import { Icon } from '@tookscan/components'
import { useEffect, useRef } from 'react'
import { FormProvider, useFieldArray, useForm } from 'react-hook-form'
import { DocumentsInfo, OrderPriceInfo } from '.'

interface Props {
  onClose: () => void
  initialOrder: InitialOrder
  orderDetailData: OrderDetail
  orderId: string
}

export const OriginalOrder = ({
  onClose,
  initialOrder,
  orderDetailData,
  orderId,
}: Props) => {
  const methods = useForm()
  const ref = useRef<HTMLDivElement>(null)
  const { fields } = useFieldArray({
    control: methods.control,
    name: 'documents',
  })
  // 밖영역 클릭 시 onClose 호출
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        onClose()
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [onClose])

  useEffect(() => {
    methods.reset({
      documents: initialOrder.initial_documents,
      payment_info: initialOrder.initial_payment_info,
    })
  }, [orderDetailData])
  return (
    <div className="z-2 fixed inset-0 flex items-center justify-center bg-black/50 p-4">
      <div
        ref={ref}
        className="relative w-full max-w-[1000px] overflow-hidden rounded-md bg-white shadow-lg"
      >
        <div className="flex items-center justify-between bg-black px-5 py-4 text-white">
          <h3>주문 신청서 원본</h3>
          <button onClick={onClose}>
            <Icon id="close" width={20} height={20} />
          </button>
        </div>
        <div className="bg-white px-5">
          <InfoField
            title="정보 상세"
            rows={[
              [
                { label: '주문번호', content: initialOrder.order_number },
                { label: '주문 일시', content: initialOrder.created_at },
              ],
            ]}
          />
          <FormProvider {...methods}>
            {orderDetailData && (
              <DocumentsInfo
                documents={orderDetailData?.documents}
                orderStatus={'APPLY_COMPLETED'}
                orderId={orderId}
                onAddDocument={() => {}}
                onRemoveDocument={() => {}}
                documentFields={fields as unknown as RealDocument[]}
                isOrderChangeableStatus={false}
                initialOrder={orderDetailData?.initial_order}
                orderDetailData={orderDetailData}
                type="original"
              />
            )}
            <OrderPriceInfo
              isOrderChangeableStatus={false}
              paymentInfo={initialOrder.initial_payment_info}
              type="original"
            />
          </FormProvider>
        </div>
      </div>
    </div>
  )
}
