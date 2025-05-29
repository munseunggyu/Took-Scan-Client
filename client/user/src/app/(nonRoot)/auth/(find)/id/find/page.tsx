'use client'

import { useSearchParams } from 'next/navigation'
import { FindIdSection, FoundIdSection } from './_components'

const FindIdPage = () => {
  const params = useSearchParams()
  const idStep = params.get('step')
  return (
    <div>
      {(!idStep || idStep === 'findId') && <FindIdSection />}
      {idStep === 'foundId' && <FoundIdSection />}
    </div>
  )
}

export default FindIdPage
