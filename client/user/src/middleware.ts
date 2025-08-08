import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import { ACCESS_TOKEN_NAME } from './utils/constants'

export async function middleware(req: NextRequest) {
  const accessToken = req.cookies.get(ACCESS_TOKEN_NAME)?.value
  const { pathname } = req.nextUrl

  const protectedRoutes = ['/profile', '/apply']

  if (
    protectedRoutes.some((route) => pathname.startsWith(route)) &&
    !accessToken
  ) {
    return NextResponse.redirect(
      new URL(`/auth/login?lastPath=${pathname}`, req.url)
    )
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/profile/:path*',
    '/join/success',
    '/apply/:path*',
    '/auth/:path*',
  ],
}
