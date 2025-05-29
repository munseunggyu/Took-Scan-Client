'use client'

import type { LayoutProps } from '@/types/common'

const ProfileLayout = ({ children }: LayoutProps) => {
  return (
    <div>
      <main>{children}</main>
    </div>
  )
}

export default ProfileLayout
