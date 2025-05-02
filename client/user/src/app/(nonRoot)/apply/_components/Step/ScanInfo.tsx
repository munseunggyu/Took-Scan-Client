'use client'

import { Restore, Section } from '@/app/(nonRoot)/apply/_components'
import type { Books } from '@/types/book'
import { InputField, TitleLabel } from '@tookscan/components'
import { useIsMobile } from '@tookscan/hooks'
import clsx from 'clsx'
import type { FormEvent } from 'react'
import { useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { useApplyFunnelStore } from '../../_stores/useApplyFunnelStore'

const restoreOptions = [
  { type: 'DISCARD', title: '버려줘요', price: 0 },
  { type: 'RAW', title: '낱장으로 받을게요', price: 0 },
  { type: 'SPRING', title: '스프링으로 묶어주세요', price: 4000 },
]

interface ScanInfoProps {
  goToNextStep: () => void
}

const ScanInfo = ({ goToNextStep }: ScanInfoProps) => {
  const { context, setStep } = useApplyFunnelStore()
  const { isLargeScreen } = useIsMobile()
  const [currentBook, setCurrentBook] = useState<Books>({
    name: '',
    pages: undefined,
    restoreOption: undefined,
    isChecked: true,
  })

  if (typeof window !== 'undefined') {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ;(window as any).__scanFormValid =
      currentBook.name && currentBook.pages && currentBook.restoreOption
  }

  const handleChange = (
    key: keyof Books,
    value: string | number | undefined
  ) => {
    setCurrentBook((prev) => ({ ...prev, [key]: value }))
  }

  const handleReset = () => {
    setCurrentBook({
      name: '',
      pages: undefined,
      restoreOption: undefined,
      isChecked: true,
    })
  }

  const handleCart = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!isLargeScreen) {
      goToNextStep()
    }

    setStep({
      ...context,
      books: [...(context.books || []), { ...currentBook, id: uuidv4() }],
    })
    handleReset()

    setTimeout(() => {
      const bannerElement = document.querySelector(
        '.apply-banner'
      ) as HTMLElement | null

      if (bannerElement) {
        window.scrollTo({
          top: bannerElement.offsetTop + bannerElement.offsetHeight,
          behavior: 'smooth',
        })
      }
    }, 100)
  }

  return (
    <form
      id="scan-form"
      onSubmit={handleCart}
      className="flex w-full flex-col gap-4 px-4"
    >
      <Section>
        <TitleLabel
          size="lg"
          type="required"
          title="1. 책 별명"
          description="맡겨주실 책의 제목을 적어주세요."
        />
        <InputField
          type="simple"
          value={currentBook.name}
          suffix={`${currentBook.name.length}/30`}
          onChange={(e) => handleChange('name', e.target.value.slice(0, 30))}
          placeholder="아낌없이 주는 나무"
          className="max-w-full"
        />
      </Section>
      <Section>
        <TitleLabel
          size="lg"
          type="required"
          title="2. 페이지 수"
          description="툭스캔에 도착하면 검수를 거쳐 최종 견적이 업데이트됩니다."
        />
        <InputField
          type="simple"
          value={currentBook.pages || ''}
          suffix="page"
          onChange={(e) =>
            /^\d*$/.test(e.target.value)
              ? handleChange(
                  'pages',
                  e.target.value ? Number(e.target.value) : undefined
                )
              : null
          }
          placeholder="700"
          helperText="1페이지 / 10원"
          className="max-w-full"
        />
      </Section>
      <Section>
        <TitleLabel size="lg" type="required" title="3. 책 복원 옵션 선택" />
        <div className={clsx('flex flex-col gap-2')}>
          {restoreOptions.map(({ type, title, price }, index) => (
            <div className="flex flex-col" key={index}>
              <Restore
                type={type as 'RAW' | 'SPRING' | 'DISCARD'}
                title={title}
                price={price}
                isClicked={currentBook.restoreOption === type}
                onClick={() => handleChange('restoreOption', type)}
              />
            </div>
          ))}
        </div>
      </Section>
    </form>
  )
}

export default ScanInfo
