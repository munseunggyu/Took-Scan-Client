'use client'

import selectFile from '@/assets/images/selectFile.svg'
import uploadFile from '@/assets/images/uploadFile.svg'
import { Button } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import Image from 'next/image'
import { useRef, useState } from 'react'

interface FileUploadModalProps {
  setUploadedFileName?: (fileName: string) => void
  onUpload?: (file: File) => void
}

const FileUploadModal = ({
  setUploadedFileName,
  onUpload,
}: FileUploadModalProps) => {
  const { closeModal } = useModal()
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file && file.type === 'application/pdf') {
      setSelectedFile(file)
    }
  }

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    const file = event.dataTransfer.files[0]
    if (file && file.type === 'application/pdf') {
      setSelectedFile(file)
    }
  }

  const handleUpload = () => {
    if (!selectedFile) {
      alert('파일을 업로드해주세요.')
      return
    }

    setUploadedFileName?.(selectedFile.name)
    onUpload?.(selectedFile)
    closeModal()
  }

  return (
    <div className="flex w-full max-w-lg flex-col rounded-lg bg-white p-6">
      <h2 className="text-center text-lg font-bold">파일 업로드</h2>

      {selectedFile ? (
        <div className="mt-6 flex flex-col items-center">
          <p className="text-gray-700">{selectedFile.name}</p>
        </div>
      ) : (
        <>
          <div className="mt-6 flex items-center gap-2">
            <Image src={selectFile} alt="파일 선택" width={24} height={24} />
            <div>
              <p className="font-semibold">파일 선택</p>
              <p className="text-sm text-gray-500">
                업로드할 파일을 올려주세요.
              </p>
            </div>
          </div>

          <div
            className="mt-4 flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-blue-400 p-8"
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <Image src={uploadFile} alt="파일 업로드" width={50} height={50} />
            <p className="mt-2 text-sm text-gray-600">
              이곳을 <span className="font-bold">클릭</span> 하거나
              <br />
              <span className="font-bold">파일을 드래그</span> 하세요.
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/pdf"
              className="hidden"
              id="fileUpload"
              onChange={handleFileChange}
            />
          </div>
        </>
      )}

      <div className="mt-6 flex w-full gap-3">
        <Button
          variant="secondary"
          size="lg"
          onClick={closeModal}
          className="flex-1"
        >
          취소
        </Button>
        <Button
          variant="primary"
          size="lg"
          className="flex-1"
          onClick={() => {
            handleUpload()
            closeModal()
          }}
        >
          업로드
        </Button>
      </div>
    </div>
  )
}

export default FileUploadModal
