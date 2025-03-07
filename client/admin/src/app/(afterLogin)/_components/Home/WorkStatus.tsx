'use client'

import { orderBriefs } from '@/api/order'
import { DashBox } from '@/app/(afterLogin)/_components/Home/DashBox'
import { WorkStatusButton } from '@/app/(afterLogin)/_components/Home/WorkStatusButton'
import type { OrderBriefsRes } from '@/types/api'
import { useQuery } from '@tanstack/react-query'
import { Icon, Tag } from '@tookscan/components'
import type { OrderStatus } from '@tookscan/types'

export const workStatusList = ({ data }: OrderBriefsRes) => [
  {
    label: '전체',
    iconId: 'layout-4-blocks',
    alert: data?.total_count,
    status: null,
  },
  {
    label: '신청 완료',
    iconId: 'clipboard-check',
    alert: data?.apply_completed_count,
    status: 'APPLY_COMPLETED',
  },
  {
    label: '업체 도착',
    iconId: 'sending-mail',
    alert: data?.company_arrived_count,
    status: 'COMPANY_ARRIVED',
  },
  {
    label: '결제 대기',
    iconId: 'wallet',
    alert: data?.payment_waiting_count,
    status: 'PAYMENT_WAITING',
  },
  {
    label: '결제 완료',
    iconId: 'svg',
    alert: data?.payment_completed_count,
    status: 'PAYMENT_COMPLETED',
  },
  {
    label: '스캔 대기',
    iconId: 'incoming-box',
    alert: data?.scan_waiting_count,
    status: 'SCAN_WAITING',
  },
  {
    label: '스캔 중',
    iconId: 'barcode-read',
    alert: data?.scan_in_progress_count,
    status: 'SCAN_IN_PROGRESS',
  },
  {
    label: '복원 작업',
    iconId: 'reply-all',
    alert: data?.recovery_in_progress_count,
    status: 'RECOVERY_IN_PROGRESS',
  },
  {
    label: '발송 대기',
    iconId: 'box2',
    alert: data?.post_waiting_count,
    status: 'POST_WAITING',
  },
  {
    label: '작업 완료',
    iconId: 'done-circle',
    alert: data?.all_completed_count,
    status: 'ALL_COMPLETED',
  },
  {
    label: '취소 접수',
    iconId: 'error-circle',
    alert: data?.cancel_count,
    status: 'CANCEL',
  },
  { label: 'A/S 접수', iconId: 'tools', alert: data?.as_count, status: 'AS' },
]

export const WorkStatus = () => {
  const { data } = useQuery({
    queryKey: ['orderBriefs'],
    queryFn: orderBriefs,
  })

  return (
    <DashBox title="작업 상태">
      <div className="flex flex-col gap-12">
        <Tag
          type="default"
          size="md"
          variant="secondary"
          className="items-center justify-center font-bold"
        >
          <Icon id="mail-box" width={26} height={26} /> 작업 상태
        </Tag>
        <div className="flex flex-wrap gap-x-8 gap-y-4">
          {data &&
            workStatusList(data).map((status) => (
              <WorkStatusButton
                key={status.iconId}
                iconId={status.iconId}
                alert={status.alert}
                status={(status.status as OrderStatus) || null}
              >
                {status.label}
              </WorkStatusButton>
            ))}
        </div>
      </div>
    </DashBox>
  )
}
