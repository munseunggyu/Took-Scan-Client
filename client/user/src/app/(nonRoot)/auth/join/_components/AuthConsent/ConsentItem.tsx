import { FullScreenModal } from '@/app/(nonRoot)/profile/order/_components/FullScreenModal'
import { Icon } from '@tookscan/components'
import clsx from 'clsx'
import { useState, type ReactNode } from 'react'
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
  const { control } = useFormContext()
  const [isOpen, setIsOpen] = useState(false)

  const openTermModal = () => {
    setIsOpen(true)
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
      <FullScreenModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="약관 상세"
      >
        <div className="flex flex-col gap-4 overflow-y-scroll px-4 text-[#504D4D]">
          <h3 id="modal-title" className="h3 flex items-center py-4">
            <span className="btn1">{title}</span>
          </h3>
          <div className="body2 mb-2">{content}</div>
        </div>
      </FullScreenModal>
    </div>
  )
}
