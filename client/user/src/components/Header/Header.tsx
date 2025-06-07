import type { AccountType } from '@tookscan/api'
import { ClientHeader } from './ClientHeader'

export type AuthResult = {
  isLogin: boolean
  username: string
  accountType: AccountType
}

export const Header = async () => {
  return (
    <div className="z-50">
      {/* <HydrationProvider queryKey={rootAuthKeys.all} queryFn={userInfo}> */}
      <ClientHeader />
      {/* </HydrationProvider> */}
    </div>
  )
}
