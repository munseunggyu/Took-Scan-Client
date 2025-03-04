const Refund = () => {
  return (
    <div className="flex flex-col justify-start gap-6">
      <div className="flex items-center justify-start">
        <div>
          <h2 className="mb-4 font-bold text-black h3">툭스캔 환불 규정</h2>
          <p className="text-gray-700 body2">
            툭스캔의 환불 규정은 다음과 같습니다. 서비스 이용자는 아래 환불
            정책을 숙지한 후 신청해 주시기 바랍니다.
          </p>
        </div>
      </div>

      {/* 두 번째 글 상자 */}
      <div className="flex items-center justify-start">
        <div>
          <ul className="list-decimal pl-6 text-gray-700 body2">
            <li className="mb-2">
              환불 가능 조건
              <ul className="mt-2 list-disc space-y-1 pl-4 text-gray-600">
                <li>
                  결제 후 미사용 상태: 서비스 결제 후 이용하지 않은 경우, 전액
                  환불이 가능합니다.
                </li>
                <li>
                  시스템 오류: 시스템 문제로 인해 서비스 이용이 불가능한 경우,
                  전액 환불됩니다.
                </li>
                <li>
                  서비스 미제공: 약정된 시간(업체 도착 후 10일) 내에 서비스가
                  제공되지 않은 경우, 전액 환불됩니다.
                </li>
                <li>
                  환불 가능 기간: 구매일로부터 7일 또는 업체 도착일로부터 7일 중
                  긴 날짜까지 환불이 가능합니다.
                </li>
              </ul>
            </li>

            <li className="mb-2">
              환불 불가 조건
              <ul className="mt-2 list-disc space-y-1 pl-4 text-gray-600">
                <li>
                  서비스 이용 후: 비대면 셀프스캔 서비스가 정상적으로 진행
                  중이거나 이미 완료된 경우 환불이 불가능합니다.
                </li>
                <li>
                  사용자 과실: 사용자 실수(예: 잘못된 정보 입력, 부주의한
                  조작)로 인해 서비스가 정상적으로 진행되지 못한 경우 환불이
                  불가능합니다.
                </li>
                <li>
                  정책 위반: 서비스 이용 약관을 위반한 경우 환불이 제한될 수
                  있습니다.
                </li>
                <li>
                  재화 공급 후 환불 불가 사유:
                  <ul className="list-disc pl-6">
                    <li>
                      서비스 이용 후 파손, 훼손, 사용에 따른 가치 감소 등으로
                      인해 재판매가 불가능한 경우, 환불이 제한될 수 있습니다.
                    </li>
                  </ul>
                </li>
              </ul>
            </li>

            <li className="mb-2">
              부분 환불 기준
              <ul className="mt-2 list-disc space-y-1 pl-4 text-gray-600">
                <li>
                  일부 서비스 진행 후 중단: 서비스가 일정 부분 진행된 후
                  사용자가 중단을 요청하는 경우, 진행된 부분을 제외한 금액이
                  환불될 수 있습니다.
                </li>
                <li>
                  용역 또는 콘텐츠(무형재화)의 경우:
                  <ul className="list-disc pl-6">
                    <li>
                      제공이 개시되지 않은(사용하지 않은) 부분에 대해서는 일자별
                      일할 계산 방식으로 환불이 가능합니다.
                    </li>
                  </ul>
                </li>
                <li>
                  할인 적용 서비스:
                  <ul className="list-disc pl-6">
                    <li>
                      프로모션 및 할인된 서비스의 경우, 환불 금액이 제한될 수
                      있습니다.
                    </li>
                  </ul>
                </li>
              </ul>
            </li>

            <li className="mb-2">
              환불 신청 방법
              <ul className="mt-2 list-disc space-y-1 pl-4 text-gray-600">
                <li>
                  환불 신청은 업체 도착일을 기준으로 7일 이내 또는 구매일 기준
                  7일 중 더 긴 기간 내에 고객센터를 통해 요청해야 합니다.
                </li>
                <li>
                  신청 시, 사용자는 결제 정보 및 환불 사유를 제공해야 합니다.
                </li>
                <li>
                  환불은 원결제 방식(카드, 계좌이체 등)에 따라 진행되며, 처리
                  기간은 최대 7영업일이 소요될 수 있습니다.
                </li>
              </ul>
            </li>

            <li className="mb-2">
              기타 사항
              <ul className="mt-2 list-disc space-y-1 pl-4 text-gray-600">
                <li>
                  천재지변, 시스템 유지보수 등의 사유로 서비스 이용이 불가할
                  경우, 고객센터를 통해 개별 보상 방안이 논의될 수 있습니다.
                </li>
                <li>
                  본 환불 규정은 회사 정책에 따라 변경될 수 있으며, 변경 시
                  공지사항을 통해 안내됩니다.
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Refund
