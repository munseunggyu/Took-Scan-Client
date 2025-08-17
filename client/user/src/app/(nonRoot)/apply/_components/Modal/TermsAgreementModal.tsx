import { FullScreenModal } from '@/app/(nonRoot)/profile/order/_components/FullScreenModal'
import {
  applyTerms1,
  applyTerms2,
  applyTerms3,
  applyTerms4,
} from '@/components/Terms'
import { Button, Checkbox, Icon } from '@tookscan/components'
import { useState } from 'react'

const TERMS = [
  {
    id: 'copyright',
    label: '[필수] 스캔 주체 및 저작권 법 준수 여부 안내',
    content: applyTerms1.contents,
    title: applyTerms1.title,
  },
  {
    id: 'illegal',
    label: '[필수] 불법 유포 금지 및 책임소재 동의',
    content: applyTerms2.contents,
    title: applyTerms2.title,
  },
  {
    id: 'restore',
    label: '[필수] 재단 및 복원 유의사항 동의',
    content: applyTerms3.contents,
    title: applyTerms3.title,
  },
  {
    id: 'service',
    label: '[필수] 서비스 제공기간 안내',
    content: applyTerms4.contents,
    title: applyTerms4.title,
  },
]

export function TermsAgreementModal({
  onComplete,
}: {
  onComplete?: () => void
}) {
  const [isOpen, setIsOpen] = useState(false)
  const [checked, setChecked] = useState<{ [key: string]: boolean }>(
    Object.fromEntries(TERMS.map((t) => [t.id, false]))
  )

  const [term, setTerm] = useState<(typeof TERMS)[0] | null>(null)

  const allChecked = TERMS.every((t) => checked[t.id])

  function handleAllCheck() {
    const next = !allChecked
    setChecked(Object.fromEntries(TERMS.map((t) => [t.id, next])))
  }

  function handleCheck(id: string) {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const openTermModal = (term: (typeof TERMS)[0]) => {
    setTerm(term)
    setIsOpen(true)
  }

  return (
    <div>
      <div className="flex w-full flex-col px-6 py-3">
        <div className="flex w-full flex-col items-start">
          <span className="h2 py-3">약관 동의</span>

          <button
            type="button"
            onClick={handleAllCheck}
            className={`w-full rounded-lg p-2 transition-colors duration-200 ${
              allChecked ? 'bg-blue-50' : 'bg-gray-50'
            }`}
          >
            <div className="flex items-center gap-2">
              <div onClick={(e) => e.stopPropagation()}>
                <Checkbox checked={allChecked} onChange={handleAllCheck} />
              </div>
              <span className="h3">전체 동의</span>
            </div>
          </button>
        </div>
        <div className="text-blue-primary pl-2 pt-2">
          {TERMS.map((term) => (
            <div key={term.id} className="flex items-center py-1">
              <Checkbox
                checked={checked[term.id]}
                onChange={() => handleCheck(term.id)}
              />
              <span className="body2 ml-3 flex-1">{term.label}</span>
              <button
                className="ml-2"
                type="button"
                onClick={() => openTermModal(term)}
              >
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
      <FullScreenModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="약관 상세"
      >
        <div className="flex flex-col gap-4 overflow-y-scroll px-4 text-[#504D4D]">
          <h3 id="modal-title" className="h3 flex items-center py-4">
            <span className="btn1">{term?.title}</span>
          </h3>
          <div className="body2 mb-2">{term?.content}</div>
        </div>
      </FullScreenModal>
    </div>
  )
}
