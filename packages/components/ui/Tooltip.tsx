'use client'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

interface TooltipProps {
  children: React.ReactNode
  isVisible: boolean
  setIsVisible: (isVisible: boolean) => void
  tooltipBtn: React.ReactNode
  isClickable?: boolean
}

export const Tooltip = ({
  children,
  isVisible,
  setIsVisible,
  tooltipBtn,
  isClickable = false,
}: TooltipProps) => {
  const [tooltip, setTooltip] = useState({
    x: 0,
    y: 0,
  })
  const tooltipRef = useRef(null)
  const handleMouseEnter = (
    e: React.MouseEvent<HTMLDivElement | HTMLButtonElement, MouseEvent>
  ) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setIsVisible(true)
    setTooltip({
      x: rect.left + window.scrollX,
      y: rect.bottom + window.scrollY,
    })
  }

  const handleMouseLeave = () => {
    setIsVisible(false)
    setTooltip({ ...tooltip })
  }
  useEffect(() => {
    if (isClickable && !isVisible) handleMouseLeave()
  }, [isVisible])

  return (
    <div
      onMouseOver={(e) => {
        if (isClickable) return
        handleMouseEnter(e)
      }}
      onMouseLeave={() => {
        if (isClickable) return
        handleMouseLeave()
      }}
    >
      <button
        onClick={(e) => {
          if (!isClickable) return
          handleMouseEnter(e)
        }}
      >
        {tooltipBtn}
      </button>
      {isVisible &&
        createPortal(
          <div
            ref={tooltipRef}
            className="border-text-disable absolute right-2 flex min-w-[296px] max-w-[350px] flex-col rounded-2xl border bg-white"
            style={{
              position: 'absolute',
              top: `${tooltip.y}px`,
              left: `${tooltip.x}px`,
              zIndex: 10,
            }}
          >
            {children}
          </div>,
          document.body
        )}
    </div>
  )
}
