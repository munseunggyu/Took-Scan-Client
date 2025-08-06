'use client'

import type { OrderDetail } from '@/api/orders'
import { usePatchTracking } from '@/api/orders'
import { InfoField } from '@/components/common/InfoField'
import { AdminButton, InputField } from '@tookscan/components'
import type { PaymentMethod } from '@tookscan/types'
import { HANJIN_TRACKING_URL } from '@tookscan/utils'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
interface Props {
  orderDetailData: OrderDetail
}
function formatTrackingNumber(value: string): string {
  const numbers = value.replace(/\D/g, '')
  const limited = numbers.slice(0, 12)

  if (limited.length <= 4) {
    return limited
  } else if (limited.length <= 8) {
    return `${limited.slice(0, 4)}-${limited.slice(4)}`
  } else {
    return `${limited.slice(0, 4)}-${limited.slice(4, 8)}-${limited.slice(8)}`
  }
}
export const OrderBasicInfo = ({ orderDetailData }: Props) => {
  const { register, watch, setValue } = useForm()
  const isShowDeliveryInfo =
    orderDetailData.order_status === 'POST_WAITING' ||
    !!orderDetailData.tracking_number
  const { mutateAsync: patchTracking } = usePatchTracking()
  const trackingNumber = watch('tracking_number')
  const handlePatchTracking = async () => {
    if (!trackingNumber) return
    await patchTracking({
      delivery_id: orderDetailData.user.delivery_id,
      tracking_number: trackingNumber,
    })
    setTrackingEditMode(false)
  }

  const [trackingEditMode, setTrackingEditMode] = useState(false)

  return (
    <InfoField
      title="1. 주문자 기본 정보"
      rows={[
        [
          { label: '주문 일시', content: orderDetailData.created_at },
          {
            label: '결제 일시',
            content: (
              <div className="flex justify-between">
                <div>
                  <span>{orderDetailData.paymented_at ?? '-'}</span>
                  {orderDetailData.payment_method && (
                    <>
                      {' '}
                      |{' '}
                      <span className="text-blue-primary">
                        {getPaymentMethodLabel(orderDetailData.payment_method)}
                      </span>
                    </>
                  )}
                </div>
                {orderDetailData.receipt_url && (
                  <a
                    className="btn1 text-text-alternative underline"
                    href={orderDetailData.receipt_url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    영수증 보기
                  </a>
                )}
              </div>
            ),
          },
        ],
        [
          {
            label: '업체 도착 일시',
            content: orderDetailData.arrived_at ?? '-',
          },
          {
            label: 'PDF 발송 일시',
            content: <span>{orderDetailData.pdf_sended_at ?? '-'}</span>,
          },
        ],
        ...(isShowDeliveryInfo
          ? [
              [
                {
                  label: '운송장 등록 일시',
                  content: orderDetailData.tracking_number ? (
                    <div className="flex w-full justify-between">
                      <span>
                        {orderDetailData.tracking_number_registered_at}
                      </span>
                      <a
                        href={`${HANJIN_TRACKING_URL}${orderDetailData?.tracking_number}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text[14px] text-text-alternative underline"
                      >
                        배송조회
                      </a>
                    </div>
                  ) : (
                    '-'
                  ),
                },
                {
                  label: '운송장 번호',
                  content: (
                    <div className="flex w-full items-center justify-between">
                      {orderDetailData.tracking_number && !trackingEditMode ? (
                        <div className="flex w-full items-center justify-between">
                          <span>{orderDetailData?.tracking_number}</span>
                          <AdminButton
                            variant="secondary"
                            size="sm"
                            className="btn1 h-[36px] !text-[14px]"
                            onClick={() => setTrackingEditMode(true)}
                          >
                            변경
                          </AdminButton>
                        </div>
                      ) : (
                        <>
                          <InputField
                            {...register('tracking_number')}
                            placeholder="운송장 번호 입력"
                            value={trackingNumber ?? ''}
                            className="w-[200px]"
                            inputMode="numeric"
                            onChange={(e) => {
                              const formatted = formatTrackingNumber(
                                e.target.value
                              )
                              setValue('tracking_number', formatted)
                            }}
                          />
                          <>
                            {trackingEditMode && (
                              <AdminButton
                                size="sm"
                                className="btn1 h-[36px]"
                                onClick={() => setTrackingEditMode(false)}
                                isError
                              >
                                취소
                              </AdminButton>
                            )}
                            <AdminButton
                              size="sm"
                              className="btn1 h-[36px]"
                              onClick={handlePatchTracking}
                              disabled={
                                trackingNumber?.replace(/-/g, '')?.length !== 12
                              }
                            >
                              등록
                            </AdminButton>
                          </>
                        </>
                      )}
                    </div>
                  ),
                },
              ],
            ]
          : []),
        ...(orderDetailData.order_status === 'CANCEL'
          ? [
              [
                {
                  label: '주문 취소 일시',
                  content: orderDetailData.cancelled_at,
                },
                {
                  label: '주문 취소 사유',
                  content: orderDetailData.cancel_reason,
                },
              ],
            ]
          : []),
      ]}
    />
  )
}

const getPaymentMethodLabel = (method: PaymentMethod): string => {
  switch (method) {
    case 'CARD':
      return '카드'
    case 'VIRTUAL_ACCOUNT':
      return '가상계좌'
    case 'EASY_PAYMENT':
      return '간편결제'
    case 'ACCOUNT_TRANSFER':
      return '계좌이체'
    case 'ETC':
    default:
      return '기타'
  }
}
