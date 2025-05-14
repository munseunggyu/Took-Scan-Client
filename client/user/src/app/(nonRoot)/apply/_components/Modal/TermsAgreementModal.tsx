import { Button, CheckButton, Icon } from '@tookscan/components'
import { useState } from 'react'

const TERMS = [
  {
    id: 'service',
    label: '[필수] 서비스 제공기간 안내',
  },
  {
    id: 'restore',
    label: '[필수] 재단 및 복원 유의사항 동의',
  },
  {
    id: 'copyright',
    label: '[필수] 스캔 주체 및 저작권 법 준수 여부 안내',
  },
  {
    id: 'illegal',
    label: '[필수] 불법 유포 금지 및 책임소재 동의',
  },
]

export function TermsAgreementModal({
  onComplete,
}: {
  onComplete?: () => void
}) {
  const [checked, setChecked] = useState<{ [key: string]: boolean }>(
    Object.fromEntries(TERMS.map((t) => [t.id, false]))
  )

  const allChecked = TERMS.every((t) => checked[t.id])

  function handleAllCheck() {
    const next = !allChecked
    setChecked(Object.fromEntries(TERMS.map((t) => [t.id, next])))
  }

  function handleCheck(id: string) {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div>
      <div className="flex w-full flex-col px-6 py-3">
        <div className="flex w-full flex-col items-start">
          <div className="flex flex-row items-center gap-2 py-3">
            <CheckButton
              isChecked={allChecked}
              onClick={handleAllCheck}
              size="sm"
            />
            <span className="h2">툭스캔 주문 약관 전체 동의</span>
          </div>

          <hr className="h-[1px] w-full bg-gray-300 px-8" />
        </div>
        <div className="text-blue-primary pt-2">
          {TERMS.map((term) => (
            <div key={term.id} className="flex items-center py-1">
              <CheckButton
                isChecked={checked[term.id]}
                onClick={() => handleCheck(term.id)}
                size="sm"
              />
              <span className="body2 ml-3 flex-1">{term.label}</span>
              <button className="ml-2" type="button">
                <Icon id="arrowButton" width={20} height={20} />
              </button>
            </div>
          ))}
        </div>
      </div>
      <Button
        size="md"
        className="w-full rounded-none font-semibold"
        onClick={onComplete}
        disabled={!allChecked}
      >
        주문 완료하기
      </Button>
    </div>
  )
}
