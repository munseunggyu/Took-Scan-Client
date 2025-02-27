'use server'

export const AuthHeader = async ({
  subTitle,
  title,
}: {
  subTitle: string
  title: React.ReactNode
}) => {
  return (
    <div className="flex w-full flex-col gap-3 text-left">
      <div className="text-blue-primary btn1">{subTitle}</div>
      <div className="text-black-800 title2">{title}</div>
    </div>
  )
}
