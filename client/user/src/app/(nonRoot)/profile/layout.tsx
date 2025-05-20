'use client'

import type { LayoutProps } from '@/types/common'

const ProfileLayout = ({ children }: LayoutProps) => {
  return (
    <div>
      <main className="flex flex-col">{children}</main>
    </div>
  )
}

export default ProfileLayout
