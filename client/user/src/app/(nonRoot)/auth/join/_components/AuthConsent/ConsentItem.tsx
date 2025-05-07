import { CheckButton, Icon } from '@tookscan/components'
import { useIsMobile, useModal } from '@tookscan/hooks'
import type { Term } from '@tookscan/types'

interface ConsentItemProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  term: Term
  isChecked?: boolean
}

export const ConsentItem = ({ term, isChecked, ...rest }: ConsentItemProps) => {
  const { openModal, closeModal, setFullScreen } = useModal()

  const { isLargeScreen } = useIsMobile()

  const buttonSize = isLargeScreen ? 'lg' : 'sm'

  const openTermModal = () => {
    setFullScreen(true)
    openModal(
      <div role="dialog" aria-labelledby="modal-title">
        <h3 id="modal-title" className="h3 flex items-center px-5 py-4">
          <span className="relative top-[1.5px] truncate">{term.title}</span>
          <button type="button" className="ml-auto" onClick={closeModal}>
            <Icon
              id="close"
              className="text-text-normal"
              width={20}
              height={20}
            />
          </button>
        </h3>

        <div className="my-8 flex h-[calc(100vh-118px)] flex-col gap-4 overflow-y-scroll px-4 text-[#504D4D]">
          <div className="flex flex-col gap-2">
            <span className="text-blue-primary btn1 font-semibold">
              툭스캔 이용약관
            </span>
            <span className="title2">{term.title}</span>
          </div>
          <div className="body2 flex h-full flex-col gap-4">
            <span className="btn1 mb-[-16px] mt-4">회원가입 약관</span>
            {term.content}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div key={term.id} className="flex items-center py-1">
      <CheckButton size={buttonSize} isChecked={isChecked} {...rest} />
      <button
        type="button"
        className="caption1 flex h-full w-full flex-row items-center"
        onClick={openTermModal}
      >
        <span className="text-black-600 ml-1.5 w-full text-left">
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
