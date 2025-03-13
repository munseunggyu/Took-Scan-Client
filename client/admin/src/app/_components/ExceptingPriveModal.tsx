'use client'

import { Button, Confirm } from '@tookscan/components'

// #원본견적 모달#######

// 배열로 전달받아서 테이블로 표시해줍니다
// 테이블은 안꾸몄고 복구 옵션도 라벨 없습니다

// name={책 별명}
// page={페이지수}
// recoveryOption={복구옵션}
// price={가격}

interface DocumentInfo {
  name: string
  page: number
  price: number
  recoveryOption: 'DISCARD' | 'RAW' | 'SPRING'
}

interface ExceptingPriceModalProps {
  onClose: () => void
  documents: DocumentInfo[]
}

function getRecoveryLabel(option: DocumentInfo['recoveryOption']) {
  switch (option) {
    case 'DISCARD':
      return '버려주세요'
    case 'RAW':
      return '낱장으로 받을게요'
    case 'SPRING':
      return '스프링으로 묶어주세요'
    default:
      return option
  }
}

const ExceptingPriceModal = ({
  onClose,
  documents,
}: ExceptingPriceModalProps) => {
  return (
    <Confirm title="원본 견적">
      <div className="flex w-full flex-col items-center justify-center gap-6">
        {/* 테이블 영역 */}
        <div className="w-full overflow-x-auto rounded-md border">
          <table className="w-full text-left text-sm text-gray-700">
            <thead className="bg-gray-100 text-gray-600">
              <tr>
                <th className="p-2">책 별명</th>
                <th className="p-2">페이지 수</th>
                <th className="p-2">복구옵션</th>
                <th className="p-2">가격</th>
              </tr>
            </thead>
            <tbody>
              {documents.map((doc, idx) => (
                <tr
                  key={idx}
                  className="border-b last:border-none hover:bg-gray-50"
                >
                  <td className="p-2">
                    {idx + 1}. {doc.name}
                  </td>
                  <td className="p-2">{doc.page}</td>
                  <td className="p-2">
                    {getRecoveryLabel(doc.recoveryOption)}
                  </td>
                  <td className="p-2">{doc.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex w-full gap-3">
          <Button
            className="flex-1"
            variant="primary"
            size="md"
            onClick={onClose}
          >
            확인
          </Button>
        </div>
      </div>
    </Confirm>
  )
}

export default ExceptingPriceModal
