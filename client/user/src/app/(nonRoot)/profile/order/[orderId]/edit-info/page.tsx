import EditOrderInfoForm from './_components/EditOrderInfoForm'

interface Props {
  params: Promise<{ orderId: string }>
}

export default async function EditOrderInfoPage({ params }: Props) {
  const { orderId } = await params

  return (
    <div>
      <div className="bg-black-100">
        <div className="mx-auto max-w-3xl bg-white">
          <div className="px-6 pt-8">
            <h1 className="text-text-normal text-2xl font-bold">
              주문 정보 수정
            </h1>
          </div>
        </div>
        <EditOrderInfoForm orderId={orderId} />
      </div>
    </div>
  )
}
