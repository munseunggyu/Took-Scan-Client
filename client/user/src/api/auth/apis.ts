import { httpInstance } from '@tookscan/config'
import type { LoginRes } from '@tookscan/types'
import type { FindSerialIdRes, SendAuthCodeRes } from '.'

export const postLogin = async ({
  id,
  password,
  isAutoLogin,
}: {
  id: string
  password: string
  isAutoLogin: boolean
}): Promise<LoginRes> => {
  const response = await httpInstance.post('auth/login', {
    json: {
      serial_id: id,
      password,
      isAutoLogin,
    },
  })

  if (!response.ok) {
    const error = await response.json()
    throw error
  }

  return response.json()
}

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
