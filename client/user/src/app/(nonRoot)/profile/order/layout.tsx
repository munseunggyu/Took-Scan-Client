'use client'

import type { ReactNode } from 'react'

interface OrderLayoutProps {
  children: ReactNode
  modal: ReactNode
}

export default function OrderLayout({ children, modal }: OrderLayoutProps) {
  return (
    <>
      <div className="flex w-full">{children}</div>
      {modal}
    </>
  )
}
