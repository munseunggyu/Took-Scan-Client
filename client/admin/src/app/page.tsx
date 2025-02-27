'use client'

import { RestoreTable } from '@/components/Table/DeliverManagementTanle/RestoreTable'
import { WaybillTable } from '@/components/Table/DeliverManagementTanle/WaybillTable'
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
      status: 'APPLY_COMPLETED',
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
      status: 'APPLY_COMPLETED',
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
      recoveryOption: '버려줘요',
      price: 16200,
      additionalPrice: 2500,
      scan: '스캔하기',
      scanButton: '작업중',
      isChecked: false,
    },
    {
      bookId: '나는나',
      pages: 320,
      recoveryOption: '버려줘요',
      price: 15000,
      additionalPrice: 2000,
      scan: '스캔완료',
      scanButton: '확인',
      isChecked: false,
    },
    {
      bookId: '유콩이',
      pages: 250,
      recoveryOption: '버려줘요',
      price: 18000,
      additionalPrice: 3000,
      scan: '스캔불가',
      scanButton: '재시도',
      isChecked: false,
    },
  ]

  const restoreData = [
    {
      orderId: 'REST1001',
      name: '홍길동',
      phone: '010-1234-5678',
      quantity: 2,
      status: '복원중',
      buttonText: '확인',
      isChecked: false,
    },
    {
      orderId: 'REST1002',
      name: '김철수',
      phone: '010-9876-5432',
      quantity: 1,
      status: '복원완료',
      buttonText: '다시보기',
      isChecked: false,
    },
    {
      orderId: 'REST1003',
      name: '이영희',
      phone: '010-5555-3333',
      quantity: 3,
      status: '복원대기',
      buttonText: '시작',
      isChecked: false,
    },
  ]
  const waybillData = [
    {
      orderId: 'ORD1000',
      status: 'APPLY_COMPLETED',
      price: 18900,
      name: '홍길동',
      phone: '010-1234-5678',
      adress: '서울특별시 강남구 역삼동 123-4',
      waybill: 123456789,
      isChecked: false,
    },
    {
      orderId: 'ORD1001',
      status: 'COMPANY_ARRIVED',
      price: 29900,
      name: '김철수',
      phone: '010-9876-5432',
      adress: '서울특별시 서초구 서초동 55-1',
      waybill: 987654321,
      isChecked: false,
    },
    {
      orderId: 'ORD1002',
      status: 'PAYMENT_WAITING',
      price: 12000,
      name: '이영희',
      phone: '010-5555-3333',
      adress: '경기도 성남시 분당구 불정로 999',
      waybill: 135792468,
      isChecked: false,
    },
    {
      orderId: 'ORD1002',
      status: 'PAYMENT_COMPLETED',
      price: 12000,
      name: '이영희',
      phone: '010-5555-3333',
      adress: '경기도 성남시 분당구 불정로 999',
      waybill: 135792468,
      isChecked: false,
    },
    {
      orderId: 'ORD1002',
      status: 'SCAN_WAITING',
      price: 12000,
      name: '이영희',
      phone: '010-5555-3333',
      adress: '경기도 성남시 분당구 불정로 999',
      waybill: 135792468,
      isChecked: false,
    },
    {
      orderId: 'ORD1002',
      status: 'SCAN_IN_PROGRESS',
      price: 12000,
      name: '이영희',
      phone: '010-5555-3333',
      adress: '경기도 성남시 분당구 불정로 999',
      waybill: 135792468,
      isChecked: false,
    },
    {
      orderId: 'ORD1002',
      status: 'RECOVERY_IN_PROGRESS',
      price: 12000,
      name: '이영희',
      phone: '010-5555-3333',
      adress: '경기도 성남시 분당구 불정로 999',
      waybill: 135792468,
      isChecked: false,
    },
    {
      orderId: 'ORD1002',
      status: 'POST_WAITING',
      price: 12000,
      name: '이영희',
      phone: '010-5555-3333',
      adress: '경기도 성남시 분당구 불정로 999',
      waybill: 135792468,
      isChecked: false,
    },
    {
      orderId: 'ORD1002',
      status: 'ALL_COMPLETED',
      price: 12000,
      name: '이영희',
      phone: '010-5555-3333',
      adress: '경기도 성남시 분당구 불정로 999',
      waybill: 135792468,
      isChecked: false,
    },
    {
      orderId: 'ORD1002',
      status: 'CANCEL',
      price: 12000,
      name: '이영희',
      phone: '010-5555-3333',
      adress: '경기도 성남시 분당구 불정로 999',
      waybill: 135792468,
      isChecked: false,
    },
    {
      orderId: 'ORD1002',
      status: 'AS',
      price: 12000,
      name: '이영희',
      phone: '010-5555-3333',
      adress: '경기도 성남시 분당구 불정로 999',
      waybill: 135792468,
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
      <RestoreTable data={restoreData} />
      <WaybillTable data={waybillData} />
    </div>
  )
}
export default Root
