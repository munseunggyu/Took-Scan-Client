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
  if (cookieStore.get('access_token')) {
    cookieStore.delete('access_token')
  }
  if (cookieStore.get('refresh_token')) {
    cookieStore.delete('refresh_token')
  }
  response.cookies.delete('access_token')
  response.cookies.delete('refresh_token')

  return response
}
