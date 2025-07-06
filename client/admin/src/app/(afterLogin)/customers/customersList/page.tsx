'use client'

import type { PageInfo } from '@/api'
import type { CustomerParams } from '@/api/account'
import { useCustomerSummaries } from '@/api/account'
import SizeDropdown from '@/app/_components/SizeDropdown'
import { AdminSearchBar, Pagination } from '@/components'
import { CustomerColumn } from '@/components/Columns/CustomerColumn'
import { DataTable } from '@/components/Table/DataTable'
import { useEffect, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'

const CustomersList = () => {
  const initialValues = {
    searchType: 'all',
    searchQuery: '',
    startDate: null,
    endDate: null,
  }
  const [pageInfo, setPageInfo] = useState<PageInfo>({
    total_item: 0,
    total_page: 0,
    current_page: 1,
    page_size: 10,
  })
  const methods = useForm<CustomerParams>({
    defaultValues: {
      ...initialValues,
      size: 10,
      page: 1,
      provider: undefined,
      sort: 'desc',
    },
    mode: 'onChange',
  })
  const { setValue, watch } = methods
  const formValues = watch()
  const size = formValues.size
  const { data: userSummaries, isLoading } = useCustomerSummaries(formValues)

  const searchOptions = [
    {
      label: '전체',
      value: 'all',
    },
    {
      label: '이름',
      value: 'name',
    },
    {
      label: '전화번호',
      value: 'phone-number',
    },
    {
      label: '이메일',
      value: 'email',
    },
    {
      label: '메모',
      value: 'memo',
    },
  ]

  useEffect(() => {
    if (!userSummaries?.data.page_info) return
    setPageInfo(
      userSummaries?.data.page_info ?? {
        total_item: 0,
        total_page: 0,
        current_page: 1,
        page_size: 10,
      }
    )
  }, [userSummaries])

  return (
    <FormProvider {...methods}>
      <div className="flex flex-col gap-4">
        <div className="rounded-md bg-white p-6">
          <AdminSearchBar
            options={searchOptions}
            label="회원검색"
            searchType={formValues.searchType}
            searchQuery={formValues.searchQuery}
            startDate={formValues.startDate}
            endDate={formValues.endDate}
            initialValues={initialValues}
          />
          <div className="flex flex-col gap-4">
            <div className="flex justify-between">
              <h1 className="text-[1.5rem] font-semibold">
                전체{' '}
                <span className="text-blue-primary">{pageInfo.total_item}</span>
              </h1>
              <SizeDropdown
                size={size}
                onChangSize={(value) => {
                  setValue('size', value)
                }}
              />
            </div>
            {isLoading ? (
              <p>로딩 중...</p>
            ) : (
              <DataTable
                data={userSummaries?.data.users ?? []}
                columns={CustomerColumn()}
              />
            )}
            <div className="flex w-full items-center justify-center">
              <Pagination
                totalPages={pageInfo.total_page}
                currentPage={formValues.page}
                onPageChange={(page: number): void => {
                  setValue('page', page)
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </FormProvider>
  )
}

export default CustomersList
