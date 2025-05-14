import type { Route } from '@playwright/test'
import { TEST_USERS } from '../fixtures/user-data'

/**
 * API 요청을 모킹하는 핸들러 모음
 */
export const apiHandlers = {
  /**
   * 인증번호 발송 API 모킹
   */
  verificationSend: async (route: Route) => {
    // 성공 응답
    await route.fulfill({
      status: 200,
      body: JSON.stringify({
        success: true,
        requestId: `mock-request-${Date.now()}`,
        expiresIn: 180, // 3분
      }),
    })
  },

  /**
   * 인증번호 확인 API 모킹
   */
  verificationVerify: async (route: Route) => {
    const requestBody = JSON.parse(route.request().postData() || '{}')

    // 올바른 인증번호는 '123456'로 가정
    if (requestBody.authentication_code === TEST_USERS.valid.verificationCode) {
      await route.fulfill({
        status: 200,
        body: JSON.stringify({
          success: true,
          verified: true,
          token: 'mock-verification-token-123456',
        }),
      })
    } else {
      await route.fulfill({
        status: 400,
        body: JSON.stringify({
          success: false,
          message: '알 수 없는 오류가 발생했습니다.',
          code: 'INVALID_CODE',
        }),
      })
    }
  },

  /**
   * 회원가입 API 모킹
   */
  signup: async (route: Route) => {
    // 성공 응답
    await route.fulfill({
      status: 200,
      body: JSON.stringify({
        success: true,
        userId: `user_${Date.now()}`,
        username: 'testuser123',
      }),
    })
  },
}
