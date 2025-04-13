import type { Term } from '@/types'
import type { Dispatch, SetStateAction } from 'react'

// 약관 데이터 상태 변경 기능 모음
export const useUpdateTerms = ({
  termsData,
  setTermsData,
}: {
  termsData: Term[] | null
  setTermsData: Dispatch<SetStateAction<Term[] | null>>
}) => {
  // 약관 변경 기능
  const handleUpdateTermsData = ({
    id,
    name,
    value,
  }: {
    id: string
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

  /**
   * Descripts: 약관 활성화/비활성화 기능
   * is_visible = true이면 최하단 변경 sort_order는 맨 마지막 번호로 변경
   * is_visible = false이면 활성화 중 최하단
   * @param {id, is_visible}
   */
  const handleDisabledTerm = ({
    id,
    is_visible,
  }: {
    id: string
    is_visible: boolean
  }) => {
    setTermsData((prev: Term[] | null) => {
      if (!prev || prev.length === 0) return prev
      const targetIndex = prev.findIndex((term) => term.id === id)
      if (targetIndex === -1) return prev
      const toggledVisible = !is_visible
      let updatedTerms = [...prev]

      updatedTerms[targetIndex] = {
        ...updatedTerms[targetIndex],
        is_visible: toggledVisible,
      }

      if (is_visible) {
        const maxSortOrder = Math.max(
          ...updatedTerms.map((term) => term.sort_order),
          0,
        )

        const [targetTerm] = updatedTerms.splice(targetIndex, 1)
        updatedTerms.push({ ...targetTerm, sort_order: maxSortOrder + 1 })

        updatedTerms = updatedTerms
          .sort((a, b) => a.sort_order - b.sort_order)
          .map((term, index) => ({ ...term, sort_order: index + 1 }))
      } else {
        const visibleTerms = updatedTerms.filter((term) => term.is_visible)
        const maxVisibleSortOrder =
          visibleTerms.length > 0
            ? Math.max(...visibleTerms.map((term) => term.sort_order), 0)
            : 0

        const [targetTerm] = updatedTerms.splice(targetIndex, 1)
        const insertIndex = updatedTerms.findIndex(
          (term) => term.sort_order > maxVisibleSortOrder,
        )
        if (insertIndex === -1) {
          updatedTerms.push({
            ...targetTerm,
            sort_order: maxVisibleSortOrder + 1,
          })
        } else {
          updatedTerms.splice(insertIndex, 0, {
            ...targetTerm,
            sort_order: maxVisibleSortOrder + 1,
          })
        }
        updatedTerms = updatedTerms
          .sort((a, b) => a.sort_order - b.sort_order)
          .map((term, index) => ({ ...term, sort_order: index + 1 }))
      }
      return updatedTerms
    })
  }

  const handleDeleteTerm = (id: string) => {
    setTermsData((prev) => {
      if (!prev) return prev
      return prev
        .filter((term) => term.id !== id)
        .map((term, index) => ({
          ...term,
          sort_order: index + 1,
        }))
    })
  }

  const addEmptyTerm = () => {
    setTermsData((prev) => {
      if (!prev) return prev
      return [
        {
          id: '',
          title: '',
          content: '',
          type: prev[0].type,
          is_required: true,
          is_visible: true,
          sort_order: 1,
        },
        ...prev,
      ].map((term, index) => ({ ...term, sort_order: index + 1 }))
    })
  }

  return {
    termsData,
    handleUpdateTermsData,
    handleDisabledTerm,
    handleDeleteTerm,
    addEmptyTerm,
  }
}
