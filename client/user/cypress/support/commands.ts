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
  cy.intercept('POST', 'api/auth/authentication-code', {
    statusCode: 200,
    body: { success: true },
  }).as('sendVerificationCode')
})

// 인증번호 확인 API 모킹
Cypress.Commands.add('mockVerificationCodeVerify', (code = '123456') => {
  cy.intercept('PATCH', 'api/auth/authentication-code', (req) => {
    const requestBody = req.body

    if (requestBody.authentication_code === code) {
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
  cy.intercept('POST', '/api/auth/users/sign-up-default', {
    statusCode: 200,
    body: {
      success: true,
      user: {
        name: '김테스트',
        serial_id: 'testuser123',
        password: 'Password123!',
        phone_number: '01012345678',
        is_receive_email: true,
        is_receive_sms: true,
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
