import type { FindPasswordRes } from '@/api/auth'
import { authKeys, updatePW } from '@/api/auth'
import { useQueryClient } from '@tanstack/react-query'
import { login } from '@tookscan/api'
import { Button, InputField } from '@tookscan/components'
import ValidationInput from '@tookscan/components/ValidationInput'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'

export const FoundPassword = () => {
  const router = useRouter()
  const [oldPassword, setOldPassword] = useState('')
  const [serialId, setSerialId] = useState('')
  const { register, setValue, watch, handleSubmit } = useForm()
  const password = watch('password')
  const confirmPassword = watch('confirmPassword')

  const queryClient = useQueryClient()

  const initialPwValidationList = [
    {
      label: '8~20자',
      validationType: 1,
    },
    {
      label: '영문',
      validationType: 1,
    },
    {
      label: '숫자',
      validationType: 1,
    },
    {
      label: '특수문자',
      validationType: 1,
    },
  ]
  const [pwValidationList, setPwValidationList] = useState(
    initialPwValidationList
  )
  const [pwValidationMessage, setPwValidationMessage] = useState({
    success: '',
    error: '',
  })
  // 1. 비밀번호 입력안함 2. 비밀번호 불일치 3. 비밀번호 일치
  const [doPasswordsMatch, setDoPasswordsMatch] = useState(1)
  const failPasswordValidation = (content: string) => {
    setPwValidationMessage(() => ({ error: content, success: '' }))
    setValue('confirmPassword', '')
    setDoPasswordsMatch(1)
  }
  useEffect(() => {
    if (!password) {
      setPwValidationList(initialPwValidationList)
      failPasswordValidation('')
      return
    }

    const hasKorean = /[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/.test(password)
    if (hasKorean) {
      failPasswordValidation('한글은 사용할 수 없습니다.')
      return
    }

    // 8~20자 체크
    const hasMinLength = password.length >= 8 && password.length <= 20
    setPwValidationList((prev) =>
      prev.map((item) =>
        item.label === '8~20자'
          ? { ...item, validationType: hasMinLength ? 3 : 2 }
          : item
      )
    )

    // Check for English characters
    const hasEnglish = /[a-zA-Z]/.test(password)
    setPwValidationList((prev) =>
      prev.map((item) =>
        item.label === '영문'
          ? { ...item, validationType: hasEnglish ? 3 : 2 }
          : item
      )
    )

    // Check for numbers
    const hasNumber = /[0-9]/.test(password)
    setPwValidationList((prev) =>
      prev.map((item) =>
        item.label === '숫자'
          ? { ...item, validationType: hasNumber ? 3 : 2 }
          : item
      )
    )

    // Check for special characters
    const hasSpecialChar = /[!@#$%^&*()_\-=+]/.test(password)
    setPwValidationList((prev) =>
      prev.map((item) =>
        item.label === '특수문자'
          ? { ...item, validationType: hasSpecialChar ? 3 : 2 }
          : item
      )
    )
    if (!hasMinLength || !hasEnglish || !hasNumber || !hasSpecialChar) {
      setValue('confirmPassword', '')
      setPwValidationMessage((prev) => ({ ...prev, success: '' }))
      return
    }

    // 영문/숫자/특수문자 중 2가지 이상 포함 체크
    const validTypes = [hasEnglish, hasNumber, hasSpecialChar].filter(
      Boolean
    ).length
    const hasMinTwoTypes = validTypes >= 2

    if (!hasMinTwoTypes) {
      failPasswordValidation(
        '영문 / 숫자 / 특수문자 중 2가지 이상 포함되어야 합니다.'
      )
      return
    }
    // 연속된 문자 체크를 위한 정규식
    const repeatedCharsRegex = /(.)\1{4,}/

    if (repeatedCharsRegex.test(password)) {
      failPasswordValidation(
        '동일한 문자는 사용할 수 없어요. (ex.11111, aaaaa 등)'
      )
      return
    }

    // 연속된 문자열 체크 (12345, abcde 등)
    const isSequential = (str: string) => {
      for (let i = 0; i < str.length - 4; i++) {
        const slice = str.slice(i, i + 5)
        const asciiValues = slice.split('').map((char) => char.charCodeAt(0))

        let isAscending = true
        let isDescending = true

        for (let j = 1; j < asciiValues.length; j++) {
          if (asciiValues[j] !== asciiValues[j - 1] + 1) isAscending = false
          if (asciiValues[j] !== asciiValues[j - 1] - 1) isDescending = false
        }

        if (isAscending || isDescending) {
          return true
        }
      }
      return false
    }

    if (isSequential(password)) {
      failPasswordValidation(
        '연속된 문자는 사용할 수 없어요. (ex.12345,abcde 등)'
      )
      return
    }

    setPwValidationMessage((prev) => ({
      ...prev,
      success: '사용 가능한 비밀번호입니다.',
      error: '',
    }))
    if (!confirmPassword) {
      setDoPasswordsMatch(1)
      return
    }
    if (password === confirmPassword) {
      setDoPasswordsMatch(3)
    } else {
      setDoPasswordsMatch(2)
    }
  }, [password, confirmPassword])

  const isFormValid = !!pwValidationMessage.success && doPasswordsMatch === 3

  const handleChangePw = async () => {
    // 로그인 이후 access token을 삽입한 후 적용
    const response = await login(serialId, oldPassword)
    const res = await updatePW(
      oldPassword,
      password,
      response.data.access_token
    )
    if (res.success) {
      router.replace('/auth/password/reset?step=foundedLoginPassword')
    }
  }

  useEffect(() => {
    const cachedData: (FindPasswordRes & { serial_id: string }) | undefined =
      queryClient.getQueryData([...authKeys.findPassword()])
    if (!cachedData || !cachedData.success) return
    setOldPassword(cachedData?.data.temporary_password)
    setSerialId(cachedData?.serial_id)
  }, [queryClient])

  return (
    <form
      onSubmit={handleSubmit(handleChangePw)}
      className="flex flex-1 flex-col gap-2 px-6"
    >
      <ValidationInput
        id="password"
        {...register('password', {
          onChange: (e) => {
            let val = e.target.value
            val = val.replace(/\s+/g, '')
            setValue('password', val)
          },
        })}
        allValidTxt={pwValidationMessage.success}
        validationList={pwValidationList}
        placeholder="비밀번호 입력"
        type="password"
        errTxt={pwValidationMessage.error}
      />
      <InputField
        id="confirmPassword"
        type="password"
        placeholder="비밀번호 확인"
        {...register('confirmPassword')}
        disabled={!pwValidationMessage.success}
      />
      <p className="text-error caption1 !mt-1 px-1 py-0.5">
        {doPasswordsMatch === 2 ? '비밀번호가 일치하지 않습니다.' : '\u00A0'}
      </p>
      <Button
        type="submit"
        disabled={!isFormValid}
        size="md"
        className="mb-5 mt-auto w-full"
      >
        확인
      </Button>
    </form>
  )
}
