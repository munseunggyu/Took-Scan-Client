interface Props {
  label: string
  content?: string | React.ReactNode
  borderTop?: boolean
}
export const InfoFieldItem = ({ label, content, borderTop }: Props) => {
  return (
    <div className="body2 flex min-h-[46px] flex-1 items-center">
      <span
        className={`border-blue-primary/30 text-text-alternative flex h-full min-w-[120px] items-center justify-center border-y bg-[#DBE9FFCC]/80 px-2 ${
          borderTop ? '' : 'border-t-0'
        }`}
      >
        {label}
      </span>
      <span
        className={`border-black-200 flex h-full w-full items-center border-y px-2 ${
          borderTop ? '' : 'border-t-0'
        }`}
      >
        {content}
      </span>
    </div>
  )
}

export type { Props as InfoFieldItemProps }
