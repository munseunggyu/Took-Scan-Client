import type { CustomerParams } from './types'

// keys
export const accountKeys = {
  all: ['account'] as const,
  summaries: (params: CustomerParams) =>
    [...accountKeys.all, 'summaries', params] as const,
  detail: (id: string) => [...accountKeys.all, 'detail', id] as const,
}
