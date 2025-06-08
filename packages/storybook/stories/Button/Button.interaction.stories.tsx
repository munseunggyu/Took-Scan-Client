import { Button } from '@/components'
import { expect } from '@storybook/jest'
import type { Meta, StoryObj } from '@storybook/nextjs'
import { userEvent, within } from '@storybook/testing-library'

const meta: Meta<typeof Button> = {
  title: 'Components/Button/Interaction',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          '🧪 버튼의 상호작용 테스트 예시입니다. `play()`를 통해 클릭 이벤트를 시뮬레이션하고 검증할 수 있습니다.',
      },
    },
  },
}

export default meta

type Story = StoryObj<typeof Button>

export const ClickEvent: Story = {
  name: '버튼 클릭 테스트',
  args: {
    children: '클릭하세요',
    onClick: () => console.log('버튼 클릭됨'),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const button = await canvas.getByRole('button', { name: '클릭하세요' })

    // 클릭 시뮬레이션
    await userEvent.click(button)

    // 클릭 후 상태 검증 (필요 시)
    await expect(button).toBeEnabled()
  },
}

export const DisabledClick: Story = {
  name: '비활성 버튼 클릭 테스트',
  args: {
    children: '클릭 안됨',
    disabled: true,
    onClick: () => console.log('이벤트 발생하지 않아야 함'),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const button = await canvas.getByRole('button', { name: '클릭 안됨' })

    // 비활성 버튼은 비활성 상태여야 함
    await expect(button).toBeDisabled()
  },
}
