'use client'

import selectFileIcon from '@/assets/images/selectFile.svg'
import { TapBar } from '@/components'
import { Button, InputField } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import Image from 'next/image'
import { useState } from 'react'
import FileUploadModal from './FileUploadModal'

const SystemPage = () => {
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null)
  const { openModal } = useModal()

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setUploadedFileName(file.name)
    }
  }

  return (
    <div className="flex flex-col gap-6 pb-20 pt-6">
      <div className="flex flex-col gap-6 rounded-lg bg-white p-12">
        <div className="self-start">
          <TapBar
            tabs={['PDF 워터마크 검수']}
            selectedIndex={0}
            onChange={() => {}}
          />
        </div>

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

        <h2 className="text-xl font-semibold">PDF 워터마크 검수</h2>

        <div className="flex flex-col gap-6">
          <input
            type="file"
            id="fileUpload"
            className="hidden"
            onChange={handleFileUpload}
          />
          <label htmlFor="fileUpload">
            <Button
              variant="primary"
              className="px-6 py-3"
              onClick={() =>
                openModal(
                  <FileUploadModal setUploadedFileName={setUploadedFileName} />,
                )
              }
            >
              파일 업로드
            </Button>
          </label>
        </div>

        <div className="flex flex-col gap-6 pt-6">
          <div className="flex flex-col gap-1">
            <span className="text-lg font-bold text-black-700">
              사용자 이름
            </span>
            <div className="cursor-not-allowed opacity-50">
              <InputField
                type="simple"
                value="입력값"
                disabled
                onChange={() => {}}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-lg font-bold text-black-700">전화번호</span>
            <div className="cursor-not-allowed opacity-50">
              <InputField
                type="simple"
                value="010-0000-0000"
                disabled
                onChange={() => {}}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-lg font-bold text-black-700">주문번호</span>
            <div className="cursor-not-allowed opacity-50">
              <InputField
                type="simple"
                value="주문번호 값"
                disabled
                onChange={() => {}}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-lg font-bold text-black-700">
              파일 생성일시
            </span>
            <div className="cursor-not-allowed opacity-50">
              <InputField
                type="simple"
                value="2025-03-05 22:11"
                disabled
                onChange={() => {}}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SystemPage
