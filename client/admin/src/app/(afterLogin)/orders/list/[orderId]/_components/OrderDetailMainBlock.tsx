'use client'
import type { Address } from '@/api/account'
import type { RealDocument } from '@/api/orders'
import { orderKeys, useGetOrderDetail } from '@/api/orders'
import {
  useCancelPayment,
  useDeleteOrder,
  usePatchOrderUserInfo,
  usePostOrderMemo,
} from '@/api/orders/mutations'
import { AdminAltModal } from '@/components/common'
import { useQueryClient } from '@tanstack/react-query'
import { AdminButton, Loading } from '@tookscan/components'
import { useModal, useToast } from '@tookscan/hooks'
import type { ErrorRes } from '@tookscan/types'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import {
  DocumentsInfo,
  OrderActionButton,
  OrderBasicInfo,
  OrderEtc,
  OrderInfoDetail,
  OrderPriceInfo,
  OrderUserInfo,
  PaymentApplyModal,
} from '.'
import { useDocumentEdit } from '../_hooks'
import { ADMIN_ORDER_STATUS_STEPS } from '../_utils/adminOrderStatus'

export interface OrderFormData {
  documents: RealDocument[]
  payment_info: {
    is_one_day_scan: boolean
    delivery_price: number
  }
  userInfo: {
    phone_number: string
    email: string
    address: Address
    delivery_request: string
  }
  etc: {
    is_as_in_progress: boolean
    order_memo: string
  }
}

interface Props {
  orderId: string
}

const initialAddress = {
  address_name: '',
  region_1depth_name: '',
  region_2depth_name: '',
  region_3depth_name: '',
  region_4depth_name: '',
  zone_code: '',
  address_detail: '',
  longitude: 0,
  latitude: 0,
}

