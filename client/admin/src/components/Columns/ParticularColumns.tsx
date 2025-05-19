'use client'

import { getPdf, getScanStatus, manualPdf, postOrderScan } from '@/api'
import FileUploadModal from '@/app/(afterLogin)/system/FileUploadModal'
import type { RealDocument } from '@/types/api'
import type { ColumnDef } from '@tanstack/react-table'
import { Button, Icon, ScanStatusTag } from '@tookscan/components'
import { CheckButton } from '@tookscan/components/ui/CheckButton'
import { useModal } from '@tookscan/hooks'
import type { ScanStatus } from '@tookscan/types'
import { memo, useEffect, useState } from 'react'
import DropDown from '../DropDown'
import { ScanButton } from '../ScanButton'

interface Particular extends RealDocument {
  scanButton: string
  isChecked: boolean
}

export const ParticularColumns = (
  onSelectDocument: (documentId: number, isSelected: boolean) => void,
  editMode: boolean,
  changeDocumentsData: (
    name: string,
    value: string | number,
    id: number
  ) => void
): ColumnDef<Particular>[] => {
  return [
    {
      accessorKey: 'isChecked',
      enableSorting: false,
      header: ({ table }) => (
        <CheckButton
          isChecked={table.getIsAllPageRowsSelected()}
          onClick={() => table.toggleAllPageRowsSelected()}
          size="lg"
        />
      ),
      cell: ({ row }) => {
        const isSelected = row.getIsSelected()
        return (
          <CheckButton
            isChecked={isSelected}
            onClick={() => {
              row.toggleSelected()
              onSelectDocument(row.original.id, !isSelected)
            }}
            size="lg"
          />
        )
      },
      size: 50,
    },
    {
      accessorKey: 'name',
      header: '책별명',
      cell: ({ row }) => {
        const name = row.getValue('name') as string
        const id = row.original.id as number
        const [localValue, setLocalValue] = useState(name)
        return !editMode ? (
          name
        ) : (
          <input
            value={localValue}
            className={'w-full rounded-md border p-2 outline-none'}
            disabled={!editMode}
            onChange={(e) => {
              setLocalValue(e.target.value)
            }}
            onBlur={() => {
              changeDocumentsData('name', localValue, id)
            }}
            type="text"
            inputMode="text"
          />
        )
      },
    },
    {
      accessorKey: 'page_count',
      header: '페이지수',
      cell: memo(({ row }) => {
        const page_count = row.getValue('page_count') as number
        const id = row.original.id as number
        const [localValue, setLocalValue] = useState(page_count)
        return !editMode ? (
          page_count
        ) : (
          <input
            value={localValue}
            className={'w-full rounded-md border p-2 outline-none'}
            disabled={!editMode}
            type="number"
            inputMode="numeric"
            pattern="[0-9]*"
            onChange={(e) => {
              setLocalValue(Number(e.target.value))
            }}
            onBlur={() => {
              changeDocumentsData('page_count', localValue, id)
            }}
          />
        )
      }),
    },
    {
      accessorKey: 'recovery_option',
      header: '복구옵션',
      enableSorting: false,
      cell: ({ row }) => {
        const id = row.original.id as number
        const recovery_option = row.getValue('recovery_option') as string
        const getRecoveryLabel = (option: string) => {
          switch (option) {
            case 'DISCARD':
              return '버려주세요'
            case 'RAW':
              return '낱장'
            case 'SPRING':
              return '스프링'
            default:
              return option
          }
        }

        const options = [
          {
            label: getRecoveryLabel('DISCARD'),
            value: 'DISCARD',
          },
          {
            label: getRecoveryLabel('RAW'),
            value: 'RAW',
          },
          {
            label: getRecoveryLabel('SPRING'),
            value: 'SPRING',
          },
        ]

        return !editMode ? (
          <div className="bg-blue-secondary text-blue-primary flex w-fit items-center justify-center rounded-lg p-[0.5rem]">
            {getRecoveryLabel(recovery_option)}
          </div>
        ) : (
          <div className="relative">
            <DropDown
              options={options}
              onChange={(value) => {
                changeDocumentsData('recovery_option', value as string, id)
              }}
            >
              <div className="flex items-center gap-1">
                {getRecoveryLabel(recovery_option)}
                <Icon
                  id="control"
                  className="text-text-assistive relative bottom-[2px] rotate-180"
                  width={16}
                  height={16}
                />
              </div>
            </DropDown>
          </div>
        )
      },
    },
    {
      accessorKey: 'price',
      header: '가격',
      cell: ({ row }) => {
        const value = row.getValue('price')
        return <div>{Number(value).toLocaleString()}</div>
      },
    },
    {
      accessorKey: 'additional_price',
      header: '추가금액',
      cell: ({ row }) => {
        const additional_price = row.getValue('additional_price') as number
        const id = row.original.id as number
        const [localValue, setLocalValue] = useState(additional_price)
        return !editMode ? (
          additional_price
        ) : (
          <input
            value={localValue}
            className={'w-full rounded-md border p-2 outline-none'}
            disabled={!editMode}
            type="number"
            onChange={(e) => {
              setLocalValue(Number(e.target.value))
            }}
            onBlur={() => {
              changeDocumentsData('additional_price', localValue, id)
            }}
          />
        )
      },
    },
    {
      accessorKey: 'scan_status',
      header: '스캔결과',
      enableSorting: false,
      cell: ({ row }) => {
        const scan_status = row.getValue('scan_status') as ScanStatus
        const id = row.original.id as number
        const options = [
          {
            value: 'UNABLE',
            label: '스캔 불가',
          },
          { label: '스캔 가능', value: 'ENABLE' },
          { label: '스캔 중', value: 'IN_PROGRESS' },
          { label: '스캔 완료', value: 'COMPLETED' },
          { label: '스캔 실패', value: 'FAILED' },
        ]

        return editMode ? (
          <DropDown
            options={options}
            onChange={(value) => {
              changeDocumentsData('scan_status', value as string, id)
            }}
          >
            <div className="flex items-center gap-1">
              <ScanStatusTag status={scan_status} />
              <Icon
                id="control"
                className="text-text-assistive relative bottom-[2px] rotate-180"
                width={16}
                height={16}
              />
            </div>
          </DropDown>
        ) : (
          <ScanStatusTag status={scan_status} />
        )
      },
    },
    {
      // 여기서 스캔상태에 따른 버튼 렌더링
      accessorKey: 'scanButton',
      header: '스캔버튼',
      enableSorting: false,
      cell: ({ row }) => {
        // 현재 스캔 상태
        const scanStatus = row.original.scan_status
        const [status, setStatus] = useState(scanStatus)

        // await getScanStatus(String(row.original.id))
        const handleStartScan = async () => {
          try {
            const response = await postOrderScan(String(row.original.id))
            if (response.success) setStatus('IN_PROGRESS')
          } catch (error) {
            console.error('스캔 시작 요청 에러:', error)
          }
        }
        const fallingScan = () => {
          const intervalId = setInterval(async () => {
            try {
              const status = await getScanStatus(String(row.original.id))
              if (!status.data.status) {
                clearInterval(intervalId)
                return
              }
              setStatus(status.data.status)
              if (
                status.data.status === 'COMPLETED' ||
                status.data.status === 'FAILED'
              ) {
                setStatus(status.data.status)
                clearInterval(intervalId)
              }
            } catch (error) {
              clearInterval(intervalId)
              console.error('스캔 상태 조회 에러:', error)
            }
          }, 3000)
        }
        // await getScanStatus(String(row.original.id))

        const handleCheckFile = async () => {
          try {
            const response = await getPdf(String(row.original.id))
            if (response.success && response.data?.pdf_url) {
              window.open(response.data.pdf_url, '_blank')
            }
          } catch (error) {
            alert(`스캔 상태 조회 에러: ${String(error)}`)
          }
        }

        useEffect(() => {
          if (status === 'IN_PROGRESS') {
            fallingScan()
          }
        }, [status])

        // 추후 변경 예정
        switch (status) {
          case 'UNABLE':
            return (
              <div className="flex gap-2">
                <ScanButton type="workWait" disabled />
                {/* 추후 제거 */}
                <ScanButton type="checkFile" onClick={handleCheckFile} />
              </div>
            )

          case 'ENABLE':
            return (
              <div className="flex gap-2">
                <ScanButton type="startScan" onClick={handleStartScan} />
                {/* 추후 제거 */}
                <ScanButton type="checkFile" onClick={handleCheckFile} />
              </div>
            )

          case 'IN_PROGRESS':
            return (
              <div className="flex gap-2">
                <ScanButton type="scanning" disabled />
                {/* 추후 제거 */}
                <ScanButton type="checkFile" onClick={handleCheckFile} />
              </div>
            )

          case 'COMPLETED':
            return (
              <div className="flex gap-2">
                <ScanButton type="redoWork" onClick={handleStartScan} />
                <ScanButton type="checkFile" onClick={handleCheckFile} />
              </div>
            )

          case 'FAILED':
            return (
              <div className="flex gap-2">
                <ScanButton type="redoWork" onClick={handleStartScan} />
                {/* 추후 제거 */}
                <ScanButton type="checkFile" onClick={handleCheckFile} />
              </div>
            )

          default:
            return null
        }
      },
    },
    {
      accessorKey: 'id',
      header: '수동 업로드',
      enableSorting: false,
      cell: ({ row }) => {
        const { openModal } = useModal()
        const id = row.getValue('id') as string

        const handleFileUpload = async (file: File) => {
          if (file) {
            await manualPdf(id, file)
            alert('수동 업로드 완료')
          }
        }

        return (
          <div className="flex flex-col gap-6">
            <label htmlFor="fileUpload">
              <Button
                variant="primary"
                className="px-6 py-3"
                onClick={() =>
                  openModal(<FileUploadModal onUpload={handleFileUpload} />)
                }
              >
                파일 업로드
              </Button>
            </label>
          </div>
        )
      },
    },
  ]
}
