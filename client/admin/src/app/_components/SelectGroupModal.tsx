import { useState, useEffect } from 'react'
import { Button, Confirm } from '@tookscan/components'
import { getGroupsBriefs, putGroups } from '@/api/group'
import { CheckButton } from '@tookscan/components'

interface SelectedGroupModalProps {
  onClose: () => void
  onSuccess: () => void
  selectedUserIds: string[]
}

interface Group {
  id: number
  name: string
}

const SelectedGroupModal = ({
  onClose,
  onSuccess,
  selectedUserIds,
}: SelectedGroupModalProps) => {
  const [groups, setGroups] = useState<Group[]>([])
  const [selectedGroupId, setSelectedGroupId] = useState<number | null>(null)

  useEffect(() => {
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
    fetchGroups()
  }, [])

  const handleGroupSelection = (groupId: number) => {
    setSelectedGroupId(groupId)
  }

  const handleSave = async () => {
    if (selectedGroupId === null || selectedUserIds.length === 0) {
      alert('그룹과 회원을 선택해주세요.')
      return
    }

    try {
      await putGroups(selectedUserIds, [selectedGroupId])
      alert('회원이 그룹에 추가되었습니다.')
      onSuccess()
      onClose()
    } catch (error) {
      console.error('그룹 추가 실패:', error)
      alert('그룹 추가 중 오류가 발생했습니다.')
    }
  }

  return (
    <Confirm title="그룹 지정">
      <div className="flex w-full flex-col gap-4">
        <div className="flex flex-col gap-3">
          {groups.map((group) => (
            <div
              key={group.id}
              className={`flex w-full items-center justify-between rounded-md p-4 ${
                selectedGroupId === group.id ? 'bg-blue-secondary' : ''
              }`}
              onClick={() => handleGroupSelection(group.id)}
            >
              <span>{group.name}</span>
              <CheckButton
                isChecked={selectedGroupId === group.id}
                size="lg"
                onClick={() => {
                  handleGroupSelection(group.id)
                }}
              />
            </div>
          ))}
        </div>
        <div className="flex w-full gap-3">
          <Button
            className="flex-1"
            variant="secondary"
            size="md"
            onClick={onClose}
          >
            닫기
          </Button>
          <Button
            className="flex-1"
            variant="primary"
            size="md"
            onClick={handleSave}
            disabled={selectedGroupId === null || selectedUserIds.length === 0}
          >
            저장
          </Button>
        </div>
      </div>
    </Confirm>
  )
}

export default SelectedGroupModal
