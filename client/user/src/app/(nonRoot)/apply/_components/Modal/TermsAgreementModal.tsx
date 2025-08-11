import {
  applyTerms1,
  applyTerms2,
  applyTerms3,
  applyTerms4,
} from '@/components/Terms'
import { Button, Checkbox, Icon } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import { useBottomSheet } from '@tookscan/hooks/useBottomSheet'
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
  const [checked, setChecked] = useState<{ [key: string]: boolean }>(
    Object.fromEntries(TERMS.map((t) => [t.id, false]))
  )
  const { openModal, closeModal, setFullScreen } = useModal()
  const { open: openSheet, close: closeSheet } = useBottomSheet()

  const allChecked = TERMS.every((t) => checked[t.id])

  function handleAllCheck() {
    const next = !allChecked
    setChecked(Object.fromEntries(TERMS.map((t) => [t.id, next])))
  }

  function handleCheck(id: string) {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const openTermModal = (term: (typeof TERMS)[0]) => {
    // 현재 바텀시트를 닫고 약관 상세 모달 열기
    closeSheet()
    setTimeout(() => {
      setFullScreen(true)
      openModal(
        <div role="dialog" aria-labelledby="modal-title" className="z-[100001]">
          <div className="flex h-[calc(100vh)] flex-col gap-4 overflow-y-scroll px-4 text-[#504D4D]">
            <h3 id="modal-title" className="h3 flex items-center py-4">
              <span className="relative top-[1.5px] truncate">약관 상세</span>
              <button
                type="button"
                className="ml-auto"
                onClick={() => {
                  closeModal()
                  setFullScreen(false)
                  // 약관 상세 모달을 닫은 후 원래 바텀시트를 다시 열기
                  setTimeout(() => {
                    openSheet(<TermsAgreementModal onComplete={onComplete} />)
                  }, 100)
                }}
              >
                <Icon
                  id="close"
                  className="text-text-normal"
                  width={20}
                  height={20}
                />
              </button>
            </h3>
            <div className="flex flex-col gap-2">
              <span className="btn1">{term.title}</span>
            </div>
            <div className="body2 flex h-full flex-col gap-4">
              {term.content}
            </div>
          </div>
        </div>
      )
    }, 100)
  }

  return (
    <div>
      <div className="flex w-full flex-col px-6 py-3">
        <div className="flex w-full flex-col items-start">
          <div className="flex flex-row items-center gap-2 py-3">
            <Checkbox checked={allChecked} onChange={handleAllCheck} />
            <span className="h2">툭스캔 주문 약관 전체 동의</span>
          </div>

          <hr className="h-[1px] w-full bg-gray-300 px-8" />
        </div>
        <div className="text-blue-primary pt-2">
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
    </div>
  )
}
