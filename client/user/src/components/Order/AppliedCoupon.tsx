import { Icon } from '@tookscan/components'
import { StatusMessage } from '.'

interface Props {
  name: string
  description: string
  start_date?: string
  end_date?: string
  discountMessage: string
  handleRemoveCoupon?: () => void
  isOrderDetail?: boolean
}

export const AppliedCoupon = ({
  name,
  description,
  start_date,
  end_date,
  discountMessage,
  handleRemoveCoupon,
  isOrderDetail = false,
}: Props) => {
  if (isOrderDetail && !name) {
    return (
      <div>
        <div className="mb-4 space-y-[2px]">
          <strong className="h3 text-text-normal">할인 쿠폰</strong>
        </div>
        <div className="bg-black-100 flex h-[46px] items-center justify-center gap-1 rounded-md px-3 py-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="15"
            height="14"
            fill="none"
            viewBox="0 0 15 14"
          >
            <path
              fill="#ADB3BE"
              d="M4.641 3.56a.526.526 0 0 1 0 1.044l-.053.003h-.006a.525.525 0 0 1 0-1.05h.006z"
            ></path>
            <path
              fill="#ADB3BE"
              fillRule="evenodd"
              d="M7.602.65c.1.021.194.07.268.144l5.011 5.011.001.002.111.123a1.69 1.69 0 0 1-.111 2.262v.001l-4.184 4.182a1.694 1.694 0 0 1-2.27.112l-.123-.112-5.01-5.004a.53.53 0 0 1-.154-.372V1.166l.002-.054A.525.525 0 0 1 1.666.64h5.833zM2.191 6.78l4.857 4.853.047.042a.64.64 0 0 0 .653.097.6.6 0 0 0 .208-.14l4.182-4.182a.64.64 0 0 0 0-.902L7.281 1.69h-5.09z"
              clipRule="evenodd"
            ></path>
          </svg>
          <span className="btn1 text-text-alternative">
            적용한 쿠폰이 없어요
          </span>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      <div className="space-y-[2px]">
        <strong className="h3 text-text-normal">할인 쿠폰</strong>
        {!isOrderDetail && (
          <p className="text-text-alternative caption1">
            쿠폰코드를 입력하면 즉시 할인혜택이 적용됩니다.
          </p>
        )}
      </div>

      <div className="w-full rounded-[10px] bg-white p-4 shadow-[0_0_4px_0_rgba(38,61,139,0.40)]">
        <div className="mb-1 flex w-full items-center justify-between">
          <strong className="title2 text-blue-primary font-bold">
            {description}
          </strong>
          {handleRemoveCoupon && (
            <button onClick={handleRemoveCoupon}>
              <Icon id="close" className="text-text-alternative h-6 w-6" />
            </button>
          )}
        </div>
        <p className="h1 mb-[2px] font-semibold">[{name}]</p>
        <p className="text-text-alternative body2">
          {start_date && end_date
            ? `${start_date} ~ ${end_date}`
            : '기간 제한 없음'}
        </p>
      </div>
      <StatusMessage color="blue" className="mt-2 items-center">
        <p className="btn2 relative top-[0.5px] text-[#3550FF]">
          {discountMessage}
        </p>
      </StatusMessage>
    </div>
  )
}
