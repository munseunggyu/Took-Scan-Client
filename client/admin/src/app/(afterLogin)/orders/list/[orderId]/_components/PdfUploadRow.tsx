'use client'

import type { Pdf, RealDocument } from '@/api/orders'
import { useDeletePdf, useManualPdf } from '@/api/orders/mutations'
import { AdminAltModal } from '@/components/common'
import { delay } from '@/utils'
import { Icon } from '@tookscan/components'
import { useModal, useToast } from '@tookscan/hooks'
import type { ErrorRes } from '@tookscan/types'
import { useRef } from 'react'
import { usePdfProgress } from '../_hooks/usePdfProgress'

interface Props {
  document: RealDocument
  isManualPdf: boolean
  setIsManualPdf: (isManualPdf: boolean) => void
}

export const PdfUploadRow = ({
  document,
  isManualPdf,
  setIsManualPdf,
}: Props) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const { mutateAsync: manualPdf } = useManualPdf()
  const { showToast } = useToast()
  const { openModal, closeModal } = useModal()
  const { mutateAsync: deletePdf } = useDeletePdf()

  const { uploadProgress, isProgressing, isUploading, setIsUploading } =
    usePdfProgress(document.pdfs)

  const handleDeletePdf = async (pdfId: string) => {
    openModal(
      <AdminAltModal
        title="PDF 삭제"
        image={'/images/cancel-image.png'}
        description={<>해당 PDF를 삭제하시겠습니까?</>}
        handleChangeOrderStatus={async () => {
          await deletePdf(pdfId)
          closeModal()
        }}
        closeModal={closeModal}
      />
    )
  }

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(event.target.files || [])
    const pdfFiles = files.filter((file) => file.type === 'application/pdf')

    if (pdfFiles.length === 0) {
      alert('PDF 파일만 업로드 가능합니다.')
      return
    }

    setIsUploading(true)
    setIsManualPdf(true)

    try {
      await manualPdf({
        documentId: document.id as unknown as string,
        files: pdfFiles,
      })
    } catch (error: unknown) {
      showToast(
        (error as ErrorRes).error?.message ?? '알 수 없는 오류가 발생했습니다.',
        'error'
      )
    } finally {
      await delay(500)
      setIsManualPdf(false)
    }

    // 파일 input 초기화
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  if ((document.pdfs && document.pdfs.length === 0) || isProgressing) {
    return (
      <div className="w-[200px] border-b border-l border-r p-2 text-center">
        {isUploading || isProgressing ? (
          <div className="flex flex-col items-center gap-1">
            {document.pdfs
              .filter(
                (pdfData) =>
                  pdfData.upload_status === 'COMPLETED' ||
                  pdfData.upload_status === 'FAILED'
              )
              .map((pdfData) => {
                return (
                  <CompletedPdfItem
                    key={pdfData.id}
                    pdfData={pdfData}
                    handleDeletePdf={handleDeletePdf}
                  />
                )
              })}
            <div className="flex w-[80%] flex-col items-center gap-2">
              <div className="h-2 w-full rounded-full bg-gray-200">
                <div
                  className="h-2 rounded-full bg-blue-600 transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                ></div>
              </div>
              <span className="text-xs text-gray-600">
                {Math.round(uploadProgress)}% 업로드 중...
              </span>
            </div>
          </div>
        ) : (
          <>
            <button
              onClick={() => {
                fileInputRef.current?.click()
              }}
              className="text-text-alternative underline disabled:opacity-50"
              disabled={isUploading || isManualPdf}
            >
              PDF 파일 업로드
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/pdf"
              multiple={true}
              className="hidden"
              id="fileUpload"
              onChange={handleFileChange}
              disabled={isUploading}
            />
          </>
        )}
      </div>
    )
  }

  return (
    <div className="w-[200px] border-b border-l border-r p-2 text-center">
      <div className="flex flex-col items-center gap-1">
        {document.pdfs.map((pdfData) => {
          return (
            <CompletedPdfItem
              key={pdfData.id}
              pdfData={pdfData}
              handleDeletePdf={handleDeletePdf}
            />
          )
        })}
      </div>
    </div>
  )
}

const CompletedPdfItem = ({
  pdfData,
  handleDeletePdf,
}: {
  pdfData: Pdf
  handleDeletePdf: (pdfId: string) => void
}) => {
  const fileName = pdfData.is_expired ? '만료됨' : pdfData.name
  return (
    <div className="flex items-center px-2">
      <a
        href={pdfData.is_expired ? '#' : pdfData.pdf_url}
        target={pdfData.is_expired ? undefined : '_blank'}
        rel="noopener noreferrer"
        className={`flex items-center gap-2 ${
          pdfData.is_expired ? 'text-text-disable' : ''
        }`}
      >
        {pdfData.upload_status === 'FAILED' && (
          <span className="text-error">[실패]</span>
        )}
        <Icon id="download" width={20} height={20} />
        <span className="w-[100px] truncate">{fileName}</span>
      </a>
      <button onClick={() => handleDeletePdf(pdfData.id)}>
        <Icon id="trash" className="text-error" width={20} height={20} />
      </button>
    </div>
  )
}
