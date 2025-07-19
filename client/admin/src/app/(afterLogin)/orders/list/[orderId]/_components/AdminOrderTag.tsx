'use client'

import type { OrderStatus } from '@tookscan/types'

const tagStyles = {
  APPLY_COMPLETED: {
    label: '도착 확인 필요',
    default:
      'p-4 bg-notification-light bg-opacity-20 text-notification-dark btn2 w-fit',
  },
  COMPANY_ARRIVED: {
    label: '결제 요청 필요',
    default: 'bg-success-light  bg-opacity-20 text-success-dark btn2 w-fit p-4',
  },
  PAYMENT_WAITING: {
    label: '고객 결제 필요',
    default: 'p-4 bg-red-50 text-red-500  text-notification-dark btn2 w-fit',
  },
  PAYMENT_COMPLETED: {
    label: '스캔 작업 필요',
    default: 'bg-success-light  bg-opacity-20 text-success-dark btn2 w-fit p-4',
  },
  SCAN_WAITING: {
    label: '스캔 대기',
    default:
      'p-4 bg-notification-light bg-opacity-20 text-notification-dark btn2 w-fit',
  },
  SCAN_IN_PROGRESS: {
    label: '스캔 중',
    default: 'bg-other  bg-opacity-20 text-other btn2 w-fit p-4',
  },
  SCAN_COMPLETED: {
    label: '메일 전송 필요',
    default: 'bg-blue-primary/10   text-blue-primary/60 btn2 w-fit p-4',
  },
  RECOVERY_IN_PROGRESS: {
    label: '복원 완료 필요',
    default: 'bg-[#EEF2FF] text-[#4F39F6] btn2 w-fit p-4',
  },
  POST_WAITING: {
    label: '운송장 등록 필요',
    default: 'p-4 bg-[#7B00FF]/5  text-[#7B00FF] btn2 w-fit',
  },
  ALL_COMPLETED: {
    label: '작업 완료',
    default: 'bg-other  bg-opacity-20 text-other btn2 w-fit p-4',
  },
  CANCEL: {
    label: '취소 접수',
    default: 'bg-error bg-opacity-20 text-error btn2 w-fit p-4',
  },
  AS: {
    label: 'A/S 접수',
    default: 'bg-error bg-opacity-20 text-error btn2 w-fit p-4',
  },
}

interface TagProps {
  status: OrderStatus
}

export const AdminOrderTag = ({ status }: TagProps) => {
  const tag = tagStyles[status]

  if (!tag) return null // 예외처리

  return (
    <div
      className={`flex items-center gap-2 rounded-full px-3 py-1 ${tag.default}`}
    >
      {tag.label}
    </div>
  )
}
