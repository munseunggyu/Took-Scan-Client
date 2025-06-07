'use server'
import ky from 'ky'
import { cookies } from 'next/headers'

const createApiSSR = (prefixUrl: string, headers?: Record<string, string>) => {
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
      beforeRequest: [
        async (request) => {
          const cookieStore = await cookies()
          const cookieHeader = cookieStore.toString()
          request.headers.set('Cookie', cookieHeader)
        },
      ],
    },
  })
}

const appUrl = process.env.NEXT_PUBLIC_APP_URL
const isLocal = process.env.NEXT_PUBLIC_IS_LOCAL === 'true'
const apiFullUrl = isLocal ? appUrl + '/v1' : appUrl + '/api/v1'

const ssrKyInstance = createApiSSR(apiFullUrl)

export { ssrKyInstance }
