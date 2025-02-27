'use client'

import type { ColumnDef } from '@tanstack/react-table'
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table'
import React from 'react'

export interface DataTableProps<T> {
  data: T[]
  columns: ColumnDef<T>[]
}

export const DataTable = <T,>({ data, columns }: DataTableProps<T>) => {
  // columnSizing 상태 정의
  const [columnSizing, setColumnSizing] = React.useState({})

  const table = useReactTable({
    data,
    columns,
    // 여기서 columnSizing 설정을 넘겨주고, onColumnSizingChange로 업데이트
    state: { columnSizing },
    onColumnSizingChange: setColumnSizing,
    columnResizeMode: 'onChange', // 'onEnd'로 변경 가능
    getCoreRowModel: getCoreRowModel(),
  })

  return (
    <div className="w-full overflow-x-auto px-4">
      <table className="w-full table-fixed border-separate border-spacing-0">
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id} className="h-[3.75rem]">
              {headerGroup.headers.map((header) => {
                // 현재 헤더가 리사이즈 가능한지 여부
                const canResize = header.column.getCanResize()
                const isFirstHeader = header.index === 0
                const isLastHeader =
                  header.index === headerGroup.headers.length - 1
                return (
                  <th
                    key={header.id}
                    // clsx 대신 Tailwind 조건부 클래스를 직접 작성
                    className={[
                      'relative table-cell border border-gray-100 bg-blue-secondary p-2 text-left align-middle text-blue-primary btn2',
                      isFirstHeader ? 'rounded-tl-xl' : '',
                      isLastHeader ? 'rounded-tr-xl' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    style={{ width: header.getSize() }}
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}

                    {/* 열 리사이즈 핸들러 */}
                    {canResize && (
                      <div
                        onMouseDown={header.getResizeHandler()}
                        onTouchStart={header.getResizeHandler()}
                        className="absolute right-0 top-0 h-full w-1 cursor-col-resize select-none bg-transparent"
                        // 필요하면 마우스 표시 등을 위해 더 스타일링 가능
                      />
                    )}
                  </th>
                )
              })}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id} className="h-[3.5rem] p-[1rem]">
              {row.getVisibleCells().map((cell, cellIndex) => {
                const isLastRow =
                  row.index === table.getRowModel().rows.length - 1
                const isFirstCell = cellIndex === 0
                const isLastCell =
                  cellIndex === row.getVisibleCells().length - 1
                return (
                  <td
                    key={cell.id}
                    className={[
                      'table-cell border border-gray-100 p-2 align-middle caption1',
                      // 마지막 행의 첫 번째 셀 -> 왼쪽 아래 모서리 둥글게
                      isLastRow && isFirstCell ? 'rounded-bl-xl' : '',
                      // 마지막 행의 마지막 셀 -> 오른쪽 아래 모서리 둥글게
                      isLastRow && isLastCell ? 'rounded-br-xl' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    style={{ width: cell.column.getSize() }}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
