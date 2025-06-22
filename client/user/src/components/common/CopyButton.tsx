'use client'

import { useToast } from '@tookscan/hooks/useToast'

interface CopyButtonProps {
  textToCopy: string
  toastMessage?: string
  className?: string
  children?: React.ReactNode
}

export const CopyButton = ({
  textToCopy,
  toastMessage = '클립보드에 복사되었어요!',
  className,
  children = '주소 복사',
}: CopyButtonProps) => {
  const { showToast } = useToast()

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(textToCopy)
      showToast(toastMessage, 'success')
    } catch (err) {
      console.error('Failed to copy: ', err)
      showToast('클립보드 복사에 실패했어요.', 'error')
    }
  }

  return (
    <button onClick={handleCopy} className={className}>
      {children}
    </button>
  )
}
