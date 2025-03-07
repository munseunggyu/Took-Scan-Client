'use client'
import { fetchTerms } from '@/api'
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
import { useQuery } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import TermsItem from './TermsItem'

interface Props {
  type: TermsType
  isEditMode: boolean
}

const TermsContainer = ({ type, isEditMode }: Props) => {
  const centerStyle = 'flex flex-1 justify-center items-center'

  const { data, isLoading } = useQuery({
    queryKey: [type + '_Terms'],
    queryFn: () => {
      return fetchTerms(type)
    },
    staleTime: 20 * 1000,
  })

  const [termsData, setTermsData] = useState<Term[] | null>(null)

  const sensors = useSensors(useSensor(PointerSensor))
  const handleDragEnd = (event: DragEndEvent) => {
    if (!termsData) return
    const { active, over } = event

    if (active.id !== over?.id) {
      setTermsData((items) => {
        if (!items) return items
        const oldIndex = items!.findIndex((item) => item.id === active.id)
        const newIndex = items!.findIndex((item) => item.id === over?.id)

        const newItems = arrayMove(items, oldIndex, newIndex)

        const updatedTerms = newItems.map((item, idx) => ({
          ...item,
          sort_order: idx + 1,
        }))

        return updatedTerms
      })
    }
  }

  const handleUpdateTermsData = ({
    id,
    name,
    value,
  }: {
    id: number
    name: string
    value: string | boolean
  }) => {
    setTermsData((prev) => {
      if (!prev) return prev
      return prev?.map((term) => {
        if (id === term.id) {
          return {
            ...term,
            [name]: value,
          }
        }
        return term
      })
    })
  }

  useEffect(() => {
    if (data && data.success) {
      setTermsData(
        data.data.terms.map((item) => ({
          ...item,
        }))
      )
    }
  }, [data])

  if (isLoading) return <div className={centerStyle}>Loading...</div>

  if (!termsData) return

  return (
    <div
      className="mt-0 flex-1"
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
          {termsData?.map((term) => (
            <TermsItem
              key={term.id}
              term={term}
              isEditMode={isEditMode}
              handleUpdateTermsData={handleUpdateTermsData}
            />
          ))}
        </SortableContext>
      </DndContext>
    </div>
  )
}

export default TermsContainer
