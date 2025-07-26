import type { ColumnDef } from '@tanstack/react-table'
import type { Notice } from '@/types/api/notices'
import type { ColumnDef } from '@tanstack/react-table'
import { formatDate } from '@tookscan/components'

export const NoticeColumns = (): ColumnDef<Notice>[] => [
  {
    accessorKey: 'id',
    header: '번호',
    cell: ({ row }) => {
      return <div className="text-center">{row.index + 1}</div>
    },
  },
  {
    accessorKey: 'title',
    header: '제목',
    cell: ({ row }) => {
      return (
        <div className="max-w-xs truncate" title={row.original.title}>
          {row.original.title}
        </div>
      )
    },
  },
  {
    accessorKey: 'content',
    header: '내용 미리보기',
    cell: ({ row }) => {
      const content = row.original.content
      const preview =
        content.length > 50 ? `${content.substring(0, 50)}...` : content
      return (
        <div className="max-w-xs truncate" title={content}>
          {preview}
        </div>
      )
    },
  },
  {
    accessorKey: 'is_public',
    header: '공개여부',
    cell: ({ row }) => {
      return (
        <div className="text-center">
          <span
            className={`inline-block rounded-full px-2 py-1 text-xs font-medium ${
              row.original.is_public
                ? 'bg-green-100 text-green-800'
                : 'bg-gray-100 text-gray-800'
            }`}
          >
            {row.original.is_public ? '공개' : '비공개'}
          </span>
        </div>
      )
    },
  },
  {
    accessorKey: 'view_count',
    header: '조회수',
    cell: ({ row }) => {
      return (
        <div className="text-center">
          {row.original.view_count.toLocaleString()}
        </div>
      )
    },
  },
  {
    accessorKey: 'created_at',
    header: '작성일',
    cell: ({ row }) => {
      return (
        <div className="text-center">
          {formatDate(new Date(row.original.created_at))}
        </div>
      )
    },
  },
]
