'use client'

import type { OrderStatus } from '@tookscan/types'
import { Icon } from '../Icon'

const tagStyles = {
  APPLY_COMPLETED: {
    label: '신청 완료',
    default:
      'p-4 bg-notification-light bg-opacity-20 text-notification-dark btn2 w-fit',
    disabled: 'bg-black-100 text-black-400',
    icon: 'applyCheck',
  },
  COMPANY_ARRIVED: {
    label: '업체 도착',
    default: 'bg-success-light  bg-opacity-20 text-success-dark btn2 w-fit p-4',
    disabled: 'bg-black-100 text-black-400',
    icon: 'delivered',
  },
  PAYMENT_WAITING: {
    label: '결제 대기',
    default:
      'p-4 bg-notification-light bg-opacity-20 text-notification-dark btn2 w-fit',
    disabled: 'bg-black-100 text-black-400',
    icon: 'paymentWaiting',
  },
  PAYMENT_COMPLETED: {
    label: '결제 완료',
    default: 'bg-success-light  bg-opacity-20 text-success-dark btn2 w-fit p-4',
    disabled: 'bg-black-100 text-black-400',
    icon: 'paymentCompleted',
  },
  SCAN_WAITING: {
    label: '스캔 대기',
    default:
      'p-4 bg-notification-light bg-opacity-20 text-notification-dark btn2 w-fit',
    disabled: 'bg-black-100 text-black-400',
    icon: 'scanWaiting',
  },
  SCAN_IN_PROGRESS: {
    label: '스캔 중',
    default: 'bg-other  bg-opacity-20 text-other btn2 w-fit p-4',
    disabled: 'bg-black-100 text-black-400',
    icon: 'scanInProgress',
  },
  SCAN_COMPLETED: {
    label: '스캔 완료',
    default: 'bg-success-light  bg-opacity-20 text-success-dark btn2 w-fit p-4',
    disabled: 'bg-black-100 text-black-400',
    icon: 'scanCompleted',
  },
  RECOVERY_IN_PROGRESS: {
    label: '복원 작업',
    default: 'bg-success-light  bg-opacity-20 text-success-dark btn2 w-fit p-4',
    disabled: 'bg-black-100 text-black-400',
    icon: 'RecoveryInProgress',
  },
  POST_WAITING: {
    label: '발송 대기',
    default:
      'p-4 bg-notification-light bg-opacity-20 text-notification-dark btn2 w-fit',
    disabled: 'bg-black-100 text-black-400',
    icon: 'postWaiting',
  },
  ALL_COMPLETED: {
    label: '작업 완료',
    default: 'bg-other  bg-opacity-20 text-other btn2 w-fit p-4',
    disabled: 'bg-black-100 text-black-400',
    icon: 'allCompleted',
  },
  CANCEL: {
    label: '취소 접수',
    default: 'bg-error bg-opacity-20 text-error btn2 w-fit p-4',
    disabled: 'bg-black-100 text-black-400',
    icon: 'cancelApply',
  },
  AS: {
    label: 'A/S 접수',
    default: 'bg-error bg-opacity-20 text-error btn2 w-fit p-4',
    disabled: 'bg-black-100 text-black-400',
    icon: 'asApply',
  },
}

interface TagProps {
  status: OrderStatus
  disabled?: boolean
}

export const OrderStatusTag = ({ status, disabled = false }: TagProps) => {
  const tag = tagStyles[status]

  if (!tag) return null // 예외처리

  return (
    <div
      className={`flex items-center gap-2 rounded-full px-3 py-1 ${disabled ? tag.disabled : tag.default}`}
    >
      <Icon id={tag.icon} width={20} height={20} />
      {tag.label}
    </div>
  )
}
