import { postGroups } from '@/api/group'
import { Button, Confirm } from '@tookscan/components'
import { useState } from 'react'

interface CreateGroupModalProps {
  onClose: () => void
  onSuccess: () => void
}

const CreateGroupModal = ({ onClose, onSuccess }: CreateGroupModalProps) => {
  const [groupName, setGroupName] = useState('')

  const handleCreateGroup = async () => {
    try {
      await postGroups(groupName)
      onSuccess() // 그룹 목록 새로고침
      onClose() // 모달 닫기
    } catch (error) {
      console.error('Error creating group:', error)
    }
  }

  return (
    <Confirm title="새 그룹 만들기">
      <div className="flex w-full flex-col gap-6">
        <div className="bg-blue-secondary flex w-full justify-between rounded-md p-4">
          <input
            type="text"
            placeholder="그룹 이름"
            className="border-none bg-transparent focus:outline-none"
            value={groupName}
            onChange={(e) => setGroupName(e.target.value)}
          />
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
            onClick={handleCreateGroup}
          >
            저장
          </Button>
        </div>
      </div>
    </Confirm>
  )
}

export default CreateGroupModal
