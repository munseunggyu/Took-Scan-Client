import React from 'react'
import CaseModal from './CaseModal'
import { Icon } from '@tookscan/components'

// icon prop: <Icon id="flag" width={48} height={48} className="mb-2" /> 또는 <img src="/icons/flag.svg" ... />

export const ArrivedConfirmModal = ({ icon, ...props }: any) => (
  <CaseModal
    title="도착 확인"
    message="해당 주문의 상태를 
업체 도착으로 변경합니다."
    {...props}
  >
    {icon || <Icon id="flag" width={48} height={48} className="mb-2" />}
  </CaseModal>
)

export const RecoveryCompleteModal = ({ icon, ...props }: any) => (
  <CaseModal
    title="복원 완료"
    message="해당 주문의 상태를 
택배 대기로 변경합니다."
    {...props}
  >
    {icon || <Icon id="box" width={48} height={48} className="mb-2" />}
  </CaseModal>
)

export const AllArrivedModal = ({ icon, ...props }: any) => (
  <CaseModal
    title="일괄 도착 확인"
    message="총 12건의 주문 상태를
업체 도착으로 변경합니다."
    {...props}
  >
    {icon || <Icon id="flag" width={48} height={48} className="mb-2" />}
  </CaseModal>
)

export const AllRecoveryModal = ({ icon, ...props }: any) => (
  <CaseModal
    title="일괄 복원 완료"
    message="총 N건의 주문 상태를
택배 대기로 변경합니다."
    {...props}
  >
    {icon || <Icon id="box" width={48} height={48} className="mb-2" />}
  </CaseModal>
)

export const SendMailModal = ({ icon, ...props }: any) => (
  <CaseModal
    title="메일 전송"
    message="고객에게 PDF 파일이
담긴 메일을 전송합니다."
    {...props}
  >
    {icon || <Icon id="mail" width={48} height={48} className="mb-2" />}
  </CaseModal>
)

export const AllSendMailModal = ({ icon, ...props }: any) => (
  <CaseModal
    title="일괄 메일 전송"
    message="총 3건의 고객에게 PDF 파일이
담긴 메일을 전송합니다."
    {...props}
  >
    {icon || <Icon id="mail-plus" width={48} height={48} className="mb-2" />}
  </CaseModal>
)

export const CancelOrderModal = ({ icon, ...props }: any) => (
  <CaseModal
    title="주문 취소"
    message="해당 주문의 상태를
주문취소로 변경합니다."
    rightButtonType="danger"
    {...props}
  >
    {icon || <Icon id="warning" width={48} height={48} className="mb-2" />}
  </CaseModal>
)

export const AllCancelOrderModal = ({ icon, message, ...props }: any) => (
  <CaseModal
    title="일괄 주문 취소"
    message={message || '총 N건의 주문 상태를 \n주문취소로 변경합니다.'}
    rightButtonType="danger"
    {...props}
  >
    {icon || <Icon id="warning" width={48} height={48} className="mb-2" />}
  </CaseModal>
)

export const PaymentRequestModal = ({ icon, ...props }: any) => (
  <CaseModal
    title="결제요청"
    message="최종 결제 금액은 8,500원입니다.
해당 견적으로 고객에게 결제를 요청합니다."
    leftButtonType="secondary"
    rightButtonType="primary"
    {...props}
  >
    {icon || <Icon id="card" width={48} height={48} className="mb-2" />}
  </CaseModal>
)

export const BulkDeliveryRegisterModal = ({ icon, ...props }: any) => (
  <CaseModal
    title="일괄 운송장 등록 결과"
    message="성공 주문 수: 0건\n실패 주문 수: 0건"
    rightButtonText="확인"
    leftButtonText=""
    rightButtonType="danger"
    {...props}
  >
    {icon || <Icon id="delivery" width={48} height={48} className="mb-2" />}
  </CaseModal>
)
