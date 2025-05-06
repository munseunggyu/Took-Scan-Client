import clsx from 'clsx'
import { Icon, InputField } from '.'

interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
  validationList: {
    label: string
    validationType: number // 1. 유효성 검증전(default) 2. 에러 3. 성공
  }[]
  allValidTxt?: string
  errTxt?: string
  type?: 'simple' | 'number' | 'search' | 'password' | 'phone'
  isSuccess?: boolean
}

const ValidationInput = ({
  validationList,
  allValidTxt,
  errTxt,
  type,
  isSuccess,
  ...rest
}: Props) => {
  return (
    <div>
      <div className="flex items-center space-x-2">
        <InputField type={type} isSuccess={isSuccess} {...rest} />
      </div>
      <div className="caption1 mt-1 flex gap-1 py-[2px]">
        {errTxt ? (
          <span className="text-error px-1">{errTxt}</span>
        ) : allValidTxt ? (
          <span className="text-blue-primary px-1">{allValidTxt}</span>
        ) : (
          validationList.map((item) => (
            <span
              key={item.label}
              className={clsx(
                'flex items-center gap-1 px-1',
                item.validationType === 1
                  ? 'text-text-disable'
                  : item.validationType === 3
                    ? 'text-blue-primary'
                    : 'text-error'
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
