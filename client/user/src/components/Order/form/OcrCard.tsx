'use client'

import { ToggleButton } from '@tookscan/components'
import { formatWon } from '@tookscan/utils'
import clsx from 'clsx'

interface Props {
  isOcrEnabled: boolean
  setIsOcrEnabled: (value: boolean) => void
  price?: number
}

export const OcrCard = ({ isOcrEnabled, setIsOcrEnabled, price }: Props) => {
  return (
    <div
      className={clsx(
        'flex h-[136px] flex-col justify-between rounded-[10px] border p-4 lg:h-[166px] lg:p-5',
        isOcrEnabled
          ? 'border-blue-primary bg-blue-secondary'
          : 'border-black-200 bg-white'
      )}
    >
      <div className="flex items-center justify-between">
        <div>
          <strong className="text-blue-primary h2">글자 인식 기능</strong>
          <p className="flex items-center gap-0.5">
            <span className="h1 relative top-[0.5px]">OCR 사용</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="26"
              height="26"
              viewBox="0 0 26 26"
              fill="none"
            >
              <path
                opacity="0.3"
                fillRule="evenodd"
                clipRule="evenodd"
                d="M15.6947 19.5L13.8653 22.8113C13.5759 23.335 12.9168 23.5249 12.3931 23.2357C12.2405 23.1513 12.1105 23.0313 12.0141 22.886L9.76921 19.5H5.41797C3.62305 19.5 2.16797 18.045 2.16797 16.25V6.5C2.16797 4.70508 3.62305 3.25 5.41797 3.25H20.5846C22.3796 3.25 23.8346 4.70508 23.8346 6.5V16.25C23.8346 18.045 22.3796 19.5 20.5846 19.5H15.6947Z"
                fill="#AD46FF"
              />
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M6.5013 7.57812H16.2513C16.8496 7.57812 17.3346 8.06315 17.3346 8.66146C17.3346 9.25976 16.8496 9.74479 16.2513 9.74479H6.5013C5.903 9.74479 5.41797 9.25976 5.41797 8.66146C5.41797 8.06315 5.903 7.57812 6.5013 7.57812ZM6.5013 11.9115H11.918C12.5163 11.9115 13.0013 12.3965 13.0013 12.9948C13.0013 13.5931 12.5163 14.0781 11.918 14.0781H6.5013C5.903 14.0781 5.41797 13.5931 5.41797 12.9948C5.41797 12.3965 5.903 11.9115 6.5013 11.9115Z"
                fill="#AD46FF"
              />
            </svg>
          </p>
        </div>
        <span className="h2 text-blue-primary">{formatWon(price)}</span>
      </div>
      <div className="flex items-center justify-between">
        <p className="text-text-alternative body2">
          <span>1p당 최저가 5원</span> <br />
          <span className="font-bold">원하는 내용을 Ctrl+F로 검색</span>
        </p>
        <ToggleButton
          checked={isOcrEnabled}
          onChange={() => {
            setIsOcrEnabled(!isOcrEnabled)
          }}
        />
      </div>
    </div>
  )
}
