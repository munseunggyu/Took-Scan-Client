interface DashBoxProps {
  title: string
  date?: string
  children?: React.ReactNode
}

export const DashBox = ({ title, date, children }: DashBoxProps) => {
  return (
    <div className="flex w-full flex-col rounded-xl bg-white">
      <div className="flex flex-row justify-between rounded-t-xl bg-blue-shadow px-6 py-2 h3">
        {title}
        {date}
      </div>

      <div className="flex p-6">{children}</div>
    </div>
  )
}
