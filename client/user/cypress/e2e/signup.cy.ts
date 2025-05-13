import SignupPage from '../support/pages/signup-page'

describe('회원가입 프로세스', () => {
  beforeEach(() => {
    // API 모킹 설정
    cy.mockAllApis()
  })

  it('성공적인 회원가입 흐름을 완료해야 함', () => {
    // 홈페이지에서 회원가입 페이지로 이동
    cy.visit('http://localhost:3000/auth/join')
    // cy.contains('회원가입').click()
    // cy.url().should('include', '/signup')

    // 페이지 객체를 사용하여 회원가입 완료
    SignupPage.completeSignup()

    // 회원가입 성공 페이지 확인
    cy.url().should('include', '/signup/success')
    cy.contains('회원가입 완료!').should('be.visible')
  })

  it('유효성 검사 오류를 올바르게 표시해야 함', () => {
    SignupPage.visit().fillName('a').fillPhone('010123')

    // 이름 유효성 검사 오류
    cy.contains('이름은 최소 2자 이상이어야 합니다').should('be.visible')

    // 휴대폰 번호 유효성 검사 오류
    cy.contains('유효한 휴대폰 번호를 입력해주세요').should('be.visible')

    // 약관 동의 없이 인증번호 발송 버튼 비활성화 확인
    SignupPage.fillName('김테스트').fillPhone('01012345678')

    cy.contains('인증번호 발송').should('be.disabled')
  })

  it('잘못된 인증번호를 처리해야 함', () => {
    SignupPage.visit()
      .fillName('김테스트')
      .fillPhone('01012345678')
      .agreeToTerms()
      .sendVerificationCode()
      .enterVerificationCode('111111') // 잘못된 인증번호
      .verifyCode()

    // 오류 메시지 확인
    cy.contains('잘못된 인증번호입니다').should('be.visible')
  })

  it('휴대폰 번호 형식이 자동으로 포맷팅되어야 함', () => {
    SignupPage.visit().fillPhone('01012345678')

    cy.get('input[id="phone"]').should('have.value', '010-1234-5678')
  })

  it('비밀번호 보기/숨기기 토글이 작동해야 함', () => {
    SignupPage.visit().completeVerificationStep().fillPassword('Password123!')

    // 초기 상태는 비밀번호가 숨겨져 있어야 함
    cy.get('input[id="password"]').should('have.attr', 'type', 'password')

    // 토글 버튼 클릭
    cy.contains('보기').click()

    // 비밀번호가 표시되어야 함
    cy.get('input[id="password"]').should('have.attr', 'type', 'text')
  })
})
