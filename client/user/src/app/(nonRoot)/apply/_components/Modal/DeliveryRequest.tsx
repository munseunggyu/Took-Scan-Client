import { Icon } from '@tookscan/components'
import { useState } from 'react'

export const REQUEST_OPTIONS = [
  '선택안함',
  '문 앞에 놓아주세요',
  '배송 전 연락해주세요',
  '경비실에 맡겨주세요',
  '직접 입력',
]

export function DeliveryRequestModal({
  onSelect,
  onClose,
  initialValue,
}: {
  onSelect: (value: string) => void
  onClose: () => void
  initialValue?: string
}) {
  const [selected, setSelected] = useState(initialValue || '')

  function handleSelect(option: string) {
    setSelected(option)
    onSelect(option)
    onClose()
  }

  return (
    <div className="relative w-full p-5">
      {/* 상단 타이틀 및 닫기 버튼 */}
      <div className="mb-5 flex items-center justify-between">
        <span className="h1">배송 요청 사항</span>
        <button onClick={onClose} className="p-1">
          <Icon id="close" width={24} height={24} />
        </button>
      </div>
      <div className="flex flex-col">
        {REQUEST_OPTIONS.map((option, idx) => (
          <div key={option}>
            <button
              className={`body2 flex w-full items-center justify-between rounded py-3 text-left transition-colors ${
                selected === option ? 'text-blue-primary' : 'text-black'
              }`}
              onClick={() => handleSelect(option)}
              type="button"
            >
              {option}
              {selected === option && (
                <Icon
                  id="check"
                  width={20}
                  height={20}
                  className="text-blue-primary ml-2"
                />
              )}
            </button>
            {idx < REQUEST_OPTIONS.length - 1 && (
              <div className="h-px w-full bg-gray-200" />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
