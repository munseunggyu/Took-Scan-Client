import { httpInstance } from '@tookscan/config'
import type { Common } from '@tookscan/types'
import type { PDFResponse, UpdatePasswordRequest } from './types'

export const validatePDF = async (
  formData: FormData
): Promise<Common<PDFResponse>> => {
  const response = await httpInstance.post('admins/pdfs/validation', {
    body: formData,
    headers: { 'Content-Type': 'multipart/form-data' },
  })

  if (!response.ok) {
    const error = await response.json()
    throw error
  }

  return response.json()
}

export const updatePassword = async (body: UpdatePasswordRequest) => {
  const response = await httpInstance.patch('auth/password', { json: body })

  if (!response.ok) {
    const error = await response.json()
    throw error
  }

  return response.json()
}
