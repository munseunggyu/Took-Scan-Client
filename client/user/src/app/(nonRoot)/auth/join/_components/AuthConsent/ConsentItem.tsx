import type { AgreementState } from '@/app/(nonRoot)/auth/join/_context/JoinContext'
import { useJoinContext } from '@/app/(nonRoot)/auth/join/_context/JoinContext'
import { CheckButton, Icon } from '@tookscan/components'
import { useIsMobile, useModal } from '@tookscan/hooks'
import type { Term } from '@tookscan/types'

interface ConsentItemProps {
  term: Term
  isChecked?: boolean
  onClick?: () => void
}

export const ConsentItem = ({ term, isChecked, onClick }: ConsentItemProps) => {
  const { openModal, closeModal, setFullScreen } = useModal()
  const { agreement, setAgreement } = useJoinContext()

  const { isLargeScreen } = useIsMobile()

  const buttonSize = isLargeScreen ? 'lg' : 'sm'

  const openTermModal = () => {
    setFullScreen(true)
    openModal(
          <div
          role="dialog"
          aria-labelledby="modal-title"
          // className="mb-16px"
        >
          <h3 id="modal-title" className="h3 px-5 py-4 flex items-center ">
            <span className="truncate relative top-[1.5px]"
            
            >
            {term.title}
            </span>
            <button
            className='ml-auto'
            onClick={closeModal}>
            <Icon id="close" className=" text-text-normal " width={20} height={20}
            
            />
            </button>
          </h3>
          
          <div className="flex flex-col gap-4 px-4 h-[calc(100vh-118px)] my-8 overflow-y-scroll text-[#504D4D]" >
            <div className="flex flex-col gap-2">
              <span className="text-blue-primary btn1 font-semibold">
                툭스캔 이용약관
              </span>
            <span className="title2">
              {term.title}
            </span>

            </div>
            <div className="flex h-full  flex-col gap-4 body2 ">
            <span className='btn1
            mb-[-16px] mt-4
            '>
              회원가입 약관
            </span>
            {term.content}
          </div>

          </div>
        </div>
    )
  }

  return (
    <div key={term.id} className="flex items-center py-1">
      <CheckButton
        size={buttonSize}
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
              })
            )
          }
        }}
      />
      <button
        className="flex h-full w-full flex-row items-center caption1"
        onClick={openTermModal}
      >
        <span className="ml-1.5 w-full text-left text-black-600">
          {term.is_required ? '[필수]' : '[선택]'} {term.title}
        </span>
        <Icon
          id="angle-right"
          className="text-text-alternative"
          width={16}
          height={16}
        />
      </button>
    </div>
  )
}
