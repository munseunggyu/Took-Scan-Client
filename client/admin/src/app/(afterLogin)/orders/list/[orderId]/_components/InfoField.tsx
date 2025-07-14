import type { ReactNode } from 'react'
import { InfoFieldItem } from '.'

export type InfoFieldItemProps = {
  label: string
  content: ReactNode
}

export type InfoFieldRow = InfoFieldItemProps[]

interface Props {
  title: string
  rows: InfoFieldRow[]
  children?: ReactNode
}

export const InfoField = ({ title, rows, children }: Props) => {
  return (
    <div className="space-y-5 py-6">
      <h3 className="h3 flex items-center justify-between">
        {title}
        {children}
      </h3>
      <div className="">
        {rows.map((row, rowIdx) => (
          <div key={rowIdx} className="flex">
            {row.map((item, colIdx) => (
              <InfoFieldItem
                key={colIdx}
                label={item.label}
                content={item.content}
                borderTop={rowIdx === 0}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
