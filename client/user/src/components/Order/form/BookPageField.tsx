import { InputField } from '@tookscan/components'
import { useFormContext, type FieldError, type Path } from 'react-hook-form'

export const BookPageField = <T,>({
  name,
  errors,
  errorMessage,
  suffix,
  // register,
}: {
  name: Path<T>
  errors?: FieldError
  errorMessage?: string
  suffix?: string
  // register: UseFormRegister<T>
}) => {
  const { register } = useFormContext()
  return (
    <>
      <div className="mb-2">
        <label htmlFor="page" className="text-text-normal h3">
          페이지 수
        </label>
        <p className="caption1 text-text-alternative">
          신청하는 책의 총 페이지 수를 입력해주세요.
        </p>
      </div>
      <InputField
        id="pages"
        type="number"
        inputMode="numeric"
        pattern="[0-9]*"
        min={1}
        max={10000}
        placeholder="10,000페이지 까지 신청 가능"
        className="mb-5 max-w-full"
        suffix={`${suffix || ''}`}
        error={!!errors}
        errorMessage={errorMessage}
        onKeyDown={(e) => {
          // 숫자, 백스페이스, 딜리트, 탭, ESC, 엔터, 화살표 키만 허용
          const allowedKeys = [
            'Backspace',
            'Delete',
            'Tab',
            'Escape',
            'Enter',
            'ArrowLeft',
            'ArrowRight',
            'ArrowUp',
            'ArrowDown',
          ]

          if (allowedKeys.includes(e.key)) {
            return
          }

          // 숫자가 아닌 경우 입력 차단 (소수점, 특수문자 등 모두 차단)
          if (!/[0-9]/.test(e.key)) {
            e.preventDefault()
          }
        }}
        onInput={(e) => {
          const target = e.target as HTMLInputElement
          const cleanValue = target.value.replace(/[^\d]/g, '')
          if (target.value !== cleanValue) {
            target.value = cleanValue
          }
        }}
        {...register(name, {
          required: '1페이지 이상 주문할 수 있어요.',
          min: { value: 1, message: '1페이지 이상 주문할 수 있어요.' },
          max: {
            value: 9999,
            message: '10,000페이지 이하만 주문할 수 있어요.',
          },
          onChange: (e) => {
            let inputValue = e.target.value.replace(/[^\d]/g, '')

            if (inputValue === '') {
              e.target.value = ''
              return
            }

            const num = Number.parseInt(inputValue)
            if (num > 10000) {
              e.target.value = '10000'
            } else if (num < 1 && inputValue !== '') {
              e.target.value = '1'
            }
          },
        })}
      />
    </>
  )
}
