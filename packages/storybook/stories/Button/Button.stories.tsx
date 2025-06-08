import { Button, Icon } from '@/components'
import type { Meta, StoryObj } from '@storybook/nextjs'

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: {
    children: '버튼',
    variant: 'primary',
    size: 'lg',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'transparent', 'back'],
    },
    size: {
      control: 'select',
      options: ['lg', 'md', 'sm'],
    },
    iconPosition: {
      control: 'select',
      options: ['left', 'right'],
    },
    icon: {
      control: false, // JSX 직접 설정
    },
    onClick: { action: 'clicked' },
  },
}

export default meta

type Story = StoryObj<typeof Button>

export const Primary: Story = {
  args: {
    variant: 'primary',
  },
}

export const Secondary: Story = {
  args: {
    variant: 'secondary',
  },
}

export const Transparent: Story = {
  args: {
    variant: 'transparent',
    iconPosition: 'right',
  },
}

export const Back: Story = {
  args: {
    variant: 'back',
  },
}

export const WithIcon: Story = {
  args: {
    icon: <Icon id="plus" />,
    iconPosition: 'left',
  },
}

export const Disabled: Story = {
  args: {
    disabled: true,
  },
}

export const ErrorState: Story = {
  args: {
    isError: true,
  },
}

export const BackLine: Story = {
  args: {
    variant: 'back',
    isLine: true,
  },
}
