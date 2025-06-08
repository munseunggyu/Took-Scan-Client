import { Toast } from '@/components'
import type { Meta, StoryObj } from '@storybook/nextjs'

const meta: Meta<typeof Toast> = {
  title: 'Components/Toast/API',
  component: Toast,
  parameters: {
    docs: {
      description: {
        component:
          '📢 Toast 컴포넌트는 알림 메시지를 보여주는 UI 요소입니다. `type`, `message` 값에 따라 다른 UI를 가집니다.',
      },
    },
  },
  argTypes: {
    toast: {
      control: 'object',
      description: 'Toast 객체',
      table: {
        type: {
          summary: `{ id: string, type: 'default' | 'success' | 'error' | 'info', message: string }`,
        },
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof Toast>

const defaultToast = {
  id: 'toast-id',
  type: 'default' as const,
  message: '기본 알림입니다.',
}

export const APIExample: Story = {
  args: {
    toast: defaultToast,
  },
}
