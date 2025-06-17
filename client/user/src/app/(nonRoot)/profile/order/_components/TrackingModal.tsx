import { getDeliveryTracking } from '@/api'
import { useQuery } from '@tanstack/react-query'
import { Button, Icon } from '@tookscan/components'
import { useCopy } from '@tookscan/hooks'

export const TrackingModal = ({
  orderId,
  isDelivering,
  close,
}: {
  orderId: string
  isDelivering: boolean
  close: () => void
}) => {
  const copy = useCopy()
  const { data } = useQuery({
    queryKey: ['Delivery Tracking', orderId],
    queryFn: () => getDeliveryTracking(orderId),
    enabled: isDelivering,
    staleTime: 1000 * 60 * 5,
  })
  return (
    <div>
      <div className="p-8 pb-[18px]">
        <strong className="h1">배송 조회</strong>
        <p className="body2 mb-2 mt-4">
          자세한 정보는 아래에서 확인할 수 있어요.
        </p>
        <div className="text-text-alternative caption1 rounded-md bg-[#EEE] p-2">
          {isDelivering ? (
            <div>
              <div className="flex items-center space-x-2">
                <span className="inline-block min-w-[60px]">운송장번호</span>
                <span className="text-blue-primary flex items-center">
                  <button
                    className="underline"
                    onClick={() => {
                      copy(
                        data?.data.tracking_number || '-',
                        '운송장번호를 복사했어요'
                      )
                    }}
                  >
                    {data?.data.tracking_number || '-'}
                  </button>
                  <Icon width={9} height={11} id="duplicate-2" />
                </span>
              </div>
              <div className="space-x-2">
                <span className="inline-block min-w-[60px]">택배사</span>
                <span>한진택배</span>
              </div>
              <div className="space-x-2">
                <span className="inline-block min-w-[60px]">연락처</span>
                <a href="tel:1588-0011" className="text-blue-primary underline">
                  1588-0011
                </a>
              </div>
            </div>
          ) : (
            <p>
              선택하신 옵션으로 책을 복원하고
              <br /> 택배 발송을 준비 중이에요. 조금만 기다려주세요!
            </p>
          )}
        </div>
        {isDelivering && (
          <a
            className="btn2 text-text-alternative mt-2 flex items-center gap-[2px]"
            href="https://www.hanjin.com/kor/CMS/DeliveryMgr/WaybillSch.do?mCode=MN038"
            target="_blank"
          >
            배송 현황 확인하기
            <Icon
              width={12}
              height={12}
              id="arrow"
              className={'rotate-[-90deg]'}
            />
          </a>
        )}
      </div>
      <div className="px-6 py-5">
        <Button onClick={close} className="w-full" variant="primary" size="md">
          확인하기
        </Button>
      </div>
    </div>
  )
}
