'use client'

import { ToggleButton } from '@tookscan/components'
import { memo } from 'react'
import { useFormContext } from 'react-hook-form'

export const OneDayScanSection = memo(function OneDayScanSection() {
  const { watch, setValue } = useFormContext()

  const oneDayScan = watch('is_one_day_scan')
  const checked = oneDayScan

  const updateValue = (value: boolean) => {
    setValue('is_one_day_scan', value)
  }

  const onChange = () => {
    updateValue(!oneDayScan)
  }

  return (
    <section className="mb-6">
      <div className="border-blue-primary bg-blue-secondary rounded-[10px] border p-4">
        <h2 className="h2 text-blue-primary">하루 더 빠르게!</h2>
        <div className="mb-[10px] flex items-center">
          <label
            htmlFor="same-day-delivery"
            className="text-text-normal h1 cursor-pointer"
          >
            원데이 스캔 신청하기
          </label>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              fill="#FFC400"
              d="M3.854 12.646 15.135 1.365c.365-.365.976-.005.835.49l-2.29 8.008a.5.5 0 0 0 .481.637h6.195a.5.5 0 0 1 .318.886L7.054 22.597c-.416.343-1.006-.125-.766-.608l3.852-7.767a.5.5 0 0 0-.448-.722H4.207a.5.5 0 0 1-.353-.854"
            ></path>
          </svg>
        </div>
        <div className="flex items-center justify-between">
          <span className="body2 text-text-alternative">
            페이지당 5원 추가 시 <br /> PDF를 하루 일찍 받아볼 수 있어요.
          </span>
          <ToggleButton checked={checked} onChange={onChange} />
        </div>
      </div>
    </section>
  )
})
