'use client'

import type { CreateNoticeReqType } from '@/api/notices'
import { useGetNoticeDetail, useUpdateNotice } from '@/api/notices'
import { AdminButton, InputField, ToggleButton } from '@tookscan/components'
import { useParams, useRouter } from 'next/navigation'
import { Controller, useForm } from 'react-hook-form'

export default function NoticeEditPage() {
  const { noticeId } = useParams()
  const router = useRouter()
  const { data } = useGetNoticeDetail(noticeId as string)
  const { register, control, handleSubmit, formState } =
    useForm<CreateNoticeReqType>({
      defaultValues: {
        is_public: false,
        title: '',
        content: '',
      },
      values: {
        is_public: !!data?.data.is_public,
        title: data?.data.title || '',
        content: data?.data.content || '',
      },
    })

  const notice = data?.data

  const { mutate: updateNotice } = useUpdateNotice(noticeId as string)

  const onBack = () => {
    router.back()
  }

  const onSubmit = handleSubmit((data) => {
    if (!notice) return

    updateNotice(data, {
      onSuccess: () => {
        router.push(`/notices/${noticeId}`)
      },
    })
  })

  if (!notice) {
    return
  }

  return (
    <div>
      <form onSubmit={onSubmit}>
        <div className="rounded-lg border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-8">
            <div className="mb-4 flex items-center">
              <h2 className="text-text-normal w-32 text-xl font-semibold">
                공개 여부
              </h2>

              <Controller
                name="is_public"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <div className="flex items-center gap-2">
                    <ToggleButton
                      checked={value}
                      onChange={(checked) => onChange(checked)}
                    />
                    <span className="body2">{value ? '공개' : '비공개'}</span>
                  </div>
                )}
              />
            </div>
            <div>
              <div>
                <div className="flex items-center gap-2">
                  <div className="text-text-alternative w-32 border-y border-blue-200 bg-blue-50 px-3 py-3 text-center text-base font-semibold">
                    제목
                  </div>
                  <InputField
                    {...register('title', { required: true })}
                    maxLength={30}
                    placeholder="공지사항 제목을 입력해주세요."
                    className="flex-1"
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <div className="text-text-alternative w-32 border-y border-blue-200 bg-blue-50 px-3 py-3 text-center text-base font-semibold">
                  내용
                </div>
                <div className="flex-1 space-y-2">
                  <textarea
                    {...register('content', { required: true })}
                    placeholder="공지사항 내용을 입력해주세요."
                    className="body2 border-black-200 w-full rounded-md border bg-white px-4 py-2 outline-none transition-all duration-200 md:rounded-lg md:px-[18px] md:py-3"
                    rows={10}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Buttons */}
          <div className="mt-8 flex justify-center gap-3">
            <AdminButton
              variant="secondary"
              size="md"
              className="w-[116px]"
              onClick={onBack}
              type="button"
              isError
            >
              취소
            </AdminButton>
            <AdminButton
              variant="secondary"
              size="md"
              className="w-[116px]"
              type="button"
              onClick={() => router.push('/notices')}
            >
              목록
            </AdminButton>
            <AdminButton
              variant="primary"
              size="md"
              className="w-[116px]"
              type="submit"
              disabled={!formState.isValid}
            >
              저장
            </AdminButton>
          </div>
        </div>
      </form>
    </div>
  )
}
