import { DashBox } from '@/app/(afterLogin)/_components/Home/DashBox'
import { WorkStatusButton } from '@/app/(afterLogin)/_components/Home/WorkStatusButton'
import { Icon, Tag } from '@tookscan/components'
const workStatusList = [
  { label: '전체', iconId: 'layout-4-blocks' },
  { label: '신청 완료', iconId: 'clipboard-check' },
  { label: '업체 도착', iconId: 'sending-mail' },
  { label: '결제 대기', iconId: 'wallet' },
  { label: '결제 완료', iconId: 'svg' },
  { label: '스캔 대기', iconId: 'incoming-box' },
  { label: '스캔 중', iconId: 'barcode-read' },
  { label: '복원 작업', iconId: 'reply-all' },
  { label: '발송 대기', iconId: 'box2' },
  { label: '작업 완료', iconId: 'done-circle' },
  { label: '취소 접수', iconId: 'error-circle' },
  { label: 'A/S 접수', iconId: 'tools' },
]

export const WorkStatus = () => {
  return (
    <DashBox title="작업 상태">
      <div className="flex flex-col gap-12">
        <Tag
          type="default"
          size="md"
          variant="secondary"
          className="flex items-center justify-center font-bold"
        >
          <Icon id="mail-box" width={26} height={26} /> 작업 상태
        </Tag>

        <div className="flex flex-wrap gap-x-8 gap-y-4">
          {workStatusList.map((status) => (
            <WorkStatusButton key={status.iconId} iconId={status.iconId}>
              {status.label}
            </WorkStatusButton>
          ))}
        </div>
      </div>
    </DashBox>
  )
}
