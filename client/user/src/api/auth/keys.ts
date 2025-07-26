export const authKeys = {
  all: ['auth'],
  detail: () => [...authKeys.all, 'detail'],
  findSerialId: () => ['findSerialId'],
  findPassword: () => ['findPassword'],
  summaries: () => ['summaries'],
} as const
