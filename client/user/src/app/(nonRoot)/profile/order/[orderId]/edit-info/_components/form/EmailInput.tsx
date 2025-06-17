'use client'

import { testEmail } from '@/api'
import { useMutation } from '@tanstack/react-query'
import { Button, InputField } from '@tookscan/components'
import { useToast } from '@tookscan/hooks'
import { useState } from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import { useCountdown } from '../../_hooks/useCountdown'

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
}

const COOLDOWN_TIME = {
  NORMAL: 10, // 일반 쿨다운 (10초)
  EXTENDED: 600, // 확장 쿨다운 (10분)
}

// 최대 전송 횟수
const MAX_SEND_COUNT = 3

export function EmailInput() {
  const { control } = useFormContext()
  const [sendCount, setSendCount] = useState(0)
  const [hasSent, setHasSent] = useState(false)
  const [isExtendedCooldown, setIsExtendedCooldown] = useState(false)

  const { showToast } = useToast()
  const { isDisabled, cooldownTime, startCooldown } = useCountdown()

  const mutation = useMutation({
    mutationFn: testEmail,
    onSuccess: () => {
      const newSendCount = sendCount + 1
      setSendCount(newSendCount)
      setHasSent(true)

      showToast('테스트 메일을 발송했어요!', 'default')

      if (newSendCount > MAX_SEND_COUNT) {
        setIsExtendedCooldown(true)
        startCooldown(COOLDOWN_TIME.EXTENDED)
      } else {
        setIsExtendedCooldown(false)
        startCooldown(COOLDOWN_TIME.NORMAL)
      }
    },
    onError: (error) => {
      showToast(
        `이메일 발송 실패: ${error instanceof Error ? error.message : '알 수 없는 오류'}`,
        'error'
      )
    },
  })

  const handleSendTestEmail = async (email: string) => {
    mutation.mutate(email)
  }

  return (
    <Controller
      control={control}
      name="email"
      rules={{
        required: true,
        pattern: {
          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
          message: '이메일 주소를 정확하게 입력해주세요.',
        },
      }}
      render={({ field, fieldState }) => (
        <div>
          <label className="btn1 text-text-normal">이메일</label>
          <p className="caption1 text-text-alternative mb-2">
            PDF를 받을 이메일 주소에요.
          </p>
          <InputField
            {...field}
            placeholder="이메일 주소 입력"
            autoComplete="email"
            required
            className="mb-2 max-w-full"
            error={!!fieldState.error}
            errorMessage={fieldState.error?.message}
          />
          <Button
            type="button"
            variant="secondary"
            size="md"
            className="w-full"
            onClick={() => handleSendTestEmail(field.value)}
            disabled={!!fieldState.error || isDisabled || !field.value}
          >
            {hasSent ? (
              <span className="flex items-center">
                테스트 메일 재발송{' '}
                {isExtendedCooldown &&
                  cooldownTime > 0 &&
                  formatTime(cooldownTime)}
              </span>
            ) : (
              '테스트 메일 발송'
            )}
          </Button>
          <p className="text-blue-primary caption1 my-1 px-1">
            테스트 메일을 발송해서 메일이 잘 왔는지 꼭 확인해주세요!
          </p>
        </div>
      )}
    />
  )
}
