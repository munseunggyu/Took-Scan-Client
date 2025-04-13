import { isPromotion } from '@/utils'
import type { UserInfoRes } from '@tookscan/types'
import { cookieOptions } from '@tookscan/utils' // Added isPromotion import
import ky from 'ky'
import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

export async function middleware(req: NextRequest) {
  const accessToken = req.cookies.get('access_token')?.value
  const refreshToken = req.cookies.get('refresh_token')?.value
  const protectedRoutes = ['/profile']
  const excludedPaths = ['/auth/briefs', '/auth/reissue/token']

  if (excludedPaths.some((path) => req.nextUrl.pathname.startsWith(path))) {
    return NextResponse.next()
  }

  if (isPromotion()) {
    protectedRoutes.push('/apply', '/guest')
  }

  if (
    accessToken &&
    (req.nextUrl.pathname.startsWith('/auth') ||
      req.nextUrl.pathname.startsWith('/join/success'))
  ) {
    // return NextResponse.redirect(new URL('/', req.url))
  }

  if (
    protectedRoutes.some((route) => req.nextUrl.pathname.startsWith(route)) &&
    !accessToken
  ) {
    return NextResponse.redirect(new URL('/auth/login', req.url))
  }

  if (accessToken) {
    try {
      const data: UserInfoRes = await ky
        .get(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/briefs`, {
          headers: { Authorization: `Bearer ${accessToken}` },
        })
        .json()

      const isValidUser =
        data?.success && !data?.error && data?.data?.account_type !== 'GUEST'

      if (!isValidUser) {
        throw new Error('Token invalid')
      }
    } catch (error) {
      if (refreshToken) {
        try {
          const reissueRes = await ky
            .post(
              `${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/reissue/token`,
              {
                headers: { Authorization: `Bearer ${refreshToken}` },
              },
            )
            .json<{
              success: boolean
              data: { access_token: string; refresh_token: string }
            }>()

          if (reissueRes.success) {
            const response = NextResponse.next()
            response.cookies.set(
              'access_token',
              reissueRes.data.access_token,
              cookieOptions(3600),
            )
            response.cookies.set(
              'refresh_token',
              reissueRes.data.refresh_token,
              cookieOptions(),
            )
            return response
          }
        } catch (reissueError) {
          console.error('❌ Token reissue failed:', reissueError)
        }
      }
      return NextResponse.redirect(new URL('/auth/login', req.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/profile/:path*',
    '/join/success',
    '/apply/:path*',
    '/guest/:path*',
  ],
}
