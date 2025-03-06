export const AnalysisTable = () => {
  return (
    <table className="min-w-full">
      <thead>
        <tr className="border-b border-[#E2E8F0]">
          <th className="px-4 py-2 text-left">해당 월</th>
          <th className="px-4 py-2 text-right">페이지 뷰</th>
          <th className="px-4 py-2 text-right">방문자</th>
          <th className="px-4 py-2 text-right">가입</th>
          <th className="px-4 py-2 text-right">신청완료</th>
          <th className="px-4 py-2 text-right">매출액</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-[#E2E8F0]">
        <tr>
          <td className="px-4 py-2">2025/03</td>
          <td className="px-4 py-2 text-right">12345</td>
          <td className="px-4 py-2 text-right">6789</td>
          <td className="px-4 py-2 text-right">234</td>
          <td className="px-4 py-2 text-right">56</td>
          <td className="px-4 py-2 text-right">7890</td>
        </tr>
        <tr>
          <td className="px-4 py-2">2025/02</td>
          <td className="px-4 py-2 text-right">23456</td>
          <td className="px-4 py-2 text-right">7890</td>
          <td className="px-4 py-2 text-right">345</td>
          <td className="px-4 py-2 text-right">67</td>
          <td className="px-4 py-2 text-right">8901</td>
        </tr>
      </tbody>
    </table>
  )
}
