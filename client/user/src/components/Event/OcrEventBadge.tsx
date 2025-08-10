import clsx from 'clsx'

// 26년 01.01에 제거
export const OcrEventBadge = ({ className }: { className?: string }) => {
  const isEvent = new Date('2026-01-01') > new Date()
  if (!isEvent) return null

  return (
    <div
      className={clsx(
        'flex items-center gap-[6px] rounded-[100px] bg-[rgba(123,0,255,0.10)] p-1',
        className
      )}
    >
      <div className="bg-other rounded-[100px] px-2 py-[2px]">
        <p className="text-xs font-semibold text-white">EVENT</p>
      </div>
      <p className="btn1 text-other">제휴 대학 OCR 무료! ~25.10.31 까지</p>
    </div>
  )
}
