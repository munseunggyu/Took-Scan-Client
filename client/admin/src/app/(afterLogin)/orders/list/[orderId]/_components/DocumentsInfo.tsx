'use client'

import type { InitialOrder, OrderDetail } from '@/api/orders'
import { type RealDocument } from '@/api/orders'
import { AdminButton, Icon } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import type { OrderStatus } from '@tookscan/types'
import clsx from 'clsx'
import { useState } from 'react'
import { DocumentItem, OriginalOrder } from '.'

interface DocumentsInfoProps {
  documents?: RealDocument[]
  orderStatus: OrderStatus
  orderId: string
  onAddDocument: () => void
  onRemoveDocument: (index: number) => void
  documentFields: RealDocument[]
  isOrderChangeableStatus: boolean
  initialOrder: InitialOrder
  orderDetailData: OrderDetail
  type?: 'original' | 'detail'
  isShowDocumentTooltip?: boolean
}

const size = {
  xl: 'w-[160px]',
  lg: 'w-[100px]',
  md: 'w-[80px]',
  sm: 'w-[50px]',
}

export const DocumentsInfo = ({
  orderStatus,
  orderId,
  onAddDocument,
  onRemoveDocument,
  documentFields,
  isOrderChangeableStatus,
  initialOrder,
  orderDetailData,
  type = 'detail',
  isShowDocumentTooltip,
}: DocumentsInfoProps) => {
  const [isManualPdf, setIsManualPdf] = useState(false)
  const { openModal, closeModal } = useModal()
  const isShowPdf =
    orderStatus !== 'APPLY_COMPLETED' &&
    orderStatus !== 'COMPANY_ARRIVED' &&
    orderStatus !== 'PAYMENT_WAITING'

  const columnStyle =
    'border-blue-primary/30 border flex justify-center items-center [&>div]:w-full [&>div]:h-full '

  const handleOpenOriginalOrder = () => {
    openModal(
      <OriginalOrder
        onClose={closeModal}
        initialOrder={initialOrder}
        orderDetailData={orderDetailData}
        orderId={orderId}
      />
    )
  }

  return (
    <div className="w-full overflow-x-scroll py-6">
      <div className="flex items-center justify-between pb-5">
        <h3 className="h3">{type === 'detail' && '3. '}주문서 상품 정보</h3>
        {orderStatus !== 'APPLY_COMPLETED' && (
          <AdminButton
            className="!text-[14px]"
            variant="secondary"
            size="sm"
            disabled={!initialOrder}
            onClick={handleOpenOriginalOrder}
          >
            주문 신청서 원본
          </AdminButton>
        )}
      </div>
      <div className="w-full min-w-[1200px] overflow-x-scroll">
        <div className="text-text-alternative flex h-[64px] bg-[#DBE9FFCC]/80 text-[14px]">
          <div className={clsx(columnStyle, size.sm)}>번호</div>
          <div className={clsx(columnStyle, 'w-[100px] flex-1')}>책 이름</div>
          <div className={clsx(columnStyle, 'w-[100px] flex-1 flex-col')}>
            <div className="border-blue-primary/30 flex items-center justify-center border-b">
              페이지
            </div>
            <div className="flex w-full bg-[#DBE9FF80]/50">
              <div className="border-blue-primary/30 flex flex-1 items-center justify-center border-r">
                페이지 수
              </div>
              <div className="flex flex-1 items-center justify-center">
                {' '}
                금액
              </div>
            </div>
          </div>
          <div className={clsx(columnStyle, 'w-[100px] flex-1 flex-col')}>
            <div className="border-blue-primary/30 flex items-center justify-center border-b">
              복원 옵션
            </div>
            <div className="flex w-full bg-[#DBE9FF80]/50">
              <div className="border-blue-primary/30 flex flex-1 items-center justify-center border-r">
                항목
              </div>
              <div className="flex flex-1 items-center justify-center">
                {' '}
                금액
              </div>
            </div>
          </div>
          <div className={clsx(columnStyle, 'w-[100px] flex-1 flex-col')}>
            <div className="border-blue-primary/30 flex items-center justify-center border-b">
              OCR 글자 인식
            </div>
            <div className="flex w-full bg-[#DBE9FF80]/50">
              <div className="border-blue-primary/30 flex flex-1 items-center justify-center border-r">
                사용 여부
              </div>
              <div className="flex flex-1 items-center justify-center">
                {' '}
                금액
              </div>
            </div>
          </div>
          <div className={clsx(columnStyle, 'w-[150px]')}>합계</div>
          {isShowPdf && (
            <>
              <div className={clsx(columnStyle, 'w-[200px]')}>PDF 파일</div>
            </>
          )}
          {isOrderChangeableStatus && (
            <div className={clsx(columnStyle, 'w-[80px]')}>작업</div>
          )}
        </div>
        <div>
          <div className="flex flex-col text-[14px]">
            {documentFields.map((field, idx) => (
              <DocumentItem
                orderId={orderId}
                isOrderChangeableStatus={isOrderChangeableStatus}
                key={field.id}
                document={field}
                idx={idx}
                totalCount={documentFields.length}
                orderStatus={orderStatus}
                handleDelete={onRemoveDocument}
                isManualPdf={isManualPdf}
                setIsManualPdf={setIsManualPdf}
              />
            ))}
            {isOrderChangeableStatus && (
              <div className="mt-1 flex justify-center">
                <AdminButton
                  className="h-[38px] w-[116px]"
                  variant="secondary"
                  onClick={onAddDocument}
                  type="button"
                >
                  추가
                </AdminButton>
              </div>
            )}
          </div>
        </div>
      </div>
      {type !== 'original' && isShowDocumentTooltip && (
        <p className="caption1 mt-2 flex items-center gap-1 text-[#909090]">
          <Icon id="infoCircle" className="text-black-400 h-[14px] w-[14px]" />{' '}
          주문자가 작성한 예상 금액이며, 업체 도착 후 최종 확정 금액으로
          업데이트 필요합니다.
        </p>
      )}
    </div>
  )
}
