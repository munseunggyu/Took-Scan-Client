import { useCallback } from 'react'
import { useToast } from './'

export const useCopy = () => {
  const { showToast } = useToast()

  const copyText = useCallback(
    (text: string, message?: string) => {
      navigator.clipboard
        .writeText(text)
        .then(() => {
          showToast(message || '클립보드에 복사되었습니다.')
        })
        .catch((error) => {
          showToast('클립보드 복사에 실패했습니다.: ' + error, 'error')
        })
    },
    [showToast]
  )

  return copyText
}
