import { colors } from '@tookscan/config'
import type { Viewport } from 'next'

export function generateViewport(): Viewport {
  return {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
    themeColor: colors.blue.secondary,
    viewportFit: 'cover',
  }
}
