import { useSendAuthCodeMutation } from '@/api/auth'
import { useTimer } from '@tookscan/hooks/useTimer'
const AUTH_CODE_TIMEOUT = 180 // 3 minutes

export const usePhoneVerfication = () => {
  const { mutateAsync } = useSendAuthCodeMutation()
  const { timeLeft, setTimeLeft, formattedTime, reset } = useTimer(0)

  const startTimer = () => {
    setTimeLeft(AUTH_CODE_TIMEOUT)
  }

  const sendAuth = async ({
    username,
    phone,
  }: {
    username: string
    phone: string
  }) => {
    try {
      await mutateAsync({ username, phone })
      startTimer()
    } catch (err) {
      console.error(err)
      reset()
      throw err
    }
  }

  return {
    sendAuth,
    timeLeft,
    setTimeLeft,
    formattedTime,
    reset,
  }
}
