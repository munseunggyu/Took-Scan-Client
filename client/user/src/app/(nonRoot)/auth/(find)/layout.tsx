import { TypeToggle } from '@/app/(nonRoot)/auth/(find)/_components/TypeToggle'
import type { LayoutProps } from '@/types'
import { Banner } from '@tookscan/components'
import { AuthHeader } from '../_components'
const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="bg-blue-secondary flex w-full flex-col items-center gap-12">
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
          <div className="flex w-full flex-col items-center gap-8 py-12">
            <TypeToggle />
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Layout
