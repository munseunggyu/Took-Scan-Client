import { ClientHeader } from './ClientHeader'

export const Header = () => {
  return (
    <div className="z-50">
      {/* <HydrationProvider queryKey={rootAuthKeys.all} queryFn={ssrUserInfo}>
      </HydrationProvider> */}
      <ClientHeader />
    </div>
  )
}
