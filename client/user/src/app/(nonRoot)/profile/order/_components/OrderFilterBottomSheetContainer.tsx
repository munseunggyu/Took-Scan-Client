import { Divider, Icon } from '@tookscan/components'
import clsx from 'clsx'

interface Props {
  options: { label: string; value: string }[]
  title: string
  searchValue: string
  onClick: (value: string) => void
}
export const OrderFilterBottomSheetContainer = ({
  options,
  title,
  searchValue,
  onClick,
}: Props) => {
  return (
    <div className="flex w-full flex-col overflow-hidden rounded-t-[20px] bg-white px-4 pb-8 pt-5">
      <div className="h1 mb-5 flex w-full justify-between px-1">
        <span>{title}</span>
        <button onClick={close}>
          <Icon id="close" width={16} height={16} />
        </button>
      </div>
      <ul className="list-none space-y-2 p-0">
        {options.map((option, idx) => (
          <div key={option.value}>
            <li
              className={clsx(
                '',
                option.value === searchValue && 'text-blue-primary'
              )}
            >
              <button
                onClick={() => {
                  onClick(option.value)
                }}
                className="flex w-full justify-between px-1 py-2"
              >
                <span>{option.label}</span>
                {option.value === searchValue && (
                  <Icon id="check" width={16} height={16} />
                )}
              </button>
            </li>
            {idx !== options.length - 1 && <Divider className="my-2" />}
          </div>
        ))}
      </ul>
    </div>
  )
}
