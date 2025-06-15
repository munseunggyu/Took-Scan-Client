import { Icon } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import clsx from 'clsx'
import type { ReactNode } from 'react'
import { Controller, useFormContext } from 'react-hook-form'

interface ConsentItemProps {
  name: string
  title: string
  content: ReactNode
  required?: boolean
  onChange?: (checked: boolean) => void
  disabled?: boolean
}

export const ConsentItem = ({
  name,
  title,
  content,
  required = false,
  onChange,
  disabled,
}: ConsentItemProps) => {
  const { openModal, closeModal, setFullScreen } = useModal()
  const { control } = useFormContext()

  const openTermModal = () => {
    setFullScreen(true)
    openModal(
      <div role="dialog" aria-labelledby="modal-title">
        <h3 id="modal-title" className="h3 flex items-center px-5 py-4">
          <span className="relative top-[1.5px] truncate">{title}</span>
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
            <span className="title2">{title}</span>
          </div>
          <div className="body2 flex h-full flex-col gap-4">
            <span className="btn1 mb-[-16px] mt-4">회원가입 약관</span>
            {content}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Controller
          name={name}
          control={control}
          rules={required ? { required: true } : undefined}
          render={({ field }) => (
            <label className="flex flex-1 cursor-pointer items-center space-x-3">
              <button
                type="button"
                onClick={() => {
                  field.onChange(!field.value)
                  onChange?.(!field.value)
                }}
                disabled={disabled}
                className={clsx(
                  'flex h-3 w-3 items-center justify-center transition-colors',
                  {
                    'text-blue-primary': field.value,
                    'text-text-alternative': !field.value,
                  }
                )}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="12"
                  height="12"
                  fill="none"
                  viewBox="0 0 12 12"
                >
                  <path
                    fill="currentColor"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="0.5"
                    d="M9.68 2.683a.45.45 0 0 1 .637.636l-5.5 5.5a.45.45 0 0 1-.568.056l-.068-.056-2.5-2.5-.031-.034a.45.45 0 0 1 .633-.634l.034.032 2.181 2.181z"
                  ></path>
                </svg>
              </button>
              <span className="text-text-normal caption1">
                {required ? <span>[필수]</span> : <span>[선택]</span>} {title}
              </span>
            </label>
          )}
        />
        <button type="button" onClick={openTermModal}>
          <Icon
            id="chevron-right"
            className="text-text-assistive"
            width={16}
            height={16}
          />
        </button>
      </div>
    </div>
  )
}
