import { Checkbox } from '@/components'
import type { Meta, StoryObj } from '@storybook/nextjs'

const meta: Meta<typeof Checkbox> = {
  title: 'Components/Checkbox/API',
  component: Checkbox,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
🔘 **Checkbox 컴포넌트 API 문서**

- 이 컴포넌트는 커스텀 체크박스로, \`indeterminate\` 속성을 통해 중간 상태를 표현할 수 있습니다.
- 모든 기본 input[type=checkbox] 속성을 지원합니다.
- 자동 생성된 props 문서를 아래에서 확인하세요.
        `,
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof Checkbox>

export const PropsOverview: Story = {
  name: 'Checkbox API',
  args: {
    checked: true,
  },
}
