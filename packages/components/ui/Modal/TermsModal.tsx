'use client'

import type React from 'react'
import { useRef } from 'react'
import { Button } from '../Button'

interface Props {
  isOpen: boolean
  onClose: () => void
  title: string
  subtitle: string
  content: React.ReactNode
}

export function TermsModal({
  isOpen,
  onClose,
  title,
  subtitle,
  content,
}: Props) {
  const modalRef = useRef<HTMLDivElement>(null)

  const handleBackdropClick = (event: React.MouseEvent) => {
    if (event.target === event.currentTarget) {
      onClose()
    }
  }

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 bg-black bg-opacity-50 lg:mt-0 lg:flex lg:items-center lg:justify-center"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      style={{
        marginTop: '0',
      }}
    >
      <div
        ref={modalRef}
        className="relative flex h-full w-full flex-col overflow-hidden bg-white shadow-xl lg:max-h-[680px] lg:max-w-[343px] lg:rounded-lg"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 헤더 */}
        <div className="border-b-blue-secondary flex flex-shrink-0 items-center justify-between border-b p-6 lg:justify-center lg:px-4 lg:pb-4 lg:pt-5">
          <h2 id="modal-title" className="h2 text-text-normal lg:text-[16px]">
            {title}
          </h2>
          <button
            onClick={onClose}
            className="rounded-md p-2 transition-colors hover:bg-gray-100 lg:hidden"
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
        <div className="relative flex-1 overflow-y-auto">
          <div className="flex flex-col gap-4 px-4 pb-20 text-[#504D4D]">
            <h3 id="modal-title" className="h3 flex items-center py-4">
              <span className="btn1">{subtitle}</span>
            </h3>
            <div className="body2 mb-2">{content}</div>
          </div>
        </div>

        {/* 하단 버튼 (데스크탑) */}
        <div className="absolute bottom-0 hidden w-full rounded-b-lg bg-white p-4 lg:block">
          <Button onClick={onClose} className="h-[46px] w-full !text-[14px]">
            닫기
          </Button>
        </div>
      </div>
    </div>
  )
}
