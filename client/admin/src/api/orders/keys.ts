// keys
export const orderKeys = {
  all: ['order'] as const,
  detail: (orderId: string) => [...orderKeys.all, 'detail', orderId] as const,
  documents: (orderId?: string) =>
    [...orderKeys.all, 'detail', 'documents', orderId || ''] as const,
  delivery: (orderId?: string) =>
    [...orderKeys.all, 'detail', 'delivery', orderId || ''] as const,
}
