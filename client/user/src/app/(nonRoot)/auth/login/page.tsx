'use client'

import { useDevice } from '@/components/common/DeviceProvider'
import { Divider } from '@tookscan/components'
import { LoginForm } from './_components/LoginForm'
import SocialLogin from './_components/SocialLogin'

const LoginPage = () => {
  const { isMobile } = useDevice()

  return (
    <div className="w-full px-6 pb-8 lg:px-10 lg:pb-[60px]">
      {isMobile ? (
        <>
          <SocialLogin />
          <Divider className="bg-blue-secondary mx-[-24px] my-8" size="md" />
          <LoginForm isLoginPage={true} />
        </>
      ) : (
        <>
          <LoginForm isLoginPage={true} />
          <Divider className="my-8" />
          <SocialLogin />
        </>
      )}
    </div>
  )
}

export default LoginPage
