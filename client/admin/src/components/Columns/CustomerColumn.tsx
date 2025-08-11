'use client'

import type { Customer } from '@/api/account/types'
import MemoEditModal from '@/app/_components/UserDetailModal'
import type { ColumnDef, Row } from '@tanstack/react-table'
import { Icon } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useFormContext } from 'react-hook-form'
import { Tooltip } from '../Tooltip'
import { usePhoneFormatter } from './usePhoneFormatter'

// 메모 셀 컴포넌트
const MemoCell = ({
  memo,
  customerId,
}: {
  memo: string
  customerId: string
}) => {
  const [tooltip, setTooltip] = useState(false)
  const { openModal, closeModal } = useModal()

  const handleEditClick = () => {
    openModal(
      <MemoEditModal
        type="customer"
        id={customerId}
        onSave={() => {
          // 고객 메모는 모달 내부에서 처리됨
        }}
        onClose={closeModal}
      />
    )
  }

  return (
    <div className="flex items-center justify-between">
      <div> </div>
      <Tooltip
        isVisible={tooltip}
        setIsVisible={setTooltip}
        tooltipBtn={
          <div
            onMouseEnter={() => setTooltip(true)}
            onMouseLeave={() => setTooltip(false)}
            className="max-w-[100px] overflow-hidden text-ellipsis whitespace-nowrap"
          >
            {memo}
          </div>
        }
      >
        <div className="space-y-3 px-5 py-4">
          <div className="h3 flex items-center justify-between">
            메모 미리보기{' '}
            <button onClick={() => setTooltip(false)}>
              <Icon id="close" width={16} height={16} />
            </button>
          </div>
          <pre className="body3 text-text-normal">{memo}</pre>
        </div>
      </Tooltip>
      <button
        className="text-text-alternative underline"
        onClick={handleEditClick}
      >
        편집
      </button>
    </div>
  )
}

// 상수 정의
const PROVIDER_LABELS = {
  DEFAULT: '툭스캔',
  KAKAO: '카카오',
  GOOGLE: '구글',
  NAVER: '네이버',
} as const

export const CustomerColumn = (): ColumnDef<Customer>[] => {
  const router = useRouter()

  const { formatPhoneNumber } = usePhoneFormatter()

  // 헬퍼 함수들
  const getProviderLabel = (provider: string) => {
    return PROVIDER_LABELS[provider as keyof typeof PROVIDER_LABELS] || ''
  }

  const renderProviderCell = ({ row }: { row: Row<Customer> }) => {
    const provider = row.getValue('provider')
    return <div>{getProviderLabel(provider as string)}</div>
  }

  const renderPhoneCell = ({ row }: { row: Row<Customer> }) => {
    const rawPhone = row.getValue('phone_number')
    return <div>{formatPhoneNumber(String(rawPhone))}</div>
  }

  const renderMemoCell = ({ row }: { row: Row<Customer> }) => {
    const memoValue = (row.getValue('memo') as string) ?? '-'

    return <MemoCell memo={memoValue} customerId={row.original.id} />
  }

  const renderActionCell = ({ row }: { row: Row<Customer> }) => {
    const id = row.getValue('id')

    const handleDetailClick = () => router.push(`/customers/${id}`)
    const handleEditClick = () => router.push(`/customers/${id}/edit`)

    return (
      <div className="flex justify-center gap-2">
        <button onClick={handleDetailClick} className="body3 underline">
          상세
        </button>
        <button onClick={handleEditClick} className="body3 underline">
          수정
        </button>
      </div>
    )
  }

  const renderStatusCell = ({ row }: { row: Row<Customer> }) => {
    const status = row.getValue('status')
    if (status === 'enrolled') {
      return <div>가입</div>
    } else {
      return <div className="text-text-assistive">탈퇴</div>
    }
  }

  return [
    {
      accessorKey: 'status',
      header: '상태',
      enableSorting: false,
      size: 100,
      cell: renderStatusCell,
    },
    {
      accessorKey: 'provider',
      header: '가입 방식',
      enableSorting: false,
      size: 100,
      cell: renderProviderCell,
    },
    {
      accessorKey: 'name',
      header: '이름',
      enableSorting: false,
      size: 80,
      cell: ({ row }) => <div>{row.getValue('name')}</div>,
    },
    {
      accessorKey: 'phone_number',
      header: '휴대폰 번호',
      enableSorting: false,
      cell: renderPhoneCell,
    },
    {
      accessorKey: 'email',
      header: '이메일',
      size: 200,
      enableSorting: false,
      cell: ({ row }) => <div>{row.getValue('email')}</div>,
    },
    {
      accessorKey: 'total_order_count',
      header: () => <IconHeader text="누적주문건수" value="order-count" />,
      size: 120,
      enableSorting: false,
      cell: ({ row }) => <div>{row.getValue('total_order_count')}</div>,
    },
    {
      accessorKey: 'total_payment_amount',
      header: () => <IconHeader text="누적주문금액" value="total-amount" />,
      size: 120,
      enableSorting: false,
      cell: ({ row }) => <div>{row.getValue('total_payment_amount')}</div>,
    },
    {
      accessorKey: 'total_order_document_count',
      header: () => <IconHeader text="누적주문책수" value="total-pages" />,
      size: 120,
      enableSorting: false,
      cell: ({ row }) => (
        <div>{row.getValue('total_order_document_count')}</div>
      ),
    },
    {
      accessorKey: 'sign_up_date',
      header: () => <IconHeader text="가입일" value="sign_up_date" />,
      enableSorting: false,
      cell: ({ row }) => <div>{row.getValue('sign_up_date')}</div>,
    },
    {
      accessorKey: 'memo',
      header: '메모',
      enableSorting: false,
      cell: renderMemoCell,
    },
    {
      accessorKey: 'id',
      header: '관리',
      enableSorting: false,
      size: 80,
      cell: renderActionCell,
    },
  ]
}

// 아이콘과 함께 있는 헤더 컴포넌트
function IconHeader({ text, value }: { text: string; value: string }) {
  const { setValue, watch } = useFormContext()
  const sort = watch('sort')
  const direction = watch('direction')
  return (
    <div
      className="flex cursor-pointer items-center gap-2"
      onClick={() => {
        if (sort === value) {
          setValue('direction', direction === 'ASC' ? 'DESC' : 'ASC')
        } else {
          setValue('direction', 'DESC')
          setValue('sort', value)
        }
      }}
    >
      <div>{text}</div>
      <Icon
        id="chevrons-down"
        className="text-text-alternative"
        width={17}
        height={17}
      />
    </div>
  )
}
