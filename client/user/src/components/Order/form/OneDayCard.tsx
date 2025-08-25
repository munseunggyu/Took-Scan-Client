'use client'

import { ToggleButton } from '@tookscan/components'
import { formatWon } from '@tookscan/utils'
import clsx from 'clsx'
import { memo } from 'react'
import { useFormContext } from 'react-hook-form'

interface Props {
  estimated_one_day_scan_price: number
}

export const OneDayCard = memo(function OneDayCard({
  estimated_one_day_scan_price,
}: Props) {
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
    <section>
      <div
        className={clsx(
          'flex h-[136px] flex-col justify-between rounded-[10px] border p-4 lg:h-[166px] lg:p-5',
          checked
            ? 'border-blue-primary bg-blue-secondary'
            : 'border-black-200 bg-white'
        )}
      >
        <div className="flex h-[52px] items-center justify-between lg:h-auto">
          <div>
            <h2 className="h2 text-blue-primary">하루만에 발송</h2>
            <div className="mb-[10px] flex items-center">
              <label
                htmlFor="same-day-delivery"
                className="text-text-normal h1 cursor-pointer"
              >
                원데이 스캔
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
          </div>
          <span className="h2 text-blue-primary">
            {formatWon(estimated_one_day_scan_price)}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="body2 text-text-alternative">
            1p당 최저가 5원 <br />{' '}
            <span className="font-bold">스캔시작 후 1영업일 이내 PDF 전달</span>
          </span>
          <ToggleButton checked={checked} onChange={onChange} />
        </div>
      </div>
    </section>
  )
})
