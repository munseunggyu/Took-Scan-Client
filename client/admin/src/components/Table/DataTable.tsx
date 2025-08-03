'use client'

import type { ColumnDef, Header, SortingState } from '@tanstack/react-table'
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table'
import clsx from 'clsx'
import React from 'react'

// 예: #sort 아이콘(스프라이트) 사용한다고 가정
// 실제로는 import하거나 <symbol> 정의 등을 통해 사용 가능
// import SortIcon from 'path/to/SortIcon.svg' // 예시

export interface DataTableProps<T> {
  data: T[]
  columns: ColumnDef<T>[]
  onRowClick?: (row: T) => void
}

export const DataTable = <T,>({
  data,
  columns,
  onRowClick,
}: DataTableProps<T>) => {
  const [columnSizing, setColumnSizing] = React.useState({})
  const [sorting, setSorting] = React.useState<SortingState>([
    { id: 'order_date', desc: true }, // 주문일 기준 내림차순 정렬 (최신순)
  ])

  const table = useReactTable({
    data,
    columns,
    initialState: {
      sorting: [
        { id: 'order_date', desc: true }, // 주문일 기준 내림차순 정렬 (최신순)
      ],
    },
    state: { sorting, columnSizing },
    onSortingChange: setSorting,
    onColumnSizingChange: setColumnSizing,
    columnResizeMode: 'onChange',
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  })

  // 정렬 아이콘 클릭 시 desc → asc → desc 순서로 변경하는 함수 (정렬 해제 없음)
  const handleSortCycle = (header: Header<T, unknown>) => {
    const isSorted = header.column.getIsSorted() // 'asc' | 'desc' | false
    // desc -> asc -> desc 순으로 (정렬 해제 없음)
    if (isSorted === 'desc') {
      // desc -> asc
      header.column.toggleSorting(false) // 인자로 false 넣으면 asc
    } else {
      // asc 또는 none -> desc
      header.column.toggleSorting(true) // 인자로 true 넣으면 desc
    }
  }

  return (
    <div className="h-full w-full overflow-x-auto bg-white">
      <table className="w-full table-fixed border-separate border-spacing-0">
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id} className="h-[3.75rem]">
              {headerGroup.headers.map((header) => {
                const canResize = header.column.getCanResize()
                // 정렬 가능 여부 (enableSorting: true 일 때만 true)
                const canSort = header.column.getCanSort()
                // 현재 정렬 상태: 'asc' | 'desc' | false

                const isFirstHeader = header.index === 0
                const isLastHeader =
                  header.index === headerGroup.headers.length - 1

                return (
                  <th
                    key={header.id}
                    className={[
                      'bg-blue-secondary relative border border-gray-100 p-2 text-left align-middle text-[14px]',
                      isFirstHeader ? 'rounded-tl-xl' : '',
                      isLastHeader ? 'rounded-tr-xl' : '',
                      // 정렬 가능 컬럼이면 마우스 포인터
                      canSort ? 'cursor-pointer' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    style={{ width: header.getSize() }}
                  >
                    {header.isPlaceholder ? null : (
                      <div className="inline-flex items-center">
                        {/* 헤더 텍스트 */}
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}

                        {/* 정렬 가능 컬럼이면, 아이콘 표시 */}
                        {canSort && (
                          <svg
                            className="ml-1 h-4 w-4"
                            onClick={() => handleSortCycle(header)}
                          >
                            {/* 임시로 #sort라는 symbol 아이콘을 쓴다고 가정 */}
                            <use xlinkHref="#sort" />
                          </svg>
                        )}
                      </div>
                    )}

                    {/* 열 리사이즈 핸들러 */}
                    {canResize && (
                      <div
                        onMouseDown={header.getResizeHandler()}
                        onTouchStart={header.getResizeHandler()}
                        className="absolute right-0 top-0 h-full w-1 cursor-col-resize select-none bg-transparent"
                      />
                    )}
                  </th>
                )
              })}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => {
            const isLastRow = row.index === table.getRowModel().rows.length - 1

            return (
              <tr
                key={row.id}
                className={clsx('h-[3.5rem]', { 'cursor-pointer': onRowClick })}
                {...(onRowClick && { onClick: () => onRowClick(row.original) })}
              >
                {row.getVisibleCells().map((cell, cellIndex) => {
                  const isFirstCell = cellIndex === 0
                  const isLastCell =
                    cellIndex === row.getVisibleCells().length - 1

                  return (
                    <td
                      key={cell.id}
                      className={[
                        'caption1 border border-gray-100 p-2 align-middle',
                        // 마지막 행의 첫 번째 셀 -> 왼쪽 아래 모서리 둥글게
                        isLastRow && isFirstCell ? 'rounded-bl-xl' : '',
                        // 마지막 행의 마지막 셀 -> 오른쪽 아래 모서리 둥글게
                        isLastRow && isLastCell ? 'rounded-br-xl' : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      style={{ width: cell.column.getSize() }}
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  )
                })}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
