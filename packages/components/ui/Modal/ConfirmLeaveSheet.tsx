'use client'

import { NavigateOptions } from 'next/dist/shared/lib/app-router-context.shared-runtime'
import { useRouter } from 'next/navigation'
import { useCallback, useEffect, useRef } from 'react'
import { useAsyncConfirmDialog } from '.'

export const ConfirmLeaveSheet = ({ isConfirm }: { isConfirm: boolean }) => {
  const { openAyncDialog } = useAsyncConfirmDialog()

  const router = useRouter()

  // router.push 막기
  useEffect(() => {
    const originPush = router.push
    const newPush = async (
      href: string,
      options?: NavigateOptions | undefined
    ): Promise<void> => {
      if (isConfirm) {
        originPush(href, options)
        return
      }
      const good = await openAyncDialog('나가기', '나가시겠습니까?')
      if (good) {
        originPush(href, options)
        return
      }
    }
    router.push = newPush
    return () => {
      router.push = originPush
    }
  }, [isConfirm, openAyncDialog, router])

  // 뒤로가기 이벤트 막기
  const isClickedFirst = useRef(false)

  const handlePopState = useCallback(async () => {
    if (!isConfirm) {
      const good = await openAyncDialog('나가기', '나가시겠습니까?')
      if (!good) {
        history.pushState(null, '', '')
        return
      }
    }
    history.back()
  }, [isConfirm, openAyncDialog])

  useEffect(() => {
    if (!isClickedFirst.current) {
      history.pushState(null, '', '')
      isClickedFirst.current = true
    }
  }, [])

  useEffect(() => {
    window.addEventListener('popstate', handlePopState)
    return () => {
      window.removeEventListener('popstate', handlePopState)
    }
  }, [handlePopState])

  return null
}
