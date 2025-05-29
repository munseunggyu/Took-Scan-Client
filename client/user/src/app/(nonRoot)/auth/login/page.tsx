'use server'

import { Divider } from '@tookscan/components'
import { LoginForm } from './_components/LoginForm'
import SocialLogin from './_components/SocialLogin'

const LoginPage = () => {
  return (
    <div className="w-full">
      <SocialLogin />
      <Divider className="my-8" size="md" />
      <LoginForm isLoginPage={true} />
    </div>
  )
}

export default LoginPage
