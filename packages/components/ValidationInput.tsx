import clsx from 'clsx'
import { Icon, InputField } from '.'

interface Props {
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  validationList: {
    label: string
    validationType: number // 1. 유효성 검증전(default) 2. 에러 3. 성공
  }[]
  allValidTxt?: string
  errTxt?: string
  type?: 'simple' | 'number' | 'search' | 'password' | 'phone'
  placeholder: string
  isSuccess?: boolean
}

const ValidationInput = ({
  value,
  onChange,
  validationList,
  allValidTxt,
  errTxt,
  type,
  placeholder,
  isSuccess,
}: Props) => {
  const isAllValid =
    validationList.filter((item) => item.validationType === 3).length ===
    validationList.length
  return (
    <div>
      <div className="flex items-center space-x-2">
        <InputField
          type={type}
          value={value}
          onChange={onChange}
          isSuccess={isSuccess}
          placeholder={placeholder}
        />
      </div>
      <div className="caption1 mt-1 flex gap-1 py-[2px]">
        {isAllValid ? (
          <span className="text-blue-primary px-1">{allValidTxt}</span>
        ) : errTxt ? (
          <span className="text-error px-1">{errTxt}</span>
        ) : (
          validationList.map((item) => (
            <span
              className={clsx(
                'flex items-center gap-1 px-1',
                item.validationType === 1
                  ? 'text-text-disable'
                  : item.validationType === 2
                    ? 'text-blue-primary'
                    : 'text-error',
              )}
            >
              <Icon id="check" width={12} height={12} /> {item.label}
            </span>
          ))
        )}
      </div>
    </div>
  )
}

export default ValidationInput
