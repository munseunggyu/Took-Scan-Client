import { Icon } from '@tookscan/components'
import type { OrderStatus } from '@tookscan/types'
import { Dropdown } from '..'

interface Props {
  orderStatus: OrderStatus
  onChange: (value: OrderStatus) => void
}

export const OrderStatusDropdown = ({ orderStatus, onChange }: Props) => {
  const orderStatusList = [
    {
      label: '주문 완료',
      value: 'APPLY_COMPLETED',
    },
    {
      label: '업체 도착',
      value: 'COMPANY_ARRIVED',
    },
    {
      label: '결제 대기',
      value: 'PAYMENT_WAITING',
    },
    {
      label: '결제 완료',
      value: 'PAYMENT_COMPLETED',
    },
    {
      label: '스캔 작업',
      value: 'SCAN_WAITING',
    },
    {
      label: '스캔 중',
      value: 'SCAN_IN_PROGRESS',
    },
    {
      label: '복원 중',
      value: 'RECOVERY_IN_PROGRESS',
    },
    {
      label: '배송 대기',
      value: 'POST_WAITING',
    },
    {
      label: '작업 완료',
      value: 'ALL_COMPLETED',
    },
    {
      label: '취소 접수',
      value: 'CANCEL',
    },
    {
      label: 'A/S 접수',
      value: 'AS',
    },
  ]
  const selectedStatus = orderStatusList.find(
    (step) => step.value === orderStatus
  )

  return (
    <Dropdown
      options={orderStatusList}
      hasBorder={false}
      size="sm"
      onChange={(value) => {
        onChange(value as OrderStatus)
      }}
      value={selectedStatus?.value}
    >
      <div className="flex items-center gap-2">
        <Icon
          id="control"
          className="relative bottom-[2px] rotate-180"
          width={16}
          height={16}
        />
      </div>
    </Dropdown>
  )
}
