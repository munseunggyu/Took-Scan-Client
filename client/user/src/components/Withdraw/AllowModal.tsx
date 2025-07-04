import { Button } from '@tookscan/components'
import { deleteUser } from '../../api/auth/apis'

export const AllowModal = ({ onClose }: { onClose?: () => void }) => {
  const handleWithdraw = async () => {
    try {
      console.log('회원탈퇴 요청 시작')
      const res = await deleteUser('사용자 요청')
      console.log('회원탈퇴 요청 성공', res)
      // 로그아웃 및 세션/스토리지/쿠키 정리
      localStorage.clear()
      sessionStorage.clear()
      document.cookie.split(';').forEach(function (c) {
        document.cookie = c
          .replace(/^ +/, '')
          .replace(/=.*/, '=;expires=' + new Date().toUTCString() + ';path=/')
      })
      setTimeout(() => {
        window.location.href = '/'
        window.location.reload()
      }, 1000)
    } catch (e) {
      console.error('회원탈퇴 요청 실패', e)
      alert('회원탈퇴에 실패했습니다.')
    }
  }

  return (
    <div className="flex w-full flex-col">
      <div className="flex w-full flex-col items-center">
        <div className="w-full bg-white px-6 py-8">
          <h1 className="h1 mb-4">그동안 감사했어요!</h1>
          <p className="text-text-normal body2">
            툭스캔과 지금 헤어져도, 그대의 앞날에는 늘 꽃길만 가득하길 빌어요.
          </p>
        </div>
      </div>
      <div className="flex w-full p-6">
        <Button
          size="md"
          type="button"
          variant="primary"
          className="h2 w-full flex-1 py-4"
          onClick={handleWithdraw}
        >
          회원탈퇴
        </Button>
      </div>
    </div>
  )
}
