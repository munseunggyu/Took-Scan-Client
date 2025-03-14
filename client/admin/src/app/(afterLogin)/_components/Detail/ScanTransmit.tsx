import { Button } from '@tookscan/components'
// import {  ScanStatusTag } from '@tookscan/components'
import { useOrderStore } from '../../../../stores/OrderStore'

export const ScanTransmit = () => {
  const { orderCount, email } = useOrderStore()

  return (
    <div className="p-6">
      <div className="rounded-lg bg-white p-6">
        <h3 className="mb-4 text-lg font-semibold">스캔본 전송</h3>

        <div className="relative overflow-hidden rounded-lg border border-gray-200 bg-white p-4">
          <div className="pointer-events-none absolute inset-0 bg-[url('/grid-pattern.png')] opacity-20"></div>

          <div className="relative z-10 space-y-2">
            <div className="flex items-center">
              <span className="mr-2">➕</span>
              <span className="text-gray-600">파일개수</span>
              <span className="ml-auto font-semibold">{orderCount}개</span>
            </div>
            <div className="flex items-center">
              <span className="mr-2">📄</span>
              <span className="text-gray-600">작업상태</span>
              <span className="ml-auto font-semibold">
                {/* <ScanStatusTag status={ScanStatus} /> */}
              </span>
            </div>
            <div className="flex items-center">
              <span className="mr-2">📧</span>
              <span className="text-gray-600">메일</span>
              <span className="ml-auto font-semibold">{email || '-'}</span>
            </div>
          </div>
        </div>

        <div className="mt-4 flex justify-center">
          <Button size="sm">파일전송</Button>
        </div>
      </div>
    </div>
  )
}
