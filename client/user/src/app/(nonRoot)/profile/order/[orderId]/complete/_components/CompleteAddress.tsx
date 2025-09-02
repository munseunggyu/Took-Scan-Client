import type { OrderDetail } from '@/types/order'
import { useCopy } from '@tookscan/hooks'
import { formatPhone } from '@tookscan/utils'

interface CompleteAddressProps {
  order: OrderDetail
}

export function CompleteAddress({ order }: CompleteAddressProps) {
  const copy = useCopy()
  const copyText = `받는이 : 툭스캔(${order.receiver_name})\n연락처 : ${formatPhone(order.phone_number)}\n주소 : (22747) 인천시 서구 청라한울로 96, 321동 101호 툭스캔(${order.receiver_name})`
  return (
    <div className="mt-8 space-y-2 py-1">
      <div className="gap-0.5">
        <p className="h3">주소 안내</p>
        <p className="body2 flex justify-between">
          <span className="text-text-alternative">
            책이 준비되면 아래 주소로 보내주세요.
          </span>
          <button
            className="text-text-alternative underline"
            onClick={() => copy(copyText)}
          >
            주소 복사
          </button>
        </p>
      </div>
      <div className="bg-black-50 rounded-md px-4 py-3">
        <div className="flex gap-1">
          <p className="text-text-alternative body2 min-w-[86px]">받는이</p>
          <span className="text-text-normal body2">
            툭스캔({order?.receiver_name || '-'}){' '}
          </span>
        </div>
      </div>
      <div className="bg-black-50 rounded-md px-4 py-3">
        <div className="flex gap-1">
          <p className="text-text-alternative body2 min-w-[86px]">연락처</p>
          <span className="text-text-normal body2">
            {order?.phone_number ? formatPhone(order.phone_number) : '-'}
          </span>
        </div>
      </div>
      <div className="bg-black-50 rounded-md px-4 py-3">
        <div className="flex gap-1">
          <p className="text-text-alternative body2 min-w-[86px]">
            책 보낼 주소
          </p>
          <span className="text-text-normal body2">
            (22747)
            <br /> 인천시 서구 청라한울로96
            <br /> 321동 101호 툭스캔({order?.receiver_name || '-'})
          </span>
        </div>
      </div>
    </div>
  )
}
