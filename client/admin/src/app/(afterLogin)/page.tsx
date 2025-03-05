'use server'

import { Statics, WorkStatus } from '@/app/(afterLogin)/_components'

const Home = async () => {
  return (
    <div className="flex flex-col gap-4">
      <WorkStatus />
      <Statics />
    </div>
  )
}

export default Home
