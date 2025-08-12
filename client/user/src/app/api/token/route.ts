import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

const isLocal = process.env.NEXT_PUBLIC_IS_LOCAL === 'true'
const nodeEnv = process.env.NEXT_PUBLIC_APP_ENV

let accessToken: string | undefined
let refreshToken: string | undefined

if (isLocal) {
  accessToken = 'local_access_token'
  refreshToken = 'local_refresh_token'
} else if (nodeEnv === 'development') {
  accessToken = 'dev_access_token'
  refreshToken = 'dev_refresh_token'
} else if (nodeEnv === 'production') {
  accessToken = 'prod_access_token'
  refreshToken = 'prod_refresh_token'
} else {
  accessToken = 'access_token'
  refreshToken = 'refresh_token'
}

// token 삭제
export async function DELETE() {
  //   cookie에 존재하는 token 모두 삭제
  const cookieStore = await cookies()
  const response = NextResponse.json(
    { message: 'Token deleted' },
    { status: 200 }
  )

  if (cookieStore.get(accessToken)) {
    cookieStore.delete(accessToken)
  }
  if (cookieStore.get(refreshToken)) {
    cookieStore.delete(refreshToken)
  }
  response.cookies.delete(accessToken)
  response.cookies.delete(refreshToken)

  return response
}
