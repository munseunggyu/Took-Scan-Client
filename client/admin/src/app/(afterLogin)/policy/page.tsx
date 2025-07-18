'use client'

import { fetchTerms, postTerms, putTerms } from '@/api/orders/apis'
import { TapBar } from '@/components'
import type { Term } from '@/types'
import { TermsType } from '@/types'
import { useMutation, useQuery } from '@tanstack/react-query'
import { Button, Icon } from '@tookscan/components'
import { useEffect, useState } from 'react'
import TermsDragEndDrop from './_components/TermsDragEndDrop'
import { useUpdateTerms } from './_hooks'

const PolicyPage = () => {
  const [isEditMode, setIsEditMode] = useState(false)
  const [selectedTab, setSelectedTab] = useState(0)
  const tabList = ['회원가입 이용약관', '스캔접수 이용약관']
  const type = selectedTab === 0 ? TermsType.SIGN_UP : TermsType.SCAN

  const queryKey = [type + '_Terms']
  const { data, isLoading } = useQuery({
    queryKey,
    queryFn: () => fetchTerms(type),
    staleTime: 20 * 1000,
    enabled: false, // TODO TEMP
  })

  const [termsData, setTermsData] = useState<Term[] | null>(null)

  // 위로
  const visibleTerms = termsData?.filter((term) => term.is_visible) ?? null
  const inVisibleTerms = termsData?.filter((term) => !term.is_visible) ?? null

  const { mutateAsync } = useMutation({
    mutationKey: queryKey,
    mutationFn: (termsData: Term[]) => putTerms(termsData),
  })

  const { addEmptyTerm } = useUpdateTerms({
    termsData,
    setTermsData,
  })

  const handleAddMode = () => {
    addEmptyTerm()
    setIsEditMode(true)
  }
  const termsInitialize = () => {
    if (data && data.success) {
      setTermsData(
        data.data.terms.map((item) => ({
          ...item,
          type: item.type as TermsType,
        }))
      )
    }
  }

  const cancelEditMode = () => {
    termsInitialize()
    setIsEditMode(false)
  }

  const handleChangeEditmode = async () => {
    if (!isEditMode) {
      setIsEditMode(true)
      return
    }
    if (!termsData) return
    // 추가가 있을경우 post 호출이후 put 요청
    const addTermData = termsData.find((term) => term.id === '')
    let payload = termsData
    if (addTermData) {
      // reponse의 id값을 새로 추가한 값의 id로 할당해야한다.
      const response = await postTerms({
        type: addTermData.type,
        title: addTermData.title,
        content: addTermData.content,
        is_required: addTermData.is_required,
        is_visible: addTermData.is_visible,
      })
      if (response.error) return
      payload = termsData.map((term) => {
        if (term.id === '') {
          return {
            id: response.data.id,
            type: addTermData.type,
            title: addTermData.title,
            content: addTermData.content,
            is_required: addTermData.is_required,
            is_visible: addTermData.is_visible,
            sort_order: addTermData.sort_order,
          }
        }
        return term
      })
    }
    await mutateAsync(payload)
    setIsEditMode(false)
  }

  useEffect(() => {
    termsInitialize()
  }, [data])

  useEffect(() => {
    cancelEditMode()
  }, [selectedTab])

  return (
    <section className="flex-1 rounded-xl bg-white py-6">
      <div className="flex items-center px-6">
        <div>
          <TapBar
            tabs={tabList}
            onChange={setSelectedTab}
            selectedIndex={selectedTab}
          />
        </div>
        {/* <button onClick={test}>test</button> */}
        <div className="mb-5 ml-auto space-x-4">
          {isEditMode && (
            <Button
              onClick={cancelEditMode}
              variant="secondary"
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
        <div className="mt-[25%] flex flex-1 items-center justify-center">
          Loading...
        </div>
      ) : (
        <div>
          <TermsDragEndDrop
            type={type}
            isEditMode={isEditMode}
            termsData={visibleTerms}
            setTermsData={setTermsData}
          />
          {inVisibleTerms && inVisibleTerms?.length > 0 && (
            <hr className="text-text-assistive" />
          )}
          <TermsDragEndDrop
            type={type}
            isEditMode={isEditMode}
            termsData={inVisibleTerms}
            setTermsData={setTermsData}
          />
          {!isEditMode && (
            <button
              className="mx-atuo text-blue-primary btn2 mx-auto flex"
              onClick={handleAddMode}
            >
              약관추가
              <Icon id="plus" width={16} height={16} className="" />
            </button>
          )}
        </div>
      )}
    </section>
  )
}

export default PolicyPage
