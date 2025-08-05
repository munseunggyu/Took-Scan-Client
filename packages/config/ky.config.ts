import ky from 'ky'
const appUrl = process.env.NEXT_PUBLIC_APP_URL
const isLocal = process.env.NEXT_PUBLIC_IS_LOCAL === 'true'
const apiFullUrl = isLocal ? appUrl + '/v1' : appUrl + '/api/v1'
// 토큰 재발급 요청을 동기화하기 위한 락
let tokenRefreshPromise: Promise<void> | null = null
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
    },
    credentials: 'include',
    throwHttpErrors: false,
    hooks: {
      afterResponse: [
        async (request, options, response) => {
          if (request.url.includes('/auth/login')) {
            return response
          }
          if (response.status === 401) {
            // 이미 토큰 재발급이 진행 중인 경우 대기
            if (tokenRefreshPromise) {
              await tokenRefreshPromise
              return ky(request, options)
            }
            // 토큰 재발급 요청 시작
            tokenRefreshPromise = (async () => {
              try {
                await ky.post(apiFullUrl + '/auth/reissue/token')
              } catch (error) {
                console.error(error)
                const res = await fetch(apiFullUrl + '/auth/logout')
                if (!res.ok) {
                  fetch('/api/token', {
                    method: 'DELETE',
                  })
                  window.location.href = '/auth/login'
                }
                throw {
                  error: {
                    code: 401,
                    message: '로그인 후 다시 시도해주세요.',
                  },
                }
              } finally {
                // 토큰 재발급 완료 후 락 해제
                tokenRefreshPromise = null
              }
            })()
            // 토큰 재발급 완료 대기
            await tokenRefreshPromise
            // 원래 요청 재시도
            return ky(request, options)
          }
          if (response.status === 403) {
            alert('권한이 맞지 않습니다.')
            fetch(apiFullUrl + '/auth/logout').then(() => {
              window.location.href = '/auth/login'
            })
          }
          return response
        },
      ],
    },
  })
}
// process.env.NEXT_PUBLIC_API_URL
const httpInstance = createApiClient(apiFullUrl)
const kyInstance = createApiClient('')
export { httpInstance, kyInstance }
