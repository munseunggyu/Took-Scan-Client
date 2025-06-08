import { Button } from '@/components'
import type { Meta, StoryObj } from '@storybook/nextjs'

const meta: Meta<typeof Button> = {
  title: 'Components/Button/API',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
🔘 **Button 컴포넌트 API 문서**

- 이 문서는 \`ButtonProps\` 타입 기반으로 자동 생성된 문서입니다.
- Storybook v9의 Autodocs 기능을 통해 props 테이블과 기본 예제를 확인할 수 있습니다.
        `,
      },
    },
  },
}

export default meta

type Story = StoryObj<typeof Button>

export const Overview: Story = {
  name: 'Button API',
  args: {
    children: '버튼',
  },
  parameters: {
    docs: {
      description: {
        story: '기본적인 버튼 컴포넌트 사용 예시입니다.',
      },
    },
  },
}
