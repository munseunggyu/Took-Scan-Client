import { httpInstance } from '@tookscan/config'
import type { LoginRes } from '@tookscan/types'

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
