import type { UserInfoRes } from '@tookscan/types'
import { cookieOptions } from '@tookscan/utils'
import ky from 'ky'
import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

export async function middleware(req: NextRequest) {
  if (req.nextUrl.pathname.startsWith('/auth')) {
    return NextResponse.next()
  }

  const accessToken = req.cookies.get('access_token')?.value
  const refreshToken = req.cookies.get('refresh_token')?.value

  // 1) 토큰 자체가 없으면 바로 로그인 페이지로
  if (!accessToken) {
    return NextResponse.redirect(new URL('/auth/login', req.url))
  }

  // 2) 토큰 검증 & 관리자 권한 체크
  try {
    const data: UserInfoRes = await ky
      .get(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/briefs`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      })
      .json()

    const isValidAdmin =
      data?.success && !data?.error && data?.data?.account_type === 'ADMIN'

    // 관리자 권한이 없으면 여기서 바로 리다이렉트(재발급 시도 X)
    if (!isValidAdmin) {
      return NextResponse.redirect(new URL('/auth/login', req.url))
    }
  } catch (error) {
    // ─────────────────────────────────────────────────────────
    // 여기까지 왔다면 대부분 "토큰 만료" 같은 경우입니다.
    // ─────────────────────────────────────────────────────────
    if (refreshToken) {
      try {
        const reissueRes = await ky
          .post(
            `${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/reissue/token`,
            {
              headers: { Authorization: `Bearer ${refreshToken}` },
            }
          )
          .json<{
            success: boolean
            data: { access_token: string; refresh_token: string }
          }>()

        if (reissueRes.success) {
          // 액세스 토큰/리프레시 토큰 재발급 성공 → 쿠키 갱신 후 그대로 진행
          const response = NextResponse.next()
          response.cookies.set(
            'access_token',
            reissueRes.data.access_token,
            cookieOptions(true)
          )
          response.cookies.set(
            'refresh_token',
            reissueRes.data.refresh_token,
            cookieOptions(true)
          )
          return response
        }
      } catch (reissueError) {
        console.error('❌ Admin Token reissue failed:', reissueError)
      }
    }

    // 리프레시 토큰이 없거나, 재발급 실패하면 로그인 페이지로
    return NextResponse.redirect(new URL('/auth/login', req.url))
  }

  // 모든 검증을 통과하면 정상 진행
  return NextResponse.next()
}

export const config = {
  // (1) matcher에서 `/admin/:path*`로 보호할 경로만 지정
  matcher: ['/'],
}
