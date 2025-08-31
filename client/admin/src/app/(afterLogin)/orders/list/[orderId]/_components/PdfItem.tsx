'use client'

import type { UploadStatus } from '@/api/orders'
import { getPdfUploadStatus, useDeletePdf, type Pdf } from '@/api/orders'
import { AdminAltModal } from '@/components/common'
import { Icon } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import { useEffect, useRef, useState } from 'react'

interface Props {
  pdfData: Pdf
  uploadProgress: number
  handleUploadPdfStatus: (uploadStatus: UploadStatus, pdfId: string) => void
}

const MATCH_STATUS = {
  IN_PROGRESS: '업로드 중...',
  WATERMARKING: '워터마크 처리 중...',
  COMPLETED: '업로드 완료',
  FAILED: '업로드 실패',
  PENDING: '업로드 대기',
}

export const PdfItem = ({
  pdfData,
  uploadProgress,
  handleUploadPdfStatus,
}: Props) => {
  const firstUploadProgress = useRef(true)
  const [uploadText, setUploadText] = useState('')
  useEffect(() => {
    const getUploadStatusApi = async () => {
      if (
        pdfData.upload_status === 'IN_PROGRESS' ||
        pdfData.upload_status === 'WATERMARKING'
      ) {
        const res = await getPdfUploadStatus(pdfData.id)
        setUploadText(
          MATCH_STATUS[res.data.upload_status as keyof typeof MATCH_STATUS]
        )
        handleUploadPdfStatus(res.data.upload_status, pdfData.id)
      }
    }
    // 처음에는 바로 호출
    if (firstUploadProgress.current) {
      getUploadStatusApi()
      firstUploadProgress.current = false
    }

    const interval = setInterval(getUploadStatusApi, 1000)
    return () => clearInterval(interval)
  }, [pdfData])

  if (
    pdfData.upload_status === 'COMPLETED' ||
    pdfData.upload_status === 'FAILED'
  ) {
    return <CompletedPdfItem pdfData={pdfData} />
  }

  if (
    uploadText ||
    pdfData.upload_status === 'IN_PROGRESS' ||
    pdfData.upload_status === 'WATERMARKING'
  ) {
    return (
      <div className="lex w-[80%] flex-col items-center gap-2 text-xs text-gray-600">
        [{uploadText}] {pdfData.name}
      </div>
    )
  }
  return (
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
  )
}

const CompletedPdfItem = ({ pdfData }: Pick<Props, 'pdfData'>) => {
  const { mutateAsync: deletePdf } = useDeletePdf()
  const { openModal, closeModal } = useModal()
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
