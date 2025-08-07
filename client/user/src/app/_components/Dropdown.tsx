'use client'

import { Icon } from '@tookscan/components'
import clsx from 'clsx'
import { useEffect, useRef, useState } from 'react'

interface DropdownProps {
  options: Array<{ label: string; value?: string | number }>
  value?: string | number
  onChange: (value?: string | number) => void
  placeholder?: string
  disabled?: boolean
}

export default function Dropdown({
  options,
  value,
  onChange,
  placeholder,
  disabled,
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [dropdownPosition, setDropdownPosition] = useState<'top' | 'bottom'>(
    'bottom'
  )
  const buttonRef = useRef<HTMLButtonElement>(null)

  const handleToggle = () => {
    if (disabled) return

    // 드롭다운 위치 결정
    if (!isOpen && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect()
      const viewportHeight = window.innerHeight
      const dropdownHeight = 200 // 예상 드롭다운 높이

      // 화면 하단에 공간이 부족하면 위쪽에 표시
      if (rect.bottom + dropdownHeight > viewportHeight) {
        setDropdownPosition('top')
      } else {
        setDropdownPosition('bottom')
      }
    }

    setIsOpen((prev) => !prev)
  }

  const handleSelect = (value?: string | number) => {
    onChange(value === 'undefined' ? undefined : value)
    setIsOpen(false)
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isOpen) {
        event.preventDefault()
        event.stopPropagation()
        setIsOpen(false)
      }
    }
    document.addEventListener('click', handleClickOutside)
    return () => {
      document.removeEventListener('click', handleClickOutside)
    }
  }, [isOpen])

  // 드롭다운이 열릴 때 스크롤 방지
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const selectedOption = options.find((option) => option.value === value)

  return (
    <div className="relative inline-block w-full">
      <button
        ref={buttonRef}
        type="button"
        onClick={handleToggle}
        disabled={disabled}
        className={clsx(
          'flex h-[46px] w-full items-center justify-between rounded-md border px-[18px] py-3 text-left',
          {
            'border-black-200 text-text-normal bg-white': !disabled,
            'border-black-200 bg-blue-disable text-black-300 cursor-not-allowed':
              disabled,
          }
        )}
      >
        <span className="body2">{selectedOption?.label || placeholder}</span>
        <Icon
          id="chevron-right"
          className={clsx(
            'text-text-normal transition-transform',
            isOpen ? 'rotate-[270deg]' : 'rotate-90'
          )}
          width={20}
          height={20}
        />
      </button>

      {isOpen && (
        <div
          className={clsx(
            'border-black-200 absolute left-0 right-0 z-50 max-h-48 overflow-y-auto rounded-md border bg-white shadow-md',
            dropdownPosition === 'bottom' ? 'top-full mt-1' : 'bottom-full mb-1'
          )}
        >
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => handleSelect(option.value)}
              className="hover:bg-blue-primary/10 hover:text-blue-primary block w-full px-[18px] py-3 text-left"
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
