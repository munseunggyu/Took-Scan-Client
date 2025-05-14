import type { Locator, Page } from '@playwright/test'

export class TermsAgreement {
  readonly page: Page
  readonly allTermsCheckbox: Locator

  constructor(page: Page) {
    this.page = page
    this.allTermsCheckbox = page.getByText('툭스캔 약관 전체 동의')
  }

  /**
   * 모든 약관에 동의합니다.
   */
  async agreeToAll(): Promise<void> {
    await this.allTermsCheckbox.check()
    // 약관 접기 상태 확인
    await this.page.waitForTimeout(300) // 애니메이션 대기
  }
}
