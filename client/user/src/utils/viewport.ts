import { colors } from '@tookscan/config'
import type { Viewport } from 'next'

export function generateViewport(): Viewport {
  return {
    width: 'device-width',
    initialScale: 1,
    themeColor: colors.blue.secondary,
  }
}
