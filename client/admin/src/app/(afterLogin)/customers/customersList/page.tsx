'use client'

import { deleteUser, getUserOverview } from '@/api/user'
import CreateGroupModal from '@/app/_components/CreateGroupModal'
import EditGroupModal from '@/app/_components/EditGroupModal'
import SelectedGroupModal from '@/app/_components/SelectGroupModal'
import SizeDropdown from '@/app/_components/SizeDropdown'
import { Pagination, SearchBar, SelectBar } from '@/components'
import { MemberTable } from '@/components/Table/OrderManagementTable/MemberTable'
import { formatDate, Icon } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import { useEffect, useState } from 'react'
import type { Group } from '../../../../api/group'
import { getGroupsBriefs } from '../../../../api/group'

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

const ConsumerListPage = () => {
  const [members, setMembers] = useState<Member[]>([])
  const [loading, setLoading] = useState(true)
  const [groups, setGroups] = useState<Group[]>([])
  const [selectedGroupId, setSelectedGroupId] = useState<number | null>(null)
  const [selectedMembers, setSelectedMembers] = useState<string[]>([])

  const { openModal, closeModal } = useModal()
  const startDate = formatDate(
    new Date(new Date().setMonth(new Date().getMonth() - 1)),
  )
  const searchOptions = [
    // { label: '전체', value: 'undefined' },
    { label: '아이디', value: 'serial-id' },
    { label: '이름', value: 'name' },
    { label: '전화번호', value: 'name' },
    { label: '이메일', value: 'name' },
    { label: '메모', value: 'name' },
  ]
  const endDate = formatDate(new Date())
  const initialSearchParams = {
    page: 1,
    size: 10,
    searchQuery: '',
    startDate,
    endDate,
    searchType: 'name',
  }
  const [searchParmas, setSearchParams] = useState(initialSearchParams)
  const [totalPages, setTotalPages] = useState(1)
  const [totalItem, setTotalItem] = useState(1)

  // 초기 데이터 로딩
  useEffect(() => {
    fetchUserList()
    fetchGroups()
  }, [searchParmas])

  const fetchUserList = async () => {
    try {
      setLoading(true)
      const data = await getUserOverview(searchParmas)
      if (!data) return
      const users = data?.users
      if (users) {
        setMembers(users.map((user) => ({ ...user, isChecked: false })))
      }
      setTotalItem(data.page_info.total_item)
      setTotalPages(data.page_info.total_page)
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
          setSelectedMembers([])
        }}
        selectedUserIds={selectedMembers}
      />,
    )
  }

  // 회원 체크 상태 업데이트
  const handleSelectMember = (userId: string, isChecked: boolean) => {
    setSelectedMembers((prev) =>
      isChecked ? [...prev, userId] : prev.filter((id) => id !== userId),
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
      />,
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
      <SearchBar
        onSearch={(value) => {
          setSearchParams((prev) => {
            return {
              ...prev,
              ...value,
            }
          })
        }}
        searchParams={searchParmas}
        searchOptions={searchOptions}
      />
      <div className="flex flex-row gap-4">
        {/* 왼쪽 그룹 목록 */}
        <div className="w-full min-w-[12.25rem] max-w-[15rem] rounded-md bg-white p-4">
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
        <div className="flex w-[80%] flex-col gap-4 rounded-md bg-white p-6">
          <div className="flex justify-between">
            <h1 className="text-[1.5rem] font-semibold">
              전체 <span className="text-blue-primary">{totalItem}</span>
            </h1>
            <SizeDropdown
              size={searchParmas.size}
              onChangSize={(value) => {
                setSearchParams((prev) => ({
                  ...prev,
                  size: value,
                }))
              }}
            />
          </div>
          <SelectBar
            selectedCount={selectedMembers.length}
            extraActionText="그룹 지정"
            onExtraAction={handleOpenSelectedGroupModal}
            onDelete={() => handleUserDelete(selectedMembers)}
          />
          {loading ? (
            <p>로딩 중...</p>
          ) : (
            <MemberTable data={members} onSelectMember={handleSelectMember} />
          )}
          <div className="flex w-full items-center justify-center">
            <Pagination
              totalPages={totalPages}
              currentPage={searchParmas.page}
              onPageChange={(page: number): void => {
                setSearchParams((prev) => ({
                  ...prev,
                  page,
                }))
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ConsumerListPage
