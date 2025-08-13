import { orderKeys, type Pdf } from '@/api/orders'
import { useQueryClient } from '@tanstack/react-query'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

const apiUrl = process.env.NEXT_PUBLIC_API_URL

export const usePdfProgress = (pdfs: Pdf[]) => {
  const queryClient = useQueryClient()
  const [uploadProgress, setUploadProgress] = useState(0)

  const eventSourceRef = useRef<EventSource | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const uploadingPdf = useMemo(() => {
    return pdfs.find((pdf) => pdf.upload_status === 'IN_PROGRESS')
  }, [pdfs])
  const isProgressing = useMemo(() => {
    return !!pdfs.find(
      (pdf) =>
        pdf.upload_status === 'IN_PROGRESS' || pdf.upload_status === 'PENDING'
    )
  }, [pdfs])
  const connectSSE = useCallback(async () => {
    if (process.env.NEXT_PUBLIC_IS_LOCAL === 'true') return
    if (eventSourceRef.current) {
      eventSourceRef.current.close()
    }
    if (!uploadingPdf) {
      return
    }

    const eventSource = new EventSource(
      `${apiUrl}/api/v1/admins/orders/pdfs/${uploadingPdf.id}/subscribe`
    )

    new EventSource(
      `${process.env.NEXT_PUBLIC_APP_URL}/api/v1/admins/orders/pdfs/${uploadingPdf.id}/subscribe`
    )

    fetch(`${apiUrl}/api/v1/admins/orders/pdfs/${uploadingPdf.id}/subscribe`, {
      method: 'GET',
      credentials: 'include',
    })
    fetch(
      `${process.env.NEXT_PUBLIC_APP_URL}/api/v1/admins/orders/pdfs/${uploadingPdf.id}/subscribe`,
      {
        method: 'GET',
        credentials: 'include',
      }
    )

    eventSourceRef.current = eventSource

    // 시간 업데이트 이벤트
    eventSource.addEventListener('pdf_upload_progress', (event) => {
      const progress = Number(event.data)
      setUploadProgress(progress)
    })
    eventSource.addEventListener('pdf_upload_status', async () => {
      await delay(1000)
      setIsUploading(false)
      queryClient.invalidateQueries({
        queryKey: orderKeys.all,
        type: 'all',
      })
    })

    //

    // 오류 처리
    eventSource.onerror = (error) => {
      console.error('SSE 연결 오류:', error)
    }
  }, [uploadingPdf])

  // delay 함수
  const delay = (ms: number) =>
    new Promise((resolve) => setTimeout(resolve, ms))

  useEffect(() => {
    connectSSE()
  }, [connectSSE])

  return {
    uploadingPdf,
    uploadProgress,
    isProgressing,
    isUploading,
    setIsUploading,
  }
}
