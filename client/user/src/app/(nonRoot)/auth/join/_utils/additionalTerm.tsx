import { TermsType, type Term } from '@tookscan/types'

export const additionalTerm: Term = {
  id: 0,
  title: '광고 및 이벤트 목적의 개인정보 수집 및 이용동의',
  is_required: false,
  content: (
    <div>
      <div>
        툭스캔(이하 "사업자")은 회원에게 맞춤형 혜택과 다양한 이벤트 정보를
        제공하기 위해 광고 및 마케팅 목적으로 개인정보를 수집 및 이용하고자
        합니다. 본 동의는 필수가 아닌 <strong>선택 사항</strong>이며, 동의하지
        않더라도 서비스 이용에는 제한이 없습니다.
      </div>
      <br />
      <div>
        <strong>제1조 (개인정보의 이용 목적)</strong>
        <br />
        사업자는 회원에게 아래와 같은 목적으로 광고 및 마케팅 정보를 제공합니다.
        <ol>
          <li>신규 서비스, 이벤트, 프로모션, 할인 혜택 안내</li>
          <li>맞춤형 광고 및 추천 서비스 제공</li>
          <li>쿠폰, 포인트 적립 및 특별 혜택 안내</li>
          <li>설문조사, 시장조사 및 통계 분석 활용</li>
          <li>
            푸시 알림, 카카오톡, 문자(SMS), 이메일을 통한 마케팅 정보 제공
          </li>
        </ol>
      </div>
      <div>
        <strong>제2조 (수집하는 개인정보 항목 및 수집 방법)</strong>
        <ol>
          <li>
            <strong>수집 항목</strong>
            <ul>
              <li>
                아이디, 이메일, 휴대전화번호, 서비스 이용 기록, 마케팅 정보 수신
                동의 여부
              </li>
            </ul>
          </li>
          <li>
            <strong>수집 방법</strong>
            <ul>
              <li>회원 가입 및 서비스 이용 과정에서 직접 입력</li>
              <li>이벤트 참여 및 프로모션 신청 시 제공</li>
            </ul>
          </li>
        </ol>
      </div>
      <div>
        <strong>제3조 (개인정보의 보유 및 이용 기간)</strong>
        <ul>
          <li>회원 탈퇴 시 또는 동의 철회 시까지 보유 및 이용됩니다.</li>
          <li>단, 관련 법령에 따라 일정 기간 보관할 수 있습니다.</li>
        </ul>
      </div>
      <div>
        <strong>제4조 (광고성 정보 수신 동의 및 철회 방법)</strong>
        <ol>
          <li>
            사업자는 광고성 정보(이벤트, 혜택 등)를{' '}
            <strong>카카오톡, SMS, 이메일 등 다양한 채널을 통해 발송</strong>할
            수 있습니다.
          </li>
          <li>
            회원은 <strong>언제든지 광고성 정보 수신 동의를 철회</strong>할 수
            있으며, 수신 거부 방법은 다음과 같습니다.
            <ul>
              <li>
                <strong>카카오톡</strong>: 수신된 알림톡 설정의 ‘알림톡 차단’
                버튼 클릭
              </li>
              <li>
                <strong>문자(SMS)</strong>: 수신된 문자에 포함된 ‘수신 거부’
                링크 클릭 또는 고객센터 문의
              </li>
              <li>
                <strong>이메일</strong>: 수신된 이메일 내 ‘구독 해지’ 버튼 클릭
                또는 고객센터 문의
              </li>
              <li>
                <strong>고객센터</strong>: 툭스캔 고객센터를 통해 철회 요청
              </li>
            </ul>
          </li>
        </ol>
      </div>
      <div>
        <strong>제5조 (동의 거부에 대한 안내)</strong>
        <ul>
          <li>
            회원은 본 동의에 대해 거부할 권리가 있으며, 거부하더라도 서비스
            이용에는 영향을 받지 않습니다.
          </li>
          <li>
            단, 동의를 거부할 경우{' '}
            <strong>
              이벤트, 프로모션, 할인 혜택 등의 정보를 제공받을 수 없습니다.
            </strong>
          </li>
        </ul>
      </div>
    </div>
  ),
  type: TermsType.SIGN_UP,
  is_visible: true,
}
