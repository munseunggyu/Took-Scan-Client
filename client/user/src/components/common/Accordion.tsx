'use client'

import { useState, useRef, useEffect, type ReactNode } from 'react'
import { Icon } from '@tookscan/components'

interface AccordionItemProps {
  question: string
  children: ReactNode
}

export const AccordionItem = ({ question, children }: AccordionItemProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const contentRef = useRef<HTMLDivElement>(null)
  const [contentHeight, setContentHeight] = useState(0)

  useEffect(() => {
    if (contentRef.current) {
      setContentHeight(isOpen ? contentRef.current.scrollHeight : 0)
    }
  }, [isOpen])

  return (
    <div className="bg-black-50 body2 text-text-normal overflow-hidden rounded-lg">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex w-full items-center justify-between p-3 text-left transition-colors duration-200 ${
          isOpen ? 'bg-[#DBE9FF]' : 'bg-black-50'
        }`}
      >
        <span className="">{question}</span>
        <Icon id="arrowDown" className="text-text-normal h-6 w-6" />
      </button>
      <div
        style={{ height: contentHeight }}
        className="transition-height overflow-hidden duration-300 ease-in-out"
      >
        <div
          ref={contentRef}
          className="text-text-alternative whitespace-pre-line p-2"
        >
          {children}
        </div>
      </div>
    </div>
  )
}
