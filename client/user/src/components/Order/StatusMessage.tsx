import { Icon } from '@tookscan/components'

export const StatusMessage = ({
  children,
  color,
}: {
  children: React.ReactNode
  color: string
}) => {
  if (color === 'red') {
    return (
      <div className="bg-error/10 flex gap-2 rounded-[4px] p-2">
        <Icon
          id="infoCircle"
          width={16}
          height={16}
          className="text-error opacity-50"
        />
        {children}
      </div>
    )
  }
  return (
    <div
      className="flex gap-2 rounded-[4px] p-2"
      style={{
        background:
          'linear-gradient(90deg, rgba(53, 80, 255, 0.10) 0%, rgba(85, 146, 252, 0.10) 100%)',
      }}
    >
      <Icon
        id="infoCircle"
        width={16}
        height={16}
        className="text-[#3550FF] opacity-50"
      />
      {children}
    </div>
  )
}
