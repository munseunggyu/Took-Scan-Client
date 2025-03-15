'use client'

export type ScanButtonType =
  | 'workWait'
  | 'startScan'
  | 'scanning'
  | 'redoWork'
  | 'checkFile'

interface ScanButtonProps {
  type: ScanButtonType
  onClick?: () => void
  disabled?: boolean
}

const styleMap: Record<ScanButtonType, { label: string; classes: string }> = {
  workWait: {
    label: '작업대기',
    classes: 'bg-gray-200 text-gray-500 cursor-not-allowed',
  },
  startScan: {
    label: '스캔시작',
    classes: 'bg-blue-500 text-white hover:bg-blue-600',
  },
  scanning: {
    label: '스캔 중',
    classes: 'bg-gray-100 text-gray-500 cursor-not-allowed',
  },
  redoWork: {
    label: '재작업',
    classes: 'bg-white text-gray-900 border border-gray-300 hover:bg-gray-100',
  },
  checkFile: {
    label: '파일검수',
    classes: 'bg-black text-white hover:bg-gray-800',
  },
}

export const ScanButton = ({ type, onClick, disabled }: ScanButtonProps) => {
  const { label, classes } = styleMap[type]

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`flex items-center gap-2 rounded px-4 py-2 ${classes} ${
        disabled ? 'cursor-not-allowed opacity-50' : ''
      }`}
    >
      {type === 'scanning' && <div className="loader"></div>} {label}
    </button>
  )
}
