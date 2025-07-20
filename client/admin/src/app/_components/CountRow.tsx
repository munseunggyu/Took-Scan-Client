import React from 'react'

interface Props {
  total_count: number
}

const CountRow = ({ total_count }: Props) => {
  return (
    <div className="border-blue-primary bg-blue-secondary text-blue-primary relative flex h-6 w-6 items-center justify-center rounded-full border">
      {total_count}
    </div>
  )
}

export default CountRow
