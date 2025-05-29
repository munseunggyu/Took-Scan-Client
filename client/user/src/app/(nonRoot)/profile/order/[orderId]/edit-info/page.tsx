import OrderDetailBackButton from '../../_components/OrderDetailBackButton'
import EditOrderInfoForm from './_components/EditOrderInfoForm'

interface Props {
  params: Promise<{ orderId: string }>
}

export default async function EditOrderInfoPage({ params }: Props) {
  const { orderId } = await params

  return (
    <div className="mx-auto max-w-3xl bg-white pb-20">
      <OrderDetailBackButton
        title="주문 정보 수정"
        href={`/profile/order/${orderId}`}
      />
      <EditOrderInfoForm orderId={orderId} />
    </div>
  )
}
