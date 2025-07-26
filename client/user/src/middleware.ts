import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

export async function middleware(req: NextRequest) {
  const accessToken = req.cookies.get('access_token')?.value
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
