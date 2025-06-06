import type { LoginRes, UserInfoRes } from '.'
import { httpInstance } from '../../config'

export const userInfo = async (): Promise<UserInfoRes> => {
  const response = await httpInstance.get('auth/briefs')

  return response.json()
}

export const login = async (
  id: string,
  password: string,
  remember_me: boolean
): Promise<LoginRes> => {
  const formData = new FormData()
  formData.append('serial_id', id)
  formData.append('password', password)
  formData.append('remember_me', remember_me.toString())
  const response = await httpInstance.post('auth/login', { body: formData })

  if (!response.ok) {
    const error = await response.json()
    throw error
  }

  return response.json()
}

export const logout = async () => {
  const response = await httpInstance.post('auth/logout')

  if (!response.ok) {
    const error = await response.json()
    throw error
  }

  return response.json()
}
