'use client'

import {
  AdminButton,
  CalendarInput,
  formatDate,
  InputField,
} from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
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
  variant = 'default',
  onSearch,
  onReset,
}: Props) => {
  const { openModal, closeModal } = useModal()
  const [startDate, setStartDate] = useState<Date | null>(
    initialStartDate ? new Date(initialStartDate.replace(/\./g, '-')) : null
  )
  const [endDate, setEndDate] = useState<Date | null>(
    initialEndDate ? new Date(initialEndDate.replace(/\./g, '-')) : null
  )
  const [searchType, setSearchType] = useState(initialSearchType)
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery)
  const [isManualDateInput, setIsManualDateInput] = useState(false)
  const { setValue } = useFormContext()

  // 날짜 검증 함수들
  const validateDate = (
    date: Date
  ): { isValid: boolean; errorMessage?: string } => {
    const today = new Date()
    today.setHours(23, 59, 59, 999) // 오늘 날짜의 마지막 시간

    // 미래 날짜 체크
    if (date > today) {
      return {
        isValid: false,
        errorMessage: 'OS오류 PU: 미래 날짜를 선택할 수 없습니다.',
      }
    }

    return { isValid: true }
  }

  const validateDateRange = (
    start: Date | null,
    end: Date | null
  ): { isValid: boolean; errorMessage?: string } => {
    if (!start || !end) return { isValid: true }

    // 종료일이 시작일보다 과거인지 체크
    if (end < start) {
      return {
        isValid: false,
        errorMessage: 'OS오류 PU: 종료일은 시작일보다 과거일 수 없습니다.',
      }
    }

    // 1년 초과 체크
    const oneYearAgo = new Date()
    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1)
    oneYearAgo.setHours(0, 0, 0, 0)

    if (start < oneYearAgo) {
      return {
        isValid: false,
        errorMessage: 'OS오류 PU: 최근 1년 자료만 조회 가능합니다.',
      }
    }

    return { isValid: true }
  }

  const validateDateFormat = (
    dateString: string
  ): { isValid: boolean; errorMessage?: string } => {
    const dateRegex = /^\d{4}\.\d{2}\.\d{2}$/
    if (!dateRegex.test(dateString)) {
      return {
        isValid: false,
        errorMessage:
          'OS오류 PU: 날짜 형식이 올바르지 않습니다. 형식: yyyy.mm.dd',
      }
    }

    const [year, month, day] = dateString.split('.').map(Number)
    const date = new Date(year, month - 1, day)

    if (
      date.getFullYear() !== year ||
      date.getMonth() !== month - 1 ||
      date.getDate() !== day
    ) {
      return {
        isValid: false,
        errorMessage: 'OS오류 PU: 유효하지 않은 날짜입니다.',
      }
    }

    return { isValid: true }
  }

  const showErrorModal = (message: string) => {
    openModal(
      <div className="flex w-full max-w-md flex-col rounded-lg bg-white p-6">
        <div className="mb-4 text-center">
          <h3 className="text-lg font-semibold text-gray-900">알림</h3>
        </div>
        <div className="mb-6 text-center">
          <p className="text-sm text-gray-600">{message}</p>
        </div>
        <div className="flex justify-center">
          <button
            onClick={closeModal}
            className="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
          >
            확인
          </button>
        </div>
      </div>
    )
  }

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
    // 내부 상태 초기화 - 모든 검색 조건 제거
    setSearchType('all')
    setSearchQuery('')
    setStartDate(null)
    setEndDate(null)
    setDateRange('all')
    setIsManualDateInput(false)

    // form 값 초기화
    setValue('searchType', 'all')
    setValue('searchQuery', '')
    setValue('startDate', null)
    setValue('endDate', null)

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
    setIsManualDateInput(false) // 핫키 사용 시 수동 입력 상태 해제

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
                // 날짜 범위 검증
                if (value && endDate) {
                  const validation = validateDateRange(value, endDate)
                  if (!validation.isValid) {
                    showErrorModal(validation.errorMessage!)
                    setStartDate(null)
                    return
                  }
                }
              }}
              onManualInput={setIsManualDateInput}
              onValidationError={showErrorModal}
              className="h-[2.375rem] w-[8.94rem] min-w-0 text-[15px]"
              placeholder="YYYY.MM.DD"
            />
            <span className="mx-0 text-gray-400">~</span>
            <CalendarInput
              value={endDate}
              onChange={(value) => {
                setEndDate(value)
                // 날짜 범위 검증
                if (startDate && value) {
                  const validation = validateDateRange(startDate, value)
                  if (!validation.isValid) {
                    showErrorModal(validation.errorMessage!)
                    setEndDate(null)
                    return
                  }
                }
              }}
              onManualInput={setIsManualDateInput}
              onValidationError={showErrorModal}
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
                    : 'border-black-200 text-text-alternative bg-white',
                  isManualDateInput && 'cursor-not-allowed opacity-50'
                )}
                size="sm"
                variant="secondary"
                color={'disabled'}
                key={option.value}
                onClick={() =>
                  !isManualDateInput && handleDateRange(option.value)
                }
                disabled={isManualDateInput}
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
              // 날짜 범위 검증
              if (value && endDate) {
                const validation = validateDateRange(value, endDate)
                if (!validation.isValid) {
                  showErrorModal(validation.errorMessage!)
                  setStartDate(null)
                  return
                }
              }
            }}
            onManualInput={setIsManualDateInput}
            onValidationError={showErrorModal}
          />
          ~
          <CalendarInput
            value={endDate}
            onChange={(value) => {
              setEndDate(value)
              // 날짜 범위 검증
              if (startDate && value) {
                const validation = validateDateRange(startDate, value)
                if (!validation.isValid) {
                  showErrorModal(validation.errorMessage!)
                  setEndDate(null)
                  return
                }
              }
            }}
            onManualInput={setIsManualDateInput}
            onValidationError={showErrorModal}
          />
        </div>
        <div className="flex gap-2">
          {dateOptions.map((option) => (
            <AdminButton
              className={clsx(
                'h-[46px] min-w-[60px]',
                dateRange === option.value
                  ? ''
                  : 'border-black-200 text-text-alternative',
                isManualDateInput && 'cursor-not-allowed opacity-50'
              )}
              size="md"
              variant="secondary"
              color={'disabled'}
              key={option.value}
              onClick={() =>
                !isManualDateInput && handleDateRange(option.value)
              }
              disabled={isManualDateInput}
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
