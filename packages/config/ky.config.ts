import ky from 'ky'
import { CustomApiError, type ErrorRes } from '../types'

const createApiClient = (
  prefixUrl: string,
  headers?: Record<string, string>
) => {
  return ky.create({
    prefixUrl: prefixUrl,
    timeout: 60 * 2 * 1000,
    retry: 0,
    headers: {
      ...headers,
      // 임시 추후 서버에서 쿠키 관리 예정
    },
    credentials: 'include',
    throwHttpErrors: false,
    hooks: {
      afterResponse: [
        async (request, options, response) => {
          if (!response.ok) {
            const error: ErrorRes = await response.json()
            throw new CustomApiError(error.error)
          }
        },
      ],
    },
  })
}

const appUrl = process.env.NEXT_PUBLIC_APP_URL
const isLocal = process.env.NEXT_PUBLIC_IS_LOCAL === 'true'
const apiFullUrl = isLocal ? appUrl + '/v1' : appUrl + '/api/v1'

// process.env.NEXT_PUBLIC_API_URL
const httpInstance = createApiClient(apiFullUrl)

const kyInstance = createApiClient('')

export { httpInstance, kyInstance }
