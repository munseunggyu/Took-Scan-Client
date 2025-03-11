'use client'

import { useEffect, useState } from 'react'
import { CompanyDeliverTable } from '@/components/Table/OrderManagementTable/CompanyDeliverTable'
import { getUserOverview, deleteUser } from '@/api/user'
import { SearchBar } from '@/components'
import { useModal } from '@tookscan/hooks'
import { Icon } from '@tookscan/components'
import type { Group } from '../../../../api/group'
import { getOrderSummaries } from '../../../../api/order'
import CreateGroupModal from '@/app/_components/CreateGroupModal'
import EditGroupModal from '@/app/_components/EditGroupModal'
import { SelectBar } from '@/components'
import { Pagination } from '@/components'
import SelectedGroupModal from '@/app/_components/SelectGroupModal'
import type { OrderStatus } from '../../../../../../../packages/types/order'

interface CompanyDeliver {
  orderId: string
  name: string
  phone: string
  quantity: number
  status: OrderStatus
  price: number
  orderDate: string
  buttonText: string
  isChecked: boolean
}

const ArrivalPage = () => {
  const [orders, setOrders] = useState<CompanyDeliver[]>([])
  const [loading, setLoading] = useState(true)
  const [groups, setGroups] = useState<Group[]>([])
  const [selectedGroupId, setSelectedGroupId] = useState<number | null>(null)
  const [selectedOrders, setSelectedOrders] = useState<string[]>([])

  const { openModal, closeModal } = useModal()

  // 초기 데이터 로딩
  useEffect(() => {
    fetchUserList()
    fetchGroups()
  }, [])

  const fetchUserList = async () => {
    try {
      setLoading(true)
      const orders = await getOrderSummaries()
      setOrders(
        orders.map((order) => ({
          ...order,
          orderId: order.orderId.toString(),
          isChecked: false,
          buttonText: 'defaultText',
        }))
      )
    } catch (error) {
      console.error('Error fetching users:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleOpenSelectedGroupModal = () => {
    openModal(
      <SelectedGroupModal
        onClose={closeModal}
        onSuccess={() => {
          fetchUserList()
          setSelectedOrders([])
        }}
        selectedUserIds={selectedOrders}
      />
    )
  }

  // 회원 체크 상태 업데이트
  const handleSelectMember = (userId: string, isChecked: boolean) => {
    setSelectedOrders((prev) =>
      isChecked ? [...prev, userId] : prev.filter((id) => id !== userId)
    )
  }

  const fetchGroups = async () => {
    try {
      const groupsData = await getGroupsBriefs()
      console.log('Fetched groups:', groupsData)
      if (!Array.isArray(groupsData)) {
        throw new Error('getGroupsBriefs did not return an array')
      }
      setGroups(groupsData)
    } catch (error) {
      console.error('Error fetching groups:', error)
      setGroups([])
    }
  }

  const handleOpenCreateGroupModal = () => {
    openModal(<CreateGroupModal onClose={closeModal} onSuccess={fetchGroups} />)
  }

  const handleOpenEditGroupModal = (group: Group) => {
    openModal(
      <EditGroupModal
        group={group}
        onClose={closeModal}
        onSuccess={fetchGroups}
      />
    )
  }

  const handleUserDelete = async (userId: string[]) => {
    if (window.confirm(`유저를 제거하시겠습니까?`)) {
      try {
        await deleteUser(userId)
      } catch (error) {
        console.error('Error deleting user:', error)
      }
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <SearchBar onSearch={handleOpenSelectedGroupModal} />
      <div className="flex flex-row gap-4">
        {/* 왼쪽 그룹 목록 */}
        <div className="w-full min-w-[10.25rem] max-w-[15rem] rounded-md bg-white p-4">
          <h2 className="mb-2 text-lg font-semibold">그룹</h2>
          <ul>
            {groups.map((group) => (
              <li
                key={group.id}
                className={`flex cursor-pointer items-center justify-between p-2 ${
                  selectedGroupId === group.id ? 'bg-blue-100' : ''
                }`}
                onClick={() => setSelectedGroupId(group.id)}
              >
                <span>{group.name}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleOpenEditGroupModal(group)
                  }}
                >
                  <Icon
                    id="pencil"
                    width={26}
                    height={27}
                    className="text-gray-500"
                  />
                </button>
              </li>
            ))}
          </ul>
          <button
            className="mt-4 w-full rounded-md py-2 text-start font-semibold text-blue-primary"
            onClick={handleOpenCreateGroupModal}
          >
            + 새로운 그룹 만들기
          </button>
        </div>
        {/* 오른쪽 회원 목록 테이블 */}
        <div className="flex w-full flex-col gap-4 rounded-md bg-white p-6">
          <h1 className="text-[1.5rem] font-semibold">전체</h1>
          <SelectBar
            selectedCount={selectedOrders.length}
            extraActionText="그룹 지정"
            onExtraAction={handleOpenSelectedGroupModal}
            onDelete={() => handleUserDelete(selectedOrders)}
          />
          {loading ? (
            <p>로딩 중...</p>
          ) : (
            <CompanyDeliverTable
              data={orders}
              onSelectMember={handleSelectMember}
            />
          )}
        </div>
      </div>
      <div className="flex w-full items-center justify-center">
        <Pagination
          totalPages={0}
          onPageChange={(page: number): void => {
            console.log(`Page changed to: ${page}`)
          }}
        />
      </div>
    </div>
  )
}

export default ArrivalPage
