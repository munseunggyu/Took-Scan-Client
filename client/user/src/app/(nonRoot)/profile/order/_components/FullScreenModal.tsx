'use client'

import type React from 'react'
import { useRef } from 'react'

interface FullScreenModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  children: React.ReactNode
}

export function FullScreenModal({
  isOpen,
  onClose,
  title,
  children,
}: FullScreenModalProps) {
  const modalRef = useRef<HTMLDivElement>(null)

  const handleBackdropClick = (event: React.MouseEvent) => {
    if (event.target === event.currentTarget) {
      onClose()
    }
  }

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 bg-black bg-opacity-50"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        ref={modalRef}
        className="relative flex h-full w-full flex-col overflow-hidden bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 헤더 */}
        <div className="border-b-blue-secondary flex flex-shrink-0 items-center justify-between border-b p-6">
          <h2 id="modal-title" className="h3 text-text-normal">
            {title}
          </h2>
          <button
            onClick={onClose}
            className="rounded-md p-2 transition-colors hover:bg-gray-100"
            aria-label="모달 닫기"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="17"
              height="16"
              fill="none"
              viewBox="0 0 17 16"
            >
              <path
                stroke="#3C3F44"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="m15.088.873-13.588 14M15.5 14.873l-14-14"
              ></path>
            </svg>
          </button>
        </div>

        {/* 컨텐츠 */}
        <div className="flex-1 overflow-y-auto">{children}</div>
      </div>
    </div>
  )
}
