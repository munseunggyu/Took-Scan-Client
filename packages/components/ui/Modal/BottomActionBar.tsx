'use client'
import clsx from 'clsx'
import { PropsWithChildren, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

export const BottomActionBar = ({ children }: PropsWithChildren) => {
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  return isMounted
    ? createPortal(
        <div
          className={clsx(
            'fixed bottom-0 left-0 right-0 bottom-0 w-full  rounded-t-2xl bg-white',
            'px-4 pb-8 pt-5',
            'shadow-[0_-4px_24px_rgba(0,0,0,0.2)]'
          )}
        >
          {children}
        </div>,
        document.body
      )
    : null
}
