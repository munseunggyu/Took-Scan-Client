import { type PropsWithChildren } from 'react'
import { ExitPreventionModal } from './_components/Modal/ExitPreventionModal'

export default function ApplyLayout({ children }: PropsWithChildren) {
  return (
    <>
      {children}
      <ExitPreventionModal />
    </>
  )
}
