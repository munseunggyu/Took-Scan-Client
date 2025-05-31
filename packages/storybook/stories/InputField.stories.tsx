import { InputField } from '@/components'
import type { Meta, StoryObj } from '@storybook/react'
import { fn } from '@storybook/test'

const meta = {
  title: 'Components/InputField',
  component: InputField,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div
        style={{
          padding: '2rem',
          maxWidth: '500px',
          backgroundColor: '#f9fafb',
        }}
      >
        <Story />
      </div>
    ),
  ],
  argTypes: {
    label: {
      control: 'text',
      description: '입력 필드의 메인 라벨',
    },
    labelDescription: {
      control: 'text',
      description: '라벨 하단에 표시되는 안내 문구',
    },
    placeholder: {
      control: 'text',
      description: '입력 필드의 플레이스홀더 텍스트',
    },
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'number', 'tel', 'url', 'date'],
      description: '입력 필드의 타입',
    },
    error: {
      control: 'boolean',
      description: '에러 상태 표시',
    },
    success: {
      control: 'boolean',
      description: '성공 상태 표시',
    },
    disabled: {
      control: 'boolean',
      description: '비활성화 상태',
    },
    readOnly: {
      control: 'boolean',
      description: '읽기 전용 상태',
    },
    required: {
      control: 'boolean',
      description: '필수 입력 필드 표시',
    },
    errorMessage: {
      control: 'text',
      description: '에러 상태일 때 표시되는 메시지',
    },
    successMessage: {
      control: 'text',
      description: '성공 상태일 때 표시되는 메시지',
    },
    helperText: {
      control: 'text',
      description: '기본 상태에서 표시되는 도움말 텍스트',
    },
    suffixColor: {
      control: 'select',
      options: [
        'auto',
        'text-blue-600',
        'text-green-600',
        'text-red-600',
        'text-purple-600',
        'text-amber-500',
      ],
      description: 'Suffix 요소의 색상',
    },
    onFocus: { action: 'focused' },
    onBlur: { action: 'blurred' },
    onChange: { action: 'changed' },
  },
  args: {
    onFocus: fn(),
    onBlur: fn(),
    onChange: fn(),
  },
} satisfies Meta<typeof InputField>

export default meta
type Story = StoryObj<typeof meta>

// 기본 스토리
export const Default: Story = {
  args: {
    id: 'default-input',
    label: '이메일 주소',
    labelDescription: '로그인에 사용할 이메일을 입력하세요',
    placeholder: '이메일을 입력하세요',
    helperText: '유효한 이메일 주소를 입력해주세요',
  },
}

// 상태별 스토리
export const WithValue: Story = {
  args: {
    id: 'with-value',
    label: '사용자 이름',
    labelDescription: '프로필에 표시될 이름입니다',
    defaultValue: '홍길동',
    helperText: '실명을 입력해주세요',
  },
}

export const Required: Story = {
  args: {
    id: 'required-input',
    label: '이메일 주소',
    labelDescription: '필수 입력 항목입니다',
    placeholder: '이메일을 입력하세요',
    required: true,
    helperText: '유효한 이메일 주소를 입력해주세요',
  },
}

export const Success: Story = {
  args: {
    id: 'success-input',
    label: '이메일 주소',
    labelDescription: '인증이 완료된 이메일입니다',
    defaultValue: 'user@example.com',
    success: true,
    successMessage: '유효한 이메일 주소입니다',
    helperText: '유효한 이메일 주소를 입력해주세요',
  },
}

export const Error: Story = {
  args: {
    id: 'error-input',
    label: '비밀번호',
    labelDescription: '안전한 비밀번호를 설정하세요',
    type: 'password',
    error: true,
    errorMessage: '비밀번호는 8자 이상이어야 합니다',
    helperText: '8자 이상의 안전한 비밀번호를 입력하세요',
    required: true,
  },
}

export const Disabled: Story = {
  args: {
    id: 'disabled-input',
    label: '계정 상태',
    labelDescription: '관리자만 수정 가능합니다',
    defaultValue: '활성화됨',
    disabled: true,
    helperText: '현재 수정할 수 없습니다',
  },
}

