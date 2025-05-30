import { Button } from '@tookscan/components'
import { useBottomSheet } from '@tookscan/hooks'
import { useRouter } from 'next/navigation'
export const useAlreadySocialUser = () => {
  const { open, close } = useBottomSheet()
  const router = useRouter()

  const alreadySocialUser = () => {
    open(
      <div>
        <div className="space-y-4 p-8 pb-[68px]">
          <div className="h1">SNS 로그인 계정이에요</div>
          <p className="body2">
            카카오, 네이버, 구글 등 개인 계정으로 SNS 로그인을 사용하셨어요.
            SNS로 로그인해주세요.
          </p>
        </div>
        <div className="flex">
          <Button
            className="w-full rounded-none"
            size="md"
            variant="primary"
            onClick={() => {
              router.push('/auth/login')
              close()
            }}
          >
            SNS 로그인 하기
          </Button>
        </div>
      </div>
    )
  }

  return { alreadySocialUser }
}
