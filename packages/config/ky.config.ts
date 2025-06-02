import ky from 'ky'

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
    throwHttpErrors: false,
  })
}
// process.env.NEXT_PUBLIC_API_URL
const httpInstance = createApiClient(`${process.env.NEXT_PUBLIC_APP_URL}/v1`)

const kyInstance = createApiClient('')

export { httpInstance, kyInstance }
