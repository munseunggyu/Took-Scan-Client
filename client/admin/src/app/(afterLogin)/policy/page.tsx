'use client'

import { fetchTerms, putTerms } from '@/api'
import { TapBar } from '@/components'
import type { Term } from '@/types'
import { TermsType } from '@/types'
import { useMutation, useQuery } from '@tanstack/react-query'
import { Button } from '@tookscan/components'
import { useEffect, useState } from 'react'
import TermsDragEndDrop from './_components/TermsDragEndDrop'

const PolicyPage = () => {
  const [isEditMode, setIsEditMode] = useState(false)
  const [selectedTab, setSelectedTab] = useState(0)
  const tabList = ['회원가입 이용약관', '스캔접수 이용약관']
  const type = selectedTab === 0 ? TermsType.SIGN_UP : TermsType.SCAN

  const queryKey = [type + '_Terms']
  const { data, isLoading } = useQuery({
    queryKey,
    queryFn: () => {
      return fetchTerms(type)
    },
    staleTime: 20 * 1000,
  })

  const [termsData, setTermsData] = useState<Term[] | null>(null)

  // 위로
  const visibleTerms = termsData?.filter((term) => term.is_visible) ?? null
  const inVisibleTerms = termsData?.filter((term) => !term.is_visible) ?? null

  // 위로
  const { mutate } = useMutation({
    mutationKey: queryKey,
    mutationFn: () => putTerms(termsData!),
  })

  const cancelEditMode = () => {
    setIsEditMode(false)
  }

  const handleChangeEditmode = () => {
    if (!isEditMode) {
      setIsEditMode(true)
      return
    }
    cancelEditMode()
    mutate()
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

  return (
    <section className="flex-1 space-y-6 rounded-xl bg-white p-6">
      <div className="flex items-center">
        <div>
          <TapBar
            tabs={tabList}
            onChange={setSelectedTab}
            selectedIndex={selectedTab}
          />
        </div>
        <div className="mb-5 ml-auto space-x-4">
          {isEditMode && (
            <Button
              onClick={cancelEditMode}
              variant="disabled"
              disabled={false}
              size="sm"
              className="cursor-pointer"
            >
              취소
            </Button>
          )}
          <Button size="sm" onClick={handleChangeEditmode}>
            {isEditMode ? '수정완료' : '약관수정'}
          </Button>
        </div>
      </div>

      {isLoading ? (
        <div className="lex flex-1 items-center justify-center">
          'Loading...'
        </div>
      ) : (
        <div>
          <TermsDragEndDrop
            type={type}
            isEditMode={isEditMode}
            termsData={visibleTerms}
            setTermsData={setTermsData}
          />
          <hr />
          <TermsDragEndDrop
            type={type}
            isEditMode={isEditMode}
            termsData={inVisibleTerms}
            setTermsData={setTermsData}
          />
        </div>
      )}
    </section>
  )
}

export default PolicyPage
