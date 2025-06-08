import { Toast } from '@/components'
import type { Meta, StoryObj } from '@storybook/nextjs'

const meta: Meta<typeof Toast> = {
  title: 'Components/Toast',
  component: Toast,
}

export default meta
type Story = StoryObj<typeof Toast>

const base = {
  id: '1',
  type: 'info',
  message: '정보 메시지입니다.',
}

export const Default: Story = {
  args: {
    toast: { ...base, type: 'default', message: '기본 알림입니다.' },
  },
}

export const Success: Story = {
  args: {
    toast: {
      ...base,
      type: 'success',
      message: '성공적으로 저장되었습니다',
    },
  },
}

export const Error: Story = {
  args: {
    toast: { ...base, type: 'error', message: '오류가 발생했습니다' },
  },
}

export const Info: Story = {
  args: {
    toast: { ...base, type: 'info', message: '정보 안내입니다' },
  },
}
