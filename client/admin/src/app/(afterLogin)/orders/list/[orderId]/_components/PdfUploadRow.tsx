'use client'

import type { RealDocument } from '@/api/orders'
import { useDeletePdf, useManualPdf } from '@/api/orders/mutations'
import { AdminAltModal } from '@/components/common'
import { Icon } from '@tookscan/components'
import { useModal, useToast } from '@tookscan/hooks'
import type { ErrorRes } from '@tookscan/types'
import { useEffect, useRef, useState } from 'react'
import { usePdfProgress } from '../_hooks/usePdfProgress'

interface Props {
  document: RealDocument
}

export const PdfUploadRow = ({ document }: Props) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const { mutateAsync: manualPdf } = useManualPdf()
  const { showToast } = useToast()
  const { openModal, closeModal } = useModal()
  const { mutateAsync: deletePdf } = useDeletePdf()

  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)

  const { uploadingPdf, setUploadingPdf, connectSSE } = usePdfProgress()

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
    setUploadProgress(0)

    // 눈속임 progress 시작
    const progressInterval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 85) return prev // 85% 까지만 올리고 멈춤
        return prev + Math.random() * 15 + 5 // 5-20% 씩 랜덤 증가
      })
    }, 300)

    try {
      const res = await manualPdf({
        documentId: document.id as unknown as string,
        files: pdfFiles,
      })
      setUploadingPdf(res.data.pdfs)

      // API 완료시 즉시 100%
      clearInterval(progressInterval)
      setUploadProgress(100)

      // 1.5초 후 상태 리셋
      setTimeout(() => {
        setIsUploading(false)
        setUploadProgress(0)
      }, 1500)
    } catch (error: unknown) {
      clearInterval(progressInterval)
      console.error('파일 업로드 중 오류가 발생했습니다:', error)
      showToast(
        (error as ErrorRes).error?.message ?? '알 수 없는 오류가 발생했습니다.',
        'error'
      )
      setIsUploading(false)
      setUploadProgress(0)
    }

    // 파일 input 초기화
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  useEffect(() => {
    connectSSE()
  }, [uploadingPdf])

  if (document.pdfs && document.pdfs.length === 0) {
    return (
      <div className="w-[200px] border-b border-l border-r p-2 text-center">
        {isUploading ? (
          <div className="flex flex-col items-center gap-2">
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
        ) : (
          <>
            <button
              onClick={() => {
                fileInputRef.current?.click()
              }}
              className="text-text-alternative underline"
              disabled={isUploading}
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
        {document.pdfs.map((pdfUrl, pdfIdx) => {
          const fileName = pdfUrl.is_expired ? '만료됨' : pdfUrl.name
          return (
            // pdfUrl.is_expired true면 링크 비활성화
            <div key={pdfUrl.id} className="flex items-center px-2">
              <a
                key={pdfIdx}
                href={pdfUrl.is_expired ? '#' : pdfUrl.pdf_url}
                target={pdfUrl.is_expired ? undefined : '_blank'}
                rel="noopener noreferrer"
                className={`flex items-center gap-2 ${
                  pdfUrl.is_expired ? 'text-text-disable' : ''
                }`}
              >
                <Icon id="download" width={20} height={20} />
                <span className="w-[100px] truncate">{fileName}</span>
              </a>
              <button onClick={() => handleDeletePdf(pdfUrl.id)}>
                <Icon
                  id="trash"
                  className="text-error"
                  width={20}
                  height={20}
                />
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}
