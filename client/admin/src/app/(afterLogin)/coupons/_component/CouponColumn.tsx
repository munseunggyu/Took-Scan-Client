import type { CouponOverview } from '@/api/coupon'
import { Dropdown } from '@/components/DropDown'
import type { ColumnDef } from '@tanstack/react-table'
import { Icon } from '@tookscan/components'
import dayjs from 'dayjs'

interface CouponColumnProps {
  handleOpenDetail: (couponId: string) => void
  handleOpenUsedList: (couponId: string) => void
  handleOpenList: (couponId: string) => void
  handleDeleteCoupon: (couponId: string) => void
}

export const CouponColumn = ({
  handleOpenDetail,
  handleOpenUsedList,
  handleOpenList,
  handleDeleteCoupon,
}: CouponColumnProps): ColumnDef<CouponOverview>[] => {
  return [
    {
      accessorKey: 'name',
      header: '쿠폰명/사용 혜택',
      enableSorting: false,
      size: 200,
      cell: ({ row }) => {
        const name = row.getValue('name') as string
        const description = row.original.description
        return (
          <div>
            <span>{name}</span>
            <div className="text-sm text-gray-500">{description}</div>
          </div>
        )
      },
    },
    {
      accessorKey: 'status',
      header: '상태',
      enableSorting: false,
      size: 50,
      cell: ({ row }) => {
        const status = row.getValue('status') as string
        return (
          <div>
            <span>{status}</span>
          </div>
        )
      },
    },
    {
      accessorKey: 'format',
      header: '쿠폰 형식',
      enableSorting: false,
      size: 80,
      cell: ({ row }) => {
        const format = row.getValue('format') as string
        return (
          <div>
            <span>{format}</span>
          </div>
        )
      },
    },
    {
      accessorKey: 'type',
      header: '쿠폰 종류',
      enableSorting: false,
      size: 100,
      cell: ({ row }) => {
        const type = row.getValue('type') as string
        return (
          <div>
            <span>{type}</span>
          </div>
        )
      },
    },
    {
      accessorKey: 'used_count',
      header: '사용/발행',
      enableSorting: false,
      size: 100,
      cell: ({ row }) => {
        const used_count = row.getValue('used_count') as number
        const max_used_count = row.original.max_used_count
        return (
          <div>
            <span>
              {used_count}/{max_used_count}
            </span>
          </div>
        )
      },
    },
    {
      accessorKey: 'end_at',
      header: '유효 기간',
      enableSorting: false,
      size: 200,
      cell: ({ row }) => {
        const start_at = row.original.start_at
        const end_at = row.getValue('end_at') as string
        const start_date = dayjs(start_at).format('YYYY.MM.DD HH:mm')
        const end_date = dayjs(end_at).format('YYYY.MM.DD HH:mm')
        if (!start_at && !end_at) {
          return <div>-</div>
        }
        if (!start_at) {
          return <div> ~ {end_date}</div>
        }
        if (!end_at) {
          return <div>{start_date} ~ 무기한</div>
        }
        return (
          <div>
            {start_date} ~ <br />
            {end_date}
          </div>
        )
      },
    },
    {
      accessorKey: 'created_at',
      header: '등록일',
      enableSorting: false,
      size: 200,
      cell: ({ row }) => {
        const created_at = row.getValue('created_at') as string
        const created_date = dayjs(created_at).format('YYYY.MM.DD HH:mm')
        return <div>{created_date}</div>
      },
    },
    {
      accessorKey: 'updated_at',
      header: '수정일',
      enableSorting: false,
      size: 200,
      cell: ({ row }) => {
        const updated_at = row.getValue('updated_at') as string
        const updated_date = updated_at
          ? dayjs(updated_at).format('YYYY.MM.DD HH:mm')
          : '-'
        return <div>{updated_date}</div>
      },
    },
    {
      accessorKey: 'action',
      header: '관리',
      enableSorting: false,

      size: 50,
      cell: ({ row }) => {
        return (
          <div>
            <Dropdown
              options={[
                {
                  value: 'detail',
                  label: '상세보기  ',
                },
                {
                  value: 'used',
                  label: '쿠폰 사용내역',
                },
                {
                  value: 'list',
                  label: '쿠폰 리스트',
                },
                {
                  value: 'delete',
                  label: '쿠폰 삭제',
                },
              ]}
              onChange={(value) => {
                if (value === 'detail') {
                  handleOpenDetail(row.original.id)
                } else if (value === 'used') {
                  handleOpenUsedList(row.original.id)
                } else if (value === 'list') {
                  handleOpenList(row.original.id)
                } else if (value === 'delete') {
                  handleDeleteCoupon(row.original.id)
                }
              }}
              value={undefined}
              placeholder="관리"
              dropdownPosition="right"
            >
              <Icon id="more-horizontal" width={20} height={20} />
            </Dropdown>
          </div>
        )
      },
    },
  ]
}
