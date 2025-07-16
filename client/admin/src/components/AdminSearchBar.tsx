'use client'

import {
  AdminButton,
  CalendarInput,
  formatDate,
  InputField,
} from '@tookscan/components'
import clsx from 'clsx'
import { useState } from 'react'
import { useFormContext } from 'react-hook-form'
import { Dropdown } from '.'

interface Props {
  label?: string // optional로 변경
  options: { label: string; value: string }[]
  searchType: string
  searchQuery: string
  startDate: string | null
  endDate: string | null
  initialValues: {
    searchType: string
    searchQuery: string
    startDate: string | null
    endDate: string | null
  }
  variant?: 'default' | 'inline'
}

export const AdminSearchBar = ({
  label,
  options,
  searchType: initialSearchType,
  searchQuery: initialSearchQuery,
  initialValues,
  variant = 'default',
}: Props) => {
  const [startDate, setStartDate] = useState<Date | null>(null)
  const [endDate, setEndDate] = useState<Date | null>(null)
  const [searchType, setSearchType] = useState(initialSearchType)
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery)
  const { setValue } = useFormContext()

  const handleReset = () => {
    setValue('searchType', initialValues.searchType)
    setValue('searchQuery', initialValues.searchQuery)
    setValue('startDate', initialValues.startDate)
    setValue('endDate', initialValues.endDate)
  }
  const handleSearch = ({
    searchType,
    searchQuery,
    startDate,
    endDate,
  }: {
    searchType: string
    searchQuery: string
    startDate: string | null
    endDate: string | null
  }) => {
    // 여러 필드를 동시에 업데이트 (shouldValidate: false로 성능 최적화)
    setValue('searchType', searchType, { shouldValidate: false })
    setValue('searchQuery', searchQuery, { shouldValidate: false })
    setValue('startDate', startDate, { shouldValidate: false })
    setValue('endDate', endDate, { shouldValidate: false })
  }
  const dateOptions = [
    {
      label: '전체',
      value: 'all',
    },
    {
      label: '1개월',
      value: 1,
    },
    {
      label: '3개월',
      value: 3,
    },
    {
      label: '6개월',
      value: 6,
    },
    {
      label: '1년',
      value: 12,
    },
  ]
  const [dateRange, setDateRange] = useState<number | string>('all')

  const handleDateRange = (value: number | string) => {
    setDateRange(value)
    if (value === 'all') {
      setStartDate(null)
      setEndDate(null)
    } else {
      setStartDate(
        new Date(new Date().setMonth(new Date().getMonth() - Number(value)))
      )
      setEndDate(new Date())
    }
  }

  return (
    <div
      className={clsx(
        variant === 'inline'
          ? 'flex w-full flex-row items-center justify-between gap-0 rounded-none border-none bg-transparent p-0'
          : 'border-blue-primary/30 rounded-xl border bg-[#F2F7FF80]/50 p-5'
      )}
    >
      {/* label은 default일 때만 렌더링 */}
      {variant !== 'inline' && (
        <div className="flex w-full items-center">
          {label && <div className="min-w-[112px] text-[16px]">{label}</div>}
        </div>
      )}
      <div
        className={clsx(
          variant === 'inline'
            ? 'ml-auto flex items-center gap-2'
            : 'mt-2 flex w-full items-center'
        )}
      >
        {/* 기간 검색 label도 default일 때만 렌더링 */}
        {variant !== 'inline' && (
          <div className="min-w-[112px] text-[16px]">기간 검색</div>
        )}
        <div
          className={clsx(
            'flex items-center',
            variant === 'inline' ? 'gap-2' : 'w-full gap-2'
          )}
        >
          <CalendarInput
            value={startDate}
            onChange={(value) => {
              setStartDate(value)
            }}
            className={clsx(
              variant === 'inline' &&
                'h-[2.375rem] w-[8.94rem] min-w-0 text-[15px]'
            )}
            placeholder="YYYY.MM.DD"
          />
          <span className={clsx(variant === 'inline' && 'mx-0 text-gray-400')}>
            ~
          </span>
          <CalendarInput
            value={endDate}
            onChange={(value) => {
              setEndDate(value)
            }}
            className={clsx(
              variant === 'inline' &&
                'h-[2.375rem] w-[8.94rem] min-w-0 text-[15px]'
            )}
            placeholder="YYYY.MM.DD"
          />
        </div>
        <div
          className={clsx(
            'flex items-center',
            variant === 'inline' ? 'ml-2 gap-2' : 'gap-2'
          )}
        >
          {dateOptions.map((option) => (
            <AdminButton
              className={clsx(
                variant === 'inline'
                  ? 'h-[2.375rem] w-[3.375rem] min-w-0 border px-2'
                  : 'h-[46px] min-w-[60px]',
                dateRange === option.value
                  ? 'border-blue-500 bg-blue-50 text-blue-600'
                  : 'border-black-200 text-text-alternative bg-white'
              )}
              size={variant === 'inline' ? 'sm' : 'md'}
              variant={variant === 'inline' ? 'secondary' : 'secondary'}
              color={'disabled'}
              key={option.value}
              onClick={() => handleDateRange(option.value)}
            >
              <span
                className={clsx('btn2', variant === 'inline' && 'text-[15px]')}
              >
                {option.label}
              </span>
            </AdminButton>
          ))}
          {variant === 'inline' && (
            <AdminButton
              className="h-[2.375rem] w-[3.375rem] min-w-0 border-blue-500 bg-white px-3"
              size="sm"
              variant="secondary"
              onClick={handleReset}
            >
              <span className="btn2 whitespace-nowrap">초기화</span>
            </AdminButton>
          )}
          {variant === 'inline' && (
            <AdminButton
              className="h-[2.375rem] w-[3.375rem] min-w-0 px-3"
              size="sm"
              variant="primary"
              onClick={() => {
                handleSearch({
                  searchType,
                  searchQuery,
                  startDate: startDate ? formatDate(startDate) : null,
                  endDate: endDate ? formatDate(endDate) : null,
                })
              }}
            >
              <span className="btn2 whitespace-nowrap">조회</span>
            </AdminButton>
          )}
        </div>
      </div>
      {variant !== 'inline' && (
        <div className="mt-5 flex justify-center gap-2">
          <AdminButton
            className="h-[46px] min-w-[120px]"
            size="md"
            variant="secondary"
            onClick={handleReset}
          >
            <span className="text-[14px]">초기화</span>
          </AdminButton>
          <AdminButton
            className="h-[46px] min-w-[120px]"
            size="md"
            variant="primary"
            onClick={() => {
              handleSearch({
                searchType,
                searchQuery,
                startDate: startDate ? formatDate(startDate) : null,
                endDate: endDate ? formatDate(endDate) : null,
              })
            }}
          >
            <span className="text-[14px]">조회</span>
          </AdminButton>
        </div>
      )}
    </div>
  )
}
