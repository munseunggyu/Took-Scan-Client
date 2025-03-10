'use client'

import { useState } from 'react'
import { Calendar as ReactCalendar } from 'react-calendar'

import 'react-calendar/dist/Calendar.css'
import './CalendarCustom.css'

export const formatDate = (date: Date): string => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export interface CalendarModalProps {
  onSelectDate: (date: string) => void
  onClose: () => void
  initialDate?: string
}

const getTileClassName = (date: Date, selectedDate: string): string => {
  const today = new Date()
  const formattedDate = formatDate(date)

  if (date.toDateString() === today.toDateString()) {
    return 'custom-tile today-tile'
  }

  if (selectedDate && formattedDate === selectedDate) {
    return 'custom-tile selected-tile'
  }

  return 'custom-tile'
}

export const CalendarModal = ({
  onSelectDate,
  initialDate = '',
}: CalendarModalProps) => {
  const [selectedDate, setSelectedDate] = useState<string>(initialDate)

  return (
    <div
      role="dialog"
      aria-labelledby="calendar-modal"
      className="flex flex-col items-center justify-center bg-transparent p-0"
    >
      <ReactCalendar
        locale="ko-KR"
        formatShortWeekday={(_, date) => {
          const days = ['일', '월', '화', '수', '목', '금', '토']
          return days[date.getDay()]
        }}
        onChange={(date) => setSelectedDate(formatDate(date as Date))}
        value={selectedDate ? new Date(selectedDate.replace(/\./g, '-')) : null}
        formatDay={(locale, date) => String(date.getDate())}
        tileClassName={({ date }) => getTileClassName(date, selectedDate)}
        className="calendar-square border-none text-center shadow-none"
        prev2Label={null}
        next2Label={null}
      />

      <div className="mt-4 w-[20rem]">
        <button
          className="bg-blue-primary w-full rounded py-3 text-white disabled:opacity-50"
          onClick={() => selectedDate && onSelectDate(selectedDate)}
          disabled={!selectedDate}
        >
          확인
        </button>
      </div>
    </div>
  )
}
