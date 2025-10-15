### 기술 스택

- **Monorepo 관리**: [Turborepo](https://turbo.build/repo)
- **프론트엔드**: [Next.js 15](https://nextjs.org/), [React 19](https://react.dev/)
- **스타일링**: [Tailwind CSS](https://tailwindcss.com/)
- **상태 관리**: [Zustand](https://zustand-demo.pmnd.rs/),[React Query](https://tanstack.com/query/latest)
- **UI 컴포넌트**: Custom UI Library (packages/components)
- **API 통신**: [Ky](https://github.com/sindresorhus/ky)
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
            <td><img src="https://github.com/user-attachments/assets/1643b1f4-0827-42ba-9c4b-484ffadb939f"
                  width="430px"  alt="">
            </td>
                  </td>
            <td>로그인<ul>
                    <li>자체 로그인 기능</li>
                    <li>소셜 로그인(카카오, 네이버, 구글) 기능</li>
                </ul>
            </td>
        </tr>
        <tr>
            <td>
            <img src="https://github.com/user-attachments/assets/5f67a823-d9cd-4168-ac2f-90e46b6f7fab"
            width="430px"  alt=""></td>
                  </td>
            <td>스캔하기 - 주문서 작성<ul>
                    <li>
                    책 제목, 페이지 수, 복원 옵션, OCR 옵션 기능을 사용하여 스캔하려는 책의 정보 입력
                    </li>
                </ul>
            </td>
        </tr>
        <tr>
            <td>
            <img src="https://github.com/user-attachments/assets/5f67a823-d9cd-4168-ac2f-90e46b6f7fab"
            width="430px"  alt=""></td>
                  </td>
            <td>스캔하기 - 주문 내역 확인<ul>
                    <li>
                        주문에 추가한 책 내역 확인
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
            <img src="https://github.com/user-attachments/assets/5f67a823-d9cd-4168-ac2f-90e46b6f7fab"
            width="430px"  alt=""></td>
                  </td>
            <td>주문 완료 확인 페이지<ul>
                    <li>
                        주문 완료 후 확인
                    </li>
                    <li>
                        주문 단계, 주문 정보, 주소 정보 표기
                    </li>
                </ul>
            </td>
        </tr>
            <tr>
            <td>
            <img src="https://github.com/user-attachments/assets/5f67a823-d9cd-4168-ac2f-90e46b6f7fab"
            width="430px"  alt=""></td>
                  </td>
            <td>주문 목록<ul>
                    <li>
                        기간, 주문 상태에 따른 filter
                    </li>
                    <li>
                        무한 스크롤로 주문한 정보 표기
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
            <td><img src="https://github.com/user-attachments/assets/81a38593-6abd-413f-b18e-9268ec61dd5a"
                  width="430px"  alt=""></td>
            <td>회의 방<ul>
                    <li>회의 방에 대한 제목 요약</li>
                    <li>유저가 작성한 내용을 토대로 6개의 모자가 브레인 스토밍 시작</li>
                    <li>모자들의 발언이 모두 종료되면 해당 회차 회의에 대한 요약 정리</li>
                    <li>
                        모자 발언의 추가 회의하기하기 버튼 클릭 시 해당 모자 참조 후 추가 회의 시작
                    </li>
                    <li>
                        복사 아이콘 클릭 시 글 복사 및 toast 메시지
                    </li>
                    <li>
                        별 아이콘 클릭 시 해당 발언 북마크 및 toast 메시지
                    </li>
                    <li>
                     다음 회차를 생성할 수 있는 버튼 활성화
                    </li>
                </ul>
            </td>
        </tr>
    </tbody>
</table>

<br />

