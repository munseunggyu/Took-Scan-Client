import { useState } from 'react'
import { Button, Confirm } from '@tookscan/components'
import { postGroups } from '@/api/group'

interface SelectedGroupModalProps {
  onClose: () => void
  onSuccess: () => void
}

const SelectedGroupModal = ({
  onClose,
  onSuccess,
}: SelectedGroupModalProps) => {
  const [groupName, setGroupName] = useState('')

  const handleSelectedGroup = async () => {
    try {
      await postGroups(groupName)
      onSuccess()
      onClose()
    } catch (error) {
      console.error('Error creating group:', error)
    }
  }

  return (
    <Confirm title="그룹지정">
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
            onClick={handleSelectedGroup}
          >
            저장
          </Button>
        </div>
      </div>
    </Confirm>
  )
}

export default SelectedGroupModal
