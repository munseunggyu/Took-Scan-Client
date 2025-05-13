/// <reference types="cypress" />
// ***********************************************
// This example commands.ts shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
//
// declare global {
//   namespace Cypress {
//     interface Chainable {
//       login(email: string, password: string): Chainable<void>
//       drag(subject: string, options?: Partial<TypeOptions>): Chainable<Element>
//       dismiss(subject: string, options?: Partial<TypeOptions>): Chainable<Element>
//       visit(originalFn: CommandOriginalFn, url: string, options: Partial<VisitOptions>): Chainable<Element>
//     }
//   }
// }
// 인증번호 발송 API 모킹
Cypress.Commands.add('mockVerificationCodeSend', () => {
  cy.intercept('POST', '/api/auth/verify', {
    statusCode: 200,
    body: { success: true },
  }).as('sendVerificationCode')
})

// 인증번호 확인 API 모킹
Cypress.Commands.add('mockVerificationCodeVerify', (code = '123456') => {
  cy.intercept('PUT', '/api/auth/verify', (req) => {
    const requestBody = req.body

    if (requestBody.code === code) {
      req.reply({
        statusCode: 200,
        body: { success: true },
      })
    } else {
      req.reply({
        statusCode: 400,
        body: { error: '잘못된 인증번호입니다.' },
      })
    }
  }).as('verifyCode')
})

// 회원가입 API 모킹
Cypress.Commands.add('mockSignupApi', () => {
  cy.intercept('POST', '/api/auth/register', {
    statusCode: 200,
    body: {
      success: true,
      user: {
        id: '1',
        name: '김테스트',
        username: 'testuser123',
      },
    },
  }).as('registerUser')
})

// 모든 API 모킹 설정
Cypress.Commands.add('mockAllApis', () => {
  cy.mockVerificationCodeSend()
  cy.mockVerificationCodeVerify()
  cy.mockSignupApi()
})

// 비밀번호 가시성 토글
Cypress.Commands.add('togglePasswordVisibility', (fieldId: string) => {
  cy.get(`[data-testid="toggle-password-${fieldId}"]`).click()
})

// 스크린샷 캡처
Cypress.Commands.add('captureScreenshot', (name: string) => {
  cy.screenshot(name, { capture: 'viewport' })
})

// DOM 상태 로깅
Cypress.Commands.add('logDom', () => {
  cy.document().then((doc) => {
    const html = doc.body.innerHTML
    cy.log('Current DOM:')
    console.log(html)
  })
})

// 디버깅 정보 로깅 (이름 변경: debug -> debugInfo)
Cypress.Commands.add('debugInfo', () => {
  cy.url().then((url) => {
    cy.log(`Current URL: ${url}`)
  })
  cy.logDom()
  cy.captureScreenshot('debug-screenshot')
})
