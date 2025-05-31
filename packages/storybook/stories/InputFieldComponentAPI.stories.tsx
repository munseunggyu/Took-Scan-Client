'use client'

import { InputField } from '@/components'
import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Documentation/InputField/Component API',
  component: InputField,
  parameters: {
    layout: 'centered',
    docs: {
      source: {
        type: 'dynamic',
        excludeDecorators: true,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    id: {
      description: '입력 필드의 고유 ID',
      type: { name: 'string', required: true },
      table: {
        type: { summary: 'string' },
        category: 'Required',
      },
      control: 'text',
    },
    label: {
      description: '입력 필드의 라벨',
      type: { name: 'string' },
      table: {
        type: { summary: 'string' },
        category: 'Content',
      },
      control: 'text',
    },
    labelDescription: {
      description: '라벨 아래에 표시되는 부가 설명',
      type: { name: 'string' },
      table: {
        type: { summary: 'string' },
        category: 'Content',
      },
      control: 'text',
    },
    type: {
      description: '입력 필드의 타입',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'text' },
        category: 'Behavior',
      },
      options: ['text', 'email', 'password', 'number', 'tel', 'url', 'date'],
      control: { type: 'select' },
    },
    placeholder: {
      description: '입력 필드의 플레이스홀더',
      type: { name: 'string' },
      table: {
        type: { summary: 'string' },
        category: 'Content',
      },
      control: 'text',
    },
    defaultValue: {
      description: '입력 필드의 기본값',
      type: { name: 'string' },
      table: {
        type: { summary: 'string' },
        category: 'Content',
      },
      control: 'text',
    },
    error: {
      description: '에러 상태 여부',
      type: { name: 'boolean' },
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
        category: 'State',
      },
      control: 'boolean',
    },
    errorMessage: {
      description: '에러 메시지',
      type: { name: 'string' },
      table: {
        type: { summary: 'string' },
        category: 'State',
      },
      control: 'text',
    },
    success: {
      description: '성공 상태 여부',
      type: { name: 'boolean' },
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
        category: 'State',
      },
      control: 'boolean',
    },
    successMessage: {
      description: '성공 메시지',
      type: { name: 'string' },
      table: {
        type: { summary: 'string' },
        category: 'State',
      },
      control: 'text',
    },
    helperText: {
      description: '도움말 텍스트',
      type: { name: 'string' },
      table: {
        type: { summary: 'string' },
        category: 'Content',
      },
      control: 'text',
    },
    suffix: {
      description: '입력 필드 오른쪽에 표시되는 요소',
      type: { name: 'other', value: 'ReactNode' },
      table: {
        type: { summary: 'ReactNode' },
        category: 'Content',
      },
    },
    suffixColor: {
      description: 'Suffix 요소의 색상 (Design Token 기반)',
      type: { name: 'string' },
      table: {
        type: { summary: "string | 'auto'" },
        defaultValue: { summary: 'auto' },
        category: 'Styling',
      },
      options: [
        'auto',
        'text-blue-600',
        'text-green-600',
        'text-red-600',
        'text-purple-600',
        'text-amber-500',
      ],
      control: { type: 'select' },
    },
    disabled: {
      description: '비활성화 여부',
      type: { name: 'boolean' },
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
        category: 'State',
      },
      control: 'boolean',
    },
    readOnly: {
      description: '읽기 전용 여부',
      type: { name: 'boolean' },
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
        category: 'State',
      },
      control: 'boolean',
    },
    required: {
      description: '필수 입력 여부',
      type: { name: 'boolean' },
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
        category: 'Validation',
      },
      control: 'boolean',
    },
    className: {
      description: '추가 CSS 클래스',
      type: { name: 'string' },
      table: {
        type: { summary: 'string' },
        category: 'Styling',
      },
      control: 'text',
    },
    onFocus: {
      description: '포커스 이벤트 핸들러',
      type: { name: 'function' },
      table: {
        type: { summary: '(event: FocusEvent) => void' },
        category: 'Events',
      },
    },
    onBlur: {
      description: '블러 ���벤트 핸들러',
      type: { name: 'function' },
      table: {
        type: { summary: '(event: FocusEvent) => void' },
        category: 'Events',
      },
    },
    onChange: {
      description: '값 변경 이벤트 핸들러',
      type: { name: 'function' },
      table: {
        type: { summary: '(event: ChangeEvent) => void' },
        category: 'Events',
      },
    },
  },
} satisfies Meta<typeof InputField>

export default meta
type Story = StoryObj<typeof meta>

// 자동 문서화를 위한 기본 스토리
export const Default: Story = {
  args: {
    id: 'example-input',
    label: '이메일 주소',
    labelDescription: '로그인에 사용할 이메일을 입력하세요',
    placeholder: '이메일을 입력하세요',
    helperText: '유효한 이메일 주소를 입력해주세요',
    type: 'email',
    required: true,
  },
}

export const ErrorState: Story = {
  args: {
    id: 'error-input',
    label: '비밀번호',
    type: 'password',
    error: true,
    errorMessage: '비밀번호는 8자 이상이어야 합니다',
    helperText: '8자 이상의 비밀번호를 입력하세요',
    required: true,
  },
}

export const SuccessState: Story = {
  args: {
    id: 'success-input',
    label: '사용자명',
    defaultValue: 'user123',
    success: true,
    successMessage: '사용 가능한 사용자명입니다',
    helperText: '3자 이상 입력해주세요',
  },
}

export const CustomSuffixColor: Story = {
  args: {
    id: 'custom-color-input',
    label: '이메일',
    placeholder: 'username',
    suffix: <span className="text-xs">@company.com</span>,
    suffixColor: 'text-blue-600',
    helperText: '사용자명만 입력하세요',
  },
}
