import { Radio } from '@/components'
import { expect } from '@storybook/jest'
import type { Meta, StoryObj } from '@storybook/nextjs'
import { userEvent, within } from '@storybook/testing-library'

const meta: Meta<typeof Radio> = {
  title: 'Components/Radio/Interaction',
  component: Radio,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}

export default meta
type Story = StoryObj<typeof Radio>

export const SelectRadio: Story = {
  name: '라디오 선택 테스트',
  args: {
    label: '테스트 옵션',
    onChange: () => console.log('선택됨'),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = await canvas.getByRole('radio')
    await userEvent.click(input)
    await expect(input).toBeChecked()
  },
}

export const DisabledRadio: Story = {
  name: '비활성 라디오 클릭 방지',
  args: {
    label: '비활성 옵션',
    disabled: true,
    checked: false,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = await canvas.getByRole('radio')
    await expect(input).toBeDisabled()
  },
}
