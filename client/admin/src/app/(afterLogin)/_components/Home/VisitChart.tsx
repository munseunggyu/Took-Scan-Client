/* eslint-disable @typescript-eslint/no-unused-vars */
'use client'

import type { ApexOptions } from 'apexcharts'
import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'
const Chart = dynamic(() => import('react-apexcharts'), {
  ssr: false,
})

export const VisitChart = ({
  visitData = [
    { date: '2025-02-01', visitors: 30, pageViews: 25 },
    { date: '2025-02-02', visitors: 28, pageViews: 22 },
    { date: '2025-02-03', visitors: 35, pageViews: 30 },
    { date: '2025-02-04', visitors: 40, pageViews: 36 },
    { date: '2025-02-05', visitors: 38, pageViews: 32 },
    { date: '2025-02-06', visitors: 42, pageViews: 37 },
    { date: '2025-02-07', visitors: 50, pageViews: 45 },
    { date: '2025-02-08', visitors: 48, pageViews: 43 },
    { date: '2025-02-09', visitors: 55, pageViews: 50 },
    { date: '2025-02-10', visitors: 60, pageViews: 55 },
    { date: '2025-02-11', visitors: 58, pageViews: 53 },
    { date: '2025-02-12', visitors: 65, pageViews: 60 },
    { date: '2025-02-13', visitors: 70, pageViews: 65 },
    { date: '2025-02-14', visitors: 72, pageViews: 68 },
    { date: '2025-02-15', visitors: 75, pageViews: 70 },
    { date: '2025-02-16', visitors: 80, pageViews: 75 },
    { date: '2025-02-17', visitors: 85, pageViews: 80 },
    { date: '2025-02-18', visitors: 78, pageViews: 72 },
    { date: '2025-02-19', visitors: 74, pageViews: 69 },
    { date: '2025-02-20', visitors: 68, pageViews: 63 },
    { date: '2025-02-21', visitors: 65, pageViews: 60 },
    { date: '2025-02-22', visitors: 62, pageViews: 58 },
    { date: '2025-02-23', visitors: 59, pageViews: 55 },
    { date: '2025-02-24', visitors: 55, pageViews: 50 },
    { date: '2025-02-25', visitors: 50, pageViews: 45 },
    { date: '2025-02-26', visitors: 45, pageViews: 40 },
    { date: '2025-02-27', visitors: 40, pageViews: 35 },
    { date: '2025-02-28', visitors: 38, pageViews: 32 },
    { date: '2025-03-01', visitors: 45, pageViews: 35 },
    { date: '2025-03-02', visitors: 52, pageViews: 41 },
    { date: '2025-03-03', visitors: 38, pageViews: 62 },
    { date: '2025-03-04', visitors: 45, pageViews: 42 },
    { date: '2025-03-05', visitors: 19, pageViews: 15 },
    { date: '2025-03-06', visitors: 23, pageViews: 24 },
    { date: '2025-03-07', visitors: 2, pageViews: 2 },
  ],
}) => {
  const [isClient, setIsClient] = useState(false)
  const chartRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // setIsClient(true)
  }, [])

  if (!isClient) {
    return null // 서버에서는 렌더링하지 않음
  }

  const today = new Date()
  const maxDate = new Date(today)
  maxDate.setDate(today.getDate() + 4)

  const minDate = new Date(today)
  minDate.setDate(today.getDate() - 10)

  const options: ApexOptions = {
    chart: {
      zoom: {
        autoScaleYaxis: true,
      },
      toolbar: {
        autoSelected: 'zoom',
        show: true,
      },
    },
    dataLabels: {
      enabled: false,
    },
    fill: {
      type: ['gradient', 'image'],
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.7,
        opacityTo: 0.9,
        stops: [0, 90, 100],
      },
      colors: ['#5592FC', '#7B00FF'],
    },
    xaxis: {
      type: 'datetime',
      min: minDate.getTime(),
      max: maxDate.getTime(),
    },
  }

  const series = [
    {
      name: '방문자',
      data: visitData.map((item) => [
        new Date(item.date).getTime(),
        item.visitors,
      ]),
    },
    {
      name: '페이지 뷰',
      data: visitData.map((item) => [
        new Date(item.date).getTime(),
        item.pageViews,
      ]),
    },
  ]
  return (
    <div ref={chartRef}>
      <Chart options={options} series={series} type="area" />
    </div>
  )
}
