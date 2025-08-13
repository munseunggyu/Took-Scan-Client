'use client'

import { useEffect, useRef, useState } from 'react'

interface SseEvent {
  id: string
  type: string
  data: string
  timestamp: string
}

interface ConnectionStatus {
  isConnected: boolean
  clientId: string
  error: string | null
}

export default function SseTestPage() {
  const [events, setEvents] = useState<SseEvent[]>([])
  const [status, setStatus] = useState<ConnectionStatus>({
    isConnected: false,
    clientId: '',
    error: null,
  })
  const [customMessage, setCustomMessage] = useState('')
  const eventSourceRef = useRef<EventSource | null>(null)

  // 클라이언트 ID 생성 (브라우저 세션별 고유)
  const clientId = useRef(
    typeof window !== 'undefined'
      ? `client_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      : ''
  )

  const addEvent = (type: string, data: string) => {
    const newEvent: SseEvent = {
      id: Date.now().toString(),
      type,
      data,
      timestamp: new Date().toLocaleString('ko-KR'),
    }
    setEvents((prev) => [newEvent, ...prev].slice(0, 50)) // 최근 50개만 유지
  }

  const connectSSE = () => {
    if (eventSourceRef.current) {
      eventSourceRef.current.close()
    }

    setStatus({
      isConnected: false,
      clientId: clientId.current,
      error: null,
    })

    // SSE 연결
    const eventSource = new EventSource(
      `http://localhost:4000/v1/test/sse/${clientId.current}`
    )
    eventSourceRef.current = eventSource

    // 연결 성공
    eventSource.onopen = () => {
      console.log('SSE 연결 성공')
      setStatus((prev) => ({ ...prev, isConnected: true, error: null }))
      addEvent('SYSTEM', 'SSE 연결이 성공했습니다.')
    }

    // 연결 이벤트 (초기 연결 메시지)
    eventSource.addEventListener('connection', (event) => {
      console.log('Connection event:', event.data)
      addEvent('CONNECTION', event.data)
    })

    // 시간 업데이트 이벤트
    eventSource.addEventListener('time_update', (event) => {
      console.log('Time update:', event.data)
      addEvent('TIME_UPDATE', event.data)
    })

    // 커스텀 메시지 이벤트
    eventSource.addEventListener('custom_message', (event) => {
      console.log('Custom message:', event.data)
      addEvent('CUSTOM_MESSAGE', event.data)
    })

    // 오류 처리
    eventSource.onerror = (error) => {
      console.error('SSE 연결 오류:', error)
      setStatus((prev) => ({
        ...prev,
        isConnected: false,
        error: 'SSE 연결 오류가 발생했습니다.',
      }))
      addEvent('ERROR', 'SSE 연결 오류가 발생했습니다.')
    }
  }

  const disconnectSSE = () => {
    if (eventSourceRef.current) {
      eventSourceRef.current.close()
      eventSourceRef.current = null
    }
    setStatus((prev) => ({ ...prev, isConnected: false, error: null }))
    addEvent('SYSTEM', 'SSE 연결이 종료되었습니다.')
  }

  const sendCustomMessage = async () => {
    if (!customMessage.trim()) return

    try {
      const response = await fetch(
        `http://localhost:8080/v1/test/sse/${clientId.current}/send/${encodeURIComponent(customMessage)}`
      )
      const result = await response.json()

      if (result.success) {
        addEvent('SYSTEM', `메시지 전송 성공: ${result.sentMessage}`)
      } else {
        addEvent('ERROR', `메시지 전송 실패: ${result.message}`)
      }
    } catch (error) {
      console.error('메시지 전송 오류:', error)
      addEvent('ERROR', '메시지 전송 중 오류가 발생했습니다.')
    }

    setCustomMessage('')
  }

  const checkConnectionStatus = async () => {
    try {
      const response = await fetch('http://localhost:8080/v1/test/sse/status')
      const status = await response.json()
      addEvent(
        'SYSTEM',
        `활성 연결 수: ${status.activeConnections}, 연결된 클라이언트: ${status.clientIds.join(', ')}`
      )
    } catch (error) {
      console.error('상태 확인 오류:', error)
      addEvent('ERROR', '상태 확인 중 오류가 발생했습니다.')
    }
  }

  const clearEvents = () => {
    setEvents([])
  }

  // 컴포넌트 언마운트 시 연결 정리
  useEffect(() => {
    return () => {
      if (eventSourceRef.current) {
        eventSourceRef.current.close()
      }
    }
  }, [])

  const getEventColor = (type: string) => {
    switch (type) {
      case 'CONNECTION':
        return 'text-green-600'
      case 'TIME_UPDATE':
        return 'text-blue-600'
      case 'CUSTOM_MESSAGE':
        return 'text-purple-600'
      case 'ERROR':
        return 'text-red-600'
      case 'SYSTEM':
        return 'text-gray-600'
      default:
        return 'text-black'
    }
  }

  return (
    <div className="container mx-auto max-w-4xl p-6">
      <h1 className="mb-6 text-3xl font-bold">SSE 연결 테스트</h1>

      {/* 연결 상태 */}
      <div className="mb-6 rounded-lg bg-gray-100 p-4">
        <h2 className="mb-2 text-xl font-semibold">연결 상태</h2>
        <div className="space-y-2">
          <p>
            <strong>Client ID:</strong> {status.clientId}
          </p>
          <p>
            <strong>연결 상태:</strong>
            <span
              className={`ml-2 font-semibold ${status.isConnected ? 'text-green-600' : 'text-red-600'}`}
            >
              {status.isConnected ? '연결됨' : '연결 안됨'}
            </span>
          </p>
          {status.error && (
            <p className="text-red-600">
              <strong>오류:</strong> {status.error}
            </p>
          )}
        </div>
      </div>

      {/* 제어 버튼들 */}
      <div className="mb-6 flex flex-wrap gap-3">
        <button
          onClick={connectSSE}
          disabled={status.isConnected}
          className="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600 disabled:bg-gray-400"
        >
          SSE 연결
        </button>

        <button
          onClick={disconnectSSE}
          disabled={!status.isConnected}
          className="rounded bg-red-500 px-4 py-2 text-white hover:bg-red-600 disabled:bg-gray-400"
        >
          연결 해제
        </button>

        <button
          onClick={checkConnectionStatus}
          className="rounded bg-green-500 px-4 py-2 text-white hover:bg-green-600"
        >
          상태 확인
        </button>

        <button
          onClick={clearEvents}
          className="rounded bg-gray-500 px-4 py-2 text-white hover:bg-gray-600"
        >
          이벤트 지우기
        </button>
      </div>

      {/* 커스텀 메시지 전송 */}
      <div className="mb-6 rounded-lg bg-gray-100 p-4">
        <h3 className="mb-2 text-lg font-semibold">커스텀 메시지 전송</h3>
        <div className="flex gap-2">
          <input
            type="text"
            value={customMessage}
            onChange={(e) => setCustomMessage(e.target.value)}
            placeholder="전송할 메시지를 입력하세요"
            className="flex-1 rounded border px-3 py-2"
            onKeyPress={(e) => e.key === 'Enter' && sendCustomMessage()}
          />
          <button
            onClick={sendCustomMessage}
            disabled={!status.isConnected || !customMessage.trim()}
            className="rounded bg-purple-500 px-4 py-2 text-white hover:bg-purple-600 disabled:bg-gray-400"
          >
            전송
          </button>
        </div>
      </div>

      {/* 이벤트 로그 */}
      <div className="rounded-lg border bg-white">
        <div className="border-b bg-gray-50 p-4">
          <h3 className="text-lg font-semibold">
            이벤트 로그 ({events.length})
          </h3>
        </div>
        <div className="max-h-96 overflow-y-auto">
          {events.length === 0 ? (
            <div className="p-4 text-center text-gray-500">
              아직 이벤트가 없습니다. SSE 연결을 시작해보세요.
            </div>
          ) : (
            <div className="divide-y">
              {events.map((event) => (
                <div key={event.id} className="p-3 hover:bg-gray-50">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <span
                        className={`font-semibold ${getEventColor(event.type)}`}
                      >
                        [{event.type}]
                      </span>
                      <span className="ml-2">{event.data}</span>
                    </div>
                    <span className="ml-4 text-sm text-gray-500">
                      {event.timestamp}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
