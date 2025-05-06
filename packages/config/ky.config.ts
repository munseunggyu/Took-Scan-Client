import ky from 'ky'
import { devConsole } from '../utils/devConsole'

const createApiClient = (
  prefixUrl: string,
  headers?: Record<string, string>
) => {
  return ky.create({
    prefixUrl,
    timeout: 60 * 2 * 1000,
    retry: 0,
    headers,
    throwHttpErrors: false,
    hooks: {
      beforeRequest: [
        (req) => {
          devConsole.log('[Request Config]:', {
            url: req.url,
            method: req.method,
            headers: req.headers,
            body: req.body,
          })
        },
      ],
      afterResponse: [
        async (req, _options, res) => {
          // 1) 응답 자체가 없으면 에러
          if (!res) {
            devConsole.error('[Response Error]: No response received')
            throw new Error('No response received')
          }

          // 2) 204 No Content인 경우, 훅 로직 스킵
          if (res.status === 204) {
            devConsole.log('[Response Data]: No Content (204)')
            return
          }

          // 3) JSON이 아닌 응답 스킵
          const contentType = res.headers.get('Content-Type') || ''
          if (!contentType.includes('application/json')) {
            devConsole.log('[Response Data]: Non-JSON response, skipping parse')
            return res
          }

          // 4) JSON 파싱 시도
          let data: any
          try {
            data = await res.clone().json()
          } catch (err) {
            // 파싱 실패 시엔 경고만 남기고 훅 로직 종료
            devConsole.warn(
              '[ky hook] JSON parse failed, skipping afterResponse logic',
              { url: req.url, status: res.status }
            )
            return res
          }

          // 5) HTTP 에러 상태 (4xx/5xx)면 여기서만 에러 로깅+throw
          if (!res.ok) {
            devConsole.error('[Response Error]:', {
              url: req.url,
              status: res.status,
              statusText: res.statusText,
              body: data,
            })
            // 기존에 throw하던 형태 유지
            throw { ...data, status: res.status }
          }

          // 6) 정상 JSON 응답
          devConsole.log('[Response Data]:', data)
          return data
        },
      ],
    },
  })
}

const httpInstance = createApiClient(
  `${process.env.NEXT_PUBLIC_APP_URL}/api`
)
const kyInstance = createApiClient('')

export { httpInstance, kyInstance }
