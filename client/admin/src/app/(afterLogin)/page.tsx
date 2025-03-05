'use client'

import { Header, TapBar } from '@/components'
import { useState } from 'react'

const tabList = ['상품내역', '결제내역']

const Root = () => {
  const [selectedTab, setSelectedTab] = useState(0)
  return (
    <div className="space-y-6 bg-black p-6">
      <h1 className="text-xl font-bold text-white">Admin</h1>
      <p className="text-gray-400">Admin page</p>

      <Header title="고객관리" />

      <Header title="사용자 목록" category="고객관리" />

      <Header
        title="주문목록"
        category="주문관리"
        onBack={() => alert('뒤로 가기 클릭됨')}
      />

      <TapBar
        tabs={tabList}
        selectedIndex={selectedTab}
        onChange={setSelectedTab}
      />

      <div className="rounded-lg bg-white p-6">
        {selectedTab === 0 && (
          <p className="text-lg font-semibold">상품내역 페이지</p>
        )}
        {selectedTab === 1 && (
          <p className="text-lg font-semibold">결제내역 페이지</p>
        )}
      </div>
      <Header title="고객관리" />

      <Header title="사용자 목록" category="고객관리" />

      <Header
        title="주문목록"
        category="주문관리"
        onBack={() => alert('뒤로 가기 클릭됨')}
      />

      <TapBar
        tabs={tabList}
        selectedIndex={selectedTab}
        onChange={setSelectedTab}
      />

      <div className="rounded-lg bg-white p-6">
        {selectedTab === 0 && (
          <p className="text-lg font-semibold">상품내역 페이지</p>
        )}
        {selectedTab === 1 && (
          <p className="text-lg font-semibold">결제내역 페이지</p>
        )}
      </div>
      <Header title="고객관리" />

      <Header title="사용자 목록" category="고객관리" />

      <Header
        title="주문목록"
        category="주문관리"
        onBack={() => alert('뒤로 가기 클릭됨')}
      />

      <TapBar
        tabs={tabList}
        selectedIndex={selectedTab}
        onChange={setSelectedTab}
      />

      <div className="rounded-lg bg-white p-6">
        {selectedTab === 0 && (
          <p className="text-lg font-semibold">상품내역 페이지</p>
        )}
        {selectedTab === 1 && (
          <p className="text-lg font-semibold">결제내역 페이지</p>
        )}
      </div>
      <Header title="고객관리" />

      <Header title="사용자 목록" category="고객관리" />

      <Header
        title="주문목록"
        category="주문관리"
        onBack={() => alert('뒤로 가기 클릭됨')}
      />

      <TapBar
        tabs={tabList}
        selectedIndex={selectedTab}
        onChange={setSelectedTab}
      />

      <div className="rounded-lg bg-white p-6">
        {selectedTab === 0 && (
          <p className="text-lg font-semibold">상품내역 페이지</p>
        )}
        {selectedTab === 1 && (
          <p className="text-lg font-semibold">결제내역 페이지</p>
        )}
      </div>
    </div>
  )
}

export default Root
