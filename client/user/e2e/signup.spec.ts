import { expect, test } from '@playwright/test'
import { TEST_USERS } from './fixtures/user-data'
import { apiHandlers } from './mocks/api-handlers'
import { SignupPage } from './pages/signup-page'

test.describe('회원가입 프로세스', () => {
  test.beforeEach(async ({ page, context }) => {
    // 인증번호 발송 API (POST)
    await context.route('**/api/auth/authentication-code', (route) => {
      if (route.request().method() === 'POST') {
        apiHandlers.verificationSend(route)
      }
      // 인증번호 확인 API (PATCH) - 동일한 엔드포인트에 다른 HTTP 메서드
      else if (route.request().method() === 'PATCH') {
        apiHandlers.verificationVerify(route)
      } else {
        route.continue()
      }
    })

    // 회원가입 API (POST)
    await context.route('**/api/auth/users/sign-up-default', (route) => {
      if (route.request().method() === 'POST') {
        apiHandlers.signup(route)
      } else {
        route.continue()
      }
    })
  })

  test('성공적인 회원가입 흐름을 완료해야 함', async ({ page }) => {
    // 홈페이지에서 회원가입 페이지로 이동
    await page.goto('/auth/join')

    // 페이지 객체를 사용하여 회원가입 완료
    const signupPage = new SignupPage(page)
    await signupPage.completeSignup(TEST_USERS.valid)

    // 회원가입 성공 페이지 확인
    await expect(page).toHaveURL(/\/join\/success/)
    await expect(page.getByText('가입성공!')).toBeVisible()
  })

  test('잘못된 인증번호를 처리해야 함', async ({ page }) => {
    const signupPage = new SignupPage(page)
    const { name, phone } = TEST_USERS.valid
    const { verificationCode } = TEST_USERS.invalid

    await signupPage.visit()
    await signupPage.fillName(name)
    await signupPage.fillPhone(phone)
    await signupPage.termsComponent.agreeToAll()
    await signupPage.sendVerificationCode()
    await signupPage.enterVerificationCode(verificationCode) // 잘못된 인증번호
    await signupPage.goToNextStep()

    // 오류 메시지 확인
    await expect(
      page.getByText('알 수 없는 오류가 발생했습니다.')
    ).toBeVisible()
  })

  test('휴대폰 번호 형식이 자동으로 포맷팅되어야 함', async ({ page }) => {
    const signupPage = new SignupPage(page)

    await signupPage.visit()
    await signupPage.fillPhone('01012345678')

    // 입력 필드의 값 확인
    const phoneInput = page.locator('input[id="phone"]')
    await expect(phoneInput).toHaveValue('010-1234-5678')
  })
})
