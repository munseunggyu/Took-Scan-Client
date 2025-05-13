/// <reference types="cypress" />

declare namespace Cypress {
  interface Chainable {
    /**
     * 인증번호 발송 API를 모킹합니다
     */
    mockVerificationCodeSend(): Chainable<void>

    /**
     * 인증번호 확인 API를 모킹합니다
     * @param code - 유효한 인증번호 (기본값: '123456')
     */
    mockVerificationCodeVerify(code?: string): Chainable<void>

    /**
     * 회원가입 API를 모킹합니다
     */
    mockSignupApi(): Chainable<void>

    /**
     * 모든 API를 모킹합니다
     */
    mockAllApis(): Chainable<void>

    /**
     * 본인인증 단계를 완료합니다
     */
    completeVerificationStep(): Chainable<void>

    /**
     * 계정 정보 입력 단계를 완료합니다
     * @param username - 사용할 아이디 (기본값: 'testuser123')
     * @param password - 사용할 비밀번호 (기본값: 'Password123!')
     */
    completeRegistrationStep(username?: string, password?: string): Chainable<void>

    /**
     * 비밀번호 필드의 가시성을 토글합니다
     * @param fieldId - 비밀번호 필드의 ID
     * @example cy.togglePasswordVisibility('password')
     */
    togglePasswordVisibility(fieldId: string): Chainable<Element>

    /**
     * 현재 화면의 스크린샷을 캡처합니다
     * @param name - 스크린샷 이름
     */
    captureScreenshot(name: string): Chainable<void>

    /**
     * 현재 DOM 상태를 로깅합니다
     */
    logDom(): Chainable<void>

    /**
     * 디버깅 정보를 로깅합니다 (URL, DOM, 스크린샷)
     */
    debugInfo(): Chainable<void>
  }
}
