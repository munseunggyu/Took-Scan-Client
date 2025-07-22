'use client'

import type { RealDocument } from '@/api/orders'
import { useManualPdf } from '@/api/orders/mutations'
import { Icon } from '@tookscan/components'
import { useRef } from 'react'

interface Props {
  document: RealDocument
}

export const PdfUploadRow = ({ document }: Props) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const { mutateAsync: manualPdf } = useManualPdf()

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

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(event.target.files || [])
    const pdfFiles = files.filter((file) => file.type === 'application/pdf')
    await manualPdf({
      documentId: document.id as unknown as string,
      files: pdfFiles,
    })
  }

  if (document.pdfs && document.pdfs.length === 0) {
    return (
      <div className="w-[150px] border-b border-l border-r p-2 text-center">
        <button
          onClick={() => {
            // handleFileUploadModal(document.id as unknown as string)
            fileInputRef.current?.click()
          }}
          className="text-text-alternative underline"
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
        />
      </div>
    )
  }

  return (
    <div className="w-[150px] border-b border-l border-r p-2 text-center">
      <div className="flex flex-col items-center gap-1">
        {document.pdfs.map((pdfUrl, pdfIdx) => {
          const fileName = pdfUrl.is_expired
            ? '만료됨'
            : pdfUrl.pdf_url.split('/').pop() || `document_${pdfIdx + 1}.pdf`
          return (
            <button
              key={pdfIdx}
              onClick={() => downloadPdf(pdfUrl.pdf_url, fileName)}
              className="flex items-center gap-2"
            >
              <Icon id="download" width={20} height={20} />
              <span className="w-[100px] truncate">{fileName}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
