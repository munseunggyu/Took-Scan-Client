import type { EasyPaymentProvider, PaymentMethod } from '../../../types' // @/types로 import하니 에러 발생?

interface PaymentLabelProps {
  label: string
  value?: PaymentMethod | ''
  easyPayment?: EasyPaymentProvider | ''
}

export const PaymentLabel = ({
  label,
  value,
  easyPayment,
}: PaymentLabelProps) => {
  const easyPayMapping = {
    toss_pay: { label: '토스페이', color: 'text-blue-500' },
    naver_pay: { label: '네이버페이', color: 'text-green-500' },
    samsung_pay: { label: '삼성페이', color: 'text-blue-800' },
    apple_pay: { label: '애플페이', color: 'text-blue-800' },
    l_pay: { label: 'L.PAY', color: 'text-sky-500' },
    kakao_pay: { label: '카카오페이', color: 'text-yellow-500' },
    pin_pay: { label: '핀페이', color: 'text-indigo-700' },
    payco: { label: '페이코', color: 'text-red-500' },
    ssg_pay: { label: 'SSG페이', color: 'text-pink-500' },
  }

  const PaymentMapping = {
    CARD: '카드',
    VERTUAL_ACCOUNT: '가상계좌',
    EASY_PAYMENT: '간편 결제',
    PHONE: '휴대폰 결제',
    ACCOUNT_TRANSFER: '계좌이체',
    GIFT_VOUCHER: '상품권',
  }
  if (label !== '결제수단') {
    return <span className="btn2 truncate">{value}</span>
  }

  if (!value) {
    return <span className="btn2 truncate">결제 필요</span>
  }

  if (value === 'EASY_PAYMENT') {
    if (easyPayment) {
      const key = easyPayment.toLowerCase() as keyof typeof easyPayMapping
      const mapped = easyPayMapping[key] || {
        label: easyPayment,
        color: 'text-gray-500',
      }
      return (
        <span className="btn2 truncate" title={`간편 결제 / ${mapped.label}`}>
          간편 결제 / <span className={mapped.color}>{mapped.label}</span>
        </span>
      )
    }
    return <span className="btn2 truncate">간편 결제</span>
  } else {
    const mapped = PaymentMapping[value as keyof typeof PaymentMapping] || value
    return <span className="btn2 truncate">{mapped}</span>
  }
}
