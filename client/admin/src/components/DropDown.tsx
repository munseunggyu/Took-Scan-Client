import React, { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

interface DropDownProps {
  children: React.ReactNode
  options: {
    label: string
    value?: string | number
  }[]
  onChange: (value?: string | number) => void
  className?: string
}

const DropDown = ({
  children,
  options,
  onChange,
  className,
}: DropDownProps) => {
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

  useEffect(() => {}, [])

  return (
    <div className="relative inline-block">
      <button onClick={handleToggle}>{children}</button>
      {isOpen &&
        createPortal(
          <div
            className={`flex w-[8rem] flex-col rounded-md bg-white shadow-md ${className}`}
            style={{
              position: 'absolute',
              top: `${position.y}px`,
              left: `${position.x}px`,
              zIndex: 50,
            }}
          >
            {options.map((option) => (
              <button
                key={option.value}
                className="block w-full px-4 py-2 text-left hover:bg-gray-100"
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

export default DropDown
