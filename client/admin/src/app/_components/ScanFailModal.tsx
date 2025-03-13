'use client'

import { Button, Confirm, Tag } from '@tookscan/components'

// 스캔 실패 모달@@@@
// 스캔결과 -> 스캔 실패 -> 클릭 시 보이는 모달

// 받아오는 정보
// errorMessage={오류메시지}
// time={오류발생시간}

interface ScanFailModalProps {
  onClose: () => void
  errorMessage: string
  time: string
}

const ScanFailModal = ({ onClose, errorMessage, time }: ScanFailModalProps) => {
  return (
    <Confirm title="스캔 실패">
      <div className="flex w-full flex-col gap-4 px-4 py-2 text-gray-800">
        <div className="flex flex-col gap-2 text-left text-base">
          <div className="flex items-center gap-2">
            <Tag
              className="flex w-20 min-w-[3rem] flex-shrink-0 items-center justify-center whitespace-nowrap bg-red-100 py-1 leading-none text-error"
              size="md"
            >
              실패사유
            </Tag>
            <span>{errorMessage}</span>
          </div>

          <div className="flex items-center gap-2">
            <Tag
              className="flex w-20 min-w-[3rem] flex-shrink-0 items-center justify-center whitespace-nowrap bg-red-100 py-1 leading-none text-error"
              size="md"
            >
              오류시간
            </Tag>
            <span>{time}</span>
          </div>
        </div>

        <div className="flex w-full">
          <Button
            className="flex-1"
            variant="primary"
            size="lg"
            onClick={onClose}
          >
            확인
          </Button>
        </div>
      </div>
    </Confirm>
  )
}

export default ScanFailModal
