import { kyInstance } from '@tookscan/config'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

const BACKEND_API_URL = process.env.NEXT_PUBLIC_API_URL

export async function POST(request: Request) {
  try {
    // sign-up-oauth 엔드포인트 URL 구성
    const url = `${BACKEND_API_URL}/api/v1/auth/users/sign-up-oauth`

    // HTTP‑Only 쿠키에서 temporary_token 추출 (쿠키 이름은 temporary_token으로 가정)
    const cookieStore = await cookies()
    const temporaryToken = cookieStore.get('temporary_token')?.value

    if (!temporaryToken) {
      return NextResponse.json(
        { error: 'Temporary token not found.' },
        { status: 400 }
      )
    }

    // 요청 본문을 JSON으로 읽음
    const body = await request.json()

    // 백엔드에 POST 요청 (헤더에 temporary token 추가, JSON 본문 전송)
    const backendResponse = await kyInstance(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${temporaryToken}`,
        'Content-Type': 'application/json',
      },
      json: body,
    })

    const data = await backendResponse.json()

    return NextResponse.json(data, { status: backendResponse.status })
  } catch (error) {
    console.error('❌ Error in /api/proxy/auth/users/sign-up-oauth:', error)
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    )
  }
}
