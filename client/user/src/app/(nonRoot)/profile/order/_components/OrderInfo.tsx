'use client'

import { useDeliveryTracking } from '@/api'
import { BottomSheetModal } from '@/app/_components'
import type { OrderDetail } from '@/types'
import { Button } from '@tookscan/components'
import { useBottomSheet, useToast } from '@tookscan/hooks'
import { useRouter } from 'next/navigation'

const DELIVERY_PREPARE_STATUS = ['UNKNOWN', 'SCAN_COMPLETED', 'POST_WAITING']

const DeliveryTrackingModal = ({ orderId }: { orderId: number }) => {
  const { showToast } = useToast()
  const { data } = useDeliveryTracking(orderId)

  const deliveryTracking = data.data

  const handleCopy = async () => {
    await navigator.clipboard.writeText(deliveryTracking.tracking_number)
    showToast('운송장번호를 복사했어요')
  }

  const openHanjinTracking = () => {
    const url =
      'https://www.hanjin.com/kor/CMS/DeliveryMgr/WaybillSch.do?mCode=MN038'
    window.open(url, '_blank')
  }

  return (
    <BottomSheetModal
      title="배송 조회"
      message={
        <div>
          <p className="body2 text-text-normal mb-2">
            자세한 정보는 아래에서 확인할 수 있어요.
          </p>

          {DELIVERY_PREPARE_STATUS.includes(
            deliveryTracking.delivery_status
          ) ? (
            <div className="bg-black-50 rounded-md p-[10px]">
              <p className="body2 text-text-alternative">
                선택하신 옵션으로 책을 복원하고
                <br /> 택배 발송을 준비 중이에요. 조금만 기다려주세요!
              </p>
            </div>
          ) : (
            <div>
              <div className="bg-black-50 relative mb-2 rounded-md p-[10px]">
                <button
                  type="button"
                  className="absolute right-[10px] flex h-4 w-4 items-center justify-center"
                  onClick={handleCopy}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="10"
                    height="12"
                    fill="none"
                    viewBox="0 0 10 12"
                  >
                    <path
                      fill="#838A94"
                      d="M9.229 6.822v3.18c0 .727-.495 1.25-1.184 1.25h-4.55c-.683 0-1.184-.524-1.184-1.238V3.605c0-.71.5-1.237 1.172-1.237h4.575c.667 0 1.17.527 1.17 1.225q.002 1.614 0 3.23m-.768-.005V3.674c0-.348-.144-.5-.474-.5H3.554c-.333 0-.475.149-.475.498v6.272c0 .348.144.5.474.5h4.432c.333 0 .476-.15.476-.498z"
                    ></path>
                    <path
                      fill="#838A94"
                      d="M.772 4.337v-2.36c0-.699.503-1.226 1.17-1.227H5.76c.198 0 .364.147.39.337a.404.404 0 0 1-.267.451.6.6 0 0 1-.165.018l-3.711.001c-.323 0-.468.152-.468.494v4.744c0 .196-.101.343-.27.4a.355.355 0 0 1-.423-.153.53.53 0 0 1-.072-.257C.77 5.969.772 5.153.772 4.337"
                    ></path>
                  </svg>
                </button>
                <div className="flex items-center">
                  <p className="text-text-alternative body2 min-w-[82px]">
                    운송장번호
                  </p>
                  <p className="text-text-normal body2">
                    {deliveryTracking.tracking_number}
                  </p>
                </div>
                <div className="my-2 flex items-center">
                  <p className="text-text-alternative body2 min-w-[82px]">
                    택배사
                  </p>
                  <p className="text-text-normal body2">
                    {deliveryTracking.carrier_name}
                  </p>
                </div>
                <div className="flex items-center">
                  <p className="text-text-alternative body2 min-w-[82px]">
                    연락처
                  </p>
                  <a
                    href={`tel:${15880011}`}
                    className="text-blue-primary body2 underline"
                  >
                    1588-0011
                  </a>
                </div>
              </div>
              <button
                type="button"
                className="flex items-center"
                onClick={openHanjinTracking}
              >
                <p className="btn2 text-text-alternative">배송 현황 확인하기</p>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  fill="none"
                  viewBox="0 0 14 14"
                >
                  <path
                    fill="#838A94"
                    d="M4.878 3.13a.525.525 0 0 1 .703-.036l.04.036 3.5 3.5.036.04a.526.526 0 0 1 0 .663l-.036.04-3.5 3.5a.525.525 0 1 1-.743-.743l3.13-3.128-3.13-3.13-.036-.039a.525.525 0 0 1 .036-.703"
                  ></path>
                </svg>
              </button>
            </div>
          )}
        </div>
      }
      buttons={[{ variant: 'primary', label: '확인하기' }]}
    />
  )
}
function formatPhoneNumber(phoneNumber: string): string {
  if (phoneNumber.length === 10) {
    return `${phoneNumber.slice(0, 3)}-${phoneNumber.slice(3, 6)}-${phoneNumber.slice(6)}`
  } else if (phoneNumber.length === 11) {
    return `${phoneNumber.slice(0, 3)}-${phoneNumber.slice(3, 7)}-${phoneNumber.slice(7)}`
  }
  return phoneNumber
}

