'use client'

import { useMutation } from '@tanstack/react-query'
import { login } from '@tookscan/api'
import { Button, InputField } from '@tookscan/components'
import type { ErrorRes, LoginRes } from '@tookscan/types'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

const LoginForm = () => {
  const [formValues, setFormValues] = useState({
    id: '',
    password: '',
  })

  const router = useRouter()

  const { mutate: loginMutate } = useMutation<LoginRes, ErrorRes>({
    mutationFn: () => login(formValues.id, formValues.password, true),
    onSuccess: (data: LoginRes) => {
      if (data.success && !data.error) {
        router.push('/')
      }
    },
    onError: (err) => {
      if (err.error) alert(err.error.message)
      else alert('로그인에 실패했습니다.')
    },
  })

  return (
    <div className="flex w-full flex-col gap-8">
      <div className="flex w-full flex-col gap-3">
        <InputField
          type="text"
          placeholder="아이디"
          value={formValues.id}
          onChange={(e) =>
            setFormValues((prev) => ({ ...prev, id: e.target.value }))
          }
        />
        <InputField
          type="password"
          placeholder="비밀번호"
          value={formValues.password}
          onChange={(e) =>
            setFormValues((prev) => ({ ...prev, password: e.target.value }))
          }
        />
      </div>
      <Button
        variant="primary"
        size="md"
        className="w-full"
        disabled={!formValues.id || !formValues.password} // TODO: 입력값 유효성 검사를 위해 React Hook Form, Zod, Formik, Yup 등을 사용하여 리팩토링
        onClick={() => loginMutate()}
      >
        로그인
      </Button>
    </div>
  )
}

export default LoginForm
