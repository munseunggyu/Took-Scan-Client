### 기술 스택

- **Monorepo 관리**: [Turborepo](https://turbo.build/repo)
- **프론트엔드**: [Next.js 15](https://nextjs.org/), [React 19](https://react.dev/)
- **스타일링**: [Tailwind CSS](https://tailwindcss.com/)
- **상태 관리**: [Zustand](https://zustand-demo.pmnd.rs/),[React Query](https://tanstack.com/query/latest)
- **UI 컴포넌트**: Custom UI Library (packages/components)
- **인증 및 보안**: HTTP-Only 쿠키 기반 인증
- **배포**: [Vercel](https://vercel.com/)

  <br />

# 비대면 PDF 스캔 서비스

<img width="1200" height="630" alt="Image" src="https://github.com/munseunggyu/Took-Scan-Client/blob/main/client/user/public/images/thumbnail.png" />

## 🏃 팀원

기획자 2명, 마케터 1명, 디자이너 2명, FE 3명, BE 2명

## 프로젝트 기여 🛠





### Client 유저 페이지

<table>
    <tbody>
        <tr></tr>
        <tr>
            <th>시연</th>
            <th>설명</th>
        </tr>
        <tr>
            <td>
              <img width="375" height="836" alt="screencapture-localhost-3000-auth-login-2025-10-16-00_10_20" src="https://github.com/user-attachments/assets/23300e9e-1509-45a3-941b-cfd4012fc238" />
            </td>
                  </td>
            <td>로그인<ul>
                    <li>자체 로그인 및 소셜 로그인(카카오, 네이버, 구글)</li>
                    <li>자동 로그인 기능으로 사용자 편의성 향상</li>
                    <li>HTTP-Only 쿠키로 보안 강화</li>
                </ul>
            </td>
        </tr>
        <tr>
            <td>
            <img width="375" height="934" alt="screencapture-localhost-3000-apply-2025-10-16-00_14_14" src="https://github.com/user-attachments/assets/bbd14e07-6be6-4490-af39-4006a0ad1768" /></td>
                  </td>
            <td>스캔하기 - 주문서 작성<ul>
                    <li>
                        진행 상태를 보여주는 Progressbar
                    </li>
                    <li>
                        책 제목, 페이지 수, 복원 옵션, OCR 옵션 정보 입력
                    </li>
                    <li>
                        실시간 스캔 가격 계산
                    </li>
                </ul>
            </td>
        </tr>
        <tr>
            <td>
            <img width="375" height="1587" alt="screencapture-localhost-3000-apply-2025-10-16-00_21_35" src="https://github.com/user-attachments/assets/d01cf019-067c-45f3-a702-1e035676f4c7" /></td>
                  </td>
            <td>스캔하기 - 주문 내역 확인<ul>
                    <li>
                        추가한 책 내역 확인 및 수정
                    </li>
                   <li>
                        책 정보 수정
                    </li>
                   <li>
                        책 주문 내역 삭제
                    </li>
                    <li>
                        원데이 스캔 옵션 설정
                    </li>
                    <li>
                        쿠폰 정보 입력
                    </li>
                    <li>
                        최종 금액 확인
                    </li>
                </ul>
            </td>
        </tr>
        <tr>
            <td>
            <img width="375" height="994" alt="screencapture-localhost-3000-apply-2025-10-16-00_23_34" src="https://github.com/user-attachments/assets/4854a81f-6d19-4f53-8617-b8688712d674" /></td>
                  </td>
            <td>주문 완료 확인 페이지<ul>
                    <li>
                        사용자 정보 확인
                    </li>
                    <li>
                        이메일, 휴대폰 번호, 이메일, 주소 정보 입력
                    </li>
                </ul>
            </td>
        </tr>
            <tr>
            <td>
            <img width="375" height="1642" alt="screencapture-localhost-3000-profile-order-2025-10-16-00_26_25" src="https://github.com/user-attachments/assets/b1c88258-fe1c-4450-9ed3-e2910f178d4c" /></td>
                  </td>
            <td>주문 목록<ul>
                    <li>
                        기간 및 주문 상태 필터링
                    </li>
                    <li>
                        무한 스크롤로 주문한 정보 표기
                    </li>
                    <li>
                        날짜별 주문 내역 분리
                    </li>
                </ul>
            </td>
        </tr>
    </tbody>
</table>

<br />

### Admin


<table>
    <tbody>
        <tr></tr>
        <tr>
            <th>시연</th>
            <th>설명</th>
        </tr>
        <tr>
            <td><img width="1659" height="932" alt="image" src="https://github.com/user-attachments/assets/e1a909a4-629c-4ca9-97f6-c4e4c7cb6869" /></td>
            <td>회원 목록<ul>
                    <li>회원 정보 검색 및 필터링(가입일 기준)</li>
                    <li>회원 메모 및 상세 정보 수정</li>
                    <li>간단한 회원 정보 표기</li>
                </ul>
            </td>
        </tr>
        <tr>
            <td><img width="1669" height="1582" alt="screencapture-localhost-4000-orders-list-766312343994290676-2025-10-16-00_33_42" src="https://github.com/user-attachments/assets/8b4980b9-313c-44c9-8bd2-72ba0898687b" /></td>
            <td>주문 상세<ul>
                    <li>주문 정보 조회 및 수정</li>
                    <li>주문 상태 업데이트</li>
                    <li>주문 상세 내역 관리</li>
                </ul>
            </td>
        </tr>
        <tr>
            <td><img width="1673" height="931" alt="image" src="https://github.com/user-attachments/assets/45e7377b-8381-465e-acdb-524afe0420c7" /></td>
            <td>쿠폰 목록<ul>
                    <li>쿠폰 종류 및 쿠폰 형식 필터링</li>
                    <li>쿠폰 정보 표기</li>
                </ul>
            </td>
        </tr>
    </tbody>
</table>

<br />

