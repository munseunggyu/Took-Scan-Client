import { login } from '@tookscan/api'
import { httpInstance } from '@tookscan/config'
import type { LoginRes } from '@tookscan/types'
import type {
  FindPasswordRes,
  FindSerialIdRes,
  PWFetchRes,
  SendAuthCodeRes,
  VerifyAuthCodeRes,
} from '.'

// 로그인
export const postLogin = async ({
  id,
  password,
  isAutoLogin,
}: {
  id: string
  password: string
  isAutoLogin: boolean
}): Promise<LoginRes> => {
  isAutoLogin
  const data = await login(id, password)

  return data
}

// 휴대폰 인증번호 발송
export const sendAuthCode = async (
  username: string,
  phone: string
): Promise<SendAuthCodeRes> => {
  const response = await httpInstance.post('auth/authentication-code', {
    json: {
      name: username,
      phone_number: phone.replace(/-/g, ''),
    },
  })

  if (!response.ok) {
    const error = await response.json()
    throw error
  }

  return response.json()
}

// 아이디 찾기
export const findSerialId = async (
  username: string,
  phone: string
): Promise<FindSerialIdRes> => {
  const response = await httpInstance.post('auth/verification/serial-id', {
    json: {
      name: username,
      phone_number: phone.replace(/-/g, ''),
    },
  })

  if (!response.ok) {
    const error = await response.json()
    throw error
  }

  return response.json()
}

// 임시 비밀번호 발급
export const findPassword = async (
  id: string,
  phone: string
): Promise<FindPasswordRes> => {
  const response = await httpInstance.patch('auth/reissue/password', {
    json: {
      serial_id: id,
      phone_number: phone.replace(/-/g, ''),
    },
  })

  if (!response.ok) {
    const error = await response.json()
    throw error
  }

  return response.json()
}

// 휴대폰 인증번호 검증
export const verifyAuthCode = async (
  phone: string,
  authCode: string
): Promise<VerifyAuthCodeRes> => {
  const response = await httpInstance.patch('auth/authentication-code', {
    json: {
      phone_number: phone.replace(/-/g, ''),
      authentication_code: authCode,
    },
  })

  if (!response.ok) {
    const error = await response.json()
    throw error
  }

  return response.json()
}

// 비밀번호 변경
export const updatePW = async (
  old_password: string,
  new_password: string,
  access_token?: string
): Promise<PWFetchRes> => {
  const response = await httpInstance.patch('auth/password', {
    json: {
      old_password: old_password,
      new_password: new_password,
    },
    ...(access_token && {
      headers: {
        Authorization: `Bearer ${access_token}`,
      },
    }),
  })
  return response.json()
}
