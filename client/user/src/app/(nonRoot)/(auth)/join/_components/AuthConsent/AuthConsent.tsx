import { fetchTerms, signUpOAuth } from '@/api'
import { ConsentItem } from '@/app/(nonRoot)/(auth)/join/_components/AuthConsent/ConsentItem'
import type { AgreementState } from '@/app/(nonRoot)/(auth)/join/_context/JoinContext'
import { useJoinContext } from '@/app/(nonRoot)/(auth)/join/_context/JoinContext'
import type { Term } from '@/types'
import { TermsType } from '@/types'
import { useMutation, useQuery } from '@tanstack/react-query'
import { Button, CheckButton, InputField } from '@tookscan/components'
import { usePhoneAuth, useToast } from '@tookscan/hooks'
import { devConsole } from '@tookscan/utils'
import { useRouter, useSearchParams } from 'next/navigation'

export const AuthConsent = () => {
  const { agreement, setAgreement, setStep, userInfo, setUserInfo } =
    useJoinContext()
  const {
    formValues,
    setFormValues,
    sendAuth,
    verifyAuth,
    timeLeft,
    formatTime,
  } = usePhoneAuth()
  const searchParams = useSearchParams()
  const isEasyLogin = searchParams.get('provider') === 'easy'
  const { showToast } = useToast()

  const { data: termsData, isLoading } = useQuery<Term[]>({
    queryKey: ['signupTerms'],
    queryFn: () => fetchTerms(TermsType.SIGN_UP),
  })

  const { mutateAsync: signUpMutate } = useMutation({
    mutationKey: ['signUpOAuth'],
    mutationFn: () =>
      signUpOAuth({
        name: formValues.username,
        phone_number: formValues.phone,
        is_receive_email: agreement.email.checked || false,
        is_receive_sms: agreement.sms.checked || false,
      }),
  })
  const visibleTerms: Term[] = termsData?.filter((term) => term.isVisible) || []

  if (isLoading) return <div>Loading...</div> // TODO: Skeleton UI 적용

  devConsole.log('agreement:', agreement)

  const additionalTerm: Term = {
    id: 0,
    title: '개인정보 처리방침',
    isRequired: false,
    content: '개인정보 처리방침 내용',
    type: TermsType.SIGN_UP,
    isVisible: true,
  }

  const optionalTerms = ['email', 'sms'] as const

  const allTerms: Term[] = [...visibleTerms, additionalTerm]

  const isAnyOptionalChecked = optionalTerms.some(
    (id) => agreement[id]?.checked
  )

  const isPrivacyChecked = agreement['privacy']?.checked || isAnyOptionalChecked

  const allChecked =
    allTerms.every((term) => agreement[term.id]?.checked ?? false) &&
    optionalTerms.every((id) => agreement[id]?.checked ?? false)

  const isNextButtonEnabled =
    formValues.username.trim() !== '' &&
    formValues.phone.trim() !== '' &&
    formValues.verificationCode.trim() !== '' &&
    timeLeft > 0 &&
    visibleTerms
      .filter((term) => term.isRequired)
      .every((term) => agreement[term.id]?.checked ?? false)

  return (
    <div className="flex w-full flex-col">
      {/* 입력 필드 */}
      <div className="flex flex-col gap-4">
        <InputField
          type="simple"
          placeholder="이름"
          value={formValues.username}
          onChange={(e) =>
            setFormValues({ ...formValues, username: e.target.value })
          }
        />
        <div className="flex items-center space-x-2">
          <InputField
            type="simple"
            placeholder="전화번호"
            value={formValues.phone}
            onChange={(e) =>
              setFormValues({ ...formValues, phone: e.target.value })
            }
          />
          <Button
            variant="primary"
            size="md"
            disabled={!formValues.username || !formValues.phone}
            onClick={() => sendAuth()}
          >
            인증 받기
          </Button>
        </div>
        {timeLeft > 0 && (
          <div className="mt-4 flex items-center space-x-2">
            <InputField
              type="simple"
              placeholder="인증번호 입력"
              value={formValues.verificationCode}
              onChange={(e) =>
                setFormValues({
                  ...formValues,
                  verificationCode: e.target.value,
                })
              }
              suffix={timeLeft > 0 ? formatTime(timeLeft) : '시간 초과'}
            />
          </div>
        )}
      </div>

      {/* 전체 동의 버튼 */}
      <div className="mt-4 flex items-center">
        <CheckButton
          size="lg"
          isChecked={allChecked}
          onClick={() => {
            setAgreement((prev: AgreementState) => {
              const shouldCheckAll = !allChecked
              const updated: AgreementState = { ...prev }

              allTerms.forEach((term) => {
                updated[term.id] = {
                  required: term.isRequired,
                  checked: shouldCheckAll,
                }
              })
              optionalTerms.forEach((id) => {
                updated[id] = { required: false, checked: shouldCheckAll }
              })

              return updated
            })
          }}
        />
        <span className="ml-1.5 text-black-600">전체 동의</span>
      </div>

      {visibleTerms.map((term) => (
        <ConsentItem key={term.id} term={term} />
      ))}

      <ConsentItem
        key={additionalTerm.id}
        term={additionalTerm}
        isChecked={isPrivacyChecked}
        onClick={() => {
          const newState = !isPrivacyChecked
          setAgreement((prev: AgreementState) => {
            const updated = { ...prev }

            updated['privacy'] = { required: false, checked: newState }
            optionalTerms.forEach((id) => {
              updated[id] = { required: false, checked: newState }
            })

            return updated
          })
        }}
      />

      <div className="mt-2 flex gap-x-4 rounded-md border border-gray-400 p-3">
        {optionalTerms.map((id) => (
          <div key={id} className="flex items-center gap-x-2">
            <CheckButton
              size="lg"
              isChecked={agreement[id]?.checked ?? false}
              onClick={() => {
                setAgreement((prev: AgreementState) => {
                  const updated = { ...prev }
                  const newState = !prev[id]?.checked

                  updated[id] = { required: false, checked: newState }
                  updated['privacy'] = {
                    required: false,
                    checked: optionalTerms.some((t) => updated[t]?.checked),
                  }

                  return updated
                })
              }}
            />
            <span className="text-black-600">{id.toUpperCase()}</span>
          </div>
        ))}
      </div>

      {/* 다음 버튼 */}
      <Button
        variant={isNextButtonEnabled ? 'primary' : 'disabled'}
        size="lg"
        disabled={!isNextButtonEnabled}
        onClick={() =>
          verifyAuth()
            .then((result) => {
              if (result.success && isEasyLogin) {
                signUpMutate()
                  .then((res) => {
                    if (res.success) {
                      const router = useRouter()
                      router.push('/join/success')
                    } else {
                      showToast(res.error.message, 'error', 'warning-2')
                    }
                  })
                  .catch((error) =>
                    showToast(error.error.message, 'error', 'warning-2')
                  )
              } else if (result.success) {
                setUserInfo({
                  ...userInfo,
                  phone: formValues.phone,
                  username: formValues.username,
                })
                setStep(2)
              } else if (result.error) {
                showToast(result.error.message, 'error', 'warning-2')
              }
            })
            .catch((error) =>
              showToast(error.error.message, 'error', 'warning-2')
            )
        }
        className="mt-4 w-full"
      >
        {isEasyLogin ? '가입 하기' : '다음'}
      </Button>
    </div>
  )
}
