import type { Page } from '@playwright/test'

// 페이지가 완전히 로드될 때까지 기다리는 유틸리티 함수
export async function waitForPageLoad(page: Page) {
  await page.waitForLoadState('networkidle')
}

// 요소가 화면에 표시될 때까지 기다리는 유틸리티 함수
export async function waitForElementVisible(page: Page, selector: string) {
  await page.waitForSelector(selector, { state: 'visible' })
}

// 특정 시간 동안 기다리는 유틸리티 함수
export async function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

// 모바일 장치인지 확인하는 유틸리티 함수
export async function isMobile(page: Page) {
  const viewport = page.viewportSize()
  return viewport ? viewport.width < 768 : false
}
