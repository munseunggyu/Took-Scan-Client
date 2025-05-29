'use client'

import clsx from 'clsx'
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
      <div className="border-blue-primary rounded-[10px] border p-4">
        <h2 className="btn1 text-blue-primary">하루 더 빠르게!</h2>
        <div className="mb-[10px] flex items-center">
          <label
            htmlFor="same-day-delivery"
            className="text-text-normal h2 cursor-pointer"
          >
            원데이 스캔 신청하기
          </label>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="12"
            height="14"
            fill="none"
            viewBox="0 0 12 14"
          >
            <path
              fill="#E4D100"
              d="M.932 7.154 7.713.373c.365-.365.976-.005.835.49L7.259 5.37a.5.5 0 0 0 .481.638h3.444a.5.5 0 0 1 .318.886l-8.12 6.684c-.416.342-1.005-.125-.766-.608L4.72 8.73a.5.5 0 0 0-.448-.722H1.285a.5.5 0 0 1-.353-.854"
            />
          </svg>
        </div>
        <div className="flex items-center justify-between">
          <span className="caption1 text-text-alternative">
            페이지당 5원 추가 시 <br /> PDF를 하루 일찍 받아볼 수 있어요.
          </span>
          <div
            className="relative inline-block cursor-pointer"
            onClick={onChange}
            role="switch"
            aria-checked={checked}
          >
            <input
              type="checkbox"
              id="same-day-delivery"
              className="sr-only"
              checked={checked}
              onChange={() => {}}
            />

            {/* 트랙 */}
            <div
              className={clsx(
                'block h-8 w-[62px] rounded-[74px] transition-colors duration-200',
                checked ? 'bg-blue-primary' : 'bg-text-assistive'
              )}
            />

            {/* 원(circle) */}
            <div
              className={clsx(
                'absolute left-1 top-1 h-6 w-6 rounded-full bg-white transition-transform duration-200',
                { 'translate-x-[30px]': checked }
              )}
            />

            {/* Off 레이블 (왼쪽) */}
            <span className="caption2 pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white">
              On
            </span>

            {/* On 레이블 (오른쪽) */}
            <span className="caption2 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-white">
              Off
            </span>
          </div>
        </div>
      </div>
    </section>
  )
})
