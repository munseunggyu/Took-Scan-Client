'use client'

import type { PDFResponse } from '@/api/system'
import { useUpdatePassword, useValidatePDF } from '@/api/system/mutations'
import selectFileIcon from '@/assets/images/selectFile.svg'
import { TapBar } from '@/components'
import { Button, InputField } from '@tookscan/components'
import { useModal, useToast } from '@tookscan/hooks'
import Image from 'next/image'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import FileUploadModal from './FileUploadModal'

const SystemPage = () => {
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null)
  const [selectedTab, setSelectedTab] = useState(0)
  const { openModal } = useModal()
  const { showToast } = useToast()
  const {
    register,
    handleSubmit,
    formState: { isValid },
  } = useForm({
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  })
  const { mutate: updatePassword } = useUpdatePassword()
  const { mutate: validatePDF, isPending, isError } = useValidatePDF()
  const [pdfResponse, setPdfResponse] = useState<PDFResponse | null>(null)

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setPdfResponse(null)

      const formData = new FormData()
      formData.append(
        'file',
        new File([file], file.name, { type: 'application/pdf' })
      )
      validatePDF(formData, { onSuccess: (data) => setPdfResponse(data.data) })
    }
  }

  const handleUpload = (files: File[]) => {
    setPdfResponse(null)
    if (files.length > 0) {
      const fileNames = files.map((file) => file.name).join(', ')
      setUploadedFileName(fileNames)
      files.forEach((file) => {
        const formData = new FormData()
        formData.append('file', file)
        validatePDF(formData, {
          onSuccess: (data) => setPdfResponse(data.data),
        })
      })
    } else {
      showToast('파일을 업로드해주세요.', 'error')
    }
  }

  const onSubmit = handleSubmit((data) => {
    updatePassword(
      {
        old_password: data.currentPassword,
        new_password: data.newPassword,
      },
      {
        onSuccess: () => showToast('비밀번호가 변경되었습니다.', 'success'),
        onError: (error) => showToast(error.error.message, 'error'),
      }
    )
  })

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 pb-20 pt-6">
      <div className="flex flex-col gap-6 rounded-lg bg-white p-12">
        <div className="self-start">
          <TapBar
            tabs={['PDF 워터마크 조회', '비밀번호 변경']}
            selectedIndex={selectedTab}
            onChange={setSelectedTab}
          />
        </div>
        {selectedTab === 0 ? (
          <>
            <div
              className={`flex h-10 items-center text-lg font-semibold ${
                uploadedFileName ? 'text-gray-700' : 'text-error'
              }`}
            >
              {uploadedFileName ? (
                <div className="flex items-center gap-2">
                  <Image
                    src={selectFileIcon}
                    alt="파일 아이콘"
                    width={20}
                    height={20}
                  />
                  <span>{uploadedFileName}</span>
                </div>
              ) : (
                '파일이 업로드되지 않았습니다.'
              )}
            </div>

            <h2 className="text-xl font-semibold">PDF 워터마크 조회</h2>

            <div className="flex flex-col gap-6">
              <input
                type="file"
                id="fileUpload"
                className="hidden"
                onChange={handleFileUpload}
              />
              <label htmlFor="fileUpload">
                <Button
                  variant="secondary"
                  onClick={() =>
                    openModal(
                      <FileUploadModal
                        fileType="pdf"
                        setUploadedFileName={setUploadedFileName}
                        onUpload={handleUpload}
                      />
                    )
                  }
                >
                  파일 업로드
                </Button>
              </label>
            </div>

            {isPending ? (
              <p>loading...</p>
            ) : isError ? (
              <p className="text-error">서버 에러입니다</p>
            ) : pdfResponse ? (
              !pdfResponse.created_at &&
              !pdfResponse.name &&
              !pdfResponse.order_number &&
              !pdfResponse.phone_number ? (
                <p className="text-error">
                  툭스캔의 PDF 워터마크가 조회되지 않았습니다.
                </p>
              ) : (
                <div className="w-1/2 border-y border-blue-200">
                  <div className="flex border-b border-blue-200">
                    <div className="text-text-alternative w-32 bg-blue-50 px-3 py-3 text-center text-base font-semibold">
                      주문 번호
                    </div>
                    <div className="flex-1 bg-white px-3 py-3 text-base text-gray-800">
                      {pdfResponse.order_number}
                    </div>
                  </div>
                  <div className="flex border-b border-blue-200">
                    <div className="text-text-alternative w-32 bg-blue-50 px-3 py-3 text-center text-base font-semibold">
                      PDF 생성일시
                    </div>
                    <div className="flex-1 bg-white px-3 py-3 text-base text-gray-800">
                      {pdfResponse.created_at}
                    </div>
                  </div>
                  <div className="flex border-b border-blue-200">
                    <div className="text-text-alternative w-32 bg-blue-50 px-3 py-3 text-center text-base font-semibold">
                      주문자
                    </div>
                    <div className="flex-1 bg-white px-3 py-3 text-base text-gray-800">
                      {pdfResponse.name}
                    </div>
                  </div>
                  <div className="flex">
                    <div className="text-text-alternative w-32 bg-blue-50 px-3 py-3 text-center text-base font-semibold">
                      연락처
                    </div>
                    <div className="flex-1 bg-white px-3 py-3 text-base text-gray-800">
                      {pdfResponse.phone_number}
                    </div>
                  </div>
                </div>
              )
            ) : (
              <p>툭스캔 PDF 정보를 확인하기 위해 파일을 업로드해주세요.</p>
            )}
          </>
        ) : (
          <div className="w-1/2 space-y-8">
            {/* 내 정보 섹션 */}
            <div>
              <h2 className="mb-6 text-xl font-medium text-gray-900">
                내 정보
              </h2>
              <div className="flex items-center space-x-8">
                <InputField value="tookscan_admin" label="아이디" readOnly />
              </div>
            </div>

            {/* 비밀번호 변경 폼 */}
            <form onSubmit={onSubmit} className="space-y-6">
              {/* 현재 비밀번호 */}
              <InputField
                label="비밀번호"
                type="password"
                placeholder="현재 비밀번호 입력"
                {...register('currentPassword', { required: true })}
              />
              {/* 새 비밀번호 */}
              <InputField
                label="변경 비밀번호"
                type="password"
                placeholder="변경할 비밀번호 입력"
                {...register('newPassword', { required: true })}
              />

              {/* 비밀번호 확인 */}
              <InputField
                id="confirm-password"
                type="password"
                placeholder="변경할 비밀번호 입력"
                {...register('confirmPassword', { required: true })}
              />

              {/* 저장 버튼 */}
              <div className="flex justify-end pt-8">
                <Button type="submit" disabled={!isValid}>
                  저장
                </Button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}

export default SystemPage
