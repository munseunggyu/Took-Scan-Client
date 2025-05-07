'use server'

import LoginForm from '@/app/(beforeLogin)/auth/login/_components/LoginForm'
import { Icon } from '@tookscan/components'

const page = async () => {
  return (
    <div className="flex h-screen w-full items-center justify-center">
      <div className="m-4 flex w-full max-w-lg flex-col items-center gap-8 rounded-3xl bg-white p-4 lg:p-12">
        <Icon
          id="blueLogo"
          className="text-blue-primary"
          width={150}
          height={66}
        />
        <div className="border-blue-primary text-blue-primary w-full max-w-[25rem] border-b-2 py-4 text-center text-lg font-semibold">
          관리자 로그인
        </div>
        <LoginForm />
      </div>
    </div>
  )
}

export default page
