import type { AgreementState } from '@/app/(nonRoot)/auth/join/_context/JoinContext'
import { useJoinContext } from '@/app/(nonRoot)/auth/join/_context/JoinContext'
import { Button, CheckButton, Confirm } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import type { Term } from '@tookscan/types'

interface ConsentItemProps {
  term: Term
  isChecked?: boolean
  onClick?: () => void
}

export const ConsentItem = ({ term, isChecked, onClick }: ConsentItemProps) => {
  const { openModal, closeModal } = useModal()
  const { agreement, setAgreement } = useJoinContext()

  return (
    <div key={term.id} className="flex items-center">
      <CheckButton
        size="lg"
        isChecked={isChecked ?? (agreement[term.id]?.checked || false)}
        onClick={() => {
          if (onClick) {
            // 커스텀 onClick이 제공되면 사용 (개인정보 처리방침 같은 특수 로직)
            onClick()
          } else {
            // 기본적으로 동작하는 체크 박스 토글 기능
            setAgreement(
              (prev: AgreementState): AgreementState => ({
                ...prev,
                [String(term.id)]: {
                  ...(prev[String(term.id)] || {
                    required: false,
                    checked: false,
                  }),
                  checked: !prev[String(term.id)]?.checked,
                },
              }),
            )
          }
        }}
      />
      <button
        className="flex h-full w-full flex-row items-center"
        onClick={() =>
          openModal(
            <Confirm title={term.title}>
              <div className="flex h-full max-h-96 flex-col gap-2 overflow-y-auto">
                {term.content}
              </div>
              <Button
                className="flex w-full"
                variant="primary"
                size="md"
                onClick={closeModal}
              >
                닫기
              </Button>
            </Confirm>,
          )
        }
      >
        <span className="ml-1.5 w-full text-left text-black-600">
          {term.is_required ? '[필수]' : '[선택]'} {term.title}
        </span>
        <span className="text-gray-600">&gt;</span>
      </button>
    </div>
  )
}
