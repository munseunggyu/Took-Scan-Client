import { Icon } from '@tookscan/components'
import clsx from 'clsx'

interface Props {
  children: React.ReactNode
  color: 'blue' | 'red'
  className?: string
  isTwoLine?: boolean
}

export const StatusMessage = ({
  children,
  color,
  className,
  isTwoLine = false,
}: Props) => {
  if (color === 'red') {
    return (
      <div className="bg-error/10 flex gap-2 rounded-[6px] p-2">
        <Icon
          id="infoCircle"
          className={clsx(
            'text-error h-[14px] min-h-[14px] w-[14px] min-w-[14px] opacity-50',
            isTwoLine && 'relative top-0.5'
          )}
        />
        {children}
      </div>
    )
  }
  return (
    <div
      className={clsx('flex gap-2 rounded-[4px] p-2', className)}
      style={{
        background:
          'linear-gradient(90deg, rgba(53, 80, 255, 0.10) 0%, rgba(85, 146, 252, 0.10) 100%)',
      }}
    >
      <Icon
        id="infoCircle"
        className={clsx(
          'h-[14px] min-h-[14px] w-[14px] min-w-[14px] text-[#3550FF] opacity-50',
          isTwoLine && 'relative top-0.5'
        )}
      />
      {children}
    </div>
  )
}
