'use client'

import { useSearchParams } from 'next/navigation'
import {
  FindPassword,
  FoundedLoginPassword,
  FoundPassword,
} from './_components'

const FindPwPage = () => {
  const params = useSearchParams()
  const passwordStep = params.get('step')
  return (
    <div className="flex w-full flex-1 flex-col gap-8">
      {(!passwordStep || passwordStep === 'findPassword') && <FindPassword />}
      {passwordStep === 'foundPassword' && <FoundPassword />}
      {passwordStep === 'foundedLoginPassword' && <FoundedLoginPassword />}
    </div>
  )
}

export default FindPwPage
