'use server'

import { Divider } from '@tookscan/components'
import { LoginForm } from './_components/LoginForm'
import SocialLogin from './_components/SocialLogin'

const LoginPage = () => {
  return (
    <div className="w-full">
      <SocialLogin />
      <Divider className="mt-8" size="md" />
      <LoginForm />
    </div>
  )
}

export default LoginPage
