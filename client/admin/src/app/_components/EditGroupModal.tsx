import { useState } from 'react'
import { Button, Confirm } from '@tookscan/components'
import { patchGroup, deleteGroup, type Group } from '@/api/group'

interface EditGroupModalProps {
  group: Group
  onClose: () => void
  onSuccess: () => void
}

const EditGroupModal = ({ group, onClose, onSuccess }: EditGroupModalProps) => {
  const [groupName, setGroupName] = useState(group.name)

  const handleUpdateGroup = async () => {
    try {
      await patchGroup(group.id, { name: groupName })
      onSuccess() // 그룹 목록 새로고침
      onClose() // 모달 닫기
    } catch (error) {
      console.error('Error updating group:', error)
    }
  }

  const handleDeleteGroup = async () => {
    if (window.confirm(`${group.name}을(를) 제거하시겠습니까?`)) {
      try {
        await deleteGroup(group.id)
        onSuccess()
        onClose()
      } catch (error) {
        console.error('Error deleting group:', error)
      }
    }
  }

  return (
    <Confirm title="그룹 수정">
      <div className="flex w-full justify-end text-red-600 underline caption2">
        <button onClick={handleDeleteGroup}>그룹 제거</button>
      </div>
      <div className="flex w-full flex-col gap-6">
        <div className="flex w-full justify-between rounded-md bg-blue-secondary p-4">
          <input
            type="text"
            placeholder="그룹 이름"
            className="border-none bg-transparent focus:outline-none"
            value={groupName}
            onChange={(e) => setGroupName(e.target.value)}
          />
        </div>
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
          onClick={handleUpdateGroup}
        >
          저장
        </Button>
      </div>
    </Confirm>
  )
}

export default EditGroupModal
