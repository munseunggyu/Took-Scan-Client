/* eslint-disable max-lines */
import { TermsType } from '@tookscan/types'

export const additionalTerm = {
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
                <strong>카카오톡</strong>: 수신된 알림톡 설정의 '알림톡 차단'
                버튼 클릭
              </li>
              <li>
                <strong>문자(SMS)</strong>: 수신된 문자에 포함된 '수신 거부'
                링크 클릭 또는 고객센터 문의
              </li>
              <li>
                <strong>이메일</strong>: 수신된 이메일 내 '구독 해지' 버튼 클릭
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

export const termsData = {
  scanStartTerm: {
    title: '원격 스캐너 사용을 위한 본인 확인',
    contents: (
      <>
        <span />
        <div>원격 셀프 스캔 서비스인 툭스캔의 스캐너와 스캔 과정은</div>
        <div>서비스 이용자 본인의 사용을 목적으로 제공되며,</div>
        <div>타인의 복제 행위 및 배포 행위와 무관함을 확인합니다</div>
        <div>
          아용자가 조작한 결과물(스캔된 파일)에 대한 모든 법적 책임은 이용자에게
          있음을 동의합니다.
        </div>
      </>
    ),
  },
  applyTerms1: {
    title: '[필수] 스캔 주체 및 저작권 법 준수 여부 안내',
    contents: (
      <>
        <span />
        <div>
          툭스캔은 비대면 스캔 서비스를 합법적으로 이용할 수 있도록 저작권법을
          준수합니다. 저작권법 30조에 따라 스캔의 주체는 '본인'이며, 이용자는
          본인의 소유의 책에 관해서만 비대면 스캔 서비스를 이용합니다.
        </div>
      </>
    ),
  },
  applyTerms2: {
    title: '[필수] 불법 유포 금지 및 책임소재 동의',
    contents: (
      <>
        <span />
        <div>
          <strong>
            제작된 PDF 파일은 오직 개인적인 용도로만 사용할 수 있으며, 이를
            무단으로 공유, 배포, 판매하거나 2차 편집하는 행위는 저작권법에
            위반됩니다.
          </strong>
        </div>
        <div>
          <strong>
            만약 이용자가 본 서비스를 통해 생성된 파일을 불법적으로 유포하거나
            상업적으로 이용할 경우, 모든 법적 책임은 이용자 본인에게 있으며,
            툭스캔은 이에 대한 책임을 지지 않습니다. 이용자의 불법 행위로 인해서
            툭스캔의 손해가 발생하는 경우, 툭스캔은 이용자에 대하여 법적조치를
            취할 수 있습니다.
          </strong>
        </div>
      </>
    ),
  },
  applyTerms3: {
    title: '[필수] 재단 및 복원 유의사항 동의',
    contents: (
      <>
        <span />
        <div>
          툭스캔의 서비스는 원활한 스캔을 위해 책을 재단(잘라내기)하는 과정을
          포함할 수 있습니다.
        </div>
        <div>
          책의 종류, 페이지 수에 따라{' '}
          <strong>
            여러 번의 재단이 필요할 수 있으며, 원상태로 복구가 불가능할 수
            있습니다.
          </strong>{' '}
          툭스캔은 <strong>최대한 손상을 방지하기 위해 노력하지만,</strong>{' '}
          이용자는 본 과정에서 발생할 수 있는 불가피한 손상에 대해 이해하고
          동의합니다.
        </div>
      </>
    ),
  },
  applyTerms4: {
    title: '[필수] 서비스 제공기간 안내',
    contents: (
      <>
        <span />
        <div>툭스캔의 서비스 이용 기간은 아래와 같이 운영됩니다.</div>

        <div>
          <strong>(1) 서비스 이용 가능 기간</strong>
          <div>
            고객이 스캔을 요청한 날로부터 최대 2주(14일)간 스캔 서비스 및 부가
            서비스를 이용할 수 있습니다. 해당 기간 동안 스캔 작업이 진행되며,
            재스캔, 보정 등의 추가 요청이 가능합니다. 단, 2주가 경과하면
            추가적인 스캔 요청 및 부가 서비스 이용이 제한될 수 있습니다.
          </div>
        </div>

        <div>
          <strong>(2) PDF 파일 이용 안내</strong>
          <div>
            스캔이 완료된 PDF 파일은 이용자가 직접 다운로드하여 보관할 수
            있습니다. 툭스캔은{' '}
            <strong>
              저작권 보호 및 데이터 보안을 위해, 다운로드 후 일정 기간(최대 7일)
              내에 서버에서 자동 삭제
            </strong>
            됩니다. 이용자가 파일을 다운로드하지 않은 상태에서 보관 기한이
            초과될 경우, 툭스캔은 데이터 보호 정책에 따라 해당 파일을 자동
            삭제할 수 있습니다.{' '}
            <strong>
              툭스캔은 이용자의 파일 분실에 대한 책임을 지지 않으므로, 반드시
              기간 내에 다운로드 및 백업을 진행해 주시기 바랍니다.
            </strong>
          </div>
        </div>
      </>
    ),
  },
  joinTerms1: {
    title: '14세 이상 확인 및 동의 약관',
    contents: (
      <>
        <div className="body2">
          <div>제 1 조 (목적)</div>본 약관은 만 14세 이상의 이용자만 본 서비스를
          이용할 수 있도록 하기 위해 필요한 사항을 규정합니다.
        </div>
        <div>
          <div>제 2 조 (서비스 이용 자격)</div>
          <ol>
            <li>본 서비스는 만 14세 이상인 이용자만 이용할 수 있습니다.</li>
            <li>
              이용자는 본 약관을 동의함으로써 본인이 만 14세 이상임을 확인하고
              이에 동의하는 것으로 간주됩니다.
            </li>
            <li>
              만 14세 미만의 이용자가 허위로 연령을 입력하거나 동의한 경우,
              서비스 이용이 제한될 수 있으며, 이에 대한 법적 책임은 이용자 본인
              (또는 법정 대리인)에게 있습니다.
            </li>
            <li>
              서비스 제공자는 사후적으로 이용자의 연령을 검증할 의무를 지지
              않으며, 허위 정보 제공으로 인한 모든 손해에 대해 면책됩니다.
            </li>
          </ol>
        </div>
        <div>
          <div>제 3 조 (개인정보 처리)</div>
          <ol>
            <li>
              본 서비스는 만 14세 이상인 이용자의 개인정보를 수집 및 이용할 수
              있으며, 관련 내용은 [개인정보 처리방침]에서 확인할 수 있습니다.
            </li>
            <li>
              서비스 제공을 위해 필요한 최소한의 정보만을 수집하며, 이용자는
              이에 동의해야 서비스를 이용할 수 있습니다.
            </li>
          </ol>
        </div>
        <div>
          <div>제 4 조 (책임 및 면책 조항)</div>
          <ol>
            <li>
              이용자가 본 약관에 동의함으로써 제공한 연령 정보가 사실과 다를
              경우, 서비스 제공자는 이에 대한 책임을 지지 않습니다.
            </li>
            <li>
              이용자가 허위 정보를 제공함으로 인해 발생하는 모든 문제에 대한
              책임은 전적으로 이용자(또는 법정 대리인)에게 있습니다.
            </li>
          </ol>
        </div>
        <div>
          <div>제 5 조 (약관의 변경 및 공지)</div>
          <div>
            본 약관은 서비스 운영 정책에 따라 변경될 수 있으며, 변경된 내용은
            사전 공지 후 적용됩니다.
          </div>
        </div>
        <div>
          <div>제6조 (면책 조항 및 손해배상)</div>
          <ol>
            <li>
              본 서비스는 회원의 요청 및 권한 위임에 따라 도서를 스캔하는 비대면
              서비스로, 툭스캔은 스캔 결과물의 이용 또는 외부 배포에 따른 모든
              법적 책임을 면합니다.
            </li>
            <li>
              고객이 본 서비스를 이용하여 발생한 법적 문제(저작권 위반, 개인정보
              유출 등)에 대한 책임은 고객 본인에게 있으며, 툭스캔은 이에 대해
              면책됩니다.
            </li>
            <li>
              회원의 불법행위로 인해 제3자가 사업자에게 손해를 청구한 경우, 해당
              손해 및 관련 소송 비용은 회원이 부담합니다.
            </li>
            <li>
              사업자는 다음과 같은 사유로 발생한 손해에 대해 책임을 지지
              않습니다
            </li>
            <ul className="list-disc pl-5">
              <li>회원의 자료 제공 오류, 불명확한 요청</li>
              <li>회원의 파일 미다운로드 및 보관 기한 초과</li>
              <li>배송 중 발생한 파손 또는 분실(별도 조항 참조)</li>
            </ul>
          </ol>
          <div>본 약관은 2025년 8월 1일부터 시행됩니다.</div>
        </div>
      </>
    ),
  },

  joinTerms2: {
    title: '서비스 이용약관',
    contents: (
      <>
        <div>
          <strong>제1조 (목적)</strong>
          <br />본 약관은 툭스캔(이하 &quot;사업자&quot;)이 제공하는 원격 스캔
          서비스(이하 &quot;서비스&quot;)의 이용과 관련하여 사업자와 이용자(이하
          &quot;고객&quot;) 간의 권리, 의무 및 책임 사항을 규정하는 것을
          목적으로 합니다.
        </div>

        <div>
          <strong>제2조 (약관의 적용 및 효력)</strong>
          <ol>
            <li>
              본 약관은 툭스캔 웹사이트 및 서비스 이용과 관련하여 적용됩니다.
            </li>
            <li>
              본 약관은 서비스 이용 시 고객이 동의함으로써 효력이 발생하며,
              툭스캔은 필요한 경우 관련 법령을 준수하는 범위 내에서 약관을
              변경할 수 있습니다.
            </li>
            <li>
              약관 변경 시, 툭스캔은 사전 공지하며, 변경 후에도 서비스를 계속
              이용할 경우 변경된 약관에 동의한 것으로 간주됩니다.
            </li>
          </ol>
        </div>

        <div>
          <strong>제3조 (서비스 개요 및 제공 방식)</strong>
          <ol>
            <li>
              본 서비스는 고객이 신청한 후,{' '}
              <strong>업체 주소를 안내하고,</strong> 고객이 원격으로 스캐너를
              직접 작동할 수 있도록 지원하는 서비스입니다.
            </li>
            <li>
              본 서비스는 <strong>고객이 원격으로 직접 스캐너를 조작</strong>
              하는 방식으로 운영됩니다.
            </li>
            <li>
              툭스캔은 고객이 스캔한 자료의 내용 및 활용 방식에 대한 책임을 지지
              않습니다.
            </li>
          </ol>
        </div>

        <div>
          <strong>제4조 (고객의 의무 및 서비스 이용 제한)</strong>
          <ol>
            <li>
              고객은 <strong>서비스 이용 시 정확한 정보를 제공</strong>해야
              하며, 타인의 정보를 도용하거나 허위 정보를 입력해서는 안 됩니다.
            </li>
            <li>
              고객은 자신의 계정을 안전하게 관리할 책임이 있으며,{' '}
              <strong>타인에게 계정을 공유하거나 양도</strong>할 수 없습니다.
            </li>
            <li>
              다음과 같은 행위를 금지합니다.
              <ul>
                <li>저작권 보호 자료를 무단으로 복사 및 배포하는 행위</li>
                <li>
                  개인정보가 포함된 문서를 불법적으로 스캔하여 저장 또는
                  공유하는 행위
                </li>
                <li>
                  국가보안 및 공공질서를 해칠 수 있는 문서를 스캔 및 배포하는
                  행위
                </li>
                <li>
                  제3자의 권리(저작권, 초상권, 개인정보 보호 등)를 침해하는 행위
                </li>
                <li>
                  툭스캔 서비스 시스템을 해킹하거나 불법적으로 조작하려는 행위
                </li>
              </ul>
            </li>
            <li>
              위의 행위를 한 경우, 툭스캔은 고객의 서비스 이용을 즉시 제한하거나
              탈퇴 조치할 수 있으며, 관련 법률에 따라 법적 조치를 취할 수
              있습니다.
            </li>
          </ol>
        </div>

        <div>
          <strong>제5조 (서비스 이용 및 책임)</strong>
          <ol>
            <li>
              고객은 본 서비스를 통해 직접 스캐너를 작동하며,{' '}
              <strong>
                생성된 모든 데이터(스캔한 파일 등)의 사용, 보관 및 배포에 대한
                모든 책임은 고객에게 있습니다.
              </strong>
            </li>
            <li>
              고객은 스캔한 자료를 불법적으로 배포하거나 제3자의 권리를 침해하는
              행위를 해서는 안 됩니다.
            </li>
            <li>
              <strong>
                툭스캔은 고객이 생성한 콘텐츠 및 데이터의 사용과 관련하여 법적
                책임을 지지 않습니다.
              </strong>
            </li>
            <li>
              고객이 본 서비스를 이용하여 발생하는{' '}
              <strong>
                모든 법적 문제(저작권 침해, 개인정보 유출, 불법 복제 등)에 대한
                민·형사상 책임은 전적으로 고객에게 있습니다.
              </strong>
            </li>
            <li>
              툭스캔은 고객의 불법 행위로 인해 발생한 문제에 대해 어떠한 배상
              책임도 부담하지 않습니다.
            </li>
          </ol>
        </div>

        <div>
          <strong>제6조 (면책 조항 및 손해배상)</strong>
          <ol>
            <li>
              툭스캔은 <strong>고객이 직접 스캐너를 조작</strong>하는 방식으로
              운영되므로, 스캔된 파일 및 해당 데이터의 사용·유출·배포로 인해
              발생하는 법적 문제에 대해 면책됩니다.
            </li>
            <li>
              고객이 본 서비스를 이용하여 발생한 법적 문제(저작권 위반, 개인정보
              유출 등)에 대한 책임은 고객 본인에게 있으며, 툭스캔은 이에 대해
              면책됩니다.
            </li>
            <li>
              고객의 불법 행위로 인해 툭스캔이 법적 책임을 부담하거나 손해를
              입게 될 경우, 고객은 이에 대한 배상 책임을 집니다.
            </li>
          </ol>
        </div>

        <div>
          <strong>제7조 (개인정보 보호 및 정보 제공 기준)</strong>
          <ol>
            <li>
              툭스캔은 원칙적으로 고객의 개인정보를 보호하며, 법령에서 정한
              경우를 제외하고는 고객의 동의 없이 제3자에게 제공하지 않습니다.
            </li>
            <li>
              단, <strong>법원의 영장 또는 수사기관의 적법한 요청</strong>이
              있는 경우, 관련 법령에 따라 고객 정보를 제공할 수 있습니다.
            </li>
          </ol>
        </div>

        <div>
          <strong>제8조 (서비스 중단 및 제한)</strong>
          <ol>
            <li>
              툭스캔은 다음과 같은 사유로 서비스 제공을 일시적으로 중단할 수
              있습니다.
              <ul>
                <li>시스템 유지보수, 보안 점검, 장애 발생 등 기술적 문제</li>
                <li>천재지변, 정전, 네트워크 장애 등 불가항력적인 상황</li>
                <li>정부 정책 변경, 법적 규제에 따른 서비스 운영 제한</li>
              </ul>
            </li>
            <li>
              툭스캔은 서비스 제공이 중단됨으로 인해 발생하는 고객의 손해에 대해
              책임을 지지 않습니다.
            </li>
          </ol>
        </div>

        <div>
          <strong>제9조 (분쟁 해결 및 관할 법원)</strong>
          <ol>
            <li>
              툭스캔과 고객 간의 서비스 이용과 관련하여 발생한 분쟁은 대한민국
              법을 준거법으로 합니다.
            </li>
            <li>
              분쟁이 발생할 경우, 서울중앙지방법원을 1심 전속 관할법원으로
              합니다.
            </li>
          </ol>
        </div>

        <div>
          <strong>제10조 (책 반송 및 배송 책임)</strong>
          <ol>
            <li>
              <strong>책 반송 프로세스</strong>
              <ul>
                <li>
                  고객이 원격 스캔을 완료한 후, 고객의 요청에 따라 책을
                  반송합니다.
                </li>
                <li>
                  고객은 반송을 원하는 경우, 주문 시 반송 요청을 해야 하며, 반송
                  주소를 정확하게 입력해야 합니다.
                </li>
                <li>
                  반송은 고객이 선택한 배송 방법을 통해 진행되며, 배송비는 고객
                  부담입니다.
                </li>
              </ul>
            </li>
            <li>
              <strong>배송 주소 제공 및 변경</strong>
              <ul>
                <li>
                  고객은 정확한 반송 주소를 제공해야 하며, 주소 오류로 인한
                  오배송 또는 분실에 대한 책임은 고객에게 있습니다.
                </li>
                <li>
                  배송 주소 변경이 필요한 경우, 툭스캔이 지정한 기한(택배 운송장
                  접수 전) 내에 변경 요청을 해야 하며, 기한 이후 변경 요청은
                  반영되지 않을 수 있습니다.
                </li>
              </ul>
            </li>
            <li>
              <strong>반송 과정에서의 책임</strong>
              <ul>
                <li>
                  반송된 책이 배송 과정에서 분실되거나 훼손되는 경우, 배송사의
                  정책에 따라 보상 여부가 결정됩니다.
                </li>
                <li>
                  툭스캔은 배송 과정에서 발생한 분실 또는 훼손에 대해 직접적인
                  책임을 지지 않으며, 고객은 배송사와 직접 협의해야 합니다.
                </li>
                <li>
                  고객이 지정한 배송사가 아닌 툭스캔이 지정한 배송사를 이용할
                  경우, 툭스캔은 배송 추적을 위한 협조는 하지만 분실 및 파손에
                  대한 책임을 지지 않습니다.
                </li>
              </ul>
            </li>
            <li>
              <strong>배송 지연 및 미수령 처리</strong>
              <ul>
                <li>
                  고객이 제공한 주소로 책을 발송한 후, 배송 지연 또는 미수령에
                  대한 문제는 배송사와 고객 간의 문제로 간주되며, 툭스캔은 이에
                  대한 책임을 지지 않습니다.
                </li>
                <li>
                  고객이 장기간 수령하지 않아 반송될 경우, 추가 배송비는 고객
                  부담이며, 30일 이상 미수령 시 툭스캔은 고객의 책을 폐기할 수
                  있습니다.
                </li>
              </ul>
            </li>
          </ol>
        </div>
      </>
    ),
  },

  joinTerms3: {
    title: '개인정보 수집 및 이용 동의',
    contents: (
      <>
        <span />
        <div>
          툭스캔(이하 &quot;사업자&quot;)은 서비스 제공을 위해 다음과 같이
          개인정보를 수집·이용하며, 관련 법령을 준수하여 안전하게 보호하고
          있습니다.
        </div>

        <div>
          제1조 (개인정보의 수집 및 이용 목적)
          <br />
          사업자는 다음의 목적으로 고객의 개인정보를 수집·이용합니다.
          <ol>
            <li>
              회원 가입 및 관리
              <br />
              회원제 서비스 제공, 본인 확인, 계정 관리, 고객 문의 응대
            </li>
            <li>
              서비스 제공 및 운영
              <br />
              원격 스캔 서비스 이용, 결제 처리, 주문 및 요청 사항 처리
              <br />
              스캔 완료 후 원본 도서의 반송 및 배송 서비스 제공
            </li>
            <li>
              보안 및 부정 이용 방지
              <br />
              비정상적인 서비스 이용 방지 및 계정 도용 예방
            </li>
            <li>
              법적 의무 준수
              <br />
              관계 법령 및 수사기관 요청에 따른 법적 준수
            </li>
            <li>
              신규 서비스 개발 및 통합 운영
              <br />
              사업자가 서비스 확장 또는 신규 서비스와의 통합 시 기존 회원 정보를
              연계하여 제공 가능
            </li>
          </ol>
        </div>

        <div>
          제2조 (수집하는 개인정보 항목 및 수집 방법)
          <br />
          사업자는 다음과 같은 개인정보를 수집하며, 서비스 이용 과정에서
          자동으로 수집되는 정보도 포함됩니다.
          <ol>
            <li>수집하는 개인정보</li>

            {/* --- 표 시작 --- */}
            <div className="my-4">
              <table className="w-full border-collapse overflow-hidden whitespace-normal rounded-lg border border-gray-300">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="btn2 border border-gray-300 px-2 py-1">
                      구분
                    </th>
                    <th className="btn2 border border-gray-300 px-2 py-1">
                      유형
                    </th>
                    <th className="btn2 border border-gray-300 px-2 py-1">
                      수집 목적
                    </th>
                    <th className="btn2 border border-gray-300 px-2 py-1">
                      필수 수집항목
                    </th>
                    <th className="btn2 border border-gray-300 px-2 py-1">
                      선택 수집항목
                    </th>
                  </tr>
                </thead>
                <tbody className="whitespace-normal">
                  <tr>
                    <td
                      className="btn2 border border-gray-300 bg-gray-50 px-2 py-1"
                      rowSpan={1}
                    >
                      <div className="btn2">회원 가입</div>
                    </td>
                    <td>
                      <div className="caption1 text-text-alternative">
                        회원가입 <br /> (자사)
                      </div>
                    </td>
                    <td>
                      <div className="caption1 text-text-alternative">
                        회원가입 확인 및 관리, 이용자 식별
                      </div>
                    </td>
                    <td>
                      <div className="caption1 text-text-alternative">
                        아이디, 비밀번호, 이메일
                      </div>
                    </td>
                    <td>
                      <div className="caption1 text-text-alternative">-</div>
                    </td>
                  </tr>
                  <tr>
                    <td
                      className="btn2 border border-gray-300 bg-gray-50 px-2 py-1"
                      rowSpan={3}
                    >
                      SNS 간편 로그인
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      회원가입(카카오)
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      SNS 계정 연동 및 로그인 편의 제공
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      (1) 고유ID (2) 이름(실명) (3) 이메일 주소
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      성별, 출생연도
                    </td>
                  </tr>
                  <tr>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      회원가입(네이버)
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      SNS 계정 연동 및 로그인 편의 제공
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      (1) 고유ID (2) 이름(실명) (3) 이메일 주소
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      성별, 출생연도
                    </td>
                  </tr>
                  <tr>
                    <td className="!caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      회원가입(구글)
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      SNS 계정 연동 및 로그인 편의 제공
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      (1) 고유ID (2) 이름(실명) (3) 이메일 주소 (4) 성별 (5)
                      출생연도
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      -
                    </td>
                  </tr>
                  <tr>
                    <td className="btn2 border border-gray-300 bg-gray-50 px-2 py-1">
                      아이디/비밀번호 찾기
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      -
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      아이디 및 비밀번호 복구
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      아이디/이메일 주소/전화번호, 이름
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      -
                    </td>
                  </tr>
                  <tr>
                    <td
                      className="btn2 border border-gray-300 bg-gray-50 px-2 py-1"
                      rowSpan={3}
                    >
                      주문 및 결제
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      주문 시
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      PDF 전달, 서비스 이행, 고객 요청 사항 반영
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      주문자 정보(이름, 휴대전화번호, 이메일)
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      -
                    </td>
                  </tr>
                  <tr>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      결제 시
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      카드 결제, 무통장 입금, 카카오페이, 토스페이 결제
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      ID, 주문내역, 결제정보
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      -
                    </td>
                  </tr>
                  <tr>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      환불 시
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      결제 취소금액 환불
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      은행명, 계좌번호, 예금주
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      -
                    </td>
                  </tr>
                  <tr>
                    <td className="btn2 border border-gray-300 bg-gray-50 px-2 py-1">
                      파일 업로드
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      PDF 파일
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      고객 요청 서비스 수행
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      고객이 스캔을 원하는 책 또는 종이
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      -
                    </td>
                  </tr>
                  <tr>
                    <td className="btn2 border border-gray-300 bg-gray-50 px-2 py-1">
                      고객상담
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      -
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      주문내역 조회, 고객 요청 대응
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      이름, 이메일, 휴대전화번호, 주소, 제공한 자료
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      -
                    </td>
                  </tr>
                  <tr>
                    <td className="btn2 border border-gray-300 bg-gray-50 px-2 py-1">
                      마케팅(선택)
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      -
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      광고 및 이벤트, 광고성 메시지
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      -
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      이름, 이메일주소, 휴대전화번호
                    </td>
                  </tr>
                  <tr>
                    <td className="btn2 border border-gray-300 bg-gray-50 px-2 py-1">
                      배송지 정보
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      반송 요청 시
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      스캔된 원본 도서 반송 및 배송 서비스 제공
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      수령인 이름, 휴대전화번호, 배송 주소
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      -
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <li>
              개인정보 수집 방법
              <ul>
                <li>홈페이지(회원가입, 서비스 신청)</li>
                <li>고객 문의 및 상담 시 직접 입력</li>
                <li>자동 수집(쿠키, 로그 파일 등)</li>
              </ul>
            </li>
          </ol>
        </div>

        <div>
          <strong>
            제3조 (개인정보의 보유 및 이용 기간 및 정기 삭제 정책)
          </strong>
          <ol>
            <li>
              사업자는 원칙적으로{' '}
              <strong>개인정보 이용 목적이 달성되면 즉시 파기</strong>합니다.
            </li>
            <li>
              다만, 관련 법령에 따라 일정 기간 보관해야 하는 경우 다음과 같이
              보관됩니다.
              <div>
                <table>
                  <thead>
                    <tr style={{ borderBottom: '2px solid #ccc' }}>
                      <th style={{ padding: '8px' }}>보유 항목</th>
                      <th style={{ padding: '8px' }}>보유 기간</th>
                      <th style={{ padding: '8px' }}>법적 근거</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid #ccc' }}>
                      <td style={{ padding: '8px' }}>계약 및 청약철회 기록</td>
                      <td style={{ padding: '8px' }}>5년</td>
                      <td style={{ padding: '8px' }}>전자상거래법</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid #ccc' }}>
                      <td style={{ padding: '8px' }}>
                        대금 결제 및 재화 공급 기록
                      </td>
                      <td style={{ padding: '8px' }}>5년</td>
                      <td style={{ padding: '8px' }}>전자상거래법</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid #ccc' }}>
                      <td style={{ padding: '8px' }}>
                        소비자 불만 및 분쟁 처리 기록
                      </td>
                      <td style={{ padding: '8px' }}>3년</td>
                      <td style={{ padding: '8px' }}>전자상거래법</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid #ccc' }}>
                      <td style={{ padding: '8px' }}>웹사이트 방문 기록</td>
                      <td style={{ padding: '8px' }}>3개월</td>
                      <td style={{ padding: '8px' }}>통신비밀보호법</td>
                    </tr>
                    <tr>
                      <td style={{ padding: '8px' }}>배송지 정보</td>
                      <td style={{ padding: '8px' }}>배송 완료 후 3개월</td>
                      <td style={{ padding: '8px' }}>전자상거래법</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </li>
          </ol>
          <div>
            <strong>저작권 보호를 위한 정기적 스캔 파일 삭제</strong>
            <br />
            사업자는 저작권법을 준수하기 위해{' '}
            <strong>스캔된 파일을 정기적으로 삭제</strong>합니다.
            <br />
            스캔된 파일은 고객이 서비스 이용을 완료한 후{' '}
            <strong>최대 7일 이내</strong>에 서버에서 완전 삭제됩니다. 사업자는
            불법적으로 스캔된 파일에 대한 책임을 지지 않으며, 모든 책임은
            고객에게 있습니다.
          </div>
        </div>

        <div>
          <strong>제4조 (개인정보 제공 및 위탁처리)</strong>
          <ol>
            <li>
              <strong>개인정보 제3자 제공</strong>
              <ul>
                <li>
                  사업자는 고객의 개인정보를 원칙적으로 외부에 제공하지
                  않습니다.
                </li>
                <li>
                  단, 법적 의무에 따라 수사기관 요청이 있을 경우 제공될 수
                  있습니다.
                </li>
              </ul>
            </li>
            <li>
              <strong>개인정보 처리 위탁업체</strong>
              <div>
                <table>
                  <thead>
                    <tr style={{ borderBottom: '2px solid #ccc' }}>
                      <th style={{ padding: '8px' }}>위탁업무 내용</th>
                      <th style={{ padding: '8px' }}>수탁업체</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid #ccc' }}>
                      <td style={{ padding: '8px' }}>결제 서비스</td>
                      <td style={{ padding: '8px' }}>토스페이먼츠</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid #ccc' }}>
                      <td style={{ padding: '8px' }}>
                        카카오 알림톡 및 문자 발송
                      </td>
                      <td style={{ padding: '8px' }}>솔라피</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid #ccc' }}>
                      <td style={{ padding: '8px' }}>
                        데이터 저장 및 서버 관리
                      </td>
                      <td style={{ padding: '8px' }}>AWS</td>
                    </tr>
                    <tr>
                      <td style={{ padding: '8px' }}>배송 서비스</td>
                      <td style={{ padding: '8px' }}>(배송업체명)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </li>
          </ol>
        </div>

        <div>
          <strong>제5조 (정보성 카카오톡 알림톡 발송 동의)</strong>
          <ol>
            <li>
              고객은 서비스 운영 및 원활한 이용을 위해{' '}
              <strong>정보성 카카오톡 알림톡</strong>을 수신할 수 있습니다.
            </li>
            <li>
              <strong>알림톡 발송 목적</strong>
              <ul>
                <li>회원가입 및 본인 확인 안내</li>
                <li>주문 및 결제 내역 확인, 배송 상태 알림</li>
                <li>서비스 이용 관련 주요 공지사항 및 업데이트</li>
                <li>고객 문의 및 상담 처리 관련 안내</li>
              </ul>
            </li>
            <li>
              정보성 알림톡은 <strong>광고 목적이 아닌 필수 서비스 안내</strong>
              를 위한 메시지로, 회원이 서비스 이용을 원할 경우 수신 동의가
              필요합니다.
            </li>
            <li>회원은 고객센터를 통해 알림톡 수신을 거부할 수 있습니다.</li>
            <li>
              단, 수신 거부 시 주문·배송 안내 등 서비스 이용이 제한될 수
              있습니다.
            </li>
          </ol>
        </div>

        <div>
          <strong>제6조 (동의 거부에 대한 안내)</strong>
          <ol>
            <li>
              고객은 본 개인정보 수집 및 이용에 대한 동의를 거부할 권리가
              있습니다.
            </li>
            <li>
              단, <strong>필수 정보 제공에 동의하지 않을 경우</strong>, 회원가입
              및 서비스 이용이 제한될 수 있습니다.
            </li>
          </ol>
        </div>
      </>
    ),
  },
}

export const policyTerms = {
  terms: (
    <div className="flex flex-col gap-4 p-4">
      <h2 className="btn1">서비스 이용약관</h2>
      <p className="body2">
        제1조 (목적) <br /> 본 약관은 툭스캔(이하 "사업자")이 제공하는 비대면
        스캔 서비스(이하 "서비스")의 이용과 관련하여 사업자와 이용자(이하
        "고객") 간의 권리, 의무 및 책임 사항을 규정하는 것을 목적으로 합니다.
      </p>
      <div className="body2">
        제2조 (약관의 적용 및 효력)
        <ol className="body2 list-decimal pl-5">
          <li>
            본 약관은 툭스캔 웹사이트 및 서비스 이용과 관련하여 적용됩니다.
          </li>
          <li>
            회원이 본 약관에 동의하고 회원 가입 절차를 완료한 경우, 본 약관의
            내용에 동의한 것으로 간주하며, 이후 모든 서비스 이용은 본 약관을
            따릅니다.
          </li>
          <li>
            사업자는 관련 법령을 위반하지 않는 범위에서 약관을 개정할 수 있으며,
            개정 시 웹사이트 또는 이메일을 통해 사전 고지합니다.
          </li>
          <li>
            개정 약관 고지 후에도 회원이 서비스 이용을 계속하는 경우, 개정
            약관에 동의한 것으로 간주합니다.
          </li>
        </ol>
      </div>
      <div className="body2">
        제3조 (서비스 개요 및 제공 방식)
        <ol className="body2 list-decimal pl-5">
          <li>
            본 서비스는 회원이 신청한 도서를 사업자에게 발송하거나, 사업자가
            지정한 수행 인력을 통해 수거한 후, 해당 도서를 비대면 방식으로
            스캔하여 PDF 파일 형태로 제공하는 서비스입니다.
          </li>
          <li>
            스캔 작업은 회원의 요청과 권한 위임에 따라 지정된 수행 인력이
            오프라인 환경에서 진행하며, 사업자는 이들에 대한 적정한 관리·감독
            책임과 개인정보 보호, 품질 유지에 필요한 주의 의무를 부담합니다.
          </li>
          <li>
            수행 인력은 회원을 대신하여 스캔 작업을 진행하는 법적 대리인의
            지위로 간주되며, 이로 인해 생성된 결과물에 대한 책임은 회원에게
            있습니다.
          </li>
          <li>
            본 서비스는 전 과정이 비대면으로 이루어지며, 회원은 스캔 요청 시
            도서의 제목, 목적, 상태 등 필요한 정보를 제공해야 합니다.
          </li>
          <li>
            회원은 스캔을 요청하는 도서에 대해 정당한 소유권 또는 이용 권한을
            보유하고 있어야 하며, 이와 관련된 법적 책임은 회원에게 있습니다.
          </li>
        </ol>
        <p>
          ※ 스캔된 결과물의 이용 목적 및 저작권 준수에 관한 구체적인 책임은 본
          약관 제5조에서 별도로 정합니다.
        </p>
      </div>
      <div className="body2">
        제4조 (고객의 의무 및 서비스 이용 제한)
        <ol className="list-decimal pl-5">
          <li>
            고객은 서비스 이용 시 정확한 정보를 제공해야 하며, 타인의 정보를
            도용하거나 허위 정보를 입력해서는 안 됩니다.
          </li>
          <li>
            회원은 정확한 정보로 가입해야 하며, 타인의 정보 도용 또는 허위
            정보를 입력해서는 안 됩니다.
          </li>
          <li>
            고객은 자신의 계정을 안전하게 관리할 책임이 있으며, 타인에게 계정을
            공유하거나 양도할 수 없습니다.
          </li>
          <li>
            다음과 같은 행위를 금지합니다.
            <ul className="mt-1 list-disc pl-5">
              <li>저작권 보호 자료를 무단으로 복사 및 배포하는 행위</li>
              <li>
                개인정보가 포함된 문서를 불법적으로 스캔하여 저장 또는 공유하는
                행위
              </li>
              <li>
                국가보안 및 공공질서를 해칠 수 있는 문서를 스캔 및 배포하는 행위
              </li>
              <li>
                제3자의 권리(저작권, 초상권, 개인정보 보호 등)를 침해하는 행위
              </li>
              <li>
                툭스캔 서비스 시스템을 해킹하거나 불법적으로 조작하려는 행위
              </li>
            </ul>
          </li>
          <li>
            위의 행위를 한 경우, 툭스캔은 고객의 서비스 이용을 즉시 제한하거나
            탈퇴 조치할 수 있으며, 관련 법률에 따라 법적 조치를 취할 수
            있습니다.
          </li>
        </ol>
      </div>
      <div className="body2">
        제5조 (서비스 이용 및 책임)
        <ol className="list-decimal pl-5">
          <li>
            본 서비스는 고객의 요청 및 위임에 따라 도서를 스캔하고 디지털
            파일(PDF) 형태로 제공하는 것을 목적으로 하며, 해당 결과물의 사용,
            보관, 유포 등 모든 행위에 대한 책임은 전적으로 회원에게 있습니다.
          </li>
          <li>
            생성된 모든 데이터(스캔한 파일 등)의 사용, 보관 및 배포에 대한 모든
            책임은 고객에게 있습니다.
          </li>
          <li>
            회원은 본 서비스를 통해 생성된 파일을 개인적 목적(예: 보관, 열람,
            인용 등)으로만 이용해야 하며, 이를 타인에게 공유·배포하거나
            상업적으로 활용하는 등 제3자의 권리를 침해하는 행위를 해서는 안
            됩니다.
          </li>
          <li>
            툭스캔은 고객이 생성한 콘텐츠 및 데이터의 사용과 관련하여 법적
            책임을 지지 않습니다.
          </li>
          <li>
            고객이 본 서비스를 이용하여 발생하는 모든 법적 문제(저작권 침해,
            개인정보 유출, 불법 복제 등)에 대한 민·형사상 책임은 전적으로
            고객에게 있습니다.
          </li>
          <li>
            툭스캔은 고객의 불법 행위로 인해 발생한 문제에 대해 어떠한 배상
            책임도 부담하지 않습니다.
          </li>
          <li>
            회원의 위법한 서비스 이용으로 인해 사업자에게 손해가 발생하거나
            제3자의 권리침해로 인한 법적 청구가 제기된 경우, 해당 회원은 이에
            대한 손해배상 책임을 집니다.
          </li>
        </ol>
      </div>
      <div className="body2">
        제6조 (면책 조항 및 손해배상)
        <ol className="list-decimal pl-5">
          <li>
            본 서비스는 회원의 요청 및 권한 위임에 따라 도서를 스캔하는 비대면
            서비스로, 툭스캔은 스캔 결과물의 이용 또는 외부 배포에 따른 모든
            법적 책임을 면합니다.
          </li>
          <li>
            고객이 본 서비스를 이용하여 발생한 법적 문제(저작권 위반, 개인정보
            유출 등)에 대한 책임은 고객 본인에게 있으며, 툭스캔은 이에 대해
            면책됩니다.
          </li>
          <li>
            회원의 불법행위로 인해 제3자가 사업자에게 손해를 청구한 경우, 해당
            손해 및 관련 소송 비용은 회원이 부담합니다.
          </li>
          <li>
            사업자는 다음과 같은 사유로 발생한 손해에 대해 책임을 지지 않습니다
            <ul className="mt-1 list-disc pl-5">
              <li>회원의 자료 제공 오류, 불명확한 요청</li>
              <li>회원의 파일 미다운로드 및 보관 기한 초과</li>
              <li>배송 중 발생한 파손 또는 분실(별도 조항 참조)</li>
            </ul>
          </li>
        </ol>
      </div>
      <div className="body2">
        제7조 (개인정보 보호 및 정보 제공 기준)x
        <ol className="list-decimal pl-5">
          <li>
            툭스캔은 원칙적으로 고객의 개인정보를 보호하며, 법령에서 정한 경우를
            제외하고는 고객의 동의 없이 제3자에게 제공하지 않습니다.
          </li>
          <li>
            본 서비스 제공을 위해 필요한 최소한의 개인정보는 사업자가 지정한
            수행 인력에게 제공될 수 있으며, 사업자는 해당 수탁자에 대한
            관리·감독 및 정보 보호에 관한 주의 의무를 이행합니다.
          </li>
          <li>
            수탁된 개인정보는 오직 서비스 수행을 위한 용도로만 활용되며, 위탁
            처리 시에도 관계 법령을 준수하여 안전하게 관리됩니다.
          </li>
          <li>
            단, 법원의 영장 또는 수사기관의 적법한 요청이 있는 경우, 관련 법령에
            따라 고객 정보를 제공할 수 있습니다.
          </li>
        </ol>
      </div>

      <div className="body2">
        제8조 (서비스 중단 및 제한)
        <ol className="list-decimal pl-5">
          <li>
            툭스캔은 다음과 같은 사유로 서비스 제공을 일시적으로 중단할 수
            있습니다.
            <ul className="mt-1 list-disc pl-5">
              <li>시스템 유지보수, 보안 점검, 장애 발생 등 기술적 문제</li>
              <li>천재지변, 정전, 네트워크 장애 등 불가항력적인 상황</li>
              <li>정부 정책 변경, 법적 규제에 따른 서비스 운영 제한</li>
            </ul>
          </li>
          <li>
            툭스캔은 서비스 제공이 중단됨으로 인해 발생하는 고객의 손해에 대해
            책임을 지지 않습니다.
          </li>
        </ol>
      </div>

      <div className="body2">
        제9조 (분쟁 해결 및 관할 법원)
        <ol className="list-decimal pl-5">
          <li>
            툭스캔과 고객 간의 서비스 이용과 관련하여 발생한 분쟁은 대한민국
            법을 준거법으로 합니다.
          </li>
          <li>
            분쟁이 발생할 경우, 서울중앙지방법원을 1심 전속 관할법원으로 합니다.
          </li>
        </ol>
      </div>

      <div className="body2">
        제10조 (책 반송 및 배송 책임)
        <ol className="list-decimal pl-5">
          <li>
            책 반송 프로세스
            <ul className="mt-1 list-disc pl-5">
              <li>
                고객이 원격 스캔을 완료한 후, 고객의 요청에 따라 책을
                반송합니다.
              </li>
              <li>
                고객은 반송을 원하는 경우, 주문 시 반송 요청을 해야 하며, 반송
                주소를 정확하게 입력해야 합니다.
              </li>
              <li>
                반송은 고객이 선택한 배송 방법을 통해 진행되며, 배송비는 고객
                부담입니다.
              </li>
            </ul>
          </li>
          <li>
            배송 주소 제공 및 변경
            <ul className="mt-1 list-disc pl-5">
              <li>
                고객은 정확한 반송 주소를 제공해야 하며, 주소 오류로 인한 오배송
                또는 분실에 대한 책임은 고객에게 있습니다.
              </li>
              <li>
                배송 주소 변경이 필요한 경우, 툭스캔이 지정한 기한(택배 운송장
                접수 전) 내에 변경 요청을 해야 하며, 기한 이후 변경 요청은
                반영되지 않을 수 있습니다.
              </li>
            </ul>
          </li>
          <li>
            반송 과정에서의 책임
            <ul className="mt-1 list-disc pl-5">
              <li>
                반송된 책이 배송 과정에서 분실되거나 훼손되는 경우, 배송사의
                정책에 따라 보상 여부가 결정됩니다.
              </li>
              <li>
                툭스캔은 배송 과정에서 발생한 분실 또는 훼손에 대해 직접적인
                책임을 지지 않으며, 고객은 배송사와 직접 협의해야 합니다.
              </li>
              <li>
                고객이 지정한 배송사가 아닌 툭스캔이 지정한 배송사를 이용할
                경우, 툭스캔은 배송 추적을 위한 협조는 하지만 분실 및 파손에
                대한 책임을 지지 않습니다.
              </li>
            </ul>
          </li>
          <li>
            배송 지연 및 미수령 처리
            <ul className="mt-1 list-disc pl-5">
              <li>
                고객이 제공한 주소로 책을 발송한 후, 배송 지연 또는 미수령에
                대한 문제는 배송사와 고객 간의 문제로 간주되며, 툭스캔은 이에
                대한 책임을 지지 않습니다.
              </li>
              <li>
                고객이 장기간 수령하지 않아 반송될 경우, 추가 배송비는 고객
                부담이며, 30일 이상 미수령 시 툭스캔은 고객의 책을 폐기할 수
                있습니다.
              </li>
            </ul>
          </li>
        </ol>
      </div>
      <div className="body2">
        제11조 (회원 탈퇴 및 계약 해지)
        <ul className="list-disc pl-5">
          <li>
            회원은 언제든지 툭스캔 웹사이트 또는 고객센터를 통해 회원 탈퇴를
            요청할 수 있으며, 탈퇴 즉시 이용계약은 해지됩니다. 단, 탈퇴 이전에
            진행 중인 서비스나 결제 건이 있는 경우, 해당 건의 처리 완료 후
            탈퇴가 확정됩니다.
          </li>
          <li>
            회원이 탈퇴를 요청한 경우, 사업자는 관련 법령 및 내부 방침에 따라
            필요한 범위 내에서 일정 기간 개인정보 및 거래 기록을 보관할 수
            있으며, 이후에는 지체 없이 이를 파기합니다. 보관 기간 및 항목은
            개인정보처리방침에서 별도로 정합니다.
          </li>
          <li>
            다음 각 호에 해당하는 경우, 사업자는 사전 통지 후 회원 자격을
            제한하거나 계약을 해지할 수 있습니다.
            <ul className="mt-1 list-disc pl-5">
              <li>본 약관 또는 관련 법령을 위반한 경우</li>
              <li>타인의 권리를 침해하거나 명예를 훼손하는 행위를 한 경우</li>
              <li>부정한 방법으로 서비스를 이용하거나 시스템을 악용한 경우</li>
              <li>
                기타 서비스의 정상적인 운영을 방해하거나 회사의 신뢰를 훼손한
                경우
              </li>
            </ul>
          </li>
          <li>
            사업자가 계약을 해지하거나 회원 자격을 박탈한 경우, 해당 회원은 추후
            재가입이 제한될 수 있으며, 손해 발생 시 손해배상을 청구할 수
            있습니다.
          </li>
        </ul>
      </div>
      <p className="body2">본 약관은 2025년 8월 1일부터 시행됩니다.</p>
    </div>
  ),
  privacy: (
    <div className="flex flex-col gap-4 p-4">
      <h2 className="btn1">개인정보 수집 및 이용 동의</h2>
      <p className="btn1">
        툭스캔(이하 "사업자")은 서비스 제공을 위해 다음과 같이 개인정보를
        수집·이용하며, 관련 법령을 준수하여 안전하게 보호하고 있습니다.
      </p>

      <div className="body2">
        제1조 (개인정보의 수집 및 이용 목적) <br />
        사업자는 다음의 목적으로 고객의 개인정보를 수집·이용합니다.
        <ol className="list-decimal pl-5">
          <li>
            회원 가입 및 관리
            <ul className="mt-1 list-disc pl-5">
              <li>회원제 서비스 제공, 본인 확인, 계정 관리, 고객 문의 응대</li>
            </ul>
          </li>
          <li>
            서비스 제공 및 운영
            <ul className="mt-1 list-disc pl-5">
              <li>
                비대면 스캔 서비스 이용, 결제 처리, 주문 및 요청 사항 처리
              </li>
              <li>스캔 완료 후 원본 도서의 반송 및 배송 서비스 제공</li>
            </ul>
          </li>
          <li>
            보안 및 부정 이용 방지
            <ul className="mt-1 list-disc pl-5">
              <li>비정상적인 서비스 이용 방지 및 계정 도용 예방</li>
            </ul>
          </li>
          <li>
            법적 의무 준수
            <ul className="mt-1 list-disc pl-5">
              <li>관계 법령 및 수사기관 요청에 따른 법적 준수</li>
            </ul>
          </li>
          <li>
            신규 서비스 개발 및 통합 운영
            <ul className="mt-1 list-disc pl-5">
              <li>
                사업자가 서비스 확장 또는 신규 서비스와의 통합 시 기존 회원
                정보를 연계하여 제공 가능
              </li>
            </ul>
          </li>
        </ol>
      </div>

      <div className="body2">
        제2조 (수집하는 개인정보 항목 및 수집 방법) <br />
        사업자는 다음과 같은 개인정보를 수집하며, 서비스 이용 과정에서 자동으로
        수집되는 정보도 포함됩니다.
        <ol className="list-decimal pl-5">
          <li>
            수집하는 개인정보 항목
            {/* --- 표 시작 --- */}
            <div className="my-4">
              <table className="w-full border-collapse overflow-hidden whitespace-normal rounded-lg border border-gray-300">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="btn2 border border-gray-300 px-2 py-1">
                      구분
                    </th>
                    <th className="btn2 border border-gray-300 px-2 py-1">
                      유형
                    </th>
                    <th className="btn2 border border-gray-300 px-2 py-1">
                      수집 목적
                    </th>
                    <th className="btn2 border border-gray-300 px-2 py-1">
                      필수 수집항목
                    </th>
                    <th className="btn2 border border-gray-300 px-2 py-1">
                      선택 수집항목
                    </th>
                  </tr>
                </thead>
                <tbody className="whitespace-normal">
                  <tr>
                    <td
                      className="btn2 border border-gray-300 bg-gray-50 px-2 py-1"
                      rowSpan={1}
                    >
                      회원 가입
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      회원가입 <br /> (자사)
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      회원가입 확인 및 관리, 이용자 식별
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      아이디, 비밀번호, 이메일
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      -
                    </td>
                  </tr>
                  <tr>
                    <td
                      className="btn2 border border-gray-300 bg-gray-50 px-2 py-1"
                      rowSpan={3}
                    >
                      SNS 간편 로그인
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      회원가입 <br /> (카카오)
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      SNS 계정 연동 및 로그인 편의 제공
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      (1) 고유ID (2) 이름(실명) (3) 이메일 주소
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      성별, 출생연도
                    </td>
                  </tr>
                  <tr>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      회원가입 <br /> (네이버)
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      SNS 계정 연동 및 로그인 편의 제공
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      (1) 고유ID (2) 이름(실명) (3) 이메일 주소
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      성별, 출생연도
                    </td>
                  </tr>
                  <tr>
                    <td className="!caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      회원가입 <br /> (구글)
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      SNS 계정 연동 및 로그인 편의 제공
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      (1) 고유ID (2) 이름(실명) (3) 이메일 주소 (4) 성별 (5)
                      출생연도
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      -
                    </td>
                  </tr>
                  <tr>
                    <td className="btn2 border border-gray-300 bg-gray-50 px-2 py-1">
                      아이디/비밀번호 찾기
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      -
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      아이디 및 비밀번호 복구
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      아이디/이메일 주소/전화번호, 이름
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      -
                    </td>
                  </tr>
                  <tr>
                    <td
                      className="btn2 border border-gray-300 bg-gray-50 px-2 py-1"
                      rowSpan={3}
                    >
                      주문 및 결제
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      주문 시
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      PDF 전달, 서비스 이행, 고객 요청 사항 반영
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      주문자 정보(이름, 휴대전화번호, 이메일)
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      -
                    </td>
                  </tr>
                  <tr>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      결제 시
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      카드 결제, 무통장 입금, 카카오페이, 토스페이 결제
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      ID, 주문내역, 결제정보
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      -
                    </td>
                  </tr>
                  <tr>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      환불 시
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      결제 취소금액 환불
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      은행명, 계좌번호, 예금주
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      -
                    </td>
                  </tr>
                  <tr>
                    <td className="btn2 border border-gray-300 bg-gray-50 px-2 py-1">
                      파일 업로드
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      PDF 파일
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      고객 요청 서비스 수행
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      고객이 스캔을 원하는 책 또는 종이
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      -
                    </td>
                  </tr>
                  <tr>
                    <td className="btn2 border border-gray-300 bg-gray-50 px-2 py-1">
                      고객상담
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      -
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      주문내역 조회, 고객 요청 대응
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      이름, 이메일, 휴대전화번호, 주소, 제공한 자료
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      -
                    </td>
                  </tr>
                  <tr>
                    <td className="btn2 border border-gray-300 bg-gray-50 px-2 py-1">
                      마케팅(선택)
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      -
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      광고 및 이벤트, 광고성 메시지
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      -
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      이름, 이메일주소, 휴대전화번호
                    </td>
                  </tr>
                  <tr>
                    <td className="btn2 border border-gray-300 bg-gray-50 px-2 py-1">
                      배송지 정보
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      반송 요청 시
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      스캔된 원본 도서 반송 및 배송 서비스 제공
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      수령인 이름, 휴대전화번호, 배송 주소
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      -
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </li>
          <li>
            개인정보 수집 방법
            <ul>
              <li>홈페이지(회원가입, 서비스 신청)</li>
              <li>고객 문의 및 상담 시 직접 입력</li>
              <li>자동 수집(쿠키, 로그 파일 등)</li>
            </ul>
          </li>
        </ol>
      </div>

      <div className="body2">
        제3조 (개인정보의 보유 및 이용 기간 및 정기 삭제 정책)
        <ol className="list-decimal pl-5">
          <li>
            사업자는 원칙적으로 개인정보 이용 목적이 달성되면 즉시 파기합니다.
          </li>
          <li>
            다만, 관련 법령에 따라 일정 기간 보관해야 하는 경우 다음과 같이
            보관됩니다.
          </li>
        </ol>
        <div className="my-4">
          <table className="w-full border-collapse overflow-hidden whitespace-normal rounded-lg border border-gray-300">
            <thead>
              <tr className="bg-gray-100">
                <th className="btn2 border border-gray-300 px-2 py-1">
                  보유 항목
                </th>
                <th className="btn2 border border-gray-300 px-2 py-1">
                  보유 기간
                </th>
                <th className="btn2 border border-gray-300 px-2 py-1">
                  법적 근거
                </th>
              </tr>
            </thead>
            <tbody className="whitespace-normal">
              <tr>
                <td className="btn2 border border-gray-300 bg-gray-50 px-2 py-1">
                  계약 및 청약철회 기록
                </td>
                <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                  5년
                </td>
                <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                  전자상거래법
                </td>
              </tr>
              <tr>
                <td className="btn2 border border-gray-300 bg-gray-50 px-2 py-1">
                  대금 결제 및 재화 공급 기록
                </td>
                <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                  5년
                </td>
                <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                  전자상거래법
                </td>
              </tr>
              <tr>
                <td className="btn2 border border-gray-300 bg-gray-50 px-2 py-1">
                  소비자 불만 및 분쟁 처리 기록
                </td>
                <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                  3년
                </td>
                <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                  전자상거래법
                </td>
              </tr>
              <tr>
                <td className="btn2 border border-gray-300 bg-gray-50 px-2 py-1">
                  웹사이트 방문 기록
                </td>
                <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                  3개월
                </td>
                <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                  통신비밀보호법
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="body2">저작권 보호를 위한 정기적 스캔 파일 삭제 </div>
        <ul className="mt-1 list-disc pl-5">
          <li>
            사업자는 저작권법을 준수하기 위해 스캔된 파일을 정기적으로
            삭제합니다.
          </li>
          <li>
            스캔된 파일은 고객이 서비스 이용을 완료한 후 최대 14일 이내에
            서버에서 완전 삭제됩니다.
          </li>
          <li>
            사업자는 불법적으로 스캔된 파일에 대한 책임을 지지 않으며, 모든
            책임은 고객에게 있습니다.
          </li>
        </ul>
      </div>

      <div className="body2">
        제4조 (개인정보 제공 및 위탁처리)
        <ol className="list-decimal pl-5">
          <li>
            개인정보 제3자 제공
            <ul className="mt-1 list-disc pl-5">
              <li>
                사업자는 고객의 개인정보를 원칙적으로 외부에 제공하지 않습니다.
              </li>
              <li>
                단, 법적 의무에 따라 수사기관 요청이 있을 경우 제공될 수
                있습니다.
              </li>
            </ul>
          </li>
          <li>
            개인정보 처리 위탁업체
            <div className="my-4">
              <table className="w-full border-collapse overflow-hidden whitespace-normal rounded-lg border border-gray-300">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="btn2 border border-gray-300 px-2 py-1">
                      위탁업무 내용
                    </th>
                    <th className="btn2 border border-gray-300 px-2 py-1">
                      수탁업체
                    </th>
                  </tr>
                </thead>
                <tbody className="whitespace-normal">
                  <tr>
                    <td className="btn2 border border-gray-300 bg-gray-50 px-2 py-1">
                      결제 서비스
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      토스페이먼츠
                    </td>
                  </tr>
                  <tr>
                    <td className="btn2 border border-gray-300 bg-gray-50 px-2 py-1">
                      카카오 알림톡 및 문자 발송
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      솔라피
                    </td>
                  </tr>
                  <tr>
                    <td className="btn2 border border-gray-300 bg-gray-50 px-2 py-1">
                      데이터 저장 및 서버 관리
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      AWS
                    </td>
                  </tr>
                  <tr>
                    <td className="btn2 border border-gray-300 bg-gray-50 px-2 py-1">
                      배송 서비스
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      한진 택배
                    </td>
                  </tr>
                  <tr>
                    <td className="btn2 border border-gray-300 bg-gray-50 px-2 py-1">
                      배송 및 수행
                    </td>
                    <td className="caption1 text-text-alternative border border-gray-300 px-2 py-1">
                      빠른발
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </li>
        </ol>
      </div>

      <div className="body2">
        제5조 (정보성 카카오톡 알림톡 발송 동의)
        <ol className="list-decimal pl-5">
          <li>
            고객은 서비스 운영 및 원활한 이용을 위해 정보성 카카오톡 알림톡을
            수신할 수 있습니다.
          </li>
          <li>알림톡 발송 목적</li>
          <ul className="mt-1 list-disc pl-5">
            <li>회원가입 및 본인 확인 안내</li>
            <li>주문 및 결제 내역 확인, 배송 상태 알림</li>
            <li>서비스 이용 관련 주요 공지사항 및 업데이트</li>
            <li>고객 문의 및 상담 처리 관련 안내</li>
          </ul>

          <li>
            정보성 알림톡은 광고 목적이 아닌 필수 서비스 안내를 위한 메시지로,
            회원이 서비스 이용을 원할 경우 수신 동의가 필요합니다.
          </li>
          <li>회원은 고객센터를 통해 알림톡 수신을 거부할 수 있습니다.</li>
          <li>
            단, 수신 거부 시 주문·배송 안내 등 서비스 이용이 제한될 수 있습니다.
          </li>
        </ol>
        <div className="body2">
          제6조 (동의 거부에 대한 안내)
          <ol>
            <li>
              고객은 본 개인정보 수집 및 이용에 대한 동의를 거부할 권리가
              있습니다.
            </li>
            <li>
              단, 필수 정보 제공에 동의하지 않을 경우, 회원가입 및 서비스 이용이
              제한될 수 있습니다.
            </li>
          </ol>
        </div>
      </div>
      <div className="body2">본 약관은 2025년 8월 1일부터 시행됩니다.</div>
    </div>
  ),
  refund: (
    <div className="flex flex-col gap-4 p-4">
      <div className="btn1">툭스캔 환불 규정</div>
      <div className="btn1">
        툭스캔의 환불 규정은 다음과 같습니다. 서비스 이용자는 아래 환불 정책을
        숙지한 후 신청해 주시기 바랍니다.
      </div>

      <div className="body2">
        환불 가능 조건
        <ul className="list-disc pl-5">
          <li>
            결제 후 미사용 상태: 서비스 결제 후 이용하지 않은 경우, 전액 환불이
            가능합니다.
          </li>
          <li>
            시스템 오류: 시스템 문제로 인해 서비스 이용이 불가능한 경우, 전액
            환불됩니다.
          </li>
          <li>
            서비스 미제공: 약정된 시간(업체 도착 후 10일) 내에 서비스가 제공되지
            않은 경우, 전액 환불됩니다.
          </li>
          <li>
            환불 가능 기간: 구매일로부터 7일 또는 업체 도착일로부터 7일 중 긴
            날짜까지 환불이 가능합니다.
          </li>
        </ul>
      </div>

      <div className="body2">
        환불 불가 조건
        <ul className="list-disc pl-5">
          <li>
            서비스 이용 후: 비대면 스캔 서비스가 정상적으로 진행 중이거나 이미
            완료된 경우 환불이 불가능합니다.
          </li>
          <li>
            이용자 과실: 이용자 실수(예: 잘못된 정보 입력, 부주의한 조작)로 인해
            서비스가 정상적으로 진행되지 못한 경우 환불이 불가능합니다.
          </li>
          <li>
            정책 위반: 서비스 이용 약관을 위반한 경우 환불이 제한될 수 있습니다.
          </li>
          <li>
            재화 공급 후 환불 불가 사유:
            <ul className="mt-1 list-disc pl-5">
              <li>
                서비스 이용 후 파손, 훼손, 사용에 따른 가치 감소 등으로 인해
                재판매가 불가능한 경우, 환불이 제한될 수 있습니다.
              </li>
            </ul>
          </li>
        </ul>
      </div>

      <div className="body2">
        부분 환불 기준
        <ul className="list-disc pl-5">
          <li className="mb-2">
            일부 서비스 진행 후 중단: 서비스가 일정 부분 진행된 후 이용자가
            중단을 요청하는 경우, 진행된 부분을 제외한 금액이 환불될 수
            있습니다.
          </li>
          <li>
            용역 또는 콘텐츠(무형재화)의 경우:
            <ul className="list-disc pl-5">
              <li>
                제공이 개시되지 않은(사용하지 않은) 부분에 대해서는 일자별 일할
                계산 방식으로 환불이 가능합니다.
              </li>
            </ul>
          </li>
          <li>할인 적용 서비스:</li>
          <ul className="list-disc pl-5">
            <li>
              프로모션 및 할인된 서비스의 경우, 환불 금액이 제한될 수 있습니다.
            </li>
          </ul>
        </ul>
      </div>

      <div className="body2">
        환불 신청 방법
        <ul className="list-disc pl-5">
          <li>
            환불 신청은 업체 도착일을 기준으로 7일 이내 또는 구매일 기준 7일 중
            더 긴 기간 내에 고객센터를 통해 요청해야 합니다.
          </li>
          <li>신청 시, 이용자는 결제 정보 및 환불 사유를 제공해야 합니다.</li>
          <li>
            환불은 원결제 방식(카드, 계좌이체 등)에 따라 진행되며, 처리 기간은
            최대 7영업일이 소요될 수 있습니다.
          </li>
        </ul>
      </div>

      <div className="body2">
        기타 사항
        <ul className="list-disc pl-5">
          <li>
            천재지변, 시스템 유지보수 등의 사유로 서비스 이용이 불가할 경우,
            고객센터를 통해 개별 보상 방안이 논의될 수 있습니다.
          </li>
          <li>
            본 환불 규정은 회사 정책에 따라 변경될 수 있으며, 변경 시 공지사항을
            통해 안내됩니다.
          </li>
        </ul>
      </div>
      <div className="body2">본 약관은 2025년 8월 1일부터 시행됩니다.</div>
    </div>
  ),
}
