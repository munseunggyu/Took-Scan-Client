import { StatusMessage } from '@/components'
import { formatWon } from '@tookscan/utils'

export const StatusSection = ({
  label,
  amount,
  amountClass,
  messageColor,
  message,
}: {
  label: string
  amount?: number
  amountClass: string
  messageColor?: 'red' | 'blue'
  message?: React.ReactNode
}) => {
  return (
    <div className="space-y-4">
      <div className="btn1 flex items-center justify-between">
        <span>{label}</span>
        <span>
          <span className={amountClass}>{formatWon(amount, false)}</span> 원
        </span>
      </div>
      {messageColor ? (
        <StatusMessage color={messageColor}>{message}</StatusMessage>
      ) : (
        message
      )}
    </div>
  )
}
