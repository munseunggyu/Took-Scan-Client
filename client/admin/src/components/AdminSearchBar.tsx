'use client'

import {
  AdminButton,
  CalendarInput,
  formatDate,
  InputField,
} from '@tookscan/components'
import clsx from 'clsx'
import { useState, useEffect } from 'react'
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
  onSearch?: (params: {
    searchType: string
    searchQuery: string
    startDate: string | null
    endDate: string | null
  }) => void
  onReset?: () => void
}

export const AdminSearchBar = ({
  label,
  options,
  searchType: initialSearchType,
  searchQuery: initialSearchQuery,
  startDate: initialStartDate,
  endDate: initialEndDate,
  initialValues,
  variant = 'default',
  onSearch,
  onReset,
}: Props) => {
  const [startDate, setStartDate] = useState<Date | null>(
    initialStartDate ? new Date(initialStartDate.replace(/\./g, '-')) : null
  )
  const [endDate, setEndDate] = useState<Date | null>(
    initialEndDate ? new Date(initialEndDate.replace(/\./g, '-')) : null
  )
  const [searchType, setSearchType] = useState(initialSearchType)
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery)
  const { setValue } = useFormContext()

  // props가 변경될 때 내부 상태 동기화
  useEffect(() => {
    setSearchType(initialSearchType)
    setSearchQuery(initialSearchQuery)
    setStartDate(
      initialStartDate ? new Date(initialStartDate.replace(/\./g, '-')) : null
    )
    setEndDate(
      initialEndDate ? new Date(initialEndDate.replace(/\./g, '-')) : null
    )
  }, [initialSearchType, initialSearchQuery, initialStartDate, initialEndDate])

  const handleReset = () => {
    // 내부 상태 초기화
    setSearchType(initialValues.searchType)
    setSearchQuery(initialValues.searchQuery)
    setStartDate(
      initialValues.startDate
        ? new Date(initialValues.startDate.replace(/\./g, '-'))
        : null
    )
    setEndDate(
      initialValues.endDate
        ? new Date(initialValues.endDate.replace(/\./g, '-'))
        : null
    )

    // form 값 초기화
    setValue('searchType', initialValues.searchType)
    setValue('searchQuery', initialValues.searchQuery)
    setValue('startDate', initialValues.startDate)
    setValue('endDate', initialValues.endDate)

    // 부모 컴포넌트의 onReset 호출
    onReset?.()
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
    onSearch?.({ searchType, searchQuery, startDate, endDate })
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

  // inline variant일 때
  if (variant === 'inline') {
    return (
      <div className="flex w-full flex-row items-center justify-between gap-0 rounded-none border-none bg-transparent p-0">
        <div className="ml-auto flex items-center gap-2">
          <div className="flex items-center gap-2">
            <CalendarInput
              value={startDate}
              onChange={(value) => {
                setStartDate(value)
              }}
              className="h-[2.375rem] w-[8.94rem] min-w-0 text-[15px]"
              placeholder="YYYY.MM.DD"
            />
            <span className="mx-0 text-gray-400">~</span>
            <CalendarInput
              value={endDate}
              onChange={(value) => {
                setEndDate(value)
              }}
              className="h-[2.375rem] w-[8.94rem] min-w-0 text-[15px]"
              placeholder="YYYY.MM.DD"
            />
          </div>
          <div className="ml-2 flex items-center gap-2">
            {dateOptions.map((option) => (
              <AdminButton
                className={clsx(
                  'h-[2.375rem] w-[3.375rem] min-w-0 border px-2',
                  dateRange === option.value
                    ? 'border-blue-500 bg-blue-50 text-blue-600'
                    : 'border-black-200 text-text-alternative bg-white'
                )}
                size="sm"
                variant="secondary"
                color={'disabled'}
                key={option.value}
                onClick={() => handleDateRange(option.value)}
              >
                <span className="btn2 text-[15px]">{option.label}</span>
              </AdminButton>
            ))}
            <AdminButton
              className="h-[2.375rem] w-[3.375rem] min-w-0 border-blue-500 bg-white px-3"
              size="sm"
              variant="secondary"
              onClick={handleReset}
            >
              <span className="btn2 whitespace-nowrap">초기화</span>
            </AdminButton>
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
          </div>
        </div>
      </div>
    )
  }

  // default variant일 때 (원래 코드)
  return (
    <div className="border-blue-primary/30 rounded-xl border bg-[#F2F7FF80]/50 p-5">
      <div className="flex w-full items-center">
        <div className="min-w-[112px] text-[16px]">{label}</div>
        <div className="flex w-full gap-2">
          <Dropdown
            value={searchType}
            options={options}
            onChange={(value) => setSearchType(value as string)}
          />
          <InputField
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="검색어 입력"
          />
        </div>
      </div>
      <div className="mt-2 flex w-full items-center">
        <div className="min-w-[112px] text-[16px]">기간 검색</div>
        <div className="flex w-full items-center gap-2">
          <CalendarInput
            value={startDate}
            onChange={(value) => {
              setStartDate(value)
            }}
          />
          ~
          <CalendarInput
            value={endDate}
            onChange={(value) => {
              setEndDate(value)
            }}
          />
        </div>
        <div className="flex gap-2">
          {dateOptions.map((option) => (
            <AdminButton
              className={clsx(
                'h-[46px] min-w-[60px]',
                dateRange === option.value
                  ? ''
                  : 'border-black-200 text-text-alternative'
              )}
              size="md"
              variant="secondary"
              color={'disabled'}
              key={option.value}
              onClick={() => handleDateRange(option.value)}
            >
              <span className="text-[12px]">{option.label}</span>
            </AdminButton>
          ))}
        </div>
      </div>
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
    </div>
  )
}
