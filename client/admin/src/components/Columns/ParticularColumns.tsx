'use client'

import { getPdf, getScanStatus, postOrderScan } from '@/api'
import type { ColumnDef } from '@tanstack/react-table'
import { ScanStatusTag } from '@tookscan/components'
import { CheckButton } from '@tookscan/components/ui/CheckButton'
import type { ScanStatus } from '@tookscan/types'
import { useEffect, useState } from 'react'
import { ScanButton } from '../ScanButton'

interface Option {
  id: number
  bookId: string
  pages: number
  recoveryOption: string
  price: number
  additionalPrice: number
  scan: ScanStatus
  scanButton: string
  isChecked: boolean
}

export const ParticularColumns = (
  onSelectDocument: (documentId: number, isSelected: boolean) => void
): ColumnDef<Option>[] => [
  {
    accessorKey: 'isChecked',
    enableSorting: false,
    header: ({ table }) => (
      <CheckButton
        isChecked={table.getIsAllPageRowsSelected()}
        onClick={() => table.toggleAllPageRowsSelected()}
        size="lg"
      />
    ),
    cell: ({ row }) => {
      const isSelected = row.getIsSelected()
      return (
        <CheckButton
          isChecked={isSelected}
          onClick={() => {
            row.toggleSelected()
            onSelectDocument(row.original.id, !isSelected)
          }}
          size="lg"
        />
      )
    },
    size: 50,
  },
  {
    accessorKey: 'bookId',
    header: '책별명',
    cell: ({ row }) => <div>{row.getValue('bookId')}</div>,
  },
  {
    accessorKey: 'pages',
    header: '페이지수',
    cell: ({ row }) => <div>{row.getValue('pages')}</div>,
  },
  {
    accessorKey: 'recoveryOption',
    header: '복구옵션',
    enableSorting: false,
    cell: ({ row }) => (
      <div className="flex w-fit items-center justify-center rounded-lg bg-blue-secondary p-[0.5rem] text-blue-primary">
        {row.getValue('recoveryOption')}
      </div>
    ),
  },
  {
    accessorKey: 'price',
    header: '가격',
    cell: ({ row }) => {
      const value = row.getValue('price')
      return <div>{Number(value).toLocaleString()}</div>
    },
  },
  {
    accessorKey: 'additionalPrice',
    header: '추가금액',
    cell: ({ row }) => <div>{row.getValue('additionalPrice')}</div>,
  },
  {
    accessorKey: 'scan',
    header: '스캔결과',
    enableSorting: false,
    cell: ({ row }) => <ScanStatusTag status={row.getValue('scan')} />,
  },
  {
    // 여기서 스캔상태에 따른 버튼 렌더링
    accessorKey: 'scanButton',
    header: '스캔버튼',
    enableSorting: false,
    cell: ({ row }) => {
      // 현재 스캔 상태
      const scanStatus = row.original.scan
      const [status, setStatus] = useState(scanStatus)

      // await getScanStatus(String(row.original.id))
      const handleStartScan = async () => {
        try {
          const response = await postOrderScan(String(row.original.id))
          if (response.success) setStatus('IN_PROGRESS')
        } catch (error) {
          console.error('스캔 시작 요청 에러:', error)
        }
      }
      const fallingScan = () => {
        const intervalId = setInterval(async () => {
          try {
            const status = await getScanStatus(String(row.original.id))
            if (!status.data.status) {
              clearInterval(intervalId)
              return
            }
            setStatus(status.data.status)
            if (
              status.data.status === 'COMPLETED' ||
              status.data.status === 'FAILED'
            ) {
              setStatus(status.data.status)
              clearInterval(intervalId)
            }
          } catch (error) {
            clearInterval(intervalId)
            console.error('스캔 상태 조회 에러:', error)
          }
        }, 3000)
      }

      const handleCheckFile = async () => {
        try {
          const response = await getPdf(String(row.original.id))
          if (response.success && response.data?.pdf_url) {
            window.open(response.data.pdf_url, '_blank')
          }
        } catch (error) {
          alert(`스캔 상태 조회 에러: ${String(error)}`)
        }
      }

      useEffect(() => {
        if (status === 'IN_PROGRESS') {
          fallingScan()
        }
      }, [status])

      switch (status) {
        case 'UNABLE':
          return <ScanButton type="workWait" disabled />

        case 'ENABLE':
          return <ScanButton type="startScan" onClick={handleStartScan} />

        case 'IN_PROGRESS':
          return <ScanButton type="scanning" disabled />

        case 'COMPLETED':
          return (
            <div className="flex gap-2">
              <ScanButton type="redoWork" onClick={handleStartScan} />
              <ScanButton type="checkFile" onClick={handleCheckFile} />
            </div>
          )

        case 'FAILED':
          return <ScanButton type="redoWork" onClick={handleStartScan} />

        default:
          return null
      }
    },
  },
]
