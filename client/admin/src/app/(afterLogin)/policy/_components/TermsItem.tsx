import type { Term } from "@/types"
import { CheckButton, Icon } from "@tookscan/components"
import clsx from "clsx"

interface Props {
  term: Term
  isEditMode: boolean
  handleUpdateTermsData: () => void
}

const TermItem = ({term, isEditMode, handleUpdateTermsData}: Props) => {
  const editModeColor = isEditMode ? {
    border_b: 'border-b-[0.5px] border-b-text-assistive',
    title: 'caption1',
    textColor: term.isVisible ? 'text-black-800': 'text-text-alternative',
    boxBorder: 'border-[0.5px] border-text-assistive rounded-[4px] p-6 '
  } : {
    border_b: 'border-b-[1px] border-b-black-150',
    title: 'btn1',
    textColor: 'text-text-alternative',
    boxBorder: 'border-none'
  }
  return (
    <div className="flex gap-x-12 p-6 ">
      <div className="flex">
        {
          isEditMode && (
            <button className="mr-6 flex">
              <Icon id="git2" width={24} height={24} />
            </button>
          )
        }
        <div className="btn1 text-nowrap text-blue-primary">
          문항 1.
        </div>
      </div>
      <div className="w-full">
        <div className={clsx("space-y-3  w-full",editModeColor.boxBorder)} >
          <input className={
            clsx("bg-transparent w-full outline-none pb-[6px] placeholder:text-text-alternative ", editModeColor.border_b, editModeColor.title, editModeColor.textColor)}
            placeholder="약관 제목을 입력해주세요."
            type="text" value={term.title} disabled={!isEditMode} 
            onChange={() => handleUpdateTermsData()}
            />
          <textarea 
          value={term.content} className={
            clsx("caption2 w-full outline-none pb-[6px] bg-transparent placeholder:text-text-alternative resize-none", editModeColor.textColor)
          } disabled={!isEditMode}
          placeholder="약관 내용을 입력해주세요."
          onChange={() => handleUpdateTermsData()}
          />
        </div>
        {
          isEditMode && (
            <div className="flex gap-x-6 caption2 text-black mt-1 ">
          <div  className="flex items-center">
            <CheckButton
              size="sm"
              isChecked={true}
              onClick={() => {}}
            />
            <span className="">필수항목</span>
          </div>
          <div  className="flex items-center">
            <CheckButton
              size="sm"
              isChecked={true}
              onClick={() => {}}
            />
            <span >약관사용</span>
          </div>
          <button className="flex items-center ml-auto text-error ">
            삭제
            <Icon className="relative top-[-2px] text-error" id="trash"   width={18} height={18} />
          </button>
        </div>
          )
        }
      </div>
    </div>
  )
}

export default TermItem