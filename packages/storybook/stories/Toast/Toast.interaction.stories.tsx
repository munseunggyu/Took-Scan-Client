import type { Meta, StoryObj } from '@storybook/nextjs'

import { Toast } from '@/components'
import { expect } from '@storybook/jest'
import { waitFor, within } from '@storybook/testing-library'

const meta: Meta<typeof Toast> = {
  title: 'Components/Toast/Interaction',
  component: Toast,
}

export default meta
type Story = StoryObj<typeof Toast>

const toastData = {
  id: 'test-id',
  type: 'success' as const,
  message: '저장 성공!',
}

export const AppearsAfterMount: Story = {
  args: {
    toast: toastData,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    // 컴포넌트 마운트 후 애니메이션이 적용되었는지 확인 (translate-y-0)
    await waitFor(() => {
      const toast = canvas.getByText('저장 성공!')
      expect(toast.parentElement).toHaveClass('translate-y-0')
    })
  },
}
