import { httpInstance } from '@tookscan/config'
import type { Common, PageInfo } from '@tookscan/types'
import type { Customer, CustomerParams, DetailCustomer } from '.'

export const getCustomerDetail = async (
  id: string
): Promise<Common<DetailCustomer>> => {
  const response = await httpInstance.get(`admins/users/${id}/details`)
  return response.json()
}

export const getCustomerOverview = async ({
  searchType,
  searchQuery,
  startDate, // 현재 API 에러 수정되면 다시 활성화
  endDate,
  page,
  size,
  provider,
  status,
  direction,
  sort,
}: CustomerParams): Promise<
  Common<{
    users: Customer[]
    page_info: PageInfo
  }>
> => {
  try {
    const response = await httpInstance.get(`admins/users/overviews`, {
      searchParams: {
        ...(searchType !== 'all' && { 'search-type': searchType }),
        ...(!!searchQuery && { search: searchQuery }),
        ...(startDate && { 'start-date': startDate }),
        ...(endDate && { 'end-date': endDate }),
        page: page,
        size: size,
        ...(provider &&
          provider !== 'all' && {
            provider,
          }),
        ...(status &&
          status !== 'all' && {
            status,
          }),
        ...(direction && {
          direction,
        }),
        ...(sort && {
          sort,
        }),
      },
    })
    if (!response.ok) {
      const error = await response.json()
      throw error
    }
    return response.json()
  } catch (error) {
    throw error
  }
}

export const deleteUser = async (user_ids: string[]): Promise<void> => {
  await httpInstance.delete(`admins/users`, {
    json: {
      user_ids,
    },
  })
}

export const putUserDetail = async (
  id: string,
  userData: DetailCustomer
): Promise<void> => {
  const response = await httpInstance.put(`admins/users/${id}`, {
    json: {
      ...userData,
      birth:
        userData.birth && userData.birth !== ' - '
          ? userData.birth.split('.')?.join('-')
          : null,
    },
  })
  if (!response.ok) {
    const error = await response.json()
    throw error
  }
}

export const sendPDF = async (id: string): Promise<void> => {
  await httpInstance.post(`admins/orders/${id}/send-pdfs`, {
    json: {},
  })
}
