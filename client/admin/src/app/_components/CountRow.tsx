import type { Document } from '@/types/api'
import { Icon } from '@tookscan/components'
import { formatWon } from '@tookscan/utils'
import React, { useRef, useState } from 'react'
import { createPortal } from 'react-dom'
interface Props {
  total_count: number
  documents: Document[]
}

const CountRow = ({ total_count, documents }: Props) => {
  const [tooltip, setTooltip] = useState({
    visible: false,
    x: 0,
    y: 0,
  })
  const tooltipRef = useRef(null)

  const handleMouseEnter = (
    e: React.MouseEvent<HTMLDivElement, MouseEvent>,
  ) => {
    if (total_count === 0) return
    const rect = e.currentTarget.getBoundingClientRect()
    setTooltip({
      visible: true,
      x: rect.left + window.scrollX,
      y: rect.bottom + window.scrollY,
    })
  }

  const handleMouseLeave = () => {
    setTooltip({ ...tooltip, visible: false })
  }

  return (
    <div
      className="relative flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-blue-primary bg-blue-secondary text-blue-primary"
      onMouseOver={(e) => {
        handleMouseEnter(e)
      }}
      onMouseLeave={() => {
        handleMouseLeave()
      }}
    >
      {total_count}
      {tooltip.visible &&
        createPortal(
          <div
            ref={tooltipRef}
            className="absolute right-2 flex min-w-[296px] max-w-[350px] flex-col rounded-2xl border border-text-disable bg-white px-2 py-4"
            style={{
              position: 'absolute',
              top: `${tooltip.y}px`,
              left: `${tooltip.x}px`,
              zIndex: 10,
            }}
          >
            <div className="flex w-full items-center gap-1 border-b border-text-disable py-[10px]">
              <Icon id="info-circle" width={26} height={26} />{' '}
              <span>총{total_count}권</span>
            </div>

            <div className="mt-1 space-y-1">
              {documents.map((document, idx) => (
                <div
                  key={document.name}
                  className="px-4 py-2 text-text-alternative"
                >
                  {idx + 1}. {document.name} / {document.page_count} Page /{' '}
                  {document.recovery_option} / {formatWon(document.price)}
                </div>
              ))}
            </div>
          </div>,
          document.body,
        )}
    </div>
  )
}

export default CountRow
