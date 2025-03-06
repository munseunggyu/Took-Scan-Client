import { httpInstance } from '@tookscan/config'

export interface Group {
  id: number
  name: string
}

/**
 * 그룹 목록 간단 조회 (briefs)
 * GET /v1/admins/groups/briefs
 */
export const getGroupsBriefs = async (): Promise<Group[]> => {
  const response = await httpInstance.get('admins/groups/briefs')
  const jsonData: { data?: { group_infos?: Group[] } } = await response.json()
  // 서버 응답 예시:
  // {
  //   data: {
  //     group_infos: [
  //       { id: 1, name: '그룹1' },
  //       { id: 2, name: '그룹2' },
  //     ]
  //   }
  // }

  // jsonData.data.group_infos가 배열인지 안전하게 체크 후 반환
  const groupInfos = jsonData?.data?.group_infos
  if (Array.isArray(groupInfos)) {
    return groupInfos
  }
  // 혹은 group_infos가 없거나 배열이 아닐 때 빈 배열 반환
  return []
}

/**
 * 그룹 생성
 * POST /v1/admins/groups
 */
export const postGroups = async (name: string): Promise<void> => {
  const response = await httpInstance.post('admins/groups', {
    json: { name },
  })
  return response.json()
}

/**
 * 그룹 수정 (새로운 name으로 업데이트)
 * PATCH /v1/admins/groups/{id}
 */
export const patchGroup = async (
  id: number,
  payload: { name: string }
): Promise<void> => {
  const response = await httpInstance.patch(`admins/groups/${id}`, {
    json: payload,
  })
  return response.json()
}

/**
 * 그룹 삭제
 * DELETE /v1/admins/groups/{id}
 */
export const deleteGroup = async (id: number): Promise<void> => {
  await httpInstance.delete(`admins/groups/${id}`)
}
