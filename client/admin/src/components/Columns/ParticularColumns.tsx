'use client'

import type { ColumnDef } from '@tanstack/react-table'
import { CheckButton } from '@tookscan/components/ui/CheckButton'
import React from 'react'
import type { ScanStatus } from '@tookscan/types'
import { ScanStatusTag } from '@tookscan/components'
import { ScanButton } from '../ScanButton'
import { postOrderDeliverOverviews } from '@/api'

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
    cell: ({ row }) => <div>{row.getValue('price')}</div>,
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

      const handleStartScan = async () => {
        console.log('스캔 시작 로직 호출, docId =', row.original.id)
        try {
          
          await postOrderDeliverOverviews(String(row.original.id))
          // 요청 성공 후 로직(알림, 상태 업데이트 등)을 여기서 처리
          console.log('스캔 시작 요청 성공!')
        } catch (error) {
          console.error('스캔 시작 요청 에러:', error)
        }
      }

      const handleCheckFile = () => {
        console.log('파일검수 로직 호출')
        // 예: navigateToFileCheckPage(row.original.id)
      }

      switch (scanStatus) {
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
