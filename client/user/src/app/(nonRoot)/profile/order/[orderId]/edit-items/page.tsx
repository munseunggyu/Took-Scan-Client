/* eslint-disable max-lines */
'use client'

import type { UpdateOrderHistoryRequest } from '@/api'
import {
  useCancelOrder,
  useEstimatedOrderPrice,
  useOrderDetail,
  useUpdateOrderHistory,
} from '@/api'
import { estimateOrderPrice } from '@/api/order/apis'
import { AppliedCoupon } from '@/components'
import { OneDayCard } from '@/components/Order/form'
import type { Document, OrderDocuments, RecoveryOption } from '@/types'
import { couponDiscountMessage } from '@/utils'
import { Button, Divider } from '@tookscan/components'
import { useBottomSheet, useToast } from '@tookscan/hooks'
import { useParams, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { ActionButtons } from '../../_components/ActionButtons'
import ConfirmBottomSheet from '../../_components/ConfirmBottomSheet'
import { FullScreenModal } from '../../_components/FullScreenModal'
import { OrderPayment } from '../../_components/OrderPayment'
import { OrderSummary } from '../../_components/OrderSummary'
import OrderEditBlockedModal from '../_components/OrderEditBlockedModal'
import { useFullScreenModal } from '../_hooks/useFullScreenModal'
import AddItemForm from './_components/form/AddItemForm'
import type { ShippingInfoFormValues } from './_components/form/ShippingInfoForm'
import ShippingInfoForm from './_components/form/ShippingInfoForm'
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
    isOpen: isOpenEditItemModal,
    openModal: openEditItemModal,
    closeModal: closeEditItemModal,
  } = useFullScreenModal()

  const {
    isOpen: isOpenShippingInfoModal,
    openModal: openShippingInfoModal,
    closeModal: closeShippingInfoModal,
  } = useFullScreenModal()
  const { open: openSheet, close: closeSheet } = useBottomSheet()
  const [editValues, setEditValues] = useState<
    (Document & { id: string }) | null
  >()
  const [editIndex, setEditIndex] = useState<number | null>()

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
      showToast('주문 수정 중 오류가 발생했습니다.')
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
      is_ocr_enabled: doc.is_ocr_enabled || false,
      is_checked: true,
    })),
    is_one_day_scan: isOneDayScan,
    ...(orderData?.coupon_id && {
      coupon_id: orderData.coupon_id as unknown as string,
    }),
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
          estimated_one_day_scan_price: 0,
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
        showToast('주문을 취소했어요.')
        closeSheet()
      },
    })
  }

  const handleEditItem = (doc: OrderDocuments, index: number) => {
    setEditValues({
      id: doc.id,
      name: doc.name,
      page: doc.page_count,
      price: doc.document_price,
      recovery_option: doc.recovery_option,
      is_ocr_enabled: doc.is_ocr_enabled || false,
    })
    setEditIndex(index)
    openEditItemModal()
  }

  const onAddItem = async (item: {
    name: string
    page: number
    recovery_option: RecoveryOption
    is_ocr_enabled: boolean
  }) => {
    const currentDocuments = getValues('documents')

    // 새로운 문서를 포함한 전체 문서 목록으로 estimate API 호출
    const allDocuments = [
      ...currentDocuments.map((doc) => ({
        name: doc.name,
        page_count: doc.page_count,
        recovery_option: doc.recovery_option,
        is_ocr_enabled: doc.is_ocr_enabled || false,
        is_checked: true,
      })),
      {
        name: item.name,
        page_count: item.page,
        recovery_option: item.recovery_option,
        is_ocr_enabled: item.is_ocr_enabled || false,
        is_checked: true,
      },
    ]

    // estimate API를 직접 호출하여 가격 계산
    const estimatedPrice = await estimateOrderPrice({
      documents: allDocuments,
      is_one_day_scan: isOneDayScan,
      ...(orderData?.coupon_id && {
        coupon_id: orderData.coupon_id as unknown as string,
      }),
    })

    // estimate 결과에서 새로 추가된 문서의 가격 정보 추출 (마지막 요소)
    const estimatedDocument =
      estimatedPrice.data.documents[estimatedPrice.data.documents.length - 1]

    const cutting_price = estimatedDocument.cutting_price
    const document_price = estimatedDocument.document_price
    const ocr_price = estimatedDocument.ocr_price
    const one_day_scan_price = estimatedDocument.one_day_scan_price
    const recovery_price = estimatedDocument.recovery_price
    const page_price = estimatedDocument.page_price

    const updatedDocuments = [
      ...currentDocuments,
      {
        id: '', // ID will be set by the backend
        cutting_price,
        document_price,
        is_ocr_enabled: item.is_ocr_enabled || false,
        name: item.name,
        ocr_price,
        one_day_scan_price,
        page_count: item.page,
        recovery_option: item.recovery_option,
        recovery_price,
        page_price,
        estimated_one_day_scan_price: one_day_scan_price,
        estimated_ocr_price: ocr_price,
      },
    ]
    setValue('documents', updatedDocuments)
    closeAddItemModal()
  }

  const onEditItem = async (item: {
    id?: string
    name: string
    page: number
    recovery_option: RecoveryOption
    is_ocr_enabled: boolean
  }) => {
    const currentDocuments = getValues('documents')

    // 수정된 문서를 포함한 전체 문서 목록으로 estimate API 호출
    const allDocuments = [
      ...currentDocuments
        .filter((_, index) => index !== editIndex)
        .map((doc) => ({
          name: doc.name,
          page_count: doc.page_count,
          recovery_option: doc.recovery_option,
          is_ocr_enabled: doc.is_ocr_enabled || false,
          is_checked: true,
        })),
      {
        name: item.name,
        page_count: item.page,
        recovery_option: item.recovery_option,
        is_ocr_enabled: item.is_ocr_enabled || false,
        is_checked: true,
      },
    ]

    // estimate API를 직접 호출하여 가격 계산
    const estimatedPrice = await estimateOrderPrice({
      documents: allDocuments,
      is_one_day_scan: isOneDayScan,
      ...(orderData?.coupon_id && {
        coupon_id: orderData.coupon_id as unknown as string,
      }),
    })

    // estimate 결과에서 수정된 문서의 가격 정보 추출 (마지막 요소)
    const estimatedDocument =
      estimatedPrice.data.documents[estimatedPrice.data.documents.length - 1]

    const cutting_price = estimatedDocument.cutting_price
    const document_price = estimatedDocument.document_price
    const ocr_price = estimatedDocument.ocr_price
    const one_day_scan_price = estimatedDocument.one_day_scan_price
    const recovery_price = estimatedDocument.recovery_price
    const page_price = estimatedDocument.page_price

    const updatedDocument = {
      id: item.id,
      cutting_price,
      document_price,
      is_ocr_enabled: item.is_ocr_enabled || false,
      name: item.name,
      ocr_price,
      one_day_scan_price,
      page_count: item.page,
      recovery_option: item.recovery_option,
      recovery_price,
      page_price,
      estimated_one_day_scan_price: one_day_scan_price,
      estimated_ocr_price: ocr_price,
    }

    const updatedDocuments = [...currentDocuments]
    updatedDocuments[editIndex] = updatedDocument

    setValue('documents', updatedDocuments)
    closeEditItemModal()
    setEditValues(null)
    setEditIndex(null)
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

    if (!orderData.address?.address_name && hasSpecialRecoveryOption) {
      openShippingInfoModal()
      return
    }

    updateOrder(data, {
      onSuccess: () => {
        showToast('주문 내역을 수정했어요.')
        router.push(`/profile/order/${orderId}`)
      },
    })
  }

  const handleShippingInfo = (data: ShippingInfoFormValues) => {
    const documents = getValues('documents')
    const hasOneDayScan = getValues('is_one_day_scan')
    const updatedDocuments = documents.map((doc) => ({
      id: doc.id,
      name: doc.name,
      page_count: doc.page_count,
      recovery_option: doc.recovery_option,
      is_ocr_enabled: doc.is_ocr_enabled || false,
    }))

    const updateData: UpdateOrderHistoryRequest = {
      documents: updatedDocuments,
      is_one_day_scan: hasOneDayScan,
      address: data.address,
      delivery_request:
        data.customDeliveryRequest ||
        (data.deliveryRequest === '선택안함' ? '' : data.deliveryRequest) ||
        null,
    }

    updateOrder(updateData, {
      onSuccess: () => {
        showToast('주문 내역을 수정했어요.')
        closeShippingInfoModal()
        router.push(`/profile/order/${orderId}`)
      },
    })
  }

  return (
    <div className="bg-black-100 mb-20">
      <div className="mx-auto max-w-3xl bg-white">
        <div className="px-6 pt-8">
          <h1 className="text-text-normal text-2xl font-bold">
            주문 내역 수정
          </h1>
        </div>
      </div>
      <div className="bg-black-100">
        <div className="mx-auto mb-4 max-w-3xl bg-white px-6 pb-8 pt-8">
          <p className="h3 text-text-normal mb-2">주문 정보</p>
          <OrderSummary order={orderData} />
        </div>
        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mx-auto max-w-3xl bg-white px-6 py-8">
              <OrderItemsSection
                onAddItem={openAddItemModal}
                onEditItem={handleEditItem}
              />
              <div className="my-6">
                <OneDayCard
                  estimated_one_day_scan_price={
                    estimated?.estimated_one_day_scan_price || 0
                  }
                />
              </div>
              {orderData.coupon_name && (
                <Divider size="md" className="bg-black-100 mx-[-24px] my-6" />
              )}
              <AppliedCoupon
                name={orderData.coupon_name}
                description={orderData.coupon_description}
                start_date={orderData.coupon_start_date}
                end_date={orderData.coupon_end_date}
                discountMessage={couponDiscountMessage(
                  orderData.coupon_type,
                  orderData.coupon_price,
                  orderData.coupon_percentage
                )}
                isOrderDetail
              />
              {orderData.coupon_name ? (
                <Divider size="md" className="bg-black-100 mx-[-24px] my-6" />
              ) : (
                <div className="mb-8" />
              )}
              <OrderPayment
                order={{
                  ...orderData,
                  documents_price: estimated?.documents_price || 0,
                  cutting_price: estimated?.cutting_price || 0,
                  one_day_scan_price: estimated?.one_day_scan_price || 0,
                  delivery_price: estimated?.delivery_price || 0,
                  coupon_price: estimated?.coupon_price || 0,
                  payment_total: estimated?.payment_total || 0,
                  is_one_day_scan: isOneDayScan,
                }}
              />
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
                disabled={!formState.isValid}
              >
                수정
              </Button>
            </div>
            <ActionButtons
              cancelText="취소"
              confirmText="수정"
              onCancel={() => router.push(`/profile/order/${orderId}`)}
              disabled={!formState.isValid}
              className="lg:hidden"
            />
          </form>
        </FormProvider>

        <FullScreenModal
          isOpen={isOpenAddItemModal}
          onClose={closeAddItemModal}
          title="주문 수정"
        >
          <AddItemForm onAddItem={onAddItem} />
        </FullScreenModal>
        <FullScreenModal
          isOpen={isOpenEditItemModal}
          onClose={closeEditItemModal}
          title="주문 수정"
        >
          <AddItemForm onAddItem={onEditItem} defaultValues={editValues} />
        </FullScreenModal>
        <FullScreenModal
          isOpen={isOpenShippingInfoModal}
          onClose={closeShippingInfoModal}
          title="배송지 확인"
        >
          <ShippingInfoForm onSubmit={handleShippingInfo} />
        </FullScreenModal>
      </div>
    </div>
  )
}
