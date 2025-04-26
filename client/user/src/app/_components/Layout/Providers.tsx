import {
  CommonSpriteSheet,
  ModalSheet,
  PathSheet,
  QueryProvider,
  SpriteSheet,
  TabSheet,
  ToastSheet,
} from '@tookscan/components'

export const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <QueryProvider>
      {SpriteSheet}
      {CommonSpriteSheet}
      <ModalSheet />
      <TabSheet />
      <ToastSheet />
      <PathSheet />
      {children}
    </QueryProvider>
  )
}
