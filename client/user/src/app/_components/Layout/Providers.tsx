import {
  CommonSpriteSheet,
  Drawer,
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
      <Drawer />
      <TabSheet />
      <ToastSheet />
      <PathSheet />
      {children}
    </QueryProvider>
  )
}