export const OrderDetailMainBlock = ({ orderId }: Props) => {
  const queryClient = useQueryClient()
  const { showToast } = useToast()
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [editMode, setEditMode] = useState(false)
  const { data: orderDetailData } = useGetOrderDetail({ orderId })
  const { mutateAsync: deleteOrder } = useDeleteOrder()
  const { mutateAsync: postOrderMemo } = usePostOrderMemo(orderId)
  const {
    openModal: openCancelPaymentModal,
    closeModal: closeCancelPaymentModal,
  } = useModal()
  const {
    openModal: openPaymentApplyModal,
    closeModal: closePaymentApplyModal,
  } = useModal()

  const { mutateAsync: patchOrderUserInfo } = usePatchOrderUserInfo()
  const methods = useForm<OrderFormData>({
    defaultValues: {
      documents: [],
      payment_info: {
        is_one_day_scan: false,
        delivery_price: 0,
      },
      userInfo: {
        phone_number: '',
        email: '',
        address: initialAddress,
        delivery_request: '선택안함',
      },
      etc: {
        is_as_in_progress: false,
        order_memo: '',
      },
    },
  })

  const changeableStatus = ADMIN_ORDER_STATUS_STEPS.filter(
    (status) => status.index <= 2
  )
  const isShowDocumentTooltip = ADMIN_ORDER_STATUS_STEPS.filter(
    (status) => status.index <= 2
  ).some((status) => status.value === orderDetailData?.order_status)

  // 주문 상세 수정
  const isOrderChangeableStatus =
    changeableStatus.some(
      (status) => status.value === orderDetailData?.order_status
    ) && editMode
  const {
    documentFields,
    handleDocumentRemove,
    handleAddDocument,
    handleDocumentSubmit,
  } = useDocumentEdit({
    methods,
    orderId,
  })

  const deliveryId = orderDetailData?.user?.delivery_id

  const handlePatchOrderUserInfo = async () => {
    if (!deliveryId) return
    const data = methods.getValues()

    await patchOrderUserInfo({
      delivery_id: deliveryId,
      payload: {
        receiver_name: orderDetailData?.user?.name,
        phone_number: data.userInfo.phone_number,
        address: data.userInfo.address,
        email: data.userInfo.email,
        request: data.userInfo.delivery_request,
      },
    })
  }

  const handleSave = async () => {
    if (!editMode) {
      setEditMode(true)
      return
    }

    setIsLoading(true)
    try {
      await handlePatchOrderUserInfo()
      if (isOrderChangeableStatus) {
        await handleDocumentSubmit()
      }

      if (methods.getValues('etc.order_memo')) {
        await postOrderMemo({
          orderId,
          content: methods.getValues('etc.order_memo'),
          isAsInProgress: methods.getValues('etc.is_as_in_progress'),
        })
      }
      setEditMode(false)

      queryClient.invalidateQueries({
        queryKey: orderKeys.all,
        type: 'all',
      })
    } catch (error: unknown) {
      showToast(
        (error as ErrorRes).error?.message ?? '알 수 없는 오류가 발생했습니다.',
        'error'
      )
    } finally {
      setIsLoading(false)
    }
  }

  const resetForm = () => {
    if (!orderDetailData) return
    methods.reset({
      documents: orderDetailData.documents.map((doc) => ({
        ...doc,
        originalId: doc.id,
      })),
      payment_info: {
        is_one_day_scan: orderDetailData.payment_info.is_one_day_scan,
        delivery_price: orderDetailData.payment_info.delivery_price,
      },
      userInfo: {
        phone_number: orderDetailData.user.phone_number,
        email: orderDetailData.user.email,
        address: orderDetailData.user.address ?? initialAddress,
        delivery_request: orderDetailData.user.delivery_request || '선택안함',
      },
      etc: {
        is_as_in_progress: orderDetailData.is_as_in_progress,
        order_memo: orderDetailData.order_memo,
      },
    })
  }

  // 데이터 로드 후 폼 값 업데이트
  useEffect(() => {
    resetForm()
  }, [orderDetailData?.documents, methods])

  const handleCancelEditMode = () => {
    setEditMode(false)
    resetForm()
  }

  const { openModal, closeModal } = useModal()
  const handleCancelOrder = () => {
    openModal(
      <AdminAltModal
        title="주문 취소"
        isError
        image="/images/cancel-image.png"
        description="주문 취소"
        handleChangeOrderStatus={() => {
          deleteOrder([orderId])
          closeModal()
        }}
        closeModal={closeModal}
      />
    )
  }

  const handleOpenPaymentApplyModal = () => {
    openPaymentApplyModal(
      <PaymentApplyModal onClose={closePaymentApplyModal} orderId={orderId} />
    )
  }

  const { mutateAsync: cancelPayment } = useCancelPayment()
  const handleCancelPayment = () => {
    openCancelPaymentModal(
      <AdminAltModal
        title="결제 취소"
        image="/images/cancel-image.png"
        description="업체 대기"
        handleChangeOrderStatus={async () => {
          await cancelPayment(orderId)
          closeCancelPaymentModal()
        }}
        closeModal={closeCancelPaymentModal}
      />
    )
  }

  if (!orderDetailData) return null

  return (
    <div>
      {isLoading && <Loading />}
      <FormProvider {...methods}>
        <OrderInfoDetail
          orderNumber={orderDetailData?.order_number}
          orderStatus={orderDetailData?.order_status}
          isAsInProgress={orderDetailData?.is_as_in_progress}
        />
        <OrderBasicInfo orderDetailData={orderDetailData} />
        <OrderUserInfo orderDetailData={orderDetailData} editMode={editMode} />
        <DocumentsInfo
          documents={orderDetailData?.documents}
          orderStatus={orderDetailData?.order_status}
          orderId={orderId}
          onAddDocument={handleAddDocument}
          onRemoveDocument={handleDocumentRemove}
          documentFields={documentFields}
          isOrderChangeableStatus={isOrderChangeableStatus}
          initialOrder={orderDetailData?.initial_order}
          orderDetailData={orderDetailData}
          isShowDocumentTooltip={isShowDocumentTooltip}
        />
        <OrderPriceInfo
          isOrderChangeableStatus={isOrderChangeableStatus}
          paymentInfo={orderDetailData?.payment_info}
          isShowDocumentTooltip={isShowDocumentTooltip}
        />

        <OrderEtc
          is_as_in_progress={orderDetailData?.is_as_in_progress}
          order_memo={orderDetailData?.order_memo}
          orderId={orderId}
          editMode={editMode}
        />

        <div className="flex items-center justify-center gap-2 py-5">
          {!editMode && orderDetailData?.order_status !== 'CANCEL' && (
            <AdminButton
              className="border-error text-error w-[116px] border-[1px] bg-transparent"
              size="md"
              isError
              onClick={handleCancelOrder}
            >
              주문 취소
            </AdminButton>
          )}
          {!editMode && (
            <AdminButton
              onClick={() => {
                router.push('/orders/list')
              }}
              className="w-[116px]"
              size="md"
              variant="secondary"
            >
              목록
            </AdminButton>
          )}
          {orderDetailData?.order_status !== 'CANCEL' && (
            <>
              {editMode && (
                <AdminButton
                  className="border-error text-error w-[116px] border-[1px] bg-transparent"
                  size="md"
                  isError
                  onClick={handleCancelEditMode}
                >
                  수정취소
                </AdminButton>
              )}
              <AdminButton className="w-[116px]" size="md" onClick={handleSave}>
                {editMode ? '저장' : '수정'}
              </AdminButton>
            </>
          )}
          {!editMode && (
            <div className="ml-[100px] flex gap-2">
              {orderDetailData?.order_status === 'PAYMENT_WAITING' && (
                <>
                  <AdminButton
                    className="w-[116px]"
                    size="md"
                    onClick={handleOpenPaymentApplyModal}
                  >
                    수동 결제
                  </AdminButton>
                  <AdminButton
                    className="w-[116px]"
                    size="md"
                    onClick={handleCancelPayment}
                  >
                    결제 취소
                  </AdminButton>
                </>
              )}
              {orderDetailData?.order_status !== 'ALL_COMPLETED' && (
                <OrderActionButton
                  orderId={orderId}
                  finalPaymentAmount={orderDetailData?.payment_info.total_price}
                  orderStatus={
                    orderDetailData?.order_status || 'APPLY_COMPLETED'
                  }
                />
              )}
              {(orderDetailData?.order_status === 'RECOVERY_IN_PROGRESS' ||
                orderDetailData?.order_status === 'ALL_COMPLETED' ||
                orderDetailData?.order_status === 'POST_WAITING') && (
                <OrderActionButton
                  orderId={orderId}
                  finalPaymentAmount={orderDetailData?.payment_info.total_price}
                  orderStatus={'ALL_COMPLETED'}
                />
              )}
            </div>
          )}
        </div>
      </FormProvider>
    </div>
  )
}
