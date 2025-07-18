import React, { useState } from 'react'
import { Icon } from '@tookscan/components'

interface OrderStatusFilterProps {
  selectedStatus: string
  onStatusChange: (status: string) => void
  isOpen: boolean
  onToggle: () => void
}

const orderStatusOptions = [
  { value: '', label: '전체' },
  { value: 'APPLY_COMPLETED', label: '주문 완료' },
  { value: 'COMPANY_ARRIVED', label: '업체 도착' },
  { value: 'PAYMENT_WAITING', label: '결제 대기' },
  { value: 'PAYMENT_COMPLETED', label: '결제 완료' },
  { value: 'SCAN_IN_PROGRESS', label: '스캔 작업' },
  { value: 'SCAN_COMPLETED', label: '스캔 완료' },
  { value: 'RECOVERY_IN_PROGRESS', label: '복원 작업' },
  { value: 'POST_WAITING', label: '택배 대기' },
  { value: 'ALL_COMPLETED', label: '작업 완료' },
]

export const OrderStatusFilter: React.FC<OrderStatusFilterProps> = ({
  selectedStatus,
  onStatusChange,
  isOpen,
  onToggle,
}) => {
  const selectedOption =
    orderStatusOptions.find((option) => option.value === selectedStatus) ||
    orderStatusOptions[0]

  return (
    <div className="relative">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-left transition-colors hover:bg-blue-100"
      >
        <span className="text-sm font-medium text-gray-700">주문 상태</span>
        <Icon
          id="chevron-down"
          width={16}
          height={16}
          className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {isOpen && (
        <div className="absolute left-0 right-0 top-full z-10 mt-1 max-h-60 overflow-y-auto rounded-lg border border-gray-200 bg-white shadow-lg">
          {orderStatusOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => {
                onStatusChange(option.value)
                onToggle()
              }}
              className={`w-full px-4 py-2 text-left text-sm transition-colors hover:bg-gray-50 ${
                selectedStatus === option.value
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-700'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default OrderStatusFilter
