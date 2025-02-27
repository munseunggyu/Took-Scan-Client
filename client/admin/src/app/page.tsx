'use client'

import { CompanyDeliverTable } from '@/components/Table/OrderManagementTable/CompanyDeliverTable'
import { MemberTable } from '@/components/Table/OrderManagementTable/MemberTable'
import { ParticularTable } from '@/components/Table/OrderManagementTable/ParticularTable'

const Root = () => {
  const memberData = [
    {
      id: 'Hong1234',
      name: '홍길동',
      group: '미지정',
      phone: '010-1234-5678',
      email: 'hong5678@naver.com',
      joinDate: '2024.12.02',
      totalCharge: '242,500',
      orderCount: '3회',
      memo: '부지런함',
      isChecked: false,
    },
    {
      id: 'Kim5678',
      name: '김철수',
      group: '3',
      phone: '010-9876-5432',
      email: 'kim5678@naver.com',
      joinDate: '2024.12.05',
      totalCharge: '120,000',
      orderCount: '2회',
      memo: '성실함',
      isChecked: false,
    },
  ]

  const deliverData = [
    {
      orderId: 'ORD1234',
      name: '홍길동',
      phone: '010-1234-5678',
      quantity: 2,
      status: '배송중',
      price: 30000,
      orderDate: '2024.12.02',
      buttonText: '확인',
      isChecked: false,
    },
    {
      orderId: 'ORD5678',
      name: '김철수',
      phone: '010-9876-5432',
      quantity: 1,
      status: '배송완료',
      price: 15000,
      orderDate: '2024.12.05',
      buttonText: '확인',
      isChecked: false,
    },
  ]
  const particularData = [
    {
      bookId: '노인과바다',
      pages: 300,
      recoveryOption: '내부스캔',
      price: 16200,
      additionalPrice: 2500,
      scan: '스캔하기',
      scanButton: '작업중',
      isChecked: false,
    },
    {
      bookId: '나는나',
      pages: 320,
      recoveryOption: '커버스캔',
      price: 15000,
      additionalPrice: 2000,
      scan: '스캔완료',
      scanButton: '확인',
      isChecked: false,
    },
    {
      bookId: '유콩이',
      pages: 250,
      recoveryOption: '내부+커버',
      price: 18000,
      additionalPrice: 3000,
      scan: '스캔불가',
      scanButton: '재시도',
      isChecked: false,
    },
  ]

  return (
    <div>
      <h1>Admin</h1>

      <p>Admin page</p>

      <MemberTable data={memberData} />
      <CompanyDeliverTable data={deliverData} />
      <ParticularTable data={particularData} />
    </div>
  )
}
export default Root
