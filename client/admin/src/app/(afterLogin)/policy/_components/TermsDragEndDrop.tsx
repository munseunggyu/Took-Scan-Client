'use client'
import type { Term, TermsType } from '@/types'
import type { DragEndEvent } from '@dnd-kit/core'
import {
  closestCenter,
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import { restrictToVerticalAxis } from '@dnd-kit/modifiers'
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import type { Dispatch, SetStateAction } from 'react'
import TermsItem from './TermsItem'

interface Props {
  type: TermsType
  isEditMode: boolean
  termsData: Term[] | null
  setTermsData: Dispatch<SetStateAction<Term[] | null>>
}

const TermsDragEndDrop = ({ isEditMode, termsData, setTermsData }: Props) => {
  // 여기
  const sensors = useSensors(useSensor(PointerSensor))
  const changeOrder = ({
    activeId,
    overId,
  }: {
    activeId: number
    overId: number
  }) => {
    setTermsData((items) => {
      if (!items) return items
      const oldIndex = items!.findIndex((item) => item.id === activeId)
      const newIndex = items!.findIndex((item) => item.id === overId)

      const newItems = arrayMove(items, oldIndex, newIndex)

      const updatedTerms = newItems.map((item, idx) => ({
        ...item,
        sort_order: idx + 1,
      }))

      return updatedTerms
    })
  }
  const handleDragEnd = (event: DragEndEvent) => {
    if (!termsData) return
    const { active, over } = event
    if (!over) return
    if (active.id !== over?.id) {
      changeOrder({
        activeId: active.id as number,
        overId: over?.id as number,
      })
    }
  }

  if (!termsData) return

  return (
    <div
      className="mt-0 flex-1 px-6"
      style={{
        marginTop: 0,
      }}
    >
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
        modifiers={[restrictToVerticalAxis]}
      >
        <SortableContext
          items={termsData?.map((term) => term.id)}
          strategy={verticalListSortingStrategy}
        >
          {termsData?.map((term, index) => (
            <TermsItem
              key={term.id}
              term={term}
              isEditMode={isEditMode}
              termsData={termsData}
              setTermsData={setTermsData}
              index={index}
            />
          ))}
        </SortableContext>
      </DndContext>
    </div>
  )
}

export default TermsDragEndDrop
