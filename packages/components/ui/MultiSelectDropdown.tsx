'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '../utils/cn'
import { Checkbox } from './Checkbox'

interface Option {
  value: string
  label: string
}

interface MultiSelectDropdownProps {
  options: Option[]
  selectedValues: string[]
  onChange: (values: string[]) => void
  placeholder: string
  className?: string
}

export function MultiSelectDropdown({
  options,
  selectedValues,
  onChange,
  placeholder,
  className,
}: MultiSelectDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const handleCheckboxChange = (value: string) => {
    const newValues = selectedValues.includes(value)
      ? selectedValues.filter((v) => v !== value)
      : [...selectedValues, value]
    onChange(newValues)
  }

  const handleClearAll = () => {
    onChange([])
  }

  const getDisplayText = () => {
    if (selectedValues.length === 0) return placeholder

    const selectedLabels = selectedValues.map((value) => {
      const option = options.find((opt) => opt.value === value)
      return option?.label || value
    })

    return `${placeholder}: ${selectedLabels.join(', ')}`
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'placeholder-text-assistive body2 flex w-full appearance-none items-center justify-between rounded-md border bg-white px-4 py-[14px] outline-none transition-all duration-200 md:rounded-lg md:px-[18px] md:py-3',
          'focus:border-blue-primary focus:text-text-normal focus:caret-blue-primary focus:bg-blue-50',
          className
        )}
      >
        {selectedValues.length > 0 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              handleClearAll()
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              fill="none"
              viewBox="0 0 20 20"
            >
              <g fill="#3C3F44" clipPath="url(#clip0_12385_74077)">
                <path d="M11.97 6.967a.75.75 0 1 1 1.061 1.06l-1.97 1.97 1.97 1.97.052.056a.75.75 0 0 1-1.056 1.056l-.056-.052-1.97-1.97-1.97 1.97a.75.75 0 1 1-1.06-1.06l1.97-1.97-1.97-1.97-.052-.056a.75.75 0 0 1 1.056-1.056l.056.052 1.97 1.97z"></path>
                <path
                  fillRule="evenodd"
                  d="M10.001.914a9.084 9.084 0 1 1 0 18.168A9.084 9.084 0 0 1 10 .914m0 1.5a7.583 7.583 0 1 0 0 15.167 7.583 7.583 0 0 0 0-15.167"
                  clipRule="evenodd"
                ></path>
              </g>
              <defs>
                <clipPath id="clip0_12385_74077">
                  <path fill="#fff" d="M0 0h20v20H0z"></path>
                </clipPath>
              </defs>
            </svg>
          </button>
        )}
        <span
          className={`${selectedValues.length > 0 ? 'text-gray-900' : 'text-gray-500'} truncate px-1`}
        >
          {getDisplayText()}
        </span>
        <div className="flex flex-shrink-0 items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className={`transition-transform ${!isOpen ? 'rotate-180' : ''}`}
            width="20"
            height="20"
            fill="none"
            viewBox="0 0 20 20"
          >
            <path
              fill="#3C3F44"
              d="M14.47 6.97a.75.75 0 0 1 1.06 1.06l-5 5a.75.75 0 0 1-1.004.052l-.056-.052-5-5-.052-.056a.75.75 0 0 1 1.056-1.056l.056.052L10 11.44z"
            ></path>
          </svg>
        </div>
      </button>

      {isOpen && (
        <div className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md border border-gray-300 bg-white shadow-lg">
          <div className="p-2">
            {options.map((option) => (
              <label
                key={option.value}
                className="flex cursor-pointer items-center rounded p-2 hover:bg-gray-50"
              >
                <Checkbox
                  checked={selectedValues.includes(option.value)}
                  onChange={() => handleCheckboxChange(option.value)}
                />
                <span className="ml-3 text-sm text-gray-900">
                  {option.label}
                </span>
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
