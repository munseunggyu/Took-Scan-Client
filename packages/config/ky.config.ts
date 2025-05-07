import ky from 'ky'
import { devConsole } from '../utils/devConsole'

const createApiClient = (
  prefixUrl: string,
  headers?: Record<string, string>
) => {
  return ky.create({
    prefixUrl: prefixUrl,
    timeout: 60 * 2 * 1000,
    retry: 0,
    headers,
    credentials: 'include',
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
          if (!res) {
            devConsole.error('[Response Error]: No response received')
            throw new Error('No response received')
          }

          try {
            const responseData = await res.clone().json()

            if (!res.ok) {
              devConsole.error('[Response Error]:', {
                url: req.url,
                status: res.status,
                statusText: res.statusText,
                body: responseData,
              })
              throw { ...responseData, status: res.status }
            }

            devConsole.log('[Response Data]:', responseData)
            return responseData
          } catch (error) {
            devConsole.error(
              '[Response Error]: Failed to parse response',
              error
            )
            throw error
          }
        },
      ],
    },
    throwHttpErrors: false,
  })
}
const httpInstance = createApiClient(`${process.env.NEXT_PUBLIC_APP_URL}/api`)

const kyInstance = createApiClient('')

export { httpInstance, kyInstance }
