'use client'

import { useManualPdf, type RealDocument } from '@/api/orders'
import FileUploadModal from '@/app/(afterLogin)/system/FileUploadModal'
import { Icon } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import type { OrderStatus } from '@tookscan/types'
import { formatWon, RESTORE_OPTIONS } from '@tookscan/utils'
import clsx from 'clsx'

interface DocumentsInfoProps {
  documents?: RealDocument[]
  orderStatus: OrderStatus
  orderId: string
  editMode: boolean
}

export const DocumentsInfo = ({
  documents,
  orderStatus,
  orderId,
  editMode,
}: DocumentsInfoProps) => {
  const { mutate: manualPdf } = useManualPdf(orderId)
  const { openModal } = useModal()
  const isShowPdf =
    orderStatus !== 'APPLY_COMPLETED' &&
    orderStatus !== 'COMPANY_ARRIVED' &&
    orderStatus !== 'PAYMENT_WAITING'

  const columnStyle =
    'border-blue-primary/30 border flex justify-center items-center [&>div]:w-full [&>div]:h-full '

  const handleFileUploadModal = (documentId: string) => {
    if (!editMode) return
    openModal(
      <FileUploadModal
        onUpload={async (files) => {
          if (documentId) {
            try {
              // 여러 파일을 한 번의 API 호출로 업로드
              await manualPdf({ documentId, files })
            } catch (error) {
              console.error('파일 업로드 중 오류가 발생했습니다:', error)
              alert('파일 업로드 중 오류가 발생했습니다.')
            }
          }
        }}
      />
    )
  }

  const downloadPdf = async (pdfUrl: string, fileName?: string) => {
    try {
      const response = await fetch(pdfUrl)
      if (!response.ok) throw new Error('파일 다운로드에 실패했습니다.')

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = fileName || 'document.pdf'
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (error) {
      console.error('PDF 다운로드 중 오류가 발생했습니다:', error)
      alert('PDF 다운로드 중 오류가 발생했습니다.')
    }
  }

  return (
    <div className="py-6">
      <h3 className="h3 pb-5">3. 주문서 상품 정보</h3>
      <div className="text-text-alternative flex h-[64px] bg-[#DBE9FFCC]/80 text-[14px]">
        <div className={clsx(columnStyle, 'w-[50px]')}>번호</div>
        <div className={clsx(columnStyle, 'w-[100px] flex-1')}>책 이름</div>
        <div className={clsx(columnStyle, 'w-[100px] flex-1 flex-col')}>
          <div className="border-blue-primary/30 flex items-center justify-center border-b">
            페이지
          </div>
          <div className="flex w-full bg-[#DBE9FF80]/50">
            <div className="border-blue-primary/30 flex flex-1 items-center justify-center border-r">
              페이지 수
            </div>
            <div className="flex flex-1 items-center justify-center"> 금액</div>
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
            <div className="flex flex-1 items-center justify-center"> 금액</div>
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
            <div className="flex flex-1 items-center justify-center"> 금액</div>
          </div>
        </div>
        <div className={clsx(columnStyle, 'w-[100px]')}>합계</div>
        {isShowPdf && (
          <>
            <div className={clsx(columnStyle, 'w-[150px]')}>PDF 파일</div>
            <div className={clsx(columnStyle, 'w-[50px]')}>작업</div>
          </>
        )}
      </div>
      <div className="flex flex-col text-[14px]">
        {documents?.map((document, idx) => (
          <div key={document.id} className="flex">
            <div className="w-[50px] border-b border-r p-3 text-center">
              {idx + 1}
            </div>
            <div className="flex-1 border-b py-3 text-center">
              {document.name}
            </div>
            <div className="flex flex-1 text-center">
              <div className="flex-1 border border-r p-3">
                {formatWon(document.page_count, false)}
              </div>
              <div className="flex-1 border border-r p-3">
                {formatWon(document.page_price, false)}
              </div>
            </div>
            <div className="flex flex-1 text-center">
              <div className="flex-1 border border-r p-3">
                {
                  RESTORE_OPTIONS.find(
                    (option) => option.type === document.recovery_option
                  )?.label
                }
              </div>
              <div className="flex-1 border border-r p-3">
                {formatWon(document.recovery_option_price, false)}
              </div>
            </div>
            <div className="flex flex-1 text-center">
              <div className="flex-1 border border-r p-3">
                {document.is_orc_enabled ? 'O' : 'X'}
              </div>
              <div className="flex-1 border border-r p-3">
                {formatWon(document.ocr_price, false)}
              </div>
            </div>
            <div className="w-[100px] border-b p-3 text-center">
              {formatWon(document.total_price, false)}
            </div>
            {isShowPdf && (
              <>
                <div className="w-[150px] border-b border-l border-r p-2 text-center">
                  {document.pdfs && document.pdfs.length > 0 ? (
                    <div className="flex flex-col items-center gap-1">
                      {document.pdfs.map((pdfUrl, pdfIdx) => {
                        const fileName =
                          pdfUrl.split('/').pop() ||
                          `document_${pdfIdx + 1}.pdf`
                        return (
                          <button
                            key={pdfIdx}
                            onClick={() => downloadPdf(pdfUrl, fileName)}
                            className="flex items-center gap-2"
                          >
                            <Icon id="download" width={20} height={20} />
                            <span className="w-[100px] truncate">
                              {fileName}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        handleFileUploadModal(document.id as unknown as string)
                      }}
                      className="text-text-alternative underline"
                    >
                      PDF 파일 업로드
                    </button>
                  )}
                </div>
                <div className="w-[50px] border-b border-r p-3 text-center">
                  <button
                    onClick={() => {
                      handleFileUploadModal(document.id as unknown as string)
                    }}
                    className="text-blue-600 hover:text-blue-800"
                    title="파일 업로드"
                  >
                    <Icon id="search" className="h-4 w-4" />
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
      <p className="caption1 mt-2 flex items-center gap-1 text-[#909090]">
        <Icon id="infoCircle" className="text-black-400 h-[14px] w-[14px]" />{' '}
        주문자가 작성한 예상 금액이며, 업체 도착 후 최종 확정 금액으로 업데이트
        필요합니다.
      </p>
    </div>
  )
}
