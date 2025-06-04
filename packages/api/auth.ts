import Cookies from 'js-cookie'
import { httpInstance } from '../config'
import type { LoginRes, UserInfoRes } from '../types/api'

export const userInfo = async (): Promise<UserInfoRes> => {
  const response = await httpInstance.get('auth/briefs')

  return response.json()
}

export const login = async (
  id: string,
  password: string
): Promise<LoginRes> => {
  const formData = new FormData()
  formData.append('serial_id', id)
  formData.append('password', password)

  const response = await httpInstance.post('auth/login', { body: formData })

  if (!response.ok) {
    const error = await response.json()
    throw error
  }

  return response.json()
}

export const logout = async () => {
  await httpInstance.post('auth/logout')
  Cookies.remove('access_token')
  Cookies.remove('refresh_token')
}
