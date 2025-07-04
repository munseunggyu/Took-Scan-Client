import { Button } from '@tookscan/components'
import Link from 'next/link'
import { Icon } from '@tookscan/components'
import { deleteUser } from '../../api/auth/apis'

export const DeliveryCheckModal = ({
  onClose,
  onCheckDelivery,
}: {
  onClose: () => void
  onCheckDelivery: () => void
}) => {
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
    <div>
      <div className="flex w-full flex-col items-center">
        <div className="w-full bg-white p-8">
          <h1 className="h1 mb-4">
            책은 받으셨나요? <br />
            탈퇴 전 택배 정보를 확인해주세요.
          </h1>
          <p className="text-text-normal body2">
            탈퇴하시면 회원님의 모든 정보가 삭제돼요. 더이상 보내드린 택배
            정보를 확인할 수 없어요.
          </p>
          <div className="btn2 text-text-alternative flex flex-row">
            <Link href="/profile/order">내 주문목록 확인하기</Link>
            <Icon id="chevron-right" width={16} height={16} />
          </div>
        </div>
      </div>
      <div className="flex w-full flex-row gap-2 px-6 py-5">
        <Button
          className="w-full"
          size="md"
          variant="secondary"
          onClick={onClose}
        >
          아니오, 확인 안했어요
        </Button>
        <Button
          className="w-full"
          size="md"
          variant="primary"
          onClick={handleWithdraw}
        >
          네, 배송 확인했어요
        </Button>
      </div>
    </div>
  )
}
