import { DashBox } from '@/app/(afterLogin)/_components/Home/DashBox'
import { Icon, Tag } from '@tookscan/components'

export const Statics = () => {
  return (
    <DashBox title="작업 상태">
      <div className="flex flex-col gap-12">
        <Tag
          type="default"
          size="md"
          variant="secondary"
          className="flex w-80 items-center justify-center font-bold"
        >
          <Icon id="mail-box" width={26} height={26} /> 작업 상태
        </Tag>
      </div>
    </DashBox>
  )
}
