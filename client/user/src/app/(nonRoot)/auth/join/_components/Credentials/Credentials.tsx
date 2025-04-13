'use client'

import { signUpDefault, signUpIDCheck } from '@/api'
import { useJoinContext } from '@/app/(nonRoot)/auth/join/_context/JoinContext'
import { useMutation } from '@tanstack/react-query'
import { Button, InputField } from '@tookscan/components'
import { useToast } from '@tookscan/hooks'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export const Credentials = () => {
  const { userInfo, setUserInfo, agreement } = useJoinContext()
  const [isValidId, setIsValidId] = useState(false)
  const [idValidationMessage, setIdValidationMessage] = useState('')
  const [passwordMessage, setPasswordMessage] = useState('')
  const [isPasswordValid, setIsPasswordValid] = useState(false)
  const [doPasswordsMatch, setDoPasswordsMatch] = useState(false)
  const router = useRouter()
  const { showToast } = useToast()

  const { mutateAsync: checkSerialIdMutate } = useMutation({
    mutationKey: ['checkSerialId'],
    mutationFn: () => signUpIDCheck(userInfo.serialId),
  })

  const { mutateAsync: signUpMutate } = useMutation({
    mutationKey: ['checkSerialId'],
    mutationFn: () =>
      signUpDefault({
        name: userInfo.username,
        serial_id: userInfo.serialId,
        password: userInfo.password,
        phone_number: userInfo.phone,
        is_receive_email: agreement.email.checked || false,
        is_receive_sms: agreement.sms.checked || false,
      }),
  })

  useEffect(() => {
    if (!userInfo.serialId) {
      setIsValidId(false)
      setIdValidationMessage('')
      return
    }

    // 아이디는 6-16자의 영문 대소문자, 숫자, 점(.), 밑줄(_), 하이픈(-)만 허용
    const idRegex = /^[A-Za-z0-9._-]{6,20}$/
    if (!idRegex.test(userInfo.serialId)) {
      setIsValidId(false)
      setIdValidationMessage(
        '아이디는 6-20자의 영문(대소문자), 숫자, . , _ , - 만 사용할 수 있습니다.',
      )
      return
    }

    // 로컬 검증을 통과하면, debounce 후 서버 중복 체크 실행
    const handler = setTimeout(() => {
      checkSerialIdMutate()
        .then((res) => {
          if (res.success && res.data.is_valid) {
            setIsValidId(true)
            setIdValidationMessage('사용 가능한 아이디입니다.')
          } else {
            setIsValidId(false)
            setIdValidationMessage('이미 사용 중인 아이디입니다.')
          }
        })
        .catch(() => {
          setIsValidId(false)
          setIdValidationMessage('아이디 확인에 실패했습니다.')
        })
    }, 300)

    return () => clearTimeout(handler)
  }, [userInfo.serialId, checkSerialIdMutate])

  useEffect(() => {
    const password = userInfo.password
    const confirmPassword = userInfo.confirmPassword

    if (!password) {
      setIsPasswordValid(false)
      setDoPasswordsMatch(false)
      setPasswordMessage('')
      return
    }

    const hasMinLength = password.length >= 8 && password.length <= 20
    const hasEnglish = /[a-zA-Z]/.test(password)
    const hasNumber = /[0-9]/.test(password)
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password)

    const validConditions =
      [hasEnglish, hasNumber, hasSpecialChar].filter(Boolean).length >= 3

    if (!hasMinLength || !validConditions) {
      setIsPasswordValid(false)
      setDoPasswordsMatch(false)
      setPasswordMessage(
        '비밀번호는 8~20자이며, 영어, 숫자, 특수문자를 조합해야 합니다.',
      )
      return
    }

    setIsPasswordValid(true)

    if (!confirmPassword) {
      setDoPasswordsMatch(false)
      setPasswordMessage('비밀번호가 일치하지 않습니다.')
      return
    }

    if (password === confirmPassword) {
      setDoPasswordsMatch(true)
      setPasswordMessage('비밀번호가 일치합니다.')
    } else {
      setDoPasswordsMatch(false)
      setPasswordMessage('비밀번호가 일치하지 않습니다.')
    }
  }, [userInfo.password, userInfo.confirmPassword])

  const isFormValid =
    userInfo.serialId && isValidId && isPasswordValid && doPasswordsMatch

  return (
    <div className="flex w-full flex-col">
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <InputField
            type="simple"
            placeholder="아이디"
            value={userInfo.serialId}
            onChange={(e) => {
              setUserInfo({ ...userInfo, serialId: e.target.value })
              setIsValidId(false)
              setIdValidationMessage('')
            }}
            aria-label="아이디 입력"
            aria-describedby="id-validation-message"
          />
        </div>
        {idValidationMessage && (
          <p
            id="id-validation-message"
            className={`caption1 ${isValidId ? 'text-blue-500' : 'text-red-500'}`}
          >
            {idValidationMessage}
          </p>
        )}

        <InputField
          type="password"
          placeholder="비밀번호 (8-20자, 영어, 숫자, 특수문자 조합 필수)"
          value={userInfo.password}
          onChange={(e) =>
            setUserInfo({ ...userInfo, password: e.target.value })
          }
          isSuccess={isPasswordValid && doPasswordsMatch}
        />

        <InputField
          type="password"
          placeholder="비밀번호 확인"
          value={userInfo.confirmPassword}
          onChange={(e) =>
            setUserInfo({ ...userInfo, confirmPassword: e.target.value })
          }
          isSuccess={doPasswordsMatch}
        />

        {passwordMessage && (
          <p
            className={`caption1 ${isPasswordValid && doPasswordsMatch ? 'text-blue-500' : 'text-red-500'}`}
          >
            {passwordMessage}
          </p>
        )}
      </div>

      <Button
        variant="primary"
        size="lg"
        className="mt-4 w-full"
        onClick={() => {
          signUpMutate()
            .then((res) => {
              if (res.success) {
                router.push('/join/success')
              } else {
                showToast(res.error.message, 'error', 'warning-2')
              }
            })
            .catch((error) => {
              showToast(error.error.message, 'error', 'warning-2')
            })
        }}
        disabled={!isFormValid}
      >
        가입하기
      </Button>
    </div>
  )
}