interface OrderInfoProps {
  order: OrderDetail
}

export function OrderInfo({ order }: OrderInfoProps) {
  const router = useRouter()
  const { open: openSheet } = useBottomSheet()

  const onEdit = () => {
    router.push(`/profile/order/${order.id}/edit-info`)
  }

  const handleTrackingModal = () => {
    openSheet(<DeliveryTrackingModal orderId={order.id} />)
  }
  return (
    <>
      <div className="mb-4 flex items-center justify-between gap-2">
        <h3 className="text-text-normal h3">주문 정보</h3>
        {order.order_status === 'APPLY_COMPLETED' && (
          <button type="button" onClick={onEdit}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="none"
              viewBox="0 0 16 16"
            >
              <g fill="#ADB3BE" clipPath="url(#clip0_11098_94099)">
                <path d="M7.396 2.07a.6.6 0 0 1 0 1.193l-.062.003H2.668A.735.735 0 0 0 1.934 4v9.333a.734.734 0 0 0 .734.733h9.333a.734.734 0 0 0 .733-.733V8.666a.6.6 0 0 1 1.2 0v4.667a1.934 1.934 0 0 1-1.933 1.933H2.668a1.934 1.934 0 0 1-1.934-1.933V4a1.934 1.934 0 0 1 1.934-1.934h4.666z"></path>
                <path
                  fillRule="evenodd"
                  d="M13.534.663a2.015 2.015 0 0 1 1.358 3.28l-.133.148-6.334 6.333a.6.6 0 0 1-.202.133l-.076.025-2.667.666a.6.6 0 0 1-.728-.727l.667-2.666.025-.078a.6.6 0 0 1 .133-.201l6.333-6.334.148-.133c.358-.294.809-.457 1.276-.457zm-.2 1.19a.8.8 0 0 0-.515.184l-.06.054-6.217 6.215-.383 1.535 1.535-.383 6.216-6.216.054-.06a.815.815 0 0 0-.55-1.326z"
                  clipRule="evenodd"
                ></path>
              </g>
              <defs>
                <clipPath id="clip0_11098_94099">
                  <path fill="#fff" d="M0 0h16v16H0z"></path>
                </clipPath>
              </defs>
            </svg>
          </button>
        )}
      </div>

      <div className="flex flex-col gap-y-2">
        <div className="bg-black-50 rounded-md px-4 py-3">
          <div className="mr-6 flex">
            <p className="text-text-alternative body2 min-w-[86px]">
              휴대폰 번호
            </p>
            <span className="text-text-normal body2">
              {formatPhoneNumber(order.phone_number)}
            </span>
          </div>
        </div>
        <div className="bg-black-50 rounded-md px-4 py-3">
          <div className="flex gap-1">
            <p className="text-text-alternative body2 min-w-[86px]">
              이메일 주소
            </p>
            <span className="text-text-normal body2">{order.email}</span>
          </div>
        </div>
        {order.address.address_name && (
          <div className="bg-black-50 rounded-md px-4 py-3">
            <div className="mr-6 flex">
              <p className="text-text-alternative body2 min-w-[86px]">
                책 받을 주소
              </p>
              <div>
                <p className="text-text-normal body2">
                  ({order.address.zone_code})
                </p>
                <p className="text-text-normal body2">
                  {order.address.address_name}
                </p>
                <p className="text-text-normal body2">
                  {order.address.address_detail}
                </p>
              </div>
            </div>
          </div>
        )}
        {order.delivery_request && (
          <div className="bg-black-50 rounded-md px-4 py-3">
            <div className="flex">
              <p className="text-text-alternative body2 min-w-[86px]">
                배송요청사항
              </p>
              <span className="text-text-normal body2">
                {order.delivery_request}
              </span>
            </div>
          </div>
        )}
      </div>
      {order.order_status === 'ALL_COMPLETED' && (
        <Button
          type="button"
          variant="primary"
          size="md"
          className="mt-3 w-full"
          onClick={handleTrackingModal}
        >
          배송 조회
        </Button>
      )}
    </>
  )
}
