/* eslint-disable max-lines */
'use client'

import type { UpdateOrderHistoryRequest } from '@/api'
import {
  useCancelOrder,
  useEstimatedOrderPrice,
  useOrderDetail,
  useUpdateOrderHistory,
} from '@/api'
import type { OrderDocuments, RecoveryOption } from '@/types'
import { useBottomSheet, useToast } from '@tookscan/hooks'
import {
  PRICE_PER_ONEDAY_SCAN,
  PRICE_PER_PAGE,
  RESTORE_OPTIONS,
} from '@tookscan/utils'
import { useParams, useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { ActionButtons } from '../../_components/ActionButtons'
import ConfirmBottomSheet from '../../_components/ConfirmBottomSheet'
import { FullScreenModal } from '../../_components/FullScreenModal'
import OrderDetailBackButton from '../../_components/OrderDetailBackButton'
import { OrderPayment } from '../../_components/OrderPayment'
import { OrderSummary } from '../../_components/OrderSummary'
import OrderEditBlockedModal from '../_components/OrderEditBlockedModal'
import { useFullScreenModal } from '../_hooks/useFullScreenModal'
import AddItemForm from './_components/form/AddItemForm'
import type { ShippingInfoFormValues } from './_components/form/ShippingInfoForm'
import ShippingInfoForm from './_components/form/ShippingInfoForm'
import { DiscountCouponSection } from './_components/section/DiscountCouponSection'
import { OneDayScanSection } from './_components/section/OneDayScanSection'
import { OrderItemsSection } from './_components/section/OrderItemsSection'

interface FormValues {
  documents: OrderDocuments[]
  is_one_day_scan: boolean
}

export default function OrderModificationForm() {
  const params = useParams()
  const orderId = params.orderId as string
  const router = useRouter()
  const { showToast } = useToast()
  const {
    isOpen: isOpenAddItemModal,
    openModal: openAddItemModal,
    closeModal: closeAddItemModal,
  } = useFullScreenModal()
  const {
    isOpen: isOpenShippingInfoModal,
    openModal: openShippingInfoModal,
    closeModal: closeShippingInfoModal,
  } = useFullScreenModal()
  const { open: openSheet, close: closeSheet } = useBottomSheet()

  const { data, isLoading } = useOrderDetail(orderId)

  const orderData = data?.data

  const orderFormData: FormValues = {
    documents: orderData?.documents || [],
    is_one_day_scan: !!orderData?.is_one_day_scan,
  }

  const defaultValues: FormValues = {
    documents: [],
    is_one_day_scan: false,
  }

  const { mutate: updateOrder } = useUpdateOrderHistory(orderId, {
    onError: (error) => {
      if (error.error.code === 40052) {
        openSheet(<OrderEditBlockedModal />)
        return
      }
      showToast('주문 수정 중 오류가 발생했습니다.', 'default')
    },
  })

  const methods = useForm<FormValues>({
    defaultValues: orderFormData || defaultValues,
    values: orderFormData,
    mode: 'onChange',
  })

  const { watch, getValues, setValue, handleSubmit, formState } = methods

  const documents = watch('documents')
  const isOneDayScan = watch('is_one_day_scan')

  const { data: estimatedPrice } = useEstimatedOrderPrice({
    documents: documents.map((doc) => ({
      name: doc.name,
      page_count: doc.page_count,
      recovery_option: doc.recovery_option,
      is_ocr_enabled: doc.is_ocr_enabled,
    })),
    is_one_day_scan: isOneDayScan,
    ...(orderData?.coupon_id && { coupon_id: orderData.coupon_id }),
  })

  const estimated =
    documents.length > 0
      ? estimatedPrice?.data
      : {
          documents: [],
          documents_price: 0,
          cutting_price: 0,
          one_day_scan_price: 0,
          delivery_price: 0,
          coupon_price: 0,
          payment_total: 0,
        }

  const { mutate: cancelOrder } = useCancelOrder({
    onError: (error) => {
      if (error.error.code === 40052) {
        openSheet(<OrderEditBlockedModal />)
      }
    },
  })

  useEffect(() => {
    if (!orderData) return
    if (orderData.order_status !== 'APPLY_COMPLETED') {
      return router.back()
    }
  }, [orderData, router])

  if (isLoading || !orderData) {
    return <></>
  }

  const onCancelOrder = () => {
    cancelOrder(orderId, {
      onSuccess: () => {
        router.push('/profile/order')
        showToast('주문을 취소했어요.', 'default')
        closeSheet()
      },
    })
  }

  const handleAddItem = (item: {
    name: string
    page: number
    recovery_option: RecoveryOption
  }) => {
    const currentDocuments = getValues('documents')
    const recovery = RESTORE_OPTIONS.find(
      (opt) => opt.type === item.recovery_option
    )
    const document_price = item.page * PRICE_PER_PAGE

    const updatedDocuments = [
      ...currentDocuments,
      {
        cutting_price: recovery?.price || 0,
        document_price,
        name: item.name,
        one_day_scan_price: document_price + item.page * PRICE_PER_ONEDAY_SCAN,
        page_count: item.page,
        recovery_option: item.recovery_option,
        recovery_price: recovery?.price || 0,
        is_ocr_enabled: true,
      },
    ]
    setValue('documents', updatedDocuments)
    closeAddItemModal()
    showToast(`${item.name} 책을 담았어요`, 'default')
  }

  const onSubmit = (data: FormValues) => {
    if (data.documents.length === 0) {
      openSheet(
        <ConfirmBottomSheet
          title={`주문 내역이 0권이에요\n주문을 취소하시겠어요?`}
          description="주문을 취소하게 되면 작성하신 내용이 모두 사라져서 처음부터 다시 작성해야 해요."
          confirmText="네, 주문 취소할게요"
          cancelText="아니오, 책 담을게요"
          onConfirm={onCancelOrder}
        />
      )
      return
    }

    const hasSpecialRecoveryOption = data.documents.some(
      (doc) => doc.recovery_option === 'RAW' || doc.recovery_option === 'SPRING'
    )

    if (!orderData.address.address_name && hasSpecialRecoveryOption) {
      openShippingInfoModal()
      return
    }

    updateOrder(data, {
      onSuccess: () => {
        showToast('주문이 성공적으로 수정되었습니다.', 'default')
        router.push(`/profile/order/${orderId}`)
      },
    })
  }

  const handleShippingInfo = (data: ShippingInfoFormValues) => {
    const documents = getValues('documents')
    const hasOneDayScan = getValues('is_one_day_scan')
    const updatedDocuments = documents.map((doc) => ({
      name: doc.name,
      page_count: doc.page_count,
      recovery_option: doc.recovery_option,
    }))

    const updateData: UpdateOrderHistoryRequest = {
      documents: updatedDocuments,
      is_one_day_scan: hasOneDayScan,
      address: data.address,
      delivery_request:
        data.customDeliveryRequest || data.deliveryRequest === '선택안함'
          ? ''
          : data.deliveryRequest,
    }

    updateOrder(updateData, {
      onSuccess: () => {
        showToast('주문이 성공적으로 수정되었습니다.', 'default')
        closeShippingInfoModal()
        router.push(`/profile/order/${orderId}`)
      },
    })
  }

  return (
    <div className="mx-auto max-w-3xl bg-white pb-20">
      <OrderDetailBackButton
        title="주문 내역 수정"
        href={`/profile/order/${orderId}`}
      />
      <div className="bg-blue-secondary">
        <div className="mb-4 mt-8 bg-white px-6 pb-8">
          <p className="btn1 text-text-normal mb-2">주문 정보</p>
          <OrderSummary order={orderData} />
        </div>
        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mx-auto max-w-3xl bg-white px-6 py-8">
              <OrderItemsSection onAddItem={openAddItemModal} />
              <OneDayScanSection />
              <DiscountCouponSection order={orderData} />
              <OrderPayment
                order={{
                  ...orderData,
                  ...estimated,
                  is_one_day_scan: isOneDayScan,
                }}
              />
            </div>
            <ActionButtons
              cancelText="취소"
              confirmText="수정"
              onCancel={() => router.push(`/profile/order/${orderId}`)}
              disabled={!formState.isValid}
            />
          </form>
        </FormProvider>

        <FullScreenModal
          isOpen={isOpenAddItemModal}
          onClose={closeAddItemModal}
          title="주문 수정"
        >
          <AddItemForm onAddItem={handleAddItem} />
        </FullScreenModal>
        <FullScreenModal
          isOpen={isOpenShippingInfoModal}
          onClose={closeShippingInfoModal}
          title="주문 수정"
        >
          <ShippingInfoForm onSubmit={handleShippingInfo} />
        </FullScreenModal>
      </div>
    </div>
  )
}
