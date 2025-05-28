import clsx from 'clsx'

interface Props {
  className?: string
  size?: 'sm' | 'md'
}
export const Divider = ({ className, size = 'sm' }: Props) => {
  const sizeMap = {
    sm: 'bg-black-100 h-[1px] w-full',
    md: 'h-[20px] bg-[#eee]',
  }

  return <div className={clsx(sizeMap[size], className)}></div>
}
