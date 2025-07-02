import { ClientHeader } from './ClientHeader'

export const Header = async () => {
  return (
    <div className="z-50">
      {/* <HydrationProvider queryKey={rootAuthKeys.all} queryFn={ssrUserInfo}>
      </HydrationProvider> */}
      <ClientHeader />
    </div>
  )
}
