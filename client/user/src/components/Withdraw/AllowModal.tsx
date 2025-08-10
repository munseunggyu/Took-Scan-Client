import { Button } from '@tookscan/components'
import { deleteUser } from '../../api/auth/apis'

export const AllowModal = ({
  onClose,
  onWithdrawSuccess,
}: {
  onClose?: () => void
  onWithdrawSuccess?: () => void
}) => {
  const handleWithdraw = async () => {
    try {
      await deleteUser('사용자 요청')
      // 로그아웃 및 세션/스토리지/쿠키 정리
      localStorage.clear()
      sessionStorage.clear()
      document.cookie.split(';').forEach(function (c) {
        document.cookie = c
          .replace(/^ +/, '')
          .replace(/=.*/, '=;expires=' + new Date().toUTCString() + ';path=/')
      })
      if (onWithdrawSuccess) onWithdrawSuccess()
      // 모달을 먼저 닫고 홈으로 이동
      if (onClose) onClose()
      setTimeout(() => {
        // 홈으로 이동하고 현재 페이지를 히스토리에서 제거
        window.location.replace('/')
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
          <h1 className="h1 mb-4">탈퇴가 완료되었어요.</h1>
          <p className="text-text-normal body2">
            그동안 툭스캔을 이용해주셔서 감사합니다. 더 나은 서비스를 위해 계속
            고민하겠습니다.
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
          확인
        </Button>
      </div>
    </div>
  )
}
