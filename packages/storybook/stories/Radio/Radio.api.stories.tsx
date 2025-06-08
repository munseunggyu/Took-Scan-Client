import { Radio } from '@/components'
import type { Meta, StoryObj } from '@storybook/nextjs'

const meta: Meta<typeof Radio> = {
  title: 'Components/Radio/API',
  component: Radio,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
🔘 **Radio 컴포넌트 API 문서**

- 커스텀 라디오 버튼 컴포넌트입니다.
- \`label\`을 통해 텍스트 라벨을 추가할 수 있습니다.
- \`checked\`, \`disabled\`, \`onChange\` 등 기본 HTML input 속성을 그대로 지원합니다.
- 호버, 포커스, 클릭 등 다양한 상태를 CSS로 표현합니다.
        `,
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof Radio>

export const PropsOverview: Story = {
  name: 'Radio API',
  args: {
    label: 'API 옵션',
    checked: true,
  },
}
