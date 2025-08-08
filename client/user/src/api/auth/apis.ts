import type {
  SignUpDefaultRequest,
  SignUpIDCheckRes,
  SignUpOAuthRequest,
  SignUpRes,
} from '@/types'
import { login } from '@tookscan/api'
import { httpInstance } from '@tookscan/config'
import type { LoginRes } from '@tookscan/types'
import type {
  CheckPhoneNumberExistRes,
  FindPasswordRes,
  FindSerialIdRes,
  PWFetchRes,
  SendAuthCodeRes,
  UserDetailPutReq,
  UserDetailPutRes,
  UserDetailRes,
  UserSummariesResponse,
  VerifyAuthCodeRes,
  userDeleteResponse,
} from '.'

// 로그인
export const postLogin = async ({
  id,
  password,
  remember_me,
}: {
  id: string
  password: string
  remember_me: boolean
}): Promise<LoginRes> => {
  const data = await login(id, password, remember_me)

  return data
}

// 휴대폰 인증번호 발송
export const sendAuthCode = async (
  username: string,
  phone: string
): Promise<SendAuthCodeRes> => {
  const response = await httpInstance.post('auth/authentication-code', {
    json: {
      name: username,
      phone_number: phone.replace(/-/g, ''),
    },
  })

  if (!response.ok) {
    const error = await response.json()
    throw error
  }

  return response.json()
}

// 아이디 찾기
export const findSerialId = async (
  username: string,
  phone: string
): Promise<FindSerialIdRes> => {
  const response = await httpInstance.post('auth/verification/serial-id', {
    json: {
      name: username,
      phone_number: phone.replace(/-/g, ''),
    },
  })

  if (!response.ok) {
    const error = await response.json()
    throw error
  }

  return response.json()
}

// 임시 비밀번호 발급
export const findPassword = async (
  id: string,
  phone: string
): Promise<FindPasswordRes> => {
  const response = await httpInstance.patch('auth/reissue/password', {
    json: {
      serial_id: id,
      phone_number: phone.replace(/-/g, ''),
    },
  })

  if (!response.ok) {
    const error = await response.json()
    throw error
  }

  return response.json()
}

// 휴대폰 인증번호 검증
export const verifyAuthCode = async (
  phone: string,
  authCode: string
): Promise<VerifyAuthCodeRes> => {
  const response = await httpInstance.patch('auth/authentication-code', {
    json: {
      phone_number: phone.replace(/-/g, ''),
      authentication_code: authCode,
    },
  })

  if (!response.ok) {
    const error = await response.json()
    throw error
  }

  return response.json()
}

// 비밀번호 변경
export const updatePW = async (
  old_password: string,
  new_password: string
): Promise<PWFetchRes> => {
  const response = await httpInstance.patch('auth/password', {
    json: {
      old_password: old_password,
      new_password: new_password,
    },
  })
  return response.json()
}

export const checkPhoneNumberExist = async (
  phoneNumber: string
): Promise<CheckPhoneNumberExistRes> => {
  const response = await httpInstance.get(
    `auth/existence/phone-number?phone-number=${phoneNumber}`
  )
  return response.json()
}

// 기본 회원가입
export const signUpDefault = async (
  userData: SignUpDefaultRequest
): Promise<SignUpRes> =>
  httpInstance.post('auth/users/sign-up-default', { json: userData }).json()

// 소셜 회원가입 - 헤더에 일회용 토큰 필요, 수정해야함
export const signUpOAuth = async (
  userData: SignUpOAuthRequest
): Promise<SignUpRes> =>
  httpInstance.post('auth/users/sign-up-oauth', { json: userData }).json()

// 아이디 중복검사
export const signUpIDCheck = async (
  serial_id: string
): Promise<SignUpIDCheckRes> => {
  const params = new URLSearchParams({ 'serial-id': serial_id })
  return httpInstance
    .get(`auth/existence/serial-id?${params.toString()}`)
    .json()
}

export const getUserSummaries = async (): Promise<UserSummariesResponse> => {
  const response = await httpInstance.get('users/summaries')
  return response.json()
}

export const deleteUser = async (
  reason: string
): Promise<userDeleteResponse> => {
  const response = await httpInstance.delete('auth', {
    json: { reason },
  })
  return response.json()
}

export const getUserDetail = async (): Promise<UserDetailRes> => {
  const response = await httpInstance.get('users/details')
  if (!response.ok) {
    const error = await response.json()
    throw error
  }
  return response.json()
}

// 유저 정보 수정
export const updateUserDetail = async (
  requestBody: UserDetailPutReq
): Promise<UserDetailPutRes> =>
  httpInstance
    .put('users', {
      json: {
        ...requestBody,
        birth:
          requestBody.birth && requestBody.birth !== ' - '
            ? requestBody.birth.split('.')?.join('-')
            : null,
      },
    })
    .json()
