import { ACCESS_TOKEN_NAME, REFRESH_TOKEN_NAME } from '@/utils/constants'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

// token 삭제
export async function DELETE() {
  //   cookie에 존재하는 token 모두 삭제
  const cookieStore = await cookies()
  const response = NextResponse.json(
    { message: 'Token deleted' },
    { status: 200 }
  )
  if (cookieStore.get(ACCESS_TOKEN_NAME)) {
    cookieStore.delete(ACCESS_TOKEN_NAME)
  }
  if (cookieStore.get(REFRESH_TOKEN_NAME)) {
    cookieStore.delete(REFRESH_TOKEN_NAME)
  }
  response.cookies.delete(ACCESS_TOKEN_NAME)
  response.cookies.delete(REFRESH_TOKEN_NAME)

  return response
}
