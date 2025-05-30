import { Button } from '@tookscan/components'
import { useBottomSheet } from '@tookscan/hooks'
import { useRouter } from 'next/navigation'
export const useNoTookScanUser = () => {
  const { open, close } = useBottomSheet()
  const router = useRouter()

  const notTookScanUser = () => {
    open(
      <div>
        <div className="space-y-4 p-8 pb-10">
          <div className="h1">
            회원 정보가 없어요
            <br />
            회원가입을 진행할까요?
          </div>
          <p className="body2">
            툭스캔에서 회원님의 정보를 찾을 수 없어요.
            <br />
            회원가입을 진행할까요?
          </p>
        </div>
        <div className="flex">
          <Button
            className="w-full rounded-none"
            size="md"
            variant="secondary"
            onClick={() => {
              router.push('/auth/login')
              close()
            }}
          >
            돌아가기
          </Button>
          <Button
            className="w-full rounded-none"
            size="md"
            variant="primary"
            onClick={() => {
              router.push('/auth/join')
              close()
            }}
          >
            회원가입 하기
          </Button>
        </div>
      </div>
    )
  }

  return { notTookScanUser }
}