export const ReadOnly: Story = {
  args: {
    id: 'readonly-input',
    label: '사용자 ID',
    labelDescription: '시스템에서 자동 생성된 고유 ID입니다',
    defaultValue: 'USER_12345',
    readOnly: true,
    helperText: '이 값은 읽기 전용입니다',
  },
}

// 타입별 스토리
export const Password: Story = {
  args: {
    id: 'password-input',
    type: 'password',
    label: '비밀번호',
    labelDescription: '계정 보안을 위한 비밀번호를 입력하세요',
    placeholder: '비밀번호를 입력하세요',
    helperText: '8자 이상, 대소문자, 숫자, 특수문자 포함',
    required: true,
  },
}

export const Email: Story = {
  args: {
    id: 'email-input',
    type: 'email',
    label: '이메일 주소',
    labelDescription: '알림을 받을 이메일 주소입니다',
    placeholder: 'example@email.com',
    helperText: '@ 기호가 포함된 이메일을 입력하세요',
  },
}

export const Number: Story = {
  args: {
    id: 'number-input',
    type: 'number',
    label: '나이',
    labelDescription: '만 나이를 입력해주세요',
    placeholder: '25',
    min: 1,
    max: 120,
    helperText: '1-120 사이의 숫자를 입력하세요',
  },
}

export const Phone: Story = {
  args: {
    id: 'phone-input',
    type: 'tel',
    label: '전화번호',
    labelDescription: '연락 가능한 전화번호를 입력하세요',
    placeholder: '010-1234-5678',
    helperText: '010-1234-5678 형식으로 입력하세요',
  },
}

export const WithTextSuffix: Story = {
  args: {
    id: 'text-suffix',
    label: '가격',
    labelDescription: '상품의 가격을 입력하세요',
    type: 'number',
    placeholder: '1000',
    suffix: '원',
    helperText: '숫자만 입력하세요 (단위: 원)',
  },
}

export const WithCustomColorSuffix: Story = {
  args: {
    id: 'custom-color-suffix',
    label: '이메일',
    labelDescription: '회사 이메일 주소를 입력하세요',
    placeholder: 'username',
    suffix: '@company.com',
    suffixColor: 'text-blue-600',
    helperText: '사용자명만 입력하세요',
  },
}

// 복합 상태 스토리
export const PasswordWithError: Story = {
  args: {
    id: 'password-error',
    type: 'password',
    label: '비밀번호 확인',
    labelDescription: '위에서 입력한 비밀번호를 다시 입력하세요',
    placeholder: '비밀번호를 다시 입력하세요',
    error: true,
    errorMessage: '비밀번호가 일치하지 않습니다',
    helperText: '위에서 입력한 비밀번호와 동일하게 입력하세요',
    required: true,
  },
}

export const SuffixWithSuccess: Story = {
  args: {
    id: 'suffix-success',
    label: '도메인',
    labelDescription: '사용 가능한 도메인입니다',
    defaultValue: 'mysite',
    suffix: '.vercel.app',
    suffixColor: 'text-green-600',
    success: true,
    successMessage: '사용 가능한 도메인입니다',
    helperText: '영문, 숫자, 하이픈만 사용 가능합니다',
  },
}

export const SuffixWithError: Story = {
  args: {
    id: 'suffix-error',
    label: '웹사이트',
    labelDescription: '올바른 도메인 이름을 입력하세요',
    placeholder: 'example',
    suffix: '.com',
    error: true,
    errorMessage: '올바른 도메인 이름이 아닙니다',
    helperText: '도메인 이름만 입력하세요 (예: google)',
  },
}

// 반응형 테스트 스토리
export const ResponsiveTest: Story = {
  parameters: {
    viewport: {
      viewports: {
        mobile: {
          name: 'Mobile',
          styles: {
            width: '375px',
            height: '667px',
          },
        },
        tablet: {
          name: 'Tablet',
          styles: {
            width: '768px',
            height: '1024px',
          },
        },
        desktop: {
          name: 'Desktop',
          styles: {
            width: '1200px',
            height: '800px',
          },
        },
      },
    },
  },
  args: {
    id: 'responsive-test',
    label: '반응형 테스트',
    labelDescription: '다양한 화면 크기에서 테스트해보세요',
    placeholder: '텍스트를 입력하세요',
    helperText: '모바일과 PC에서 크기가 다르게 표시됩니다',
  },
}
