import { signUpIDCheck } from '@/api'
import { useJoinContext } from '@/app/(nonRoot)/auth/join/_context/JoinContext'
import { useMutation } from '@tanstack/react-query'
import { useEffect, useState } from 'react'

export const useSignValidation = () => {
  const { userInfo, setUserInfo, agreement } = useJoinContext()

  const initialIdValidationList = [
    {
      label: '6~20자',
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
  ]
  const [idValidationList, setIdValidationList] = useState(
    initialIdValidationList,
  )
  const [idValidationMessage, setIdValidationMessage] = useState({
    success: '',
    error: '',
  })

  const { mutateAsync: checkSerialIdMutate } = useMutation({
    mutationKey: ['checkSerialId'],
    mutationFn: () => signUpIDCheck(userInfo.serialId),
  })

  useEffect(() => {
    // 특수문자나 한글 등이 포함되어 있는지 체크
    const hasSpecialOrKorean = /[^a-z0-9]/.test(userInfo.serialId)
    if (hasSpecialOrKorean) {
      setIdValidationMessage(() => ({
        success: '',
        error: '아이디에는 영문, 숫자만 사용할 수 있어요',
      }))
      return
    } else {
      setIdValidationMessage((prev) => ({ ...prev, error: '' }))
    }

    if (!userInfo.serialId) {
      setIdValidationList(initialIdValidationList)
      return
    }

    // 길이 체크 (6~20자)
    const lengthValid =
      userInfo.serialId.length >= 6 && userInfo.serialId.length <= 20
    setIdValidationList((prev) =>
      prev.map((item, index) => {
        if (index === 0) {
          // 6~20자 체크
          return {
            ...item,
            validationType: lengthValid ? 3 : 2,
          }
        }
        return item
      }),
    )

    // 영문/숫자만 허용 체크
    const hasEnglish = /[a-z]/.test(userInfo.serialId)
    const hasNumber = /[0-9]/.test(userInfo.serialId)
    setIdValidationList((prev) =>
      prev.map((item, index) => {
        if (index === 1) {
          // 영문 체크
          return {
            ...item,
            validationType: hasEnglish ? 3 : 2,
          }
        }
        if (index === 2) {
          // 숫자 체크
          return {
            ...item,
            validationType: hasNumber ? 3 : 2,
          }
        }
        return item
      }),
    )

    if (!lengthValid || !hasEnglish || !hasNumber) {
      setIdValidationMessage((prev) => ({ ...prev, success: '' }))
      return
    }

    // 로컬 검증을 통과하면, debounce 후 서버 중복 체크 실행
    const handler = setTimeout(() => {
      checkSerialIdMutate()
        .then((res) => {
          if (res.success && res.data.is_valid) {
            setIdValidationMessage((prev) => ({
              ...prev,
              success: '사용 가능한 아이디입니다.',
            }))
          } else {
            setIdValidationMessage(() => ({
              success: '',
              error: '이미 사용 중인 아이디입니다.',
            }))
          }
        })
        .catch(() => {
          setIdValidationMessage(() => ({
            success: '',
            error: '아이디 확인에 실패했습니다.',
          }))
        })
    }, 300)

    return () => clearTimeout(handler)
  }, [userInfo.serialId, checkSerialIdMutate])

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
    initialPwValidationList,
  )
  const [pwValidationMessage, setPwValidationMessage] = useState({
    success: '',
    error: '',
  })

  // 1. 비밀번호 입력안함 2. 비밀번호 불일치 3. 비밀번호 일치
  const [doPasswordsMatch, setDoPasswordsMatch] = useState(1)

  const failPasswordValidation = (content: string) => {
    setPwValidationMessage(() => ({ error: content, success: '' }))
    setUserInfo({ ...userInfo, confirmPassword: '' })
    setDoPasswordsMatch(1)
  }

  useEffect(() => {
    const password = userInfo.password
    const confirmPassword = userInfo.confirmPassword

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
          : item,
      ),
    )

    // Check for English characters
    const hasEnglish = /[a-zA-Z]/.test(password)
    setPwValidationList((prev) =>
      prev.map((item) =>
        item.label === '영문'
          ? { ...item, validationType: hasEnglish ? 3 : 2 }
          : item,
      ),
    )

    // Check for numbers
    const hasNumber = /[0-9]/.test(password)
    setPwValidationList((prev) =>
      prev.map((item) =>
        item.label === '숫자'
          ? { ...item, validationType: hasNumber ? 3 : 2 }
          : item,
      ),
    )

    // Check for special characters
    const hasSpecialChar = /[!@#$%^&*()_\-=+]/.test(password)
    setPwValidationList((prev) =>
      prev.map((item) =>
        item.label === '특수문자'
          ? { ...item, validationType: hasSpecialChar ? 3 : 2 }
          : item,
      ),
    )
    if (!hasMinLength || !hasEnglish || !hasNumber || !hasSpecialChar) {
      setUserInfo({ ...userInfo, confirmPassword: '' })
      setPwValidationMessage((prev) => ({ ...prev, success: '' }))
      return
    }

    // 영문/숫자/특수문자 중 2가지 이상 포함 체크
    const validTypes = [hasEnglish, hasNumber, hasSpecialChar].filter(
      Boolean,
    ).length
    const hasMinTwoTypes = validTypes >= 2

    if (!hasMinTwoTypes) {
      failPasswordValidation(
        '영문 / 숫자 / 특수문자 중 2가지 이상 포함되어야 합니다.',
      )
      return
    }
    // 연속된 문자 체크를 위한 정규식
    const repeatedCharsRegex = /(.)\1{4,}/

    if (repeatedCharsRegex.test(password)) {
      failPasswordValidation(
        '동일한 문자는 사용할 수 없어요. (ex.11111, aaaaa 등)',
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
        '연속된 문자는 사용할 수 없어요. (ex.12345,abcde 등)',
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
  }, [userInfo.password, userInfo.confirmPassword])

  const isFormValid =
    userInfo.serialId &&
    !!idValidationMessage.success &&
    !!pwValidationMessage.success &&
    doPasswordsMatch === 3

  return {
    userInfo,
    setUserInfo,
    idValidationMessage,
    doPasswordsMatch,
    setIdValidationMessage,
    isFormValid,
    idValidationList,
    agreement,
    pwValidationList,
    pwValidationMessage,
  }
}
