import SignupPage from '../support/pages/signup-page'

describe('회원가입 프로세스', () => {
  beforeEach(() => {
    // API 모킹 설정
    cy.mockAllApis()
  })

  it('성공적인 회원가입 흐름을 완료해야 함', () => {
    // 홈페이지에서 회원가입 페이지로 이동
    cy.visit('/auth/join')

    // 페이지 객체를 사용하여 회원가입 완료
    SignupPage.completeSignup()

    // 회원가입 성공 페이지 확인
    cy.url().should('include', '/join/success')
    cy.contains('가입성공!').should('be.visible')
  })

  it('잘못된 인증번호를 처리해야 함', () => {
    SignupPage.visit()
      .fillName('김테스트')
      .fillPhone('01012345678')
      .agreeToTerms()
      .sendVerificationCode()
      .enterVerificationCode('111111') // 잘못된 인증번호
      .goToNextStep()

    // 오류 메시지 확인
    cy.contains('알 수 없는 오류가 발생했습니다.').should('be.visible')
  })

  it('휴대폰 번호 형식이 자동으로 포맷팅되어야 함', () => {
    SignupPage.visit().fillPhone('01012345678')

    cy.get('input[id="phone"]').should('have.value', '010-1234-5678')
  })
})
