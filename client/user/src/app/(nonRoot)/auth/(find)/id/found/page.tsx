'use client'

import { useDevice } from '@/components/common/DeviceProvider'
import { Divider } from '@tookscan/components'
import { LoginForm } from '../../../login/_components/LoginForm'
import { FoundUserInfo } from './_components/FoundUserInfo'

export default function FoundIdPage() {
  const { isMobile } = useDevice()
  return (
    <div className="px-6 lg:px-[40px] lg:pb-[60px]">
      <FoundUserInfo />
      <Divider
        className="mx-[-24px] my-8 lg:mx-0"
        size={isMobile ? 'md' : 'sm'}
      />
      <LoginForm />
    </div>
  )
}
