'use client'

import type { ReactNode } from 'react'

interface OrderLayoutProps {
  children: ReactNode
  modal: ReactNode
}

export default function OrderLayout({ children, modal }: OrderLayoutProps) {
  return (
    <>
      <div>{children}</div>
      {modal}
    </>
  )
}
