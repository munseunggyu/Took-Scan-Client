'use client'

import { useEffect, useRef, useState } from 'react'

interface TapBarProps {
  tabs: string[]
  onChange: (index: number) => void
  selectedIndex: number
}

export const TapBar = ({ tabs, onChange, selectedIndex }: TapBarProps) => {
  const tabRefs = useRef<HTMLButtonElement[]>([])
  const [underlineWidth, setUnderlineWidth] = useState(0)
  const [underlineLeft, setUnderlineLeft] = useState(0)

  useEffect(() => {
    if (tabRefs.current[selectedIndex]) {
      const tab = tabRefs.current[selectedIndex]
      setUnderlineWidth(tab.offsetWidth)
      setUnderlineLeft(tab.offsetLeft)
    }
  }, [selectedIndex])

  return (
    <div className="mx-auto mb-6 flex flex-col gap-1">
      <div className="relative flex w-fit rounded-lg bg-white px-4 py-2">
        {tabs.map((tab, index) => (
          <button
            key={index}
            ref={(el) => {
              if (el) tabRefs.current[index] = el
            }}
            className={`relative flex px-6 py-3 text-lg font-semibold transition ${
              selectedIndex === index ? 'text-blue-primary' : 'text-black-300'
            }`}
            onClick={() => onChange(index)}
          >
            {tab}
          </button>
        ))}

        <div
          className="absolute bottom-0 h-1 bg-blue-primary transition-all duration-300 ease-in-out"
          style={{
            width: `${underlineWidth}px`,
            left: `${underlineLeft}px`,
          }}
        />
      </div>
    </div>
  )
}
