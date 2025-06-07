import { rootAuthKeys, userInfo } from '@tookscan/api'
import { HydrationProvider } from '@tookscan/components'
import { ClientHeader } from './ClientHeader'

export const Header = async () => {
  return (
    <div className="z-50">
      <HydrationProvider queryKey={rootAuthKeys.all} queryFn={userInfo}>
        <ClientHeader />
      </HydrationProvider>
    </div>
  )
}
