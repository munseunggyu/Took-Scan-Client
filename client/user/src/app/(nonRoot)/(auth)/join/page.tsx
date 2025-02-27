'use server'

import { JoinForm } from '@/app/(nonRoot)/(auth)/join/_components'

const Page = async () => {
  return (
    <div className="flex w-full max-w-[32rem] flex-col items-center gap-12">
      <JoinForm />
    </div>
  )
}

export default Page
