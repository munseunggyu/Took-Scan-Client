'use client'

import { useDevice } from '@/components/common/DeviceProvider'
import { topHeightSize } from '@/utils/constants'
import { Icon } from '@tookscan/components'
import clsx from 'clsx'

export const ProgressHeader = ({
  title,
  prgressWidth,
  handlePrevPage,
}: {
  title: string
  prgressWidth: string
  handlePrevPage: () => void
}) => {
  const { isMobile } = useDevice()
  if (!isMobile)
    return (
      <div className="z-50">
        <div
          className={clsx(
            'fixed left-0 top-[90px] flex w-full items-center justify-center'
          )}
        >
          <div
            className={clsx(
              'absolute bottom-0 left-0 h-[6px] rounded-r-[100px] bg-[#5592FC]',
              `w-[${prgressWidth}]`
              //   { 'w-1/2': step === 1, 'w-full': step === 2 }
            )}
          />
        </div>
      </div>
    )
  return (
    <>
      <div className="z-50 lg:hidden">
        <div
          className={clsx(
            'fixed left-0 flex w-full items-center justify-center bg-white p-5',
            topHeightSize
          )}
        >
          <button type="button" onClick={handlePrevPage}>
            <Icon
              id="chevron-left"
              className="absolute left-5 top-1/2 size-6 -translate-y-1/2"
            />
          </button>
          <p className="h2 text-text-normal">{title}</p>
          <div
            className={clsx(
              'absolute bottom-0 left-0 h-[6px] rounded-r-[100px] bg-[#5592FC]',
              `w-[${prgressWidth}]`
              //   { 'w-1/2': step === 1, 'w-full': step === 2 }
            )}
          />
        </div>
      </div>
      <div
        className={clsx(
          'flex w-full items-center',

          topHeightSize
        )}
      />
    </>
  )
}
