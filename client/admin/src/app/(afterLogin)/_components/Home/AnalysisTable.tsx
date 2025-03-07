'use client'

import { staticSummary } from '@/api'
import { useDate } from '@/app/(afterLogin)/_hooks'
import { useQuery } from '@tanstack/react-query'
import { formatWon } from '@tookscan/utils'

export const AnalysisTable = () => {
  const { sDate, eDate } = useDate()

  console.log('sDate', sDate)

  const { data, isLoading } = useQuery({
    queryKey: ['Static Summary', sDate, eDate],
    queryFn: () => staticSummary(sDate, eDate),
  })

  if (isLoading) return <div></div>

  console.log('data', data)

  return (
    <table className="min-w-full">
      <thead>
        <tr className="border-b border-blue-100">
          <th className="px-4 py-2 text-left">해당 월</th>
          <th className="px-4 py-2 text-center">페이지 뷰</th>
          <th className="px-4 py-2 text-center">방문자</th>
          <th className="px-4 py-2 text-center">가입</th>
          <th className="px-4 py-2 text-center">신청완료</th>
          <th className="px-4 py-2 text-right">매출액</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-blue-100">
        {data?.data?.statistics
          ?.slice()
          .reverse()
          .map((item, index) => (
            <tr key={index}>
              <td className="px-4 py-2">{item.year_month}</td>
              <td className="px-4 py-2 text-center text-purple-700">
                {item.page_view_count}
              </td>
              <td className="px-4 py-2 text-center text-blue-primary">
                {item.visitant_count}
              </td>
              <td className="px-4 py-2 text-center">{item.sign_up_count}</td>
              <td className="px-4 py-2 text-center">{item.order_count}</td>
              <td className="px-4 py-2 text-right text-success-dark">
                {formatWon(item.sales)}
              </td>
            </tr>
          ))}
      </tbody>
    </table>
  )
}
