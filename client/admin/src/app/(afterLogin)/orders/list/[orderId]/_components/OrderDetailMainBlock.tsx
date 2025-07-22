'use client'
import { useGetOrderDetail } from '@/api/orders'
import { useDeleteOrder } from '@/api/orders/mutations'
import { AdminAltModal } from '@/components/common'
import { AdminButton } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import { useEffect, useState } from 'react'
import { FormProvider } from 'react-hook-form'
import {
  DocumentsInfo,
  OrderActionButton,
  OrderBasicInfo,
  OrderEtc,
  OrderInfoDetail,
  OrderPriceInfo,
  OrderUserInfo,
} from '.'
import { useDocumentEdit } from '../_hooks'
import { ADMIN_ORDER_STATUS_STEPS } from '../_utils/adminOrderStatus'

interface Props {
  orderId: string
}

export const OrderDetailMainBlock = ({ orderId }: Props) => {
  const [editMode, setEditMode] = useState(false)
  const { data: orderDetailData } = useGetOrderDetail({ orderId })
  const { mutateAsync: deleteOrder } = useDeleteOrder()
  const { openModal, closeModal } = useModal()
  const handleEditMode = () => {
    setEditMode(!editMode)
  }

  const changeableStatus = ADMIN_ORDER_STATUS_STEPS.filter(
    (status) => status.index <= 3
  )
  // 주문 상세 수정
  const isOrderChangeableStatus =
    changeableStatus.some(
      (status) => status.value === orderDetailData?.order_status
    ) && editMode

  const {
    methods,
    documentFields,
    handleDocumentRemove,
    handleAddDocument,
    documentValues,
    handleDocumentSubmit,
  } = useDocumentEdit({
    orderId,
  })

  const handleSave = async () => {
    if (!editMode) {
      setEditMode(true)
      return
    }
    if (isOrderChangeableStatus) {
      await handleDocumentSubmit()
      setEditMode(false)
    }
  }

  // 데이터 로드 후 폼 값 업데이트
  useEffect(() => {
    if (orderDetailData?.documents) {
      methods.reset({
        documents: orderDetailData.documents.map((doc) => ({
          ...doc,
          originalId: doc.id,
        })),
        payment_info: {
          is_one_day_scan: orderDetailData.payment_info.is_one_day_scan,
          delivery_price: orderDetailData.payment_info.delivery_price,
        },
      })
    }
  }, [orderDetailData?.documents, methods])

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

  if (!orderDetailData) return null

  return (
    <div>
      <FormProvider {...methods}>
        <OrderInfoDetail
          orderNumber={orderDetailData?.order_number}
          orderStatus={orderDetailData?.order_status}
          editMode={editMode}
          orderId={orderId}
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
          documentValues={documentValues}
          isOrderChangeableStatus={isOrderChangeableStatus}
        />
        <OrderPriceInfo
          isOrderChangeableStatus={isOrderChangeableStatus}
          paymentInfo={orderDetailData?.payment_info}
        />

        <OrderEtc
          is_as_in_progress={orderDetailData?.is_as_in_progress}
          order_memo={orderDetailData?.order_memo}
          orderId={orderId}
        />

        <div className="flex items-center justify-center gap-2 py-5">
          {orderDetailData?.order_status !== 'CANCEL' && (
            <AdminButton
              className="border-error text-error w-[116px] border-[1px] bg-transparent"
              size="md"
              isError
              onClick={handleCancelOrder}
            >
              주문 취소
            </AdminButton>
          )}
          <AdminButton className="w-[116px]" size="md" variant="secondary">
            목록
          </AdminButton>
          {orderDetailData?.order_status !== 'CANCEL' && (
            <>
              {editMode && (
                <AdminButton
                  className="border-error text-error w-[116px] border-[1px] bg-transparent"
                  size="md"
                  isError
                  onClick={handleEditMode}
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
              <OrderActionButton
                orderId={orderId}
                finalPaymentAmount={orderDetailData?.payment_info.total_price}
                orderStatus={orderDetailData?.order_status || 'APPLY_COMPLETED'}
              />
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
