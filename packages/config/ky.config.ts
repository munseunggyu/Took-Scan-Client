import ky from 'ky'

const appUrl = process.env.NEXT_PUBLIC_APP_URL
const isLocal = process.env.NEXT_PUBLIC_IS_LOCAL === 'true'
const apiFullUrl = isLocal ? appUrl + '/v1' : appUrl + '/api/v1'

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
          if (request.url.includes('/auth/login')) {
            return response
          }
          try {
            if (response.status === 401) {
              await ky.post(apiFullUrl + '/auth/reissue/token')
              return ky(request, options)
            }
          } catch (error) {
            console.error(error)
            throw {
              error: {
                code: 401,
                message: '로그인 후 다시 시도해주세요.',
              },
            }
          }
        },
      ],
    },
  })
}

// process.env.NEXT_PUBLIC_API_URL
const httpInstance = createApiClient(apiFullUrl)

const kyInstance = createApiClient('')

export { httpInstance, kyInstance }
