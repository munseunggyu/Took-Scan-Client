'use client'

import { useDeleteNotice, useGetNoticeDetail } from '@/api/notices'
import { AdminButton } from '@tookscan/components'
import { useParams, useRouter } from 'next/navigation'

export default function NoticeDetail() {
  const { noticeId } = useParams()
  const router = useRouter()

  const { data } = useGetNoticeDetail(noticeId as string)
  const { mutate: deleteNotice } = useDeleteNotice(noticeId as string)

  const notice = data?.data

  const handleList = () => {
    router.push('/notices')
  }

  const handleEdit = () => {
    router.push(`/notices/${noticeId}/edit`)
  }

  const handleDelete = () => {
    deleteNotice(undefined, {
      onSuccess: () => {
        router.replace('/notices')
      },
    })
  }

  if (!notice) {
    return
  }

  return (
    <div className="mx-auto w-full max-w-7xl">
      <div className="rounded-md border-gray-200 bg-white p-6 shadow-sm">
        <div className="mb-8">
          <h2 className="text-text-normal mb-4 text-xl font-semibold">
            공지사항 정보
          </h2>
          <div className="grid grid-cols-2 border-y border-blue-200">
            {/* Left Column */}
            <div>
              <div className="flex border-b border-blue-200">
                <div className="text-text-alternative w-32 bg-blue-50 px-3 py-3 text-center text-base font-semibold">
                  작성일
                </div>
                <div className="flex-1 bg-white px-3 py-3 text-base text-gray-800">
                  {notice.created_at}
                </div>
              </div>
              <div className="flex">
                <div className="text-text-alternative w-32 bg-blue-50 px-3 py-3 text-center text-base font-semibold">
                  공개 여부
                </div>
                <div className="flex-1 bg-white px-3 py-3 text-base text-gray-800">
                  {notice.is_public ? '공개' : '비공개'}
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div>
              <div className="flex border-b border-blue-200">
                <div className="h-12 flex-1 bg-white py-3" />
              </div>
              <div className="flex">
                <div className="text-text-alternative w-32 bg-blue-50 px-3 py-3 text-center text-base font-semibold">
                  조회수
                </div>
                <div className="flex-1 bg-white px-3 py-3 text-base text-gray-800">
                  {notice.view_count.toLocaleString()}
                </div>
              </div>
            </div>
          </div>
        </div>

        <h2 className="text-text-normal mb-4 text-xl font-semibold">
          공지사항 내용
        </h2>

        <div className="flex items-center gap-2 border-t border-blue-200">
          <div className="text-text-alternative w-32 bg-blue-50 px-3 py-3 text-center text-base font-semibold">
            제목
          </div>
          <div className="flex-1 px-3 py-3 text-base text-gray-800">
            {notice.title}
          </div>
        </div>
        <div className="flex flex-1 gap-2 border-y border-blue-200">
          <div className="text-text-alternative flex w-32 flex-col items-center justify-center bg-blue-50 px-3 py-3 text-base font-semibold">
            내용
          </div>
          <div className="flex-1 whitespace-pre-wrap break-words px-3 py-3 text-base text-gray-800">
            {notice.content}
          </div>
        </div>

        {/* Bottom Buttons */}
        <div className="mt-8 flex justify-center gap-3">
          <AdminButton
            variant="secondary"
            size="md"
            className="w-[116px]"
            onClick={handleDelete}
            disabled={notice.is_public}
            isError
          >
            삭제
          </AdminButton>
          <AdminButton
            variant="secondary"
            size="md"
            className="w-[116px]"
            onClick={handleList}
          >
            목록
          </AdminButton>
          <AdminButton
            variant="primary"
            size="md"
            className="w-[116px]"
            onClick={handleEdit}
          >
            수정
          </AdminButton>
        </div>
      </div>
    </div>
  )
}
