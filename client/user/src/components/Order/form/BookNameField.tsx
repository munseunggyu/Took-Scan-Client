import { InputField } from '@tookscan/components'
import { useFormContext, type FieldError, type Path } from 'react-hook-form'

export const BookNameField = <T,>({
  name,
  errors,
  errorMessage,
  length = 0,
  // register,
}: {
  name: Path<T>
  errors?: FieldError
  errorMessage?: string
  length?: number
  // register: UseFormRegister<T>
}) => {
  const { register } = useFormContext()
  return (
    <>
      <div className="mb-2">
        <label htmlFor="name" className="text-text-normal h3">
          책 이름
        </label>
        <p className="caption1 text-text-alternative">
          PDF로 변환하려는 책 이름을 입력해주세요.
        </p>
      </div>
      <InputField
        // id="pages"
        {...register(name, {
          required: '2글자 이상 입력해야 해요.',
          pattern: {
            value: /^(?=[^ㄱ-ㅎㅏ-ㅣ]*$)[a-zA-Z가-힣0-9 ]+$/,
            message: '완성된 한글, 영문자, 숫자만 입력해야 해요.',
          },
          minLength: {
            value: 2,
            message: '2글자 이상 입력해야 해요.',
          },
        })}
        minLength={2}
        maxLength={20}
        suffix={`${length || 0}/20`}
        className="mb-5 max-w-full"
        placeholder="2글자 이상 입력, 특수문자 불가"
        error={!!errors}
        errorMessage={errorMessage}
      />
    </>
  )
}
