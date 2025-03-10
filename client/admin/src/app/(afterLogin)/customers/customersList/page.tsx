'use client'

import { useEffect, useState } from 'react'
import { MemberTable } from '@/components/Table/OrderManagementTable/MemberTable'
import { getUserOverview } from '@/api/user'
import { SearchBar } from '@/components'
import { useModal } from '@tookscan/hooks'
import { Icon } from '@tookscan/components'
import type { Group } from '../../../../api/group'
import { getGroupsBriefs } from '../../../../api/group'
import CreateGroupModal from '@/app/_components/CreateGroupModal'
import EditGroupModal from '@/app/_components/EditGroupModal'
import { SelectBar } from '@/components'

const ConsumerListPage = () => {
  interface Member {
    userId: string
    isChecked: boolean
    serialId: string
    name: string
    phone: string
    email: string
    group: string
    joinDate: string
    totalCharge: number
    orderCount: number
    memo: string
  }

  const [members, setMembers] = useState<Member[]>([])
  const [loading, setLoading] = useState(true)
  const [groups, setGroups] = useState<Group[]>([])
  const [selectedGroupId, setSelectedGroupId] = useState<number | null>(null)

  const { openModal, closeModal } = useModal()

  // 초기 데이터 로딩
  useEffect(() => {
    fetchUserList()
    fetchGroups()
  }, [])

  const fetchUserList = async () => {
    try {
      setLoading(true)
      const users = await getUserOverview()
      setMembers(users.map((user) => ({ ...user, isChecked: false })))
    } catch (error) {
      console.error('Error fetching users:', error)
    } finally {
      setLoading(false)
    }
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

  return (
    <div className="flex flex-col gap-4">
      <SearchBar onSearch={() => {}} />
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
          <SelectBar selectedCount={0} />

          {loading ? <p>로딩 중...</p> : <MemberTable data={members} />}
        </div>
      </div>
    </div>
  )
}

export default ConsumerListPage
