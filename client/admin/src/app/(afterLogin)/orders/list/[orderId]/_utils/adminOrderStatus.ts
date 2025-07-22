export const ADMIN_ORDER_STATUS_STEPS = [
  {
    label: '주문 완료',
    value: 'APPLY_COMPLETED',
    index: 1,
  },
  {
    label: '업체 도착',
    value: 'COMPANY_ARRIVED',
    index: 2,
  },
  {
    label: '결제 대기',
    value: 'PAYMENT_WAITING',
    index: 3,
  },
  {
    label: '결제 완료',
    value: 'PAYMENT_COMPLETED',
    index: 4,
  },
  {
    label: '스캔 중',
    value: 'SCAN_IN_PROGRESS',
    index: 5,
  },
  {
    label: '스캔 완료',
    value: 'SCAN_COMPLETED',
    index: 6,
  },
  {
    label: '복원 작업',
    value: 'RECOVERY_IN_PROGRESS',
    index: 7,
  },
  {
    label: '택배 대기',
    value: 'POST_WAITING',
    index: 8,
  },
  {
    label: '작업 완료',
    value: 'ALL_COMPLETED',
    index: 9,
  },
  {
    label: '주문 취소',
    value: 'CANCEL',
    index: 10,
  },
]
