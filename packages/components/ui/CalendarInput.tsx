'use client'

import { forwardRef, useEffect, useRef, useState } from 'react'
import Calendar from 'react-calendar'
import 'react-calendar/dist/Calendar.css'
import { cn } from '../utils/cn'
import './CalendarCustom.css'

interface CalendarInputProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    'value' | 'onChange'
  > {
  value?: Date | null
  onChange: (date: Date | null) => void
}

export const CalendarInput = forwardRef<HTMLInputElement, CalendarInputProps>(
  ({ name, value, className, onChange, onFocus, onBlur, ...rest }, ref) => {
    const [showCalendar, setShowCalendar] = useState(false)
    const [focused, setFocused] = useState(false)
    const calendarRef = useRef<HTMLDivElement>(null)

    const formatDate = (date?: Date | null): string => {
      if (date && date instanceof Date) {
        const year = date.getFullYear()
        const month = String(date.getMonth() + 1).padStart(2, '0')
        const day = String(date.getDate()).padStart(2, '0')
        return `${year}.${month}.${day}.`
      }
      return ''
    }

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      setFocused(true)
      onFocus?.(e)
    }

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      setFocused(false)
      onBlur?.(e)
    }

    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (
          calendarRef.current &&
          !calendarRef.current.contains(event.target as Node)
        ) {
          setShowCalendar(false)
        }
      }

      if (showCalendar) {
        document.addEventListener('mousedown', handleClickOutside)
      }

      return () => {
        document.removeEventListener('mousedown', handleClickOutside)
      }
    }, [showCalendar])

    return (
      <div className="relative space-y-2">
        <div className="relative">
          <input
            ref={ref}
            id={name}
            type="text"
            value={formatDate(value)}
            placeholder="YYYY.MM.DD"
            readOnly
            onClick={() => setShowCalendar(!showCalendar)}
            onFocus={handleFocus}
            onBlur={handleBlur}
            className={cn(
              'placeholder-text-assistive body2 w-full appearance-none rounded-md border px-4 py-[14px] outline-none transition-all duration-200 md:rounded-lg md:px-[18px] md:py-3',
              {
                'border-blue-primary text-text-normal caret-blue-primary bg-blue-50':
                  focused,
                className,
              }
            )}
            {...rest}
          />
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              fill="none"
              viewBox="0 0 20 20"
            >
              <path
                fill={focused ? '#5592FC' : '#ADB3BE'}
                fillRule="evenodd"
                d="M13.333.914a.75.75 0 0 1 .75.75v.916h1.75a2.42 2.42 0 0 1 2.417 2.417v11.666a2.417 2.417 0 0 1-2.417 2.417H4.167a2.417 2.417 0 0 1-2.417-2.417V4.997A2.417 2.417 0 0 1 4.167 2.58h1.75v-.916a.75.75 0 0 1 1.5 0v.916h5.166v-.916a.75.75 0 0 1 .75-.75M3.25 9.08v7.583c0 .506.41.917.917.917h11.666c.506 0 .917-.41.917-.917V9.08zm.917-5a.917.917 0 0 0-.917.917V7.58h13.5V4.997a.917.917 0 0 0-.917-.917h-1.75v.917a.75.75 0 0 1-1.5 0V4.08H7.417v.917a.75.75 0 0 1-1.5 0V4.08z"
                clipRule="evenodd"
              ></path>
            </svg>
          </div>
        </div>

        {showCalendar && (
          <div ref={calendarRef} className="absolute top-full z-20 mt-1">
            <Calendar
              onChange={(selectedValue) => {
                onChange(selectedValue as Date | null)
                setShowCalendar(false)
              }}
              value={value}
              locale="ko-KR"
              formatDay={(locale, date) => date.getDate().toString()}
              formatShortWeekday={(locale, date) => {
                const days = ['일', '월', '화', '수', '목', '금', '토']
                return days[date.getDay()]
              }}
              className="custom-calendar"
              prev2Label={null}
              next2Label={null}
              tileClassName={({ date, view }) => {
                if (view !== 'month') return ''
                const today = new Date()
                const isToday = date.toDateString() === today.toDateString()
                const isSelected =
                  value && date.toDateString() === value.toDateString()
                const isWeekend = date.getDay() === 0 || date.getDay() === 6

                return cn(
                  'custom-tile',
                  isToday && 'today-tile',
                  isSelected && 'selected-tile',
                  isWeekend && 'weekend-tile'
                )
              }}
            />
          </div>
        )}
      </div>
    )
  }
)
