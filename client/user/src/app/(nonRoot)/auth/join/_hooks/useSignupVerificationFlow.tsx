'use client'

import { useCheckPhoneNumberExist } from '@/api/auth'
import { useBottomSheet } from '@tookscan/hooks'
import { useRouter } from 'next/navigation'
import { BottomSheetModal } from '../../_components/BottomSheetModal'
import { useVerificationFlow } from '../../_hook/verification'

// 회원가입용 인증 플로우 (기가입자 체크 포함)
export function useSignupVerificationFlow() {
  const baseFlow = useVerificationFlow()
  const checkExistingUserMutation = useCheckPhoneNumberExist()
  const { open: openSheet } = useBottomSheet()
  const router = useRouter()

  const sendVerificationWithCheck = (username: string, phoneNumber: string) => {
    // 기가입자 체크 먼저 실행
    checkExistingUserMutation.mutate(phoneNumber, {
      onSuccess: (data) => {
        if (data.data.is_valid) {
          // 신규 사용자인 경우 인증번호 발송
          baseFlow.sendVerification(username, phoneNumber)
          return
        }

        openSheet(
          <BottomSheetModal
            title="이미 가입한 회원이에요!"
            message="툭스캔에 이미 가입하셨어요. 로그인해서 툭스캔을 이용해주세요. 혹시 아이디/비밀번호를 잊으셨다면 ‘아이디/비밀번호'찾기를 통해 로그인할 수 있어요."
            buttons={[
              {
                label: '로그인 하기',
                onClick: () => router.push('/auth/login'),
                variant: 'primary',
              },
              {
                label: '아이디/비밀번호 찾기',
                onClick: () => router.push('/auth/id/find'),
                variant: 'secondary',
              },
            ]}
          />
        )
      },
    })
  }

  return {
    ...baseFlow,
    // 기가입자 체크가 포함된 발송 함수로 오버라이드
    sendVerification: sendVerificationWithCheck,
    // 기가입자 체크 로딩 상태 추가
    isCheckingExistingUser: checkExistingUserMutation.isPending,
    // 전체 로딩 상태 (기가입자 체크 + 인증번호 발송)
    isSending: baseFlow.isSending || checkExistingUserMutation.isPending,
  }
}
