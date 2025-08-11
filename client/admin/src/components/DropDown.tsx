import { AdminButton, Icon } from '@tookscan/components'
import clsx from 'clsx'
import React, { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

interface Props {
  children?: React.ReactNode
  options: {
    label: string
    value?: string | number
  }[]
  onChange: (value?: string | number) => void
  className?: string
  value?: string | number
  hasBorder?: boolean
  size?: 'sm' | 'md'
  placeholder?: string
  variant?: 'default' | 'secondary'
  dropdownPosition?: 'left' | 'right'
  readOnly?: boolean
}

export const Dropdown = ({
  options,
  onChange,
  className,
  value,
  hasBorder = true,
  size = 'md',
  placeholder,
  variant = 'default',
  children,
  dropdownPosition = 'left',
  readOnly = false,
}: Props) => {
  const [isOpen, setIsOpen] = useState(false)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setPosition({
      x: rect.left + window.scrollX,
      y: rect.bottom + window.scrollY,
    })
    setIsOpen((prev) => !prev)
  }

  const handleSelect = (value?: string | number) => {
    onChange(value === 'undefined' ? undefined : value)
    setIsOpen(false)
  }
  //   밖영역 클릭 시 닫기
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

  const getSize = () => {
    if (size === 'sm') {
      return 'h-[36px]'
    }
    return 'h-[46px]'
  }

  return (
    <div className="relative inline-block">
      {children ? (
        <button type="button" onClick={handleToggle}>
          {children}
        </button>
      ) : (
        <AdminButton
          type="button"
          variant="secondary"
          color="disabled"
          className={clsx(
            'text-text-alternative body2 min-w-[160px] justify-between px-[18px] py-3',
            hasBorder ? 'border-black-200' : 'border-none',
            getSize(),
            variant === 'secondary'
              ? 'text-text-normal bg-blue-primary/10 border-blue-primary'
              : 'text-text-alternative border-black-200'
          )}
          onClick={readOnly ? undefined : handleToggle}
          size="md"
          iconPosition="right"
          icon={
            <Icon
              id="chevron-right"
              className={clsx(
                'text-text-normal',
                isOpen ? 'rotate-[270deg]' : 'rotate-90'
              )}
              width={20}
              height={20}
            />
          }
        >
          {options.find((option) => option.value === value)?.label ??
            placeholder}
        </AdminButton>
      )}
      {isOpen &&
        createPortal(
          <div
            className={`border-black-200 flex w-[10rem] flex-col rounded-md border bg-white p-2 shadow-md ${className} z-[9999]`}
            style={{
              position: 'absolute',
              top: `${position.y + 4}px`,
              ...(dropdownPosition === 'right'
                ? { right: `80px` }
                : { left: `${position.x}px` }),
            }}
          >
            {options.map((option) => (
              <button
                type="button"
                key={option.value}
                className="hover:bg-blue-primary/10 hover:text-blue-primary block w-full rounded-md px-3 py-2 text-left"
                onClick={() => handleSelect(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>,
          document.body
        )}
    </div>
  )
}
