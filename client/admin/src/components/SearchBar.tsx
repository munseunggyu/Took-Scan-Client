'use client'

import {
  CalendarModal,
  formatDate,
  Icon,
  InputField,
} from '@tookscan/components'
import { useEffect, useState } from 'react'

export interface SearchOption {
  label: string
  value: string
}

export interface SearchBarProps {
  onSearch: (params: {
    searchType: string
    startDate: string
    endDate: string
    searchQuery: string
  }) => void
  searchParams: {
    searchType: string
    startDate: string
    endDate: string
    searchQuery: string
  }
  searchOptions?: SearchOption[]
}

const defaultOptions: SearchOption[] = [
  { label: '주문번호', value: 'order-number' },
  { label: '이름', value: 'name' },
  { label: '전화번호', value: 'phone-number' },
]

export const SearchBar = ({
  onSearch,
  searchParams,
  searchOptions = defaultOptions,
}: SearchBarProps) => {
  const [selectedOption, setSelectedOption] = useState<SearchOption>(
    defaultOptions.find((opt) => opt.value === searchParams.searchType) ||
      defaultOptions[0]
  )
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [startDate, setStartDate] = useState(
    searchParams.startDate ||
      formatDate(
        new Date(new Date().setMonth(new Date().getMonth() - 1))
      ).replace(/\./g, '-')
  )
  const [endDate, setEndDate] = useState(
    searchParams.endDate || formatDate(new Date()).replace(/\./g, '-')
  )
  const [isCalendarOpen, setIsCalendarOpen] = useState<'start' | 'end' | null>(
    null
  )
  const [searchQuery, setSearchQuery] = useState(searchParams.searchQuery)

  useEffect(() => {
    setSelectedOption(
      defaultOptions.find((opt) => opt.value === searchParams.searchType) ||
        defaultOptions[0]
    )
    setStartDate(searchParams.startDate)
    setEndDate(searchParams.endDate)
    setSearchQuery(decodeURIComponent(searchParams.searchQuery))
  }, [searchParams])

  const handleSearch = () => {
    onSearch({
      searchType: selectedOption.value,
      startDate,
      endDate,
      searchQuery: encodeURIComponent(searchQuery),
    })
  }

  return (
    <div className="flex items-center justify-end gap-3 rounded-lg bg-white p-4">
      <div className="relative">
        <button
          className="flex items-center gap-2 whitespace-nowrap"
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        >
          <span className="text-sm font-semibold">{selectedOption.label}</span>
          <Icon
            id="control"
            className="relative bottom-[2px] rotate-180 text-text-assistive"
            width={16}
            height={16}
          />
        </button>
        {isDropdownOpen && (
          <div className="absolute left-0 top-full z-50 mt-2 w-[8rem] rounded-md bg-white shadow-md">
            {searchOptions.map((option) => (
              <button
                key={option.value}
                className="block w-full px-4 py-2 text-left hover:bg-gray-100"
                onClick={() => {
                  setSelectedOption(option)
                  setIsDropdownOpen(false)
                }}
              >
                {option.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <span className="text-black-300">|</span>

      <div className="relative">
        <button
          className="flex items-center gap-2"
          onClick={() =>
            setIsCalendarOpen(isCalendarOpen === 'start' ? null : 'start')
          }
        >
          <div className="flex flex-col items-start">
            <span className="text-sm text-text-normal">시작일</span>
            <span className="font-semibold">{startDate}</span>
          </div>
          <Icon
            id="control"
            className="relative bottom-[2px] rotate-180 text-text-assistive"
            width={16}
            height={16}
          />
        </button>
        {isCalendarOpen === 'start' && (
          <div className="absolute left-0 top-full z-50 mt-2 rounded-md bg-white p-2 shadow-md">
            <CalendarModal
              onSelectDate={(date) => {
                setStartDate(date.replace(/\./g, '-'))
                setIsCalendarOpen(null)
              }}
              onClose={() => setIsCalendarOpen(null)}
              initialDate={startDate}
            />
          </div>
        )}
      </div>

      <span className="text-black-300">|</span>

      <div className="relative">
        <button
          className="flex items-center gap-2"
          onClick={() =>
            setIsCalendarOpen(isCalendarOpen === 'end' ? null : 'end')
          }
        >
          <div className="flex flex-col items-start">
            <span className="text-sm text-text-normal">종료일</span>
            <span className="font-semibold">{endDate}</span>
          </div>
          <Icon
            id="control"
            className="relative bottom-[2px] rotate-180 text-text-assistive"
            width={16}
            height={16}
          />
        </button>
        {isCalendarOpen === 'end' && (
          <div className="absolute left-0 top-full z-50 mt-2 rounded-md bg-white p-2 shadow-md">
            <CalendarModal
              onSelectDate={(date) => {
                setEndDate(date.replace(/\./g, '-'))
                setIsCalendarOpen(null)
              }}
              onClose={() => setIsCalendarOpen(null)}
              initialDate={endDate}
            />
          </div>
        )}
      </div>

      <span className="text-black-300">|</span>

      <InputField
        type="search"
        placeholder="검색"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      <button
        className="rounded-md bg-blue-primary px-4 py-2 text-white"
        onClick={handleSearch}
      >
        조회
      </button>
    </div>
  )
}

export default SearchBar
