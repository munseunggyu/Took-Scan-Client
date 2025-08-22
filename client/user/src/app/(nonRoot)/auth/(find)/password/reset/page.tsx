'use client'

import { useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { FindPassword, FoundPassword } from './_components'

const FindPwPage = () => {
  const params = useSearchParams()
  const passwordStep = params.get('step')
  const [serialId, setSerialId] = useState('')
  const [oldPassword, setOldPassword] = useState('')
  return (
    <div className="flex w-full flex-1 flex-col gap-8 px-6 lg:px-[40px]">
      {(!passwordStep || passwordStep === 'findPassword') && (
        <FindPassword
          setSerialId={setSerialId}
          setOldPassword={setOldPassword}
        />
      )}
      {passwordStep === 'foundPassword' && (
        <FoundPassword serialId={serialId} oldPassword={oldPassword} />
      )}
    </div>
  )
}

export default FindPwPage
