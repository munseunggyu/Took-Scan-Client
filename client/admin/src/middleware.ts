import { cookies } from 'next/headers'
import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

export async function middleware(req: NextRequest) {
  // if (req.nextUrl.pathname.startsWith('/auth')) {
  //   return NextResponse.next()
  // }

  const accessToken = req.cookies.get('access_token')?.value

  // cookie의 refresh_token 제거

  // // 1) 토큰 자체가 없으면 바로 로그인 페이지로
  if (!accessToken) {
    const cookieStore = await cookies()
    cookieStore.delete('refresh_token')
    return NextResponse.redirect(new URL('/auth/login', req.url))
  }

  return NextResponse.next()
}

export const config = {
  // (1) matcher에서 `/admin/:path*`로 보호할 경로만 지정
  matcher: [
    '/',
    '/customers/:path*',
    '/delivery/:path*',
    '/orders/:path*',
    '/system/:path*',
  ],
}
