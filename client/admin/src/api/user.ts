import type { UserDetailRes, UserListRes } from '@/types'
import { httpInstance } from '@tookscan/config'
import type { PageInfo } from '@tookscan/types'

interface MappedUser {
  userId: string
  serialId: string
  name: string
  phone: string
  email: string
  group: string
  joinDate: string
  totalCharge: number
  orderCount: number
  memo: string
}

export interface DetailUser {
  serialId: string
  name: string
  provider: 'DEFAULT' | 'KAKAO' | 'GOOGLE'
  phone_number: string
  email: string
  address: {
    address_name: string
    region_1depth_name: string
    region_2depth_name: string
    region_3depth_name: string
    region_4depth_name?: string
    address_detail: string
    longitude: number
    latitude: number
    zone_code: string
  }
  memo: string
}

export const getUserDetail = async (id: string): Promise<DetailUser | null> => {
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

export const getUserOverview = async ({
  searchType,
  searchQuery,
  groupId,
  // startDate, // 현재 API 에러 수정되면 다시 활성화
  // endDate,
  page,
  size,
}: {
  searchType?: string
  searchQuery?: string
  groupId?: number
  startDate?: string
  endDate?: string
  page: number
  size: number
}): Promise<{
  users: MappedUser[]
  page_info: PageInfo
} | null> => {
  try {
    const response = await httpInstance.get(`admins/users/overviews`, {
      searchParams: {
        'search-type': searchType || '',
        search: searchQuery || '',
        'group-id': groupId || '',
        // ...(startDate && { 'start-date': startDate }),
        // ...(endDate && { 'end-date': endDate }),
        page: page,
        size: size,
      },
    })
    const result: UserListRes = await response.json()

    if (result && result.data && result.data.users) {
      const mappedUsers: MappedUser[] = result.data.users.map((user) => ({
        userId: user.id,
        serialId: user.serial_id,
        name: user.name,
        phone: user.phone_number,
        email: user.email,
        group:
          user.group_infos?.groups?.map((group) => group.name).join(', ') || '',
        joinDate: user.sign_in_date, // Assumes the date is already formatted as "yyyy.MM.dd"
        totalCharge: user.total_order_amount,
        orderCount: user.total_order_count,
        memo: user.memo ?? '',
      }))
      return {
        users: mappedUsers,
        page_info: result.data.page_info,
      }
    }
    return null
  } catch (error) {
    console.error('Error fetching user details:', error)
    return null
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
  userData: DetailUser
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
