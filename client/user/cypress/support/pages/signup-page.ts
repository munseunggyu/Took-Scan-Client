class SignupPage {
  // 페이지 방문
  visit() {
    cy.visit('/auth/join')
    return this
  }

  // 이름 입력
  fillName(name: string) {
    cy.get('input[id="username"]').clear().type(name)
    return this
  }

  // 휴대폰 번호 입력
  fillPhone(phone: string) {
    cy.get('input[id="phone"]').clear().type(phone)
    return this
  }

  // 약관 동의
  agreeToTerms(all = true) {
    if (all) {
      cy.contains('전체 동의').click()
    } else {
      // 필수 약관만 동의
      cy.contains('서비스 이용약관 (필수)').click()
      cy.contains('개인정보 수집 및 이용 동의 (필수)').click()
      cy.contains('위치기반 서비스 이용약관 (필수)').click()
    }
    return this
  }

  // 인증번호 발송
  sendVerificationCode() {
    cy.contains('인증번호 발송').should('not.be.disabled').click()
    cy.wait('@sendVerificationCode')
    return this
  }

  // 인증번호 입력
  enterVerificationCode(code: string) {
    cy.get('input[placeholder="인증번호"]').should('be.visible').type(code)
    return this
  }

  // 인증번호 확인
  verifyCode() {
    cy.contains('확인').click()
    cy.wait('@verifyCode')
    return this
  }

  // 다음 단계로 이동
  goToNextStep() {
    cy.contains('다음').should('not.be.disabled', { timeout: 10000 }).click()
    cy.wait('@verifyCode')
    return this
  }

  // 아이디 입력
  fillSerialId(serialId: string) {
    cy.get('input[id="serialId"]').clear().type(serialId)
    return this
  }

  // 비밀번호 입력
  fillPassword(password: string) {
    cy.get('input[id="password"]').clear().type(password)
    return this
  }

  // 비밀번호 확인 입력
  fillConfirmPassword(password: string) {
    cy.get('input[id="confirmPassword"]').clear().type(password)
    return this
  }

  // 가입하기 버튼 클릭
  submit() {
    cy.contains('가입하기').should('not.be.disabled').click()
    cy.wait('@registerUser')
    return this
  }

  // 본인인증 단계 완료
  completeVerificationStep(
    name = '김테스트',
    phone = '01012345678',
    code = '123456'
  ) {
    this.fillName(name)
      .fillPhone(phone)
      .agreeToTerms()
      .sendVerificationCode()
      .enterVerificationCode(code)
      .goToNextStep()
    return this
  }

  // 계정 정보 입력 단계 완료
  completeRegistrationStep(
    username = 'testuser123',
    password = 'Password123!'
  ) {
    this.fillSerialId(username)
      .fillPassword(password)
      .fillConfirmPassword(password)
      .submit()
    return this
  }

  // 뒤로가기 버튼 클릭
  clickBackButton() {
    cy.get('[data-testid="back-button"]').should('be.visible').click()
    return this
  }

  // 전체 회원가입 프로세스 완료
  completeSignup(
    name = '김테스트',
    phone = '01012345678',
    code = '123456',
    username = 'testuser123',
    password = 'Password123!'
  ) {
    this.completeVerificationStep(name, phone, code).completeRegistrationStep(
      username,
      password
    )
    return this
  }
}

export default new SignupPage()
