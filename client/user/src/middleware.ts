import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

export async function middleware(req: NextRequest) {
  const accessToken = req.cookies.get('access_token')?.value
  const { pathname } = req.nextUrl

  const protectedRoutes = ['/profile']
  const authPages = ['/auth/join', '/auth/login']
  const excludedPaths = ['/auth/briefs']

  if (excludedPaths.some((path) => pathname.startsWith(path))) {
    return NextResponse.next()
  }

  if (accessToken && authPages.some((page) => pathname.startsWith(page))) {
    return NextResponse.redirect(new URL('/', req.url))
  }

  if (
    protectedRoutes.some((route) => pathname.startsWith(route)) &&
    !accessToken
  ) {
    return NextResponse.redirect(new URL('/auth/login', req.url))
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
