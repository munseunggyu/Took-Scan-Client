'use client'

import type { NavigateOptions } from 'next/dist/shared/lib/app-router-context.shared-runtime'
import { useRouter } from 'next/navigation'
import { useCallback, useEffect, useRef } from 'react'
import { useAsyncConfirmDialog } from '.'

export const ConfirmLeaveSheet = ({
  isConfirm,
  validationFn,
}: {
  isConfirm: boolean
  validationFn?: () => boolean
}) => {
  const { openAsyncDialog } = useAsyncConfirmDialog()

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
      const good = await openAsyncDialog('나가기', '나가시겠습니까?')
      if (good) {
        originPush(href, options)
        return
      }
    }
    router.push = newPush
    return () => {
      router.push = originPush
    }
  }, [isConfirm, openAsyncDialog, router])

  // 뒤로가기 이벤트 막기
  const isClickedFirst = useRef(false)

  const handlePopState = useCallback(async () => {
    const isNotValid = validationFn?.()
    if (isNotValid) {
      history.pushState(null, '', '')
      return
    }
    if (!isConfirm) {
      const good = await openAsyncDialog('나가기', '나가시겠습니까?')
      if (!good) {
        history.pushState(null, '', '')
        return
      }
    }
    history.back()
  }, [isConfirm, openAsyncDialog])

  useEffect(() => {
    if (!isClickedFirst.current) {
      history.pushState(null, '', '')
      isClickedFirst.current = true
    }
  }, [])

  useEffect(() => {
    console.log('handlePopState')
    window.addEventListener('popstate', handlePopState)
    return () => {
      window.removeEventListener('popstate', handlePopState)
    }
  }, [handlePopState])

  return null
}
