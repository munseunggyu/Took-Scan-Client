'use server'

import { Banner } from '@tookscan/components'
import { AuthHeader } from '../_components'
import { LoginForm } from './_components/LoginForm'

const LoginPage = () => {
  return (
    <div className="flex w-full flex-col items-center gap-12 bg-blue-secondary">
      <Banner type={1} />

      <div className="flex w-full max-w-[32rem] flex-col items-center gap-12 px-4 py-12 lg:px-8">
        <AuthHeader
          subTitle="툭스캔과 함께해요!"
          title=<>
            툭스캔과 함께라면 <br />
            간편해지는 나의 생활
          </>
        />
        <div className="flex w-full rounded-lg bg-white px-4 py-6 lg:px-8">
          <LoginForm />
        </div>
      </div>
    </div>
  )
}

export default LoginPage
