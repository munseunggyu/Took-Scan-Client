'use client'

import type { Pdf, UploadStatus } from '@/api/orders'
import { putPresignedUrl } from '@/api/orders'
import { useManualPdf } from '@/api/orders/mutations'
import { Icon } from '@tookscan/components'
import { useToast } from '@tookscan/hooks'
import type { ErrorRes } from '@tookscan/types'
import { memo, useCallback, useRef, useState } from 'react'
import { PdfItem } from '.'

interface Props {
  documentId: string
  pdfs: Pdf[]
}

export const PdfUploadRow = memo(({ documentId, pdfs }: Props) => {
  const [pdfsData, setPdfsData] = useState<Pdf[]>(pdfs)
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const { mutateAsync: manualPdf } = useManualPdf()
  const { showToast } = useToast()
  const [uploadProgressData, setUploadProgressData] = useState<{
    [pdfId: string]: number
  } | null>(null)

  const handleUploadPdfStatus = useCallback(
    (uploadStatus: UploadStatus, pdfId: string) => {
      setPdfsData((prev) => {
        return prev.map((pdf) => {
          if (pdf.id === pdfId) {
            return { ...pdf, upload_status: uploadStatus }
          }
          return pdf
        })
      })
    },
    []
  )

  const handleFileChange = useCallback(
    async (event: React.ChangeEvent<HTMLInputElement>) => {
      {
        const files = Array.from(event.target.files || [])
        const pdfFiles = files.filter((file) => file.type === 'application/pdf')

        if (pdfFiles.length === 0) {
          alert('PDF 파일만 업로드 가능합니다.')
          return
        }

        try {
          const uploads = await manualPdf({
            documentId: documentId as unknown as string,
            file_names: pdfFiles.map((file) => file.name),
          })

          if (!uploads?.data?.uploads) return

          setPdfsData((prev) => {
            return [
              ...prev,
              ...uploads.data.uploads.map((upload) => ({
                name: upload.file_name,
                pdf_url: upload.url,
                id: upload.pdf_id,
                upload_status: 'UPLOADING' as const,
                expired_at: null,
                is_expired: false,
              })),
            ]
          })

          // 가짜 진행률 초기화
          const initialProgress: { [pdfId: string]: number } = {}
          uploads.data.uploads.forEach((upload) => {
            initialProgress[upload.pdf_id] = 0
          })
          setUploadProgressData(initialProgress)

          // 각 PDF별로 가짜 진행률 애니메이션과 실제 업로드를 동시에 실행
          await Promise.all(
            uploads.data.uploads.map(async (upload, index) => {
              // 가짜 진행률 애니메이션 시작
              // const progressInterval = setInterval(() => {
              //   setUploadProgressData((prev) => {
              //     if (!prev) return prev
              //     const currentProgress = prev[upload.pdf_id] || 0
              //     const increment = Math.random() * 1
              //     const newProgress = Math.min(currentProgress + increment, 90)
              //     return {
              //       ...prev,
              //       [upload.pdf_id]: Math.round(newProgress),
              //     }
              //   })
              // }, 100)

              try {
                const response = await putPresignedUrl(
                  upload,
                  pdfFiles[index],
                  (progress) => {
                    setUploadProgressData((prev) => ({
                      ...prev,
                      [upload.pdf_id]: progress,
                    }))
                  }
                )

                return response
              } catch (error) {
                // clearInterval(progressInterval)
                throw error
              } finally {
                // clearInterval(progressInterval)
                setUploadProgressData((prev) => ({
                  ...prev,
                  [upload.pdf_id]: 100,
                }))
                setPdfsData((prev) => {
                  return prev.map((pdf) => {
                    if (pdf.id === upload.pdf_id) {
                      return { ...pdf, upload_status: 'IN_PROGRESS' }
                    }
                    return pdf
                  })
                })
              }
            })
          )
        } catch (error: unknown) {
          showToast(
            (error as ErrorRes).error?.message ??
              '알 수 없는 오류가 발생했습니다.',
            'error'
          )
        }
      }
    },
    []
  )

  return (
    <>
      <div className="w-[200px] border-b border-l border-r p-2 text-center">
        {pdfsData.length > 0 ? (
          <div className="flex flex-col items-center gap-1">
            {pdfsData.map((pdfData) => {
              return (
                <PdfItem
                  pdfData={pdfData}
                  key={pdfData.id}
                  uploadProgress={uploadProgressData?.[pdfData.id] ?? 0}
                  handleUploadPdfStatus={handleUploadPdfStatus}
                />
              )
            })}
          </div>
        ) : (
          <>
            <button
              onClick={() => {
                fileInputRef.current?.click()
              }}
              className="text-text-alternative underline disabled:opacity-50"
            >
              PDF 파일 업로드
            </button>
          </>
        )}
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept="application/pdf"
        multiple={true}
        className="hidden"
        id="fileUpload"
        onChange={handleFileChange}
      />{' '}
      <div
        className={
          'flex w-[50px] items-center justify-center border-b border-l'
        }
      >
        <button
          onClick={() => {
            fileInputRef.current?.click()
          }}
          type="button"
        >
          <Icon id="upload" className={'h-5 w-5'} />
        </button>
      </div>
    </>
  )
})
