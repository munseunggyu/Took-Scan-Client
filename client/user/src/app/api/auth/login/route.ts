import { kyInstance } from '@tookscan/config'
import type { ErrorRes, LoginRes } from '@tookscan/types'
import { cookieOptions } from '@tookscan/utils'
import { NextResponse } from 'next/server'

const BACKEND_API_URL = process.env.NEXT_PUBLIC_API_URL

export async function POST(request: Request) {
  try {
    const url = `${BACKEND_API_URL}/api/v1/auth/login`
    const formData = new FormData()

    // ✅ 요청의 Content-Type 확인 후 JSON or FormData 변환
    const contentType = request.headers.get('content-type')
    let isAutoLogin = false

    if (contentType?.includes('application/json')) {
      // JSON 요청을 받아 FormData로 변환
      const requestBody = await request.json()
      isAutoLogin = requestBody.isAutoLogin
      Object.entries(requestBody).forEach(([key, value]) => {
        formData.append(key, value as string)
      })
    } else {
      // 이미 FormData 형태로 요청이 온 경우 그대로 사용
      const requestFormData = await request.formData()
      requestFormData.forEach((value, key) => {
        formData.append(key, value)
      })
    }

    // ✅ 백엔드 서버로 로그인 요청 전송
    const backendResponse = await kyInstance(url, {
      method: 'POST',
      body: formData,
    })

    // ✅ 백엔드 응답을 LoginRes 타입으로 파싱
    const data: LoginRes = await backendResponse.json()

    // ✅ 백엔드 응답에서 Access Token과 Refresh Token 추출
    const accessToken = data?.data?.access_token
    const refreshToken = data?.data?.refresh_token

    // ✅ HttpOnly 쿠키로 Access Token 및 Refresh Token 설정 (보안 강화)
    const response = NextResponse.json(data, {
      status: backendResponse.status,
    })

    response.cookies.set(
      'access_token',
      accessToken,
      cookieOptions(isAutoLogin)
    )

    response.cookies.set(
      'refresh_token',
      refreshToken,
      cookieOptions(isAutoLogin)
    )

    response.cookies.set(
      'isAutoLogin',
      isAutoLogin.toString(),
      cookieOptions(isAutoLogin)
    )

    return response
  } catch (error: unknown) {
    const err = error as ErrorRes // ErrorRes로 단언

    // 에러시 그대로 에러를 던지도록 수정
    // 에러 메시지도 던지도록 수정
    return NextResponse.json({ message: err.error.message }, { status: 401 })
  }
}
