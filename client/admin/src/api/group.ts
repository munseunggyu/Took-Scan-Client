import { httpInstance } from '@tookscan/config'

export interface Group {
  id: number
  name: string
}

export const getGroupsBriefs = async (): Promise<Group[]> => {
  const response = await httpInstance.get('admins/groups/briefs')
  const jsonData: { data?: { group_infos?: Group[] } } = await response.json()

  const groupInfos = jsonData?.data?.group_infos
  if (Array.isArray(groupInfos)) {
    return groupInfos
  }

  return []
}

export const postGroups = async (name: string): Promise<void> => {
  const response = await httpInstance.post('admins/groups', {
    json: { name },
  })
  return response.json()
}

export const patchGroup = async (
  id: number,
  payload: { name: string },
): Promise<void> => {
  const response = await httpInstance.patch(`admins/groups/${id}`, {
    json: payload,
  })
  return response.json()
}

export const deleteGroup = async (id: number): Promise<void> => {
  await httpInstance.delete(`admins/groups/${id}`)
}

export const putGroups = async (
  user_ids: string[],
  group_ids: number[],
): Promise<void> => {
  const response = await httpInstance.put('admins/groups/users', {
    json: { user_ids, group_ids },
  })
  return response.json()
}
