import OrderDetailBackButton from '../_components/OrderDetailBackButton'
import { OrderDetailContent } from '../_components/OrderDetailContent'

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ orderId: string }>
}) {
  const { orderId } = await params

  return (
    <div className="mx-auto mb-8 max-w-3xl bg-white pb-8">
      <OrderDetailBackButton title="주문 상세" href="/profile/order" />
      <OrderDetailContent orderId={orderId} />
    </div>
  )
}
