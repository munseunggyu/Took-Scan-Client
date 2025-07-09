import type { UserDetailRes } from '@/types'
import { httpInstance } from '@tookscan/config'
import type { Common, PageInfo } from '@tookscan/types'
import type { Customer, CustomerParams, DetailCustomer } from '.'

export const getCustomerDetail = async (
  id: string
): Promise<DetailCustomer | null> => {
  try {
    const response = await httpInstance.get(`admins/users/${id}/details`)
    const result: UserDetailRes = await response.json()

    if (result?.data) {
      return {
        serialId: result.data.serial_id,
        name: result.data.name,
        provider: result.data.provider,
        phone_number: result.data.phone_number,
        email: result.data.email,
        address: result.data.address,
        memo: result.data.memo ?? '',
      }
    }
    return {
      serialId: '',
      name: '',
      provider: 'DEFAULT',
      phone_number: '',
      email: '',
      address: {
        address_name: '',
        region_1depth_name: '',
        region_2depth_name: '',
        region_3depth_name: '',
        address_detail: '',
        longitude: 0,
        latitude: 0,
        zone_code: '',
      },
      memo: '',
    }
  } catch (error) {
    console.error('Error fetching user details:', error)
    return null
  }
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
        ...(provider !== 'all' && {
          provider,
        }),
        ...(status !== 'all' && {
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
    console.error('Error fetching user details:', error)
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
  await httpInstance.put(`admins/users/${id}`, {
    json: userData,
  })
}

export const sendPDF = async (id: string): Promise<void> => {
  await httpInstance.post(`admins/orders/${id}/send-pdfs`, {
    json: {},
  })
}
