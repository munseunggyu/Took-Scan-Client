import { InputField } from '@/components'
import { expect } from '@storybook/jest'
import type { Meta, StoryObj } from '@storybook/nextjs'
import { userEvent, waitFor, within } from '@storybook/testing-library'

const meta = {
  title: 'Components/InputField/Interaction',
  component: InputField,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          '인터랙션 테스트를 통해 InputField 컴포넌트의 동작을 검증합니다.',
      },
    },
  },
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
} satisfies Meta<typeof InputField>

export default meta
type Story = StoryObj<typeof meta>

/**
 * 비밀번호 표시/숨김 기능 테스트
 */
export const PasswordVisibilityToggle: Story = {
  args: {
    id: 'password-toggle-test',
    type: 'password',
    label: '비밀번호',
    placeholder: '비밀번호를 입력하세요',
    defaultValue: 'SecurePassword123!',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    // 초기 상태 확인 (password 타입)
    const input = canvas.getByLabelText('비밀번호')
    await expect(input).toHaveAttribute('type', 'password')

    // 비밀번호 표시 버튼 찾기
    const toggleButton = canvas.getByLabelText('비밀번호 보기')

    // 버튼 클릭
    await userEvent.click(toggleButton)

    // 타입 변경 확인 (text 타입)
    await waitFor(async () => {
      await expect(input).toHaveAttribute('type', 'text')
    })

    // 다시 클릭하여 숨기기
    await userEvent.click(toggleButton)

    // 다시 password 타입으로 변경 확인
    await waitFor(async () => {
      await expect(input).toHaveAttribute('type', 'password')
    })
  },
}

/**
 * 포커스 및 블러 상태 테스트
 */
export const FocusAndBlurStates: Story = {
  args: {
    id: 'focus-blur-test',
    label: '이메일',
    placeholder: '이메일을 입력하세요',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByLabelText('이메일')

    // 초기 상태 확인 (포커스 없음)
    expect(input).not.toHaveFocus()
    expect(input).not.toHaveClass('ring-2')

    // 포커스 설정
    await userEvent.click(input)

    // 포커스 상태 확인
    await expect(input).toHaveFocus()

    // 다른 곳 클릭하여 블러 상태로 만들기
    await userEvent.click(canvasElement)

    // 블러 상태 확인
    expect(input).not.toHaveFocus()
  },
}

/**
 * 입력 및 값 변경 테스트
 */
export const InputValueChange: Story = {
  args: {
    id: 'input-value-test',
    label: '사용자 이름',
    placeholder: '이름을 입력하세요',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByLabelText('사용자 이름')

    // 초기 상태 확인 (빈 값)
    await expect(input).toHaveValue('')

    // 텍스트 입력
    await userEvent.type(input, '홍길동')

    // 입력된 값 확인
    await expect(input).toHaveValue('홍길동')

    // 값 지우기
    await userEvent.clear(input)

    // 지워진 값 확인
    await expect(input).toHaveValue('')
  },
}

/**
 * 필수 입력 필드 테스트
 */
export const RequiredFieldValidation: Story = {
  args: {
    id: 'required-field-test',
    label: '이메일 주소',
    placeholder: '이메일을 입력하세요',
    required: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByLabelText('이메일 주소')

    // 필수 표시(*) 확인
    const requiredIndicator = canvas.getByText('*')
    await expect(requiredIndicator).toBeInTheDocument()

    // required 속성 확인
    await expect(input).toHaveAttribute('required')

    // 빈 값으로 제출 시도 (HTML5 유효성 검사 테스트)
    // 참고: 실제 브라우저에서는 유효성 검사 메시지가 표시되지만
    // 테스트 환경에서는 이벤트만 확인 가능
    await userEvent.click(input)
    await userEvent.tab() // 다음 요소로 이동 시도
  },
}

/**
 * 비활성화 상태 테스트
 */
export const DisabledStateInteraction: Story = {
  args: {
    id: 'disabled-state-test',
    label: '계정 상태',
    defaultValue: '비활성화됨',
    disabled: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByLabelText('계정 상태')

    // disabled 속성 확인
    await expect(input).toBeDisabled()

    // 클릭 시도 (상호작용 불가 확인)
    await userEvent.click(input)
    expect(input).not.toHaveFocus()

    // 입력 시도 (상호작용 불가 확인)
    await userEvent.type(input, '테스트')
    await expect(input).toHaveValue('비활성화됨') // 값이 변경되지 않음
  },
}

/**
 * 읽기 전용 상태 테스트
 */
export const ReadOnlyStateInteraction: Story = {
  args: {
    id: 'readonly-state-test',
    label: '사용자 ID',
    defaultValue: 'USER_12345',
    readOnly: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByLabelText('사용자 ID')

    // readonly 속성 확인
    await expect(input).toHaveAttribute('readonly')

    // 포커스는 가능
    await userEvent.click(input)
    await expect(input).toHaveFocus()

    // 입력 시도 (값 변경 불가 확인)
    await userEvent.type(input, '테스트')
    await expect(input).toHaveValue('USER_12345') // 값이 변경되지 않음
  },
}

/**
 * Suffix 상호작용 테스트
 */
export const SuffixInteraction: Story = {
  args: {
    id: 'suffix-interaction-test',
    label: '이메일',
    placeholder: 'username',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByLabelText('이메일')

    // 입력 필드에 포커스
    await userEvent.click(input)
    await expect(input).toHaveFocus()

    // 값 입력
    await userEvent.type(input, 'test')
    await expect(input).toHaveValue('test')
  },
}
