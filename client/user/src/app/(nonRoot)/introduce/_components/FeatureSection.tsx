import { InfoCard } from './InfoCard'
import Service1 from '../_assets/images/service1.svg'
import Service2 from '../_assets/images/service2.svg'

export const FeatureSection = () => {
  const listItems1 = [
    '두꺼운 책을 들고 다니면 무겁고 힘들고',
    'PDF로 바꿔서 보려해도, 스캔 가게는 너무 멀고 비싸고',
    '직접 스캐너와 제본 장비를 사기엔 부담이 되고',
  ]
  const listItems2 = [
    '비대면 서비스로 편하게 책을 스캔해드려요.',
    '주문신청 후 책만 보내면 끝!',
    '간편하게 결제하고 PDF를 손쉽게 받아요.',
    '모든 과정을 실시간으로 확인할 수 있어요.',
  ]

  return (
    <section className="flex w-full flex-col gap-8 bg-white px-6 py-8">
      <InfoCard
        step={1}
        title="불편함을 해결해드릴게요"
        imageUrl={Service1}
        imageAlt="책을 PDF로 바꾸는 이미지"
        listItems={listItems1}
      />
      <InfoCard
        step={2}
        title="무거운 어깨를 가볍게 툭, 스캔"
        imageUrl={Service2}
        imageAlt="책 배송 이미지"
        listItems={listItems2}
      />
    </section>
  )
}
