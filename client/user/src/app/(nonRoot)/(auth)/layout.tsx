'use server'

import { AuthHeader, FormProvider } from '@/app/(nonRoot)/(auth)/_components'
import type { LayoutProps } from '@/types/common'
import { Banner } from '@tookscan/components'

export default async function Layout({ children }: LayoutProps) {
  return (
    <div className="flex w-full flex-col items-center gap-12">
      <Banner type={1} />

      <div className="flex w-full max-w-[32rem] flex-col items-center gap-12 px-4 py-12 lg:px-8">
        <AuthHeader
          subTitle="툭스캔과 함께해요!"
          title=<>
            툭스캔과 함께라면 <br />
            간편해지는 나의 생활
          </>
        />
        <FormProvider>{children}</FormProvider>
      </div>
    </div>
  )
}
