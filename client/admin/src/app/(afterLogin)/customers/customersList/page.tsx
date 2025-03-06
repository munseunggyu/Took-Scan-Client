'use client'

import { useEffect, useState } from 'react'
import { MemberTable } from '@/components/Table/OrderManagementTable/MemberTable'
import { getUserOverview } from '@/api/user'
import { SearchBar } from '@/components'
import { useModal } from '@tookscan/hooks'
import { Button, Confirm, Icon } from '@tookscan/components'
import type { Group } from '../../../../api/group'
import {
  getGroupsBriefs,
  postGroups,
  patchGroup,
  deleteGroup,
} from '../../../../api/group'

/**
 * 페이지 컴포넌트
 */
const ConsumerListPage = () => {
  // 멤버(회원) 정보 인터페이스
  interface Member {
    isChecked: boolean
    id: string
    name: string
    phone: string
    email: string
    group: string
    joinDate: string
    totalCharge: number
    orderCount: number
    memo: string
  }

  // 회원 목록 상태
  const [members, setMembers] = useState<Member[]>([])
  // 로딩 상태
  const [loading, setLoading] = useState(true)
  // 그룹 목록 상태
  const [groups, setGroups] = useState<Group[]>([])

  // 새로운 그룹 이름
  const [newGroupName, setNewGroupName] = useState('')

  // 수정할 그룹 정보
  const [editGroupId, setEditGroupId] = useState<number | null>(null)
  const [editGroupName, setEditGroupName] = useState('')

  // 선택된 그룹 ID (예: 왼쪽 목록에서 클릭했을 때)
  const [selectedGroupId, setSelectedGroupId] = useState<number | null>(null)

  // 모달 제어 (useModal 훅)
  const { openModal, closeModal } = useModal()

  // 초기 데이터 로딩
  useEffect(() => {
    fetchUserList()
    fetchGroups()
  }, [])

  /**
   * 회원 목록 불러오기
   */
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

  /**
   * 그룹 목록 불러오기
   * getGroupsBriefs는 이제 Group[]를 바로 반환합니다.
   */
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

  /**
   * 새 그룹 생성 API 호출
   */
  const createGroup = async () => {
    try {
      await postGroups(newGroupName)
      await fetchGroups()
      closeModal()
    } catch (error) {
      console.error('Error creating group:', error)
    }
  }

  /**
   * 그룹 수정 API 호출
   */
  const updateGroup = async () => {
    if (!editGroupId) return
    try {
      // patchGroup 호출 시 새로운 이름을 payload로 전달
      await patchGroup(editGroupId, { name: editGroupName })
      await fetchGroups()
      closeModal()
    } catch (error) {
      console.error('Error updating group:', error)
    }
  }

  /**
   * 그룹 삭제 API 호출
   */
  const removeGroup = async (group: Group) => {
    if (window.confirm(`${group.name}을(를) 제거하시겠습니까?`)) {
      try {
        await deleteGroup(group.id)
        await fetchGroups()
        closeModal()
      } catch (error) {
        console.error('Error deleting group:', error)
      }
    }
  }
  // 별도의 컴포넌트로 모달 내용을 분리 (부모 상태를 직접 참조)
  const CreateGroupModal = () => (
    <Confirm title="새 그룹 만들기">
      <div className="flex w-full flex-col gap-6">
        <div className="flex w-full justify-between rounded-md bg-blue-secondary p-4">
          <input
            type="text"
            placeholder="그룹 이름"
            className="border-none bg-transparent focus:outline-none"
            value={newGroupName}
            onChange={(e) => setNewGroupName(e.target.value)}
          />
        </div>
        <div className="flex w-full gap-3">
          <Button
            className="flex-1"
            variant="disabled"
            size="md"
            onClick={closeModal}
          >
            닫기
          </Button>
          <Button
            variant="primary"
            size="md"
            className="flex-1"
            onClick={createGroup}
          >
            저장
          </Button>
        </div>
      </div>
    </Confirm>
  )
  const handleOpenCreateGroupModal = () => {
    setNewGroupName('')
    openModal(<CreateGroupModal />)
  }
  /**
   * [새 그룹 만들기] 모달 열기
   */
  // const handleOpenCreateGroupModal = () => {
  //   setNewGroupName('')
  //   openModal(
  //     <Confirm title="새 그룹 만들기">
  //       <div className="flex w-full flex-col gap-6">
  //         <div className="flex w-full justify-between rounded-md bg-blue-secondary p-4">
  //           <input
  //             type="text"
  //             placeholder="그룹 이름"
  //             className="border-none bg-transparent focus:outline-none"
  //             value={newGroupName}
  //             onChange={(e) => setNewGroupName(e.target.value)}
  //           />
  //           {/* <button onClick={onClose}>
  //           <Icon id="close" width={20} height={20} className="text-black" />
  //         </button>  todo: 버튼만들기*/}
  //         </div>
  //         <div className="flex w-full gap-3">
  //           <Button
  //             className="flex-1"
  //             variant="disabled"
  //             size="md"
  //             onClick={closeModal}
  //           >
  //             닫기
  //           </Button>
  //           <Button
  //             variant="primary"
  //             size="md"
  //             className="flex-1"
  //             onClick={createGroup}
  //           >
  //             저장
  //           </Button>
  //         </div>
  //       </div>
  //     </Confirm>
  //   )
  // }

  /**
   * [그룹 수정] 모달 열기
   */
  // const handleOpenEditGroupModal = (group: Group) => {
  //   setEditGroupId(group.id)
  //   setEditGroupName(group.name)
  //   openModal(
  //     <Confirm title="그룹 수정">
  //       <div className="flex w-full justify-end text-red-600 underline caption2">
  //         <button onClick={() => removeGroup(group)}>그룹 제거</button>
  //       </div>
  //       <div className="flex w-full flex-col gap-6">
  //         <div className="flex w-full justify-between rounded-md bg-blue-secondary p-4">
  //           <input
  //             type="text"
  //             placeholder="그룹 이름"
  //             className="border-none bg-transparent focus:outline-none"
  //             value={editGroupName}
  //             onChange={(e) => setEditGroupName(e.target.value)}
  //           />
  //         </div>
  //       </div>
  //       <div className="flex w-full gap-3">
  //         <Button
  //           className="flex-1"
  //           variant="disabled"
  //           size="md"
  //           onClick={closeModal}
  //         >
  //           닫기
  //         </Button>
  //         <Button className="flex-1" variant="primary" size="md" onClick={updateGroup}>
  //           저장
  //         </Button>
  //       </div>
  //     </Confirm>
  //   )
  // }

  //원래는 이 코드로했었는데 별도의 컴포넌트로 모달을 분리하라고해서 바꿔봤습니다

  const EditGroupModal = () => (
    <Confirm title="그룹 수정">
      <div className="flex w-full justify-end text-red-600 underline caption2">
        <button
          onClick={() => {
            // 현재 그룹 정보를 인자로 전달
            const currentGroup = groups.find((g) => g.id === editGroupId)
            if (currentGroup) removeGroup(currentGroup)
          }}
        >
          그룹 제거
        </button>
      </div>
      <div className="flex w-full flex-col gap-6">
        <div className="flex w-full justify-between rounded-md bg-blue-secondary p-4">
          <input
            type="text"
            placeholder="그룹 이름"
            className="border-none bg-transparent focus:outline-none"
            value={editGroupName}
            onChange={(e) => setEditGroupName(e.target.value)}
          />
        </div>
      </div>
      <div className="flex w-full gap-3">
        <Button
          className="flex-1"
          variant="disabled"
          size="md"
          onClick={closeModal}
        >
          닫기
        </Button>
        <Button
          className="flex-1"
          variant="primary"
          size="md"
          onClick={updateGroup}
        >
          저장
        </Button>
      </div>
    </Confirm>
  )
  const handleOpenEditGroupModal = (group: Group) => {
    setEditGroupId(group.id)
    setEditGroupName(group.name)
    openModal(<EditGroupModal />)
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
        <div className="w-full rounded-md bg-white p-6">
          <h1 className="text-[1.5rem] font-semibold">전체</h1>
          {loading ? <p>로딩 중...</p> : <MemberTable data={members} />}
        </div>
      </div>
    </div>
  )
}

export default ConsumerListPage
