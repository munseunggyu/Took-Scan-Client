import { RestoreIcon } from '@/app/(nonRoot)/apply/_components/Step/RestoreIcon'
import { formatWon } from '@tookscan/utils'
import clsx from 'clsx'

interface RestoreProps {
  title: string
  price: number
  type: 'DISCARD' | 'RAW' | 'SPRING'
  isClicked: boolean
  onClick: () => void
}

const Restore = ({ title, price, type, isClicked, onClick }: RestoreProps) => {
  return (
    <button
      type="button"
      className={clsx(
        'mx-auto flex h-[124px] w-full flex-1 flex-col justify-between gap-4 overflow-hidden rounded-xl border p-3 transition-colors',

        'py-4',
        isClicked ? 'border-blue-light bg-blue-secondary' : 'border-black-300'
      )}
      onClick={onClick}
    >
      <div
        className={clsx(
          'text-start',
          isClicked ? 'text-blue-primary' : 'text-black-400'
        )}
      >
        <h3 className="btn2">{title}</h3>
        <p className="caption2">+{formatWon(price)}</p>
      </div>
      <div className="ml-auto">
        <RestoreIcon type={type} isClicked={isClicked} />
      </div>
    </button>
  )
}

export default Restore
