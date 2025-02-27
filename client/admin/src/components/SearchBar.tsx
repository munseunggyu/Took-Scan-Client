'use client'

import {
  CalendarModal,
  formatDate,
  Icon,
  InputField,
} from '@tookscan/components'
import { useState } from 'react'

export interface SearchBarProps {
  onSearch: (params: {
    searchType: string
    startDate: string
    endDate: string
    searchQuery: string
  }) => void
}

const searchOptions = ['주문번호', '이름', '전화번호']

export const SearchBar = ({ onSearch }: SearchBarProps) => {
  const [searchType, setSearchType] = useState(searchOptions[0])
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [startDate, setStartDate] = useState(
    formatDate(new Date(new Date().setMonth(new Date().getMonth() - 1)))
  )
  const [endDate, setEndDate] = useState(formatDate(new Date()))
  const [isCalendarOpen, setIsCalendarOpen] = useState<'start' | 'end' | null>(
    null
  )
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <div className="flex items-center justify-end gap-3 rounded-lg bg-white p-4">
      <div className="relative">
        <button
          className="flex items-center gap-2 whitespace-nowrap"
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        >
          <span className="text-sm font-semibold">{searchType}</span>
          <Icon id="dropdown" width={16} height={16} />
        </button>
        {isDropdownOpen && (
          <div className="absolute left-0 top-full z-50 mt-2 w-[8rem] rounded-md bg-white shadow-md">
            {searchOptions.map((option) => (
              <button
                key={option}
                className="block w-full px-4 py-2 text-left hover:bg-gray-100"
                onClick={() => {
                  setSearchType(option)
                  setIsDropdownOpen(false)
                }}
              >
                {option}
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
          <Icon id="dropdown" width={16} height={16} />
        </button>
        {isCalendarOpen === 'start' && (
          <div className="absolute left-0 top-full z-50 mt-2 rounded-md bg-white p-2 shadow-md">
            <CalendarModal
              onSelectDate={(date) => {
                setStartDate(date)
                setIsCalendarOpen(null)
              }}
              onClose={() => setIsCalendarOpen(null)}
              initialDate={startDate}
            />
          </div>
        )}
      </div>

      <span className="text-black-300">|</span>

      {/* 종료일 선택 */}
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
          <Icon id="dropdown" width={16} height={16} />
        </button>
        {isCalendarOpen === 'end' && (
          <div className="absolute left-0 top-full z-50 mt-2 rounded-md bg-white p-2 shadow-md">
            <CalendarModal
              onSelectDate={(date) => {
                setEndDate(date)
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
        onClick={() =>
          onSearch({ searchType, startDate, endDate, searchQuery })
        }
      >
        조회
      </button>
    </div>
  )
}

export default SearchBar
