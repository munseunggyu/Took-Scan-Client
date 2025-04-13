import type { Term } from '@/types'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { CheckButton, Icon } from '@tookscan/components'
import clsx from 'clsx'
import type { Dispatch, SetStateAction } from 'react'
import { useUpdateTerms } from '../_hooks'

interface Props {
  term: Term
  isEditMode: boolean
  termsData: Term[] | null
  setTermsData: Dispatch<SetStateAction<Term[] | null>>
  index: number
}

const TermItem = ({
  term,
  isEditMode,
  termsData,
  setTermsData,
  index,
}: Props) => {
  const { id, is_visible, is_required, title, content } = term

  const { handleUpdateTermsData, handleDisabledTerm, handleDeleteTerm } =
    useUpdateTerms({
      termsData,
      setTermsData,
    })

  const editModeColor = isEditMode
    ? {
        border_b: 'border-b-[0.5px] border-b-text-assistive',
        title: 'caption1',
        textColor: is_visible ? 'text-black-800' : 'text-text-alternative',
        boxBorder: 'border-[0.5px] border-text-assistive rounded-[4px] p-6 ',
      }
    : {
        border_b: 'border-b-[1px] border-b-black-150',
        title: 'btn1',
        textColor: 'text-text-alternative',
        boxBorder: 'border-none',
      }
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: term.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <div className="flex gap-x-12 p-6" ref={setNodeRef} style={style}>
      <div className="flex">
        {isEditMode && (
          <button className="mr-6 flex" {...listeners} {...attributes}>
            <Icon id="git2" width={24} height={24} />
          </button>
        )}
        <div className="text-nowrap text-blue-primary btn1">
          문항 {index + 1}.
        </div>
      </div>
      <div className="w-full">
        <div className={clsx('w-full space-y-3', editModeColor.boxBorder)}>
          <input
            className={clsx(
              'w-full bg-transparent pb-[6px] outline-none placeholder:text-text-alternative',
              editModeColor.border_b,
              editModeColor.title,
              editModeColor.textColor,
            )}
            placeholder="약관 제목을 입력해주세요."
            type="text"
            value={title}
            disabled={!isEditMode}
            name="title"
            onChange={(e) =>
              handleUpdateTermsData({
                id: id,
                value: e.target.value,
                name: e.target.name,
              })
            }
          />
          <textarea
            value={content}
            className={clsx(
              'w-full resize-none bg-transparent pb-[6px] outline-none caption2 placeholder:text-text-alternative',
              editModeColor.textColor,
            )}
            disabled={!isEditMode}
            placeholder="약관 내용을 입력해주세요."
            name="content"
            onChange={(e) =>
              handleUpdateTermsData({
                id: id,
                value: e.target.value,
                name: e.target.name,
              })
            }
          />
        </div>
        {isEditMode && (
          <div className="mt-1 flex gap-x-6 text-black caption2">
            <div className="flex items-center">
              <CheckButton
                size="sm"
                isChecked={is_required}
                onClick={() => {
                  handleUpdateTermsData({
                    id: id,
                    name: 'is_required',
                    value: !is_required,
                  })
                }}
              />
              <span>필수항목</span>
            </div>
            <div className="flex items-center">
              <CheckButton
                size="sm"
                isChecked={is_visible}
                onClick={() => {
                  handleDisabledTerm({
                    id,
                    is_visible,
                  })
                }}
              />
              <span>약관사용</span>
            </div>
            <button
              className="ml-auto flex items-center text-error"
              onClick={() => handleDeleteTerm(id)}
            >
              삭제
              <Icon
                className="relative top-[-2px] text-error"
                id="trash"
                width={18}
                height={18}
              />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default TermItem
