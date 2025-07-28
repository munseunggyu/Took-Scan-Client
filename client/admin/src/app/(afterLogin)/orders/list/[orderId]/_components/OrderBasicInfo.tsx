'use client'

import type { OrderDetail } from '@/api/orders'
import { usePatchTracking } from '@/api/orders'
import { InfoField } from '@/components/common/InfoField'
import { AdminButton, Icon, PaymentLabel } from '@tookscan/components'
import { useCopy } from '@tookscan/hooks'
import { HANJIN_TRACKING_URL } from '@tookscan/utils'
import { useState } from 'react'

interface Props {
  orderDetailData: OrderDetail
}

export const OrderBasicInfo = ({ orderDetailData }: Props) => {
  const copy = useCopy()
  const isShowDeliveryInfo =
    orderDetailData.order_status === 'POST_WAITING' ||
    !!orderDetailData.tracking_number
  const [trackingNumber, setTrackingNumber] = useState<string | null>(null)
  const { mutate: patchTracking } = usePatchTracking()
  const handlePatchTracking = () => {
    if (!trackingNumber) return
    patchTracking({
      delivery_id: orderDetailData.user.delivery_id,
      tracking_number: trackingNumber,
    })
  }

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
                      <PaymentLabel
                        value={orderDetailData.payment_method}
                        easyPayment={orderDetailData.payment_provider}
                      />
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
                      {orderDetailData.tracking_number ? (
                        <div className="flex w-full items-center justify-between">
                          <span>{orderDetailData?.tracking_number}</span>
                          <button
                            onClick={() =>
                              copy(orderDetailData?.tracking_number || '')
                            }
                          >
                            <Icon
                              id="duplicate-2"
                              className="text-text-alternative"
                              width={14}
                              height={14}
                            />
                          </button>
                        </div>
                      ) : (
                        <>
                          <input
                            placeholder="운송장 번호 입력"
                            value={trackingNumber ?? ''}
                            className="w-[200px] rounded-md border p-2"
                            onChange={(e) => setTrackingNumber(e.target.value)}
                          />
                          <AdminButton
                            size="sm"
                            className="btn1 h-[36px]"
                            onClick={handlePatchTracking}
                          >
                            등록
                          </AdminButton>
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
