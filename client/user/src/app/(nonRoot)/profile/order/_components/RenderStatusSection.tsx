import { StatusMessage } from '@/components'
import { formatWon } from '@tookscan/utils'
import clsx from 'clsx'

export const StatusSection = ({
  label,
  amount,
  amountClass,
  messageColor,
  message,
  isTwoLine,
}: {
  label: string
  amount?: number
  amountClass: string
  messageColor?: 'red' | 'blue'
  message?: React.ReactNode
  isTwoLine?: boolean
}) => {
  return (
    <div className="space-y-3">
      <div className="btn1 flex items-center justify-between">
        <span>{label}</span>
        <span>
          <span className={clsx(amountClass, 'h3')}>
            {formatWon(amount, false)}
          </span>{' '}
          <span className="h2">원</span>
        </span>
      </div>
      {messageColor ? (
        <StatusMessage
          color={messageColor}
          isTwoLine={isTwoLine}
          className={clsx(!isTwoLine && 'items-center')}
        >
          {message}
        </StatusMessage>
      ) : (
        message
      )}
    </div>
  )
}
