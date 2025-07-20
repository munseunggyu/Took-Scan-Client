export type PDFResponse = {
  name: string
  phone_number: string
  created_at: string
  order_number: string
}

export type UpdatePasswordRequest = {
  old_password: string
  new_password: string
}
