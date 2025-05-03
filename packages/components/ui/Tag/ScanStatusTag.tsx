'use client'
import type { ScanStatus } from '../../../types/order'

const tagStyles = {
  UNABLE: {
    label: '스캔 불가',
    default: 'p-4  text-red-500 text-semibold btn2 w-fit',
    disabled: 'bg-black-100 text-black-400',
  },
  ENABLE: {
    label: '스캔 가능',
    default: 'text-red text-green-500 btn2 w-fit p-4',
    disabled: 'bg-black-100 text-black-400',
  },
  IN_PROGRESS: {
    label: '스캔 중',
    default: 'p-4 text-red text-yellow-500 btn2 w-fit',
    disabled: 'bg-black-100 text-black-400',
  },
  COMPLETED: {
    label: '스캔 완료',
    default:
      'bg-white border border-blue-primary text-blue-primary btn2 w-fit p-4',
    disabled: 'bg-black-100 text-black-400',
  },
  FAILED: {
    label: '스캔 실패',
    default: 'p-4 bg-white text-red-500 border border-red-500 btn2 w-fit',
    disabled: 'bg-black-100 text-black-400',
  },
}

interface TagProps {
  status: ScanStatus
  disabled?: boolean
}

export const ScanStatusTag = ({ status, disabled = false }: TagProps) => {
  const tag = tagStyles[status]

  if (!tag) return null

  return (
    <div
      className={`flex items-center gap-2 rounded-full px-3 py-1 ${disabled ? tag.disabled : tag.default}`}
    >
      {tag.label}
    </div>
  )
}
