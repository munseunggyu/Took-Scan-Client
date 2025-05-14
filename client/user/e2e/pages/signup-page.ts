import type { Locator, Page } from '@playwright/test'
import { TermsAgreement } from '../components/terms-agreement.js'
import type { UserData } from '../fixtures/user-data.js'

export class SignupPage {
  readonly page: Page
  readonly nameInput: Locator
  readonly phoneInput: Locator
  readonly sendCodeButton: Locator
  readonly verificationCodeInput: Locator
  readonly nextStepButton: Locator
  readonly serialIdInput: Locator
  readonly passwordInput: Locator
  readonly confirmPasswordInput: Locator
  readonly signupButton: Locator
  readonly termsComponent: TermsAgreement

  constructor(page: Page) {
    this.page = page
    this.nameInput = page.locator('input[id="username"]')
    this.phoneInput = page.locator('input[id="phone"]')
    this.sendCodeButton = page.getByRole('button', { name: '인증번호 발송' })
    this.verificationCodeInput = page.locator('input[placeholder="인증번호"]')
    this.nextStepButton = page.getByRole('button', { name: '다음' })
    this.serialIdInput = page.locator('input[id="serialId"]')
    this.passwordInput = page.locator('input[id="password"]')
    this.confirmPasswordInput = page.locator('input[id="confirmPassword"]')
    this.signupButton = page.getByRole('button', { name: '가입하기' })

    // 컴포넌트 수준 추상화 적용
    this.termsComponent = new TermsAgreement(page)
  }

  async visit(): Promise<this> {
    await this.page.goto('/auth/join')
    return this
  }

  async fillName(name: string): Promise<this> {
    await this.nameInput.fill(name)
    return this
  }

  async fillPhone(phone: string): Promise<this> {
    await this.phoneInput.fill(phone)
    return this
  }

  async sendVerificationCode(): Promise<this> {
    await Promise.all([
      this.sendCodeButton.click(),
      this.page.waitForResponse(
        (resp) => resp.url().includes('/api/auth/authentication-code'),
        { timeout: 5000 }
      ),
    ])
    return this
  }

  async enterVerificationCode(code: string): Promise<this> {
    await this.verificationCodeInput.fill(code)
    return this
  }

  async verifyCode(): Promise<this> {
    // API 응답 대기 - 변경된 엔드포인트 반영
    try {
      await this.page.waitForResponse(
        (response) =>
          response.url().includes('/api/auth/authentication-code') &&
          response.request().method() === 'PATCH',
        { timeout: 5000 }
      )
    } catch (error) {
      console.error('인증 코드 확인 중 오류 발생:', error)
    }
    return this
  }

  async goToNextStep(): Promise<this> {
    this.nextStepButton.click()
    await this.verifyCode()

    return this
  }

  async fillSerialId(serialId: string): Promise<this> {
    await this.serialIdInput.fill(serialId)
    return this
  }

  async fillPassword(password: string): Promise<this> {
    await this.passwordInput.fill(password)
    return this
  }

  async fillConfirmPassword(password: string): Promise<this> {
    await this.confirmPasswordInput.fill(password)
    return this
  }

  async submitSignup(): Promise<this> {
    await Promise.all([
      this.signupButton.click(),
      this.page.waitForResponse(
        (response) =>
          response.url().includes('/api/auth/users/sign-up-default') &&
          response.request().method() === 'POST',
        { timeout: 5000 }
      ),
    ])

    return this
  }

  // 전체 회원가입 프로세스를 한 번에 실행하는 메서드
  async completeSignup(userData: UserData): Promise<this> {
    await this.visit()
    await this.fillName(userData.name)
    await this.fillPhone(userData.phone)
    await this.termsComponent.agreeToAll()
    await this.sendVerificationCode()
    await this.enterVerificationCode(userData.verificationCode)
    await this.goToNextStep()

    // 회원가입 단계
    await this.fillSerialId(userData.serialId)
    await this.fillPassword(userData.password)
    await this.fillConfirmPassword(userData.password)
    await this.submitSignup()

    return this
  }
}
