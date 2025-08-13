import { useRef, useState } from 'react'

const appUrl = process.env.NEXT_PUBLIC_APP_URL
const isLocal = process.env.NEXT_PUBLIC_IS_LOCAL === 'true'
const apiFullUrl = isLocal ? appUrl + '/v1' : appUrl + '/api/v1'

export const usePdfProgress = () => {
  const eventSourceRef = useRef<EventSource | null>(null)
  const [uploadingPdf, setUploadingPdf] = useState<
    {
      id: string
      name: string
    }[]
  >([])

  const connectSSE = () => {
    if (eventSourceRef.current) {
      eventSourceRef.current.close()
    }
    if (uploadingPdf.length === 0) {
      return
    }
    // v1/admins/orders/pdfs/:pdfId/progress
    const eventSource = new EventSource(
      // http://localhost:8080/v1/admins/orders/pdfs/743305086524224052/progress
      `http://localhost:8080/v1/admins/orders/pdfs/${uploadingPdf[0].id}/subscribe`
    )

    const eventSource2 = new EventSource(
      // http://localhost:8080/v1/admins/orders/pdfs/743305086524224052/progress
      `http://localhost:8080/v1/test/sse/wow`
    )
    eventSourceRef.current = eventSource

    // 연결 성공
    eventSource.onopen = () => {
      console.log('SSE 연결 성공')
    }

    // 연결 이벤트 (초기 연결 메시지)
    eventSource.addEventListener('connection', (event) => {
      console.log('Connection event:', event.data)
    })

    // 시간 업데이트 이벤트
    eventSource.addEventListener('pdf_upload_progress', (event) => {
      console.log('Time update:', event.data)
    })

    // 커스텀 메시지 이벤트
    eventSource.addEventListener('custom_message', (event) => {
      console.log('Custom message:', event.data)
    })

    // 오류 처리
    eventSource.onerror = (error) => {
      console.error('SSE 연결 오류:', error)
    }
  }

  return { uploadingPdf, setUploadingPdf, connectSSE }
}
