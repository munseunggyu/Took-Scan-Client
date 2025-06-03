import { CommonSpriteSheet, SpriteSheet } from '@tookscan/components'
import './preview.css'

export const decorators = [
  (Story) => {
    return (
      <>
        {SpriteSheet}
        {CommonSpriteSheet}
        <Story />
      </>
    )
  },
]

/** @type { import('@storybook/nextjs').Preview } */
const preview = {
  decorators,
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
}

export default preview
