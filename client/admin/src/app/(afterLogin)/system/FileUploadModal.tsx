'use client'

import selectFile from '@/assets/images/selectFile.svg'
import uploadFile from '@/assets/images/uploadFile.svg'
import { Button } from '@tookscan/components'
import { useModal } from '@tookscan/hooks'
import Image from 'next/image'
import { useRef, useState } from 'react'

interface FileUploadModalProps {
  setUploadedFileName?: (fileName: string) => void
  onUpload?: (files: File[]) => void
  fileType?: 'pdf' | 'excel' // 파일 타입 props 추가
}

const FileUploadModal = ({
  setUploadedFileName,
  onUpload,
  fileType = 'pdf', // 기본값은 pdf
}: FileUploadModalProps) => {
  const multiple = true
  const { closeModal } = useModal()
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || [])

    // 파일 타입에 따른 필터링
    const filteredFiles = files.filter((file) => {
      if (fileType === 'pdf') {
        return file.type === 'application/pdf'
      } else if (fileType === 'excel') {
        return (
          file.type ===
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ||
          file.type === 'application/vnd.ms-excel' ||
          file.name.endsWith('.xlsx') ||
          file.name.endsWith('.xls')
        )
      }
      return false
    })

    if (multiple) {
      setSelectedFiles((prev) => [...prev, ...filteredFiles])
    } else {
      setSelectedFiles(filteredFiles.slice(0, 1))
    }
  }

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    const files = Array.from(event.dataTransfer.files)

    // 파일 타입에 따른 필터링
    const filteredFiles = files.filter((file) => {
      if (fileType === 'pdf') {
        return file.type === 'application/pdf'
      } else if (fileType === 'excel') {
        return (
          file.type ===
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ||
          file.type === 'application/vnd.ms-excel' ||
          file.name.endsWith('.xlsx') ||
          file.name.endsWith('.xls')
        )
      }
      return false
    })

    if (multiple) {
      setSelectedFiles((prev) => [...prev, ...filteredFiles])
    } else {
      setSelectedFiles(filteredFiles.slice(0, 1))
    }
  }

  const removeFile = (index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const handleUpload = () => {
    if (selectedFiles.length === 0) {
      alert('파일을 업로드해주세요.')
      return
    }

    if (multiple) {
      const fileNames = selectedFiles.map((file) => file.name).join(', ')
      setUploadedFileName?.(fileNames)
    } else {
      setUploadedFileName?.(selectedFiles[0].name)
    }

    onUpload?.(selectedFiles)
    closeModal()
  }

  return (
    <div className="flex w-full max-w-lg flex-col rounded-lg bg-white p-6">
      <h2 className="text-center text-lg font-bold">파일 업로드</h2>

      {selectedFiles.length > 0 ? (
        <div className="mt-6 flex flex-col gap-2">
          <p className="font-semibold">선택된 파일:</p>
          {selectedFiles.map((file, index) => (
            <div
              key={index}
              className="flex items-center justify-between rounded border p-2"
            >
              <p className="text-gray-700">{file.name}</p>
              <button
                onClick={() => removeFile(index)}
                className="text-red-500 hover:text-red-700"
              >
                삭제
              </button>
            </div>
          ))}
        </div>
      ) : (
        <>
          <div className="mt-6 flex items-center gap-2">
            <Image src={selectFile} alt="파일 선택" width={24} height={24} />
            <div>
              <p className="font-semibold">파일 선택</p>
              <p className="text-sm text-gray-500">
                {fileType === 'pdf'
                  ? multiple
                    ? '업로드할 PDF 파일들을 올려주세요.'
                    : '업로드할 PDF 파일을 올려주세요.'
                  : multiple
                    ? '업로드할 엑셀 파일들을 올려주세요.'
                    : '업로드할 엑셀 파일을 올려주세요.'}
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
              accept={
                fileType === 'pdf'
                  ? 'application/pdf'
                  : '.xlsx,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel'
              }
              multiple={multiple}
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
