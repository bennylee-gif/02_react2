# 02_react2 · 원뱅킹 미니

계좌 조회와 입금·이체 화면을 React로 구현하고, 주요 화면 동작을 Vitest로 검증하는 미니 금융 대시보드입니다. 앱, 패키지 설정, 테스트가 모두 [won-banking-mini](won-banking-mini/)에 있습니다. 화면 캡처와 배포 주소는 [앱 README](won-banking-mini/README.md)에서 볼 수 있습니다.

## 화면에서 확인할 수 있는 기능

- **계좌 목록과 총 자산**을 표시합니다. 계좌번호 보기 버튼은 계좌번호 마스킹을 전환하고, 금액 숨기기 버튼은 총 자산·계좌 카드·최근 거래의 금액 표시에 적용됩니다.
- **1만 원 입금**은 계좌 잔액을 올리고 최근 거래에 입금 항목을 추가합니다. 계좌 카드는 정상 상태에서만 입금을 실행하고, 휴면 또는 지급정지 상태에서는 안내창을 표시합니다.
- **이체 폼**은 받는 계좌와 양수 금액을 요구하며, 출금 계좌의 잔액을 넘는 금액은 제출을 막습니다. 제출 후 출금 계좌 잔액과 최근 거래가 함께 바뀝니다.
- **시계와 환율**을 확인할 수 있습니다. 시계는 한국 표준시를 사용하고, 환율은 외부 USD 환율 API 응답에서 KRW 값을 읽습니다.

계좌와 거래는 초기 모의 데이터와 React 상태로 구동됩니다. 새로고침하면 변경 내역이 초기화됩니다. 환율 요청에는 인터넷 연결이 필요합니다.

## 실행과 테스트

React 19와 Vite 8을 사용합니다. Node.js 24와 npm을 준비합니다. 저장소 루트에서 아래 명령을 실행한 뒤 터미널에 표시된 개발 서버 주소를 엽니다.

```bash
cd won-banking-mini
npm ci
npm run dev
```

| 명령 | 용도 |
| --- | --- |
| `npm test` | Vitest 전체 스위트를 한 번 실행 |
| `npm run test:watch` | 파일 변경을 감지하며 테스트 실행 |
| `npm run lint` | ESLint 검사 |
| `npm run build` / `npm run preview` | 배포용 빌드 생성 및 미리 보기 |

## 코드 탐색

- [App.jsx](won-banking-mini/src/App.jsx)에서 계좌·거래 상태와 입금·이체 처리, [UserContext.jsx](won-banking-mini/src/contexts/UserContext.jsx)에서 화면에 전달할 사용자 정보를 확인할 수 있습니다.
- [useFetch.js](won-banking-mini/src/hooks/useFetch.js)에서 요청의 로딩·오류·재요청 상태 관리, [exchange.js](won-banking-mini/src/api/exchange.js)에서 환율 응답 처리 방식을 확인할 수 있습니다.
- [테스트 설정](won-banking-mini/vite.config.js)은 jsdom과 설정 파일을 등록합니다. 테스트는 [계좌번호 마스킹](won-banking-mini/src/components/AccountCard.test.jsx), [시계 초기 표시·1초 갱신·타이머 정리](won-banking-mini/src/components/Clock.test.jsx), [원화와 계좌번호 포맷](won-banking-mini/src/utils/format.test.js)을 다룹니다.
