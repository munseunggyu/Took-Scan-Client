import sharedConfig from '@shared/tailwind/tailwind.config'
import type { Config } from 'tailwindcss'

const config: Config = {
  ...sharedConfig,
  content: [
    ...((sharedConfig.content as string[]) ?? []),
    './src/**/*.{js,ts,jsx,tsx}',
    '../../packages/components/app/**/*.{js,ts,jsx,tsx}',
  ],
}

export default config
