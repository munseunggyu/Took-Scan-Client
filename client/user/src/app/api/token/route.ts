import { NextResponse } from 'next/server'

// token 삭제
export async function DELETE() {
  //   cookie에 존재하는 token 모두 삭제
  const response = NextResponse.json(
    { message: 'Token deleted' },
    { status: 200 }
  )
  response.cookies.delete('access_token')
  response.cookies.delete('refresh_token')
  return response
}
