import { Icon } from '@tookscan/components'
import clsx from 'clsx'

interface Props {
  options: { label: string; value: string }[]
  title: string
  searchValue: string
  onClick: (value: string) => void
  onClose: () => void
}
export const OrderFilterBottomSheetContainer = ({
  options,
  title,
  searchValue,
  onClick,
  onClose,
}: Props) => {
  return (
    <div className="flex w-full flex-col overflow-hidden rounded-t-[20px] bg-white p-5">
      <div className="h1 mb-5 flex w-full justify-between px-1">
        <span>{title}</span>
        <button onClick={onClose}>
          <Icon id="close" width={16} height={16} />
        </button>
      </div>
      <ul className="list-none space-y-2 p-0">
        {options.map((option) => (
          <div key={option.value}>
            <li
              className={clsx(
                '',
                option.value === searchValue &&
                  'bg-blue-secondary text-blue-primary'
              )}
            >
              <button
                onClick={() => {
                  onClick(option.value)
                }}
                className="flex h-[46px] w-full items-center justify-center rounded-lg"
              >
                <span
                  className={
                    option.value === searchValue ? 'font-semibold' : ''
                  }
                >
                  {option.label}
                </span>
              </button>
            </li>
          </div>
        ))}
      </ul>
    </div>
  )
}
