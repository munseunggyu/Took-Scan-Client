'use client'

import { staticSummary } from '@/api/orders/apis'
import { useDate } from '@/app/(afterLogin)/_hooks'
import { useQuery } from '@tanstack/react-query'
import { Icon } from '@tookscan/components'
import { formatWon } from '@tookscan/utils'
import clsx from 'clsx'
import { useState } from 'react'

export const AnalysisTable = () => {
  const { sDate, eDate } = useDate()
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')

  const { data, isLoading } = useQuery({
    queryKey: ['Static Summary', sDate, eDate],
    queryFn: () => staticSummary(sDate, eDate),
  })

  // 정렬: asc이면 원본 순서, desc이면 reverse
  const sortedStatistics = data?.data?.statistics
    ? sortOrder === 'asc'
      ? data.data.statistics
      : data.data.statistics.slice().reverse()
    : []

  return (
    <table className="min-w-full">
      <thead>
        <tr className="border-b border-blue-100">
          <th
            className="flex cursor-pointer flex-row px-4 py-2 text-left"
            onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
          >
            해당 월
            <Icon
              id="angle-right"
              className={clsx(
                sortOrder === 'asc' ? 'rotate-90' : '-rotate-90',
                'text-blue-primary ml-1'
              )}
              width={16}
              height={16}
            />
          </th>
          <th className="px-4 py-2 text-center">페이지 뷰</th>
          <th className="px-4 py-2 text-center">방문자</th>
          <th className="px-4 py-2 text-center">가입</th>
          <th className="px-4 py-2 text-center">신청완료</th>
          <th className="px-4 py-2 text-right">매출액</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-blue-100">
        {sortedStatistics.map((item, index) => (
          <tr key={index}>
            <td className="px-4 py-2">{item.year_month}</td>
            <td className="px-4 py-2 text-center text-purple-700">
              {item.page_view_count}
            </td>
            <td className="text-blue-primary px-4 py-2 text-center">
              {item.visitant_count}
            </td>
            <td className="px-4 py-2 text-center">{item.sign_up_count}</td>
            <td className="px-4 py-2 text-center">{item.order_count}</td>
            <td className="text-success-dark px-4 py-2 text-right">
              {formatWon(item.sales)}
            </td>
          </tr>
        ))}
        {sortedStatistics.length === 0 && !isLoading && (
          <tr>
            <td colSpan={6} className="px-4 py-4 text-center text-gray-500">
              데이터가 없습니다.
            </td>
          </tr>
        )}
      </tbody>
    </table>
  )
}
