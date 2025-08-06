'use client'

import { usePostPaymentInfo } from '@/api/orders'
import { Dropdown } from '@/components'
import { InfoField } from '@/components/common'
import { AdminButton, Icon, InputField } from '@tookscan/components'
import dayjs from 'dayjs'
import { useForm } from 'react-hook-form'

interface Props {
  onClose: () => void
  orderId: string
}

export const PaymentApplyModal = ({ onClose, orderId }: Props) => {
  const { mutateAsync: postPaymentInfo } = usePostPaymentInfo()
  const { register, handleSubmit, setValue, watch } = useForm({
    mode: 'onChange',
    defaultValues: {
      approved_at: '',
      total_amount: '',
      method: 'CARD',
    },
  })
  const onSubmit = handleSubmit(async (data) => {
    await postPaymentInfo({
      order_id: orderId,
      approved_at: data.approved_at,
      total_amount: Number(data.total_amount),
      method: data.method,
    })
    onClose()
  })

  const nowDate = dayjs().format('YYYY.MM.DD HH:mm')
  return (
    <div className="z-2 fixed inset-0 flex items-center justify-center bg-black/50 p-4">
      <div className="relative w-full max-w-[40rem] overflow-hidden rounded-md bg-white shadow-lg">
        <div className="flex items-center justify-between bg-black px-5 py-4 text-white">
          <h3>결제 정보 등록 필요</h3>
          <button onClick={onClose}>
            <Icon id="close" width={20} height={20} />
          </button>
        </div>
        <div className="px-5">
          <InfoField
            title=""
            rows={[
              [
                {
                  label: '결제 일시',
                  content: (
                    <div className="flex w-full items-center gap-2 py-2">
                      <InputField
                        placeholder="YYYY.MM.DD. HH:MM"
                        {...register('approved_at')}
                        className="flex-1"
                      />
                      <p className="text-sm text-gray-500">예시) {nowDate}</p>
                    </div>
                  ),
                },
              ],
              [
                {
                  label: '결제 금액',
                  content: (
                    <div className="py-2">
                      <InputField
                        placeholder="결제 금액 입력"
                        {...register('total_amount')}
                      />
                    </div>
                  ),
                },
              ],
              [
                {
                  label: '결제 수단',
                  content: (
                    <div className="py-2">
                      <Dropdown
                        options={[
                          { label: '카드결제', value: 'CARD' },
                          { label: '가상계좌', value: 'VIRTUAL_ACCOUNT' },
                          { label: '간편결제', value: 'EASY_PAYMENT' },
                          { label: '계좌이체', value: 'ACCOUNT_TRANSFER' },
                          { label: '기타', value: 'ETC' },
                        ]}
                        onChange={(value) => {
                          setValue('method', value as string)
                        }}
                        value={watch('method')}
                      />
                    </div>
                  ),
                },
              ],
            ]}
          />
        </div>

        <div className="flex justify-center gap-2 py-5">
          <AdminButton variant="secondary" onClick={onClose}>
            취소
          </AdminButton>
          <AdminButton onClick={onSubmit}>저장</AdminButton>
        </div>
      </div>
    </div>
  )
}
