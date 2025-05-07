interface DashBoxProps {
  title: string
  date?: string
  children?: React.ReactNode
}

export const DashBox = ({ title, date, children }: DashBoxProps) => {
  return (
    <div className="flex w-full flex-col rounded-xl bg-white">
      <div className="bg-blue-shadow h3 flex flex-row justify-between rounded-t-xl px-6 py-2">
        {title}
        {date}
      </div>

      <div className="flex p-6">{children}</div>
    </div>
  )
}
