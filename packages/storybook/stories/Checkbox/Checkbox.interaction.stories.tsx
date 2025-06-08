import { Checkbox } from '@/components'
import { expect } from '@storybook/jest'
import type { Meta, StoryObj } from '@storybook/nextjs'
import { userEvent, within } from '@storybook/testing-library'

const meta: Meta<typeof Checkbox> = {
  title: 'Components/Checkbox/Interaction',
  component: Checkbox,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Checkbox>

export const ToggleCheck: Story = {
  name: '체크 토글 테스트',
  args: {
    onChange: () => console.log('체크 상태 변경'),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = await canvas.getByRole('checkbox')

    await userEvent.click(input)
    await expect(input).toBeChecked()
  },
}

export const IndeterminateClick: Story = {
  name: 'indeterminate 클릭 테스트',
  args: {
    indeterminate: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = await canvas.getByRole('checkbox')

    expect(input).not.toBeChecked() // 초기 상태: unchecked

    await userEvent.click(input)

    await expect(input).toBeChecked()
  },
}

export const DisabledClick: Story = {
  name: '비활성 클릭 방지 테스트',
  args: {
    checked: true,
    disabled: true,
    onChange: () => console.log('실행되지 않아야 함'),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = await canvas.getByRole('checkbox')
    await expect(input).toBeDisabled()
  },
}
