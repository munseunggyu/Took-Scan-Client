import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

const isLocal = process.env.NEXT_PUBLIC_IS_LOCAL === 'true'
const nodeEnv = process.env.NEXT_PUBLIC_APP_ENV

export async function middleware(req: NextRequest) {
  let accessToken: string | undefined
  if (isLocal) {
    accessToken = req.cookies.get('local_access_token')?.value
  } else if (nodeEnv === 'development') {
    accessToken = req.cookies.get('dev_access_token')?.value
  } else if (nodeEnv === 'production') {
    accessToken = req.cookies.get('prod_access_token')?.value
  } else {
    accessToken = req.cookies.get('access_token')?.value
  }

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
