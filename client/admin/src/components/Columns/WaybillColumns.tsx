'use client'
import { getOrderDeliverOverviews } from '@/api'
import { patchTracking } from '@/api/delivery'
import { useQueryClient } from '@tanstack/react-query'
import type { ColumnDef } from '@tanstack/react-table'
import { Button, Icon, InputField } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import type { OrderStatus } from '@tookscan/types'
import React from 'react'
import { OrderStatusTag } from '../../../../../packages/components/ui/Tag/OrderPaymentsTag'
import { usePhoneFormatter } from './usePhoneFormatter'

const TrackingEditModal = ({
  initialValue,
  onClose,
  onConfirm,
}: {
  initialValue: string
  onClose: () => void
  onConfirm: (value: string) => void
}) => {
  const [value, setValue] = React.useState(initialValue)
  return (
    <div className="flex w-full flex-col">
      <div className="w-full max-w-md rounded-lg p-6">
        <h2 className="mb-6 text-center text-2xl font-bold">운송장번호 입력</h2>
        <InputField
          type="simple"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="운송장번호 입력"
        />
        <div className="mt-6 flex justify-end gap-4">
          <Button
            variant="secondary"
            size="lg"
            onClick={onClose}
            className="flex-1"
          >
            닫기
          </Button>
          <Button
            variant="primary"
            size="lg"
            className="flex-1"
            onClick={async () => {
              onConfirm(value)
              onClose()
            }}
          >
            확인
          </Button>
        </div>
      </div>
    </div>
  )
}

interface Option {
  orderId: string
  orderNumber: string
  name: string
  phone: string
  status: OrderStatus
  totalCharge: number
  address: string
  waybill: number
}

export const WaybillColumns: ColumnDef<Option>[] = [
  {
    accessorKey: 'orderNumber',
    header: '고객주문번호',
    enableSorting: false,
    cell: ({ row }) => <div>{row.getValue('orderNumber')}</div>,
  },
  {
    accessorKey: 'status',
    header: '주문상태',
    enableSorting: false,
    cell: ({ row }) => <OrderStatusTag status={row.getValue('status')} />,
  },
  {
    accessorKey: 'totalCharge',
    header: '주문금액',
    enableSorting: false,
    cell: ({ row }) => {
      const value = row.getValue('totalCharge')
      return <div>{Number(value).toLocaleString()}</div>
    },
  },
  {
    accessorKey: 'name',
    header: '이름',
    size: 80,
    enableSorting: false,
    cell: ({ row }) => <div>{row.getValue('name')}</div>,
  },
  {
    accessorKey: 'phone',
    header: '전화번호',
    enableSorting: false,
    cell: ({ row }) => {
      const { formatPhoneNumber } = usePhoneFormatter() // 훅 사용
      const rawPhone = row.getValue('phone')
      return <div>{formatPhoneNumber(String(rawPhone))}</div>
    },
  },
  {
    accessorKey: 'address',
    header: '주소',
    enableSorting: false,
    cell: ({ row }) => <div>{row.getValue('address')}</div>,
  },
  {
    accessorKey: 'waybill',
    header: '운송장번호',
    enableSorting: false,
    cell: ({ row }) => {
      const { openModal, closeModal } = useModal()
      const queryClient = useQueryClient()

      const handleOpenModal = () => {
        openModal(
          <TrackingEditModal
            initialValue=""
            onClose={closeModal}
            onConfirm={async (newValue: string) => {
              const trackingNumber = Number(newValue)
              if (isNaN(trackingNumber)) {
                alert('운송장번호는 숫자여야 합니다.')
                return
              }
              try {
                const deliverRes = await getOrderDeliverOverviews(
                  row.original.orderId
                )
                const deliveryId = deliverRes.data?.delivery_info?.id
                if (!deliveryId) {
                  alert('배송정보를 찾을 수 없습니다.')
                  return
                }

                await patchTracking(deliveryId, {
                  tracking_number: trackingNumber,
                })

                queryClient.invalidateQueries({ queryKey: ['orders'] })
                closeModal()
              } catch (error) {
                alert('운송장 번호 업데이트 실패')
              }
            }}
          />
        )
      }
      return (
        <div className="flex justify-end">
          <Button variant="primary" size="sm" onClick={handleOpenModal}>
            <div className="flex items-center gap-2">
              등록하기
              <span style={{ overflow: 'visible', display: 'inline-block' }}>
                <Icon
                  id="pencil"
                  width={27}
                  height={26}
                  className="text-gray-900"
                />
              </span>
            </div>
          </Button>
        </div>
      )
    },
  },
]
