'use client'

import {
  useManualPdf,
  type RealDocument,
  usePostOrderStatus,
} from '@/api/orders'
import { useGetOrderDetail } from '@/api/orders/queries'
import FileUploadModal from '@/app/(afterLogin)/system/FileUploadModal'
import { Icon, InputField } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import type { OrderStatus } from '@tookscan/types'
import { formatWon, RESTORE_OPTIONS } from '@tookscan/utils'
import clsx from 'clsx'
import { useFormContext } from 'react-hook-form'
import { useQueryClient } from '@tanstack/react-query'

interface Props {
  document: RealDocument
  idx: number
  orderStatus: OrderStatus
  isChangeableStatus: boolean
  handleDelete: (index: number) => void
  orderId: string
}
export const DocumentItem = ({
  document,
  idx,
  orderStatus,
  isChangeableStatus,
  handleDelete,
  orderId,
}: Props) => {
  const { register, setValue } = useFormContext()
  const queryClient = useQueryClient()
  const { data: orderDetailData } = useGetOrderDetail({ orderId })
  const { mutate: manualPdf } = useManualPdf()
  const { mutate: postOrderStatus } = usePostOrderStatus()

  const { openModal } = useModal()
  const isShowPdf =
    orderStatus !== 'APPLY_COMPLETED' &&
    orderStatus !== 'COMPANY_ARRIVED' &&
    orderStatus !== 'PAYMENT_WAITING'

  // PDF 업로드 후 자동 상태 변경 로직
  const checkAndUpdateOrderStatus = () => {
    if (!orderDetailData?.documents) return

    const documents = orderDetailData.documents
    const totalDocuments = documents.length
    const documentsWithPdf = documents.filter(
      (doc) => doc.pdfs && doc.pdfs.length > 0
    )
    const documentsWithPdfCount = documentsWithPdf.length

    console.log('[PDF 업로드 상태 확인]', {
      totalDocuments,
      documentsWithPdfCount,
      currentStatus: orderStatus,
    })

    // 결제완료 상태에서 PDF 1개라도 업로드되면 스캔작업으로 변경
    if (orderStatus === 'PAYMENT_COMPLETED' && documentsWithPdfCount > 0) {
      console.log('[자동 상태 변경] PAYMENT_COMPLETED → SCAN_IN_PROGRESS')
      postOrderStatus({
        orderIds: [orderId],
        status: 'SCAN_IN_PROGRESS',
      })
      return
    }

    // 스캔작업 상태에서 모든 PDF가 업로드되면 스캔완료로 변경
    if (
      orderStatus === 'SCAN_IN_PROGRESS' &&
      documentsWithPdfCount === totalDocuments
    ) {
      console.log('[자동 상태 변경] SCAN_IN_PROGRESS → SCAN_COMPLETED')
      postOrderStatus({
        orderIds: [orderId],
        status: 'SCAN_COMPLETED',
      })
      return
    }
  }

  const handleFileUploadModal = (documentId: string) => {
    openModal(
      <FileUploadModal
        onUpload={async (files) => {
          if (documentId) {
            try {
              await manualPdf({ documentId, files })
              // PDF 업로드 성공 후 자동 상태 변경 로직 실행
              setTimeout(() => {
                checkAndUpdateOrderStatus()
              }, 1000) // 1초 후 상태 확인 (API 응답 대기)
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
      const a = window.document.createElement('a')
      a.href = url
      a.download = fileName || 'document.pdf'
      window.document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      window.document.body.removeChild(a)
    } catch (error) {
      console.error('PDF 다운로드 중 오류가 발생했습니다:', error)
      alert('PDF 다운로드 중 오류가 발생했습니다.')
    }
  }

  return (
    <div key={document.id} className="flex">
      <div className="w-[50px] border-b border-r p-3 text-center">
        {idx + 1}
      </div>
      <div className="flex-1 border-b py-3 text-center">
        {isChangeableStatus ? (
          <InputField
            className="px-2"
            {...register(`documents.${idx}.name`)}
            defaultValue={document.name}
          />
        ) : (
          document.name
        )}
      </div>
      <div className="flex flex-1 text-center">
        <div className="flex-1 border border-r p-3">
          {isChangeableStatus ? (
            <InputField
              className="px-2"
              {...register(`documents.${idx}.page_count`)}
              defaultValue={document.page_count}
            />
          ) : (
            formatWon(document.page_count, false)
          )}
        </div>
        <div className="flex-1 border border-r p-3">
          {isChangeableStatus ? (
            <InputField
              className="px-2"
              defaultValue={formatWon(document.page_price, false)}
              readOnly
            />
          ) : (
            formatWon(document.page_price, false)
          )}
        </div>
      </div>
      <div className="flex flex-1 text-center">
        <div className="flex flex-1 border border-r p-3">
          {isChangeableStatus ? (
            <select
              {...register(`documents.${idx}.recovery_option`)}
              defaultValue={document.recovery_option}
              onChange={(e) => {
                setValue(`documents.${idx}.recovery_option`, e.target.value)
              }}
            >
              {RESTORE_OPTIONS.map((option) => (
                <option key={option.type} value={option.type}>
                  {option.label}
                </option>
              ))}
            </select>
          ) : (
            RESTORE_OPTIONS.find(
              (option) => option.type === document.recovery_option
            )?.label
          )}
        </div>
        <div className="flex-1 border border-r p-3">
          {isChangeableStatus ? (
            <InputField
              className="px-2"
              defaultValue={formatWon(document.recovery_option_price, false)}
              readOnly
            />
          ) : (
            formatWon(document.recovery_option_price, false)
          )}
        </div>
      </div>
      <div className="flex flex-1 text-center">
        <div className="flex flex-1 border border-r p-3">
          {isChangeableStatus ? (
            <select
              {...register(`documents.${idx}.is_orc_enabled`)}
              defaultValue={document.is_orc_enabled ? 'true' : 'false'}
              onChange={(e) => {
                setValue(
                  `documents.${idx}.is_orc_enabled`,
                  e.target.value === 'true'
                )
              }}
            >
              <option value="true">사용</option>
              <option value="false">미사용</option>
            </select>
          ) : document.is_orc_enabled ? (
            '사용'
          ) : (
            '-'
          )}
        </div>
        <div className="flex-1 border border-r p-3">
          {isChangeableStatus ? (
            <InputField
              className="px-2"
              defaultValue={formatWon(document.ocr_price, false)}
              readOnly
            />
          ) : (
            formatWon(document.ocr_price, false)
          )}
        </div>
      </div>
      <div className="w-[100px] border-b p-3 text-center">
        {isChangeableStatus ? (
          <InputField
            className="px-2"
            defaultValue={formatWon(document.total_price, false)}
            readOnly
          />
        ) : (
          formatWon(document.total_price, false)
        )}
      </div>
      {isShowPdf && (
        <>
          <div className="w-[150px] border-b border-l border-r p-2 text-center">
            {document.pdfs && document.pdfs.length > 0 ? (
              <div className="flex flex-col items-center gap-1">
                {document.pdfs.map((pdfUrl, pdfIdx) => {
                  const fileName =
                    pdfUrl.split('/').pop() || `document_${pdfIdx + 1}.pdf`
                  return (
                    <button
                      key={pdfIdx}
                      onClick={() => downloadPdf(pdfUrl, fileName)}
                      className="flex items-center gap-2"
                    >
                      <Icon id="download" width={20} height={20} />
                      <span className="w-[100px] truncate">{fileName}</span>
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
        </>
      )}
      {isChangeableStatus && (
        <div className={clsx('border-b border-l p-3 text-center', 'w-[50px]')}>
          <button
            onClick={() => handleDelete(idx)}
            className="text-error"
            title="파일 업로드"
            type="button"
          >
            <Icon id="trash" className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  )
}
