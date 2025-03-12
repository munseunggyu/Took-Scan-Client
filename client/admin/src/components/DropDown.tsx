import React, { useState } from 'react'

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

  return (
    <div className="relatie">
      <button onClick={() => setIsOpen((prev) => !prev)}>{children}</button>
      {isOpen && (
        <div
          className={`absolute left-0 top-full z-50 mt-2 w-[8rem] rounded-md bg-white shadow-md ${className}`}
        >
          {options.map((option) => (
            <button
              key={option.value}
              className="block w-full px-4 py-2 hover:bg-gray-100"
              onClick={() => {
                onChange(
                  option.value === 'undefined' ? undefined : option.value
                )
                setIsOpen(false)
              }}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default DropDown
