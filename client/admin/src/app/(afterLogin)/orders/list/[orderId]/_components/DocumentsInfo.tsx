'use client'

import type { RealDocument } from '@/api/orders'
import { Icon } from '@tookscan/components'
import { formatWon, RESTORE_OPTIONS } from '@tookscan/utils'
import clsx from 'clsx'

interface DocumentsInfoProps {
  documents?: RealDocument[]
}

export const DocumentsInfo = ({ documents }: DocumentsInfoProps) => {
  const columnStyle =
    'border-blue-primary/30 border flex justify-center items-center [&>div]:w-full [&>div]:h-full '
  return (
    <div className="py-6">
      <h3 className="h3 pb-5">3. 주문서 상품 정보</h3>
      <div className="text-text-alternative flex h-[64px] bg-[#DBE9FFCC]/80">
        <div className={clsx(columnStyle, 'w-[50px]')}>번호</div>
        <div className={clsx(columnStyle, 'w-[100px] flex-1')}>책 이름</div>
        <div className={clsx(columnStyle, 'w-[100px] flex-1 flex-col')}>
          <div className="border-blue-primary/30 flex items-center justify-center border-b">
            페이지
          </div>
          <div className="flex w-full bg-[#DBE9FF80]/50">
            <div className="border-blue-primary/30 flex flex-1 items-center justify-center border-r">
              페이지 수
            </div>
            <div className="flex flex-1 items-center justify-center"> 금액</div>
          </div>
        </div>
        <div className={clsx(columnStyle, 'w-[100px] flex-1 flex-col')}>
          <div className="border-blue-primary/30 flex items-center justify-center border-b">
            복원 옵션
          </div>
          <div className="flex w-full bg-[#DBE9FF80]/50">
            <div className="border-blue-primary/30 flex flex-1 items-center justify-center border-r">
              항목
            </div>
            <div className="flex flex-1 items-center justify-center"> 금액</div>
          </div>
        </div>
        <div className={clsx(columnStyle, 'w-[100px] flex-1 flex-col')}>
          <div className="border-blue-primary/30 flex items-center justify-center border-b">
            OCR 글자 인식
          </div>
          <div className="flex w-full bg-[#DBE9FF80]/50">
            <div className="border-blue-primary/30 flex flex-1 items-center justify-center border-r">
              사용 여부
            </div>
            <div className="flex flex-1 items-center justify-center"> 금액</div>
          </div>
        </div>
        <div className={clsx(columnStyle, 'w-[100px]')}>합계</div>
      </div>
      <div className="flex flex-col">
        {documents?.map((document, idx) => (
          <div key={document.id} className="flex">
            <div className="w-[50px] border-b border-r p-3 text-center">
              {idx + 1}
            </div>
            <div className="flex-1 border-b py-3 text-center">
              {document.name}
            </div>
            <div className="flex flex-1 text-center">
              <div className="flex-1 border border-r p-3">
                {formatWon(document.page_count, false)}
              </div>
              <div className="flex-1 border border-r p-3">
                {formatWon(document.page_price, false)}
              </div>
            </div>
            <div className="flex flex-1 text-center">
              <div className="flex-1 border border-r p-3">
                {
                  RESTORE_OPTIONS.find(
                    (option) => option.type === document.recovery_option
                  )?.label
                }
              </div>
              <div className="flex-1 border border-r p-3">
                {formatWon(document.recovery_option_price, false)}
              </div>
            </div>
            <div className="flex flex-1 text-center">
              <div className="flex-1 border border-r p-3">
                {document.is_orc_enabled ? 'O' : 'X'}
              </div>
              <div className="flex-1 border border-r p-3">
                {formatWon(document.ocr_price, false)}
              </div>
            </div>
            <div className="w-[100px] border-b p-3 text-center">
              {formatWon(document.total_price, false)}
            </div>
          </div>
        ))}
      </div>
      <p className="caption1 mt-2 flex items-center gap-1 text-[#909090]">
        <Icon id="infoCircle" className="text-black-400 h-[14px] w-[14px]" />{' '}
        주문자가 작성한 예상 금액이며, 업체 도착 후 최종 확정 금액으로 업데이트
        필요합니다.
      </p>
    </div>
  )
}
