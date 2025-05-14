export interface UserData {
  name: string
  phone: string
  serialId: string
  password: string
  verificationCode: string
}

export const TEST_USERS = {
  valid: {
    name: '김테스트',
    phone: '01012345678',
    serialId: 'testuser123',
    password: 'testuser123@',
    verificationCode: '123456',
  },
  invalid: {
    name: '이테스트',
    phone: '01087654321',
    serialId: 'baduser',
    password: 'weak',
    verificationCode: '111111',
  },
}
