'use client'

import { usePutDocuments, type RealDocument } from '@/api/orders'
import { AdminButton, Icon } from '@tookscan/components'
import type { OrderStatus } from '@tookscan/types'
import clsx from 'clsx'
import { DocumentItem } from '.'

interface DocumentsInfoProps {
  documents?: RealDocument[]
  orderStatus: OrderStatus
  orderId: string
  onAddDocument: () => void
  onRemoveDocument: (index: number) => void
  documentFields: RealDocument[]
  documentValues: RealDocument[]
  isOrderChangeableStatus: boolean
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
  documentValues,
  isOrderChangeableStatus,
}: DocumentsInfoProps) => {
  const { mutate: putDocuments } = usePutDocuments()

  const isShowPdf =
    orderStatus !== 'APPLY_COMPLETED' &&
    orderStatus !== 'COMPANY_ARRIVED' &&
    orderStatus !== 'PAYMENT_WAITING'

  const columnStyle =
    'border-blue-primary/30 border flex justify-center items-center [&>div]:w-full [&>div]:h-full '

  const handleSubmit = () => {
    if (!documentValues) return

    putDocuments({
      orderId,
      documents: documentValues.map((document) => {
        // id 제거
        if (document.id && typeof document.id === 'number') {
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          const { id, is_ocr_enabled, ...documentWithoutId } = document
          return {
            ...documentWithoutId,
            is_ocr_enabled:
              (is_ocr_enabled as unknown) === 'true' ? true : false,
          }
        }
        return {
          ...document,
          is_ocr_enabled:
            (document.is_ocr_enabled as unknown) === 'true' ? true : false,
        }
      }) as RealDocument[],
      isOneDayScan: false,
      delivery_price: 0,
    })
  }

  return (
    <div className="w-full overflow-x-scroll py-6">
      <h3 className="h3 pb-5">3. 주문서 상품 정보</h3>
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
          <div className={clsx(columnStyle, 'w-[100px]')}>합계</div>
          {isShowPdf && (
            <>
              <div className={clsx(columnStyle, 'w-[150px]')}>PDF 파일</div>
            </>
          )}
          {isOrderChangeableStatus && (
            <div className={clsx(columnStyle, size.sm)}>작업</div>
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
                orderStatus={orderStatus}
                handleDelete={onRemoveDocument}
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
          {isOrderChangeableStatus && (
            <button
              type="submit"
              className="mt-4 rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
              onClick={handleSubmit}
            >
              변경사항 저장
            </button>
          )}
        </div>
      </div>
      <p className="caption1 mt-2 flex items-center gap-1 text-[#909090]">
        <Icon id="infoCircle" className="text-black-400 h-[14px] w-[14px]" />{' '}
        주문자가 작성한 예상 금액이며, 업체 도착 후 최종 확정 금액으로 업데이트
        필요합니다.
      </p>
    </div>
  )
}
