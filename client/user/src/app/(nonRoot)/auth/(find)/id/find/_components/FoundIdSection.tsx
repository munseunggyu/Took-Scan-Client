'use client'

import { LoginForm } from '@/app/(nonRoot)/auth/login/_components/LoginForm'
import { Divider } from '@tookscan/components'
import { FoundUserInfo } from '.'

export const FoundIdSection = () => {
  return (
    <div>
      <FoundUserInfo />
      <Divider className="mt-8" size="md" />
      <LoginForm />
    </div>
  )
}
