'use client'

import { Button, Confirm, Tag } from '@tookscan/components'

// #스캔 완료 모달#@@

// **받아오는 정보**
// bookName={책 이름}
// page={페이지 수}
// recoveryOption={복원옵션(RAW, DISCARD, SPRING 그대로 주면됩니당)}
// time={스캔완료시간}

function getRecoveryLabel(option: 'DISCARD' | 'RAW' | 'SPRING') {
  switch (option) {
    case 'DISCARD':
      return '버려주세요'
    case 'RAW':
      return '낱장으로 받을게요'
    case 'SPRING':
      return '스프링으로 묶어주세요'
    default:
      return option
  }
}

interface ScanCompleteModalProps {
  onClose: () => void
  bookName: string
  page: number
  recoveryOption: 'DISCARD' | 'RAW' | 'SPRING'
  time: string
}

const ScanCompleteModal = ({
  onClose,
  bookName,
  page,
  recoveryOption,
  time,
}: ScanCompleteModalProps) => {
  return (
    <Confirm title="스캔 성공">
      <div className="flex w-full flex-col gap-4 px-4 py-2 text-gray-800">
        <div className="flex flex-col gap-2 text-left text-base">
          <div className="flex items-center gap-2">
            <Tag
              className="flex w-20 min-w-[3rem] flex-shrink-0 items-center justify-center whitespace-nowrap py-1 leading-none"
              size="md"
              variant="secondary"
              type="default"
            >
              책 별명
            </Tag>
            <span>{bookName}</span>
          </div>
          <div className="flex items-center gap-2">
            <Tag
              className="flex w-20 min-w-[3rem] flex-shrink-0 items-center justify-center whitespace-nowrap py-1 leading-none"
              size="md"
              variant="secondary"
              type="default"
            >
              페이지 수
            </Tag>
            <span>{page}</span>
          </div>
          <div className="flex items-center gap-2">
            <Tag
              className="flex w-20 min-w-[3rem] flex-shrink-0 items-center justify-center whitespace-nowrap py-1 leading-none"
              size="md"
              variant="secondary"
              type="default"
            >
              복구옵션
            </Tag>
            <span>{getRecoveryLabel(recoveryOption)}</span>
          </div>
          <div className="flex items-center gap-2">
            <Tag
              className="flex w-20 min-w-[3rem] flex-shrink-0 items-center justify-center whitespace-nowrap py-1 leading-none"
              size="md"
              variant="secondary"
              type="default"
            >
              스캔완료시간
            </Tag>
            <span>{time}</span>
          </div>
        </div>

        <div className="gap-3r flex w-full">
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

export default ScanCompleteModal
