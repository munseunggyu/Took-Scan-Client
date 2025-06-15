export type RestoreOption = 'RAW' | 'SPRING' | 'DISCARD'

export type Books = {
  id?: string
  name: string
  pages?: number
  restoreOption?: RestoreOption
  request?: string
  isChecked: boolean
  is_ocr_enabled: boolean
}
