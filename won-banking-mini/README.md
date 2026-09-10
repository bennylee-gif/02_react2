# 원뱅킹 미니 (Won Banking Mini)

## 1. 소개
원뱅킹 미니는 React 기반의 미니 금융 대시보드 프로젝트입니다. 계좌 잔액 조회, 금액 및 계좌번호 마스킹 토글, 계좌 상태별(정상·휴면·지급정지) 입금 제한 예외 처리, 이체 기능, 최근 거래 내역 조회, 실시간 시계와 환율 정보 등 핵심 뱅킹 UI와 데이터를 관리할 수 있습니다.

- **배포 주소:** https://02-react2.vercel.app/

---

## 2. 화면
| 메인 화면 및 계좌 목록 | 이체 및 최근 거래 내역 |
| :---: | :---: |
| ![alt text](image.png)|  ![alt text](image-1.png) | 

---

## 3. 실행 방법

```bash
# 1. 저장소 클론
git clone [https://github.com/bennylee-gif/02_react2.git]
(https://github.com/bennylee-gif/02_react2.git)

# 2. 프로젝트 폴더 이동
cd won-banking-mini

# 3. 의존성 패키지 설치
npm install

# 4. 개발 서버 실행
npm run dev

# 5. 테스트 실행
npm test
```

---

## 4.폴더 구조
```bash
src/
├── api/                 # API 요청 및 데이터 통신 관련 함수
├── assets/              # 이미지, 폰트 등 정적 리소스 파일
├── components/          # 독립적인 UI 컴포넌트 모음
│   ├── AccoundCard.jsx  #
│   ├── AccountCard.jsx  # 계좌 정보 표시, 상태 체크 및 입금 버튼 카드
│   ├── AccountCard.test.jsx  # AccountCard  컴포넌트 단위 테스트 파일
│   ├── Clock.jsx        # 실시간 시간 출력 컴포넌트
│   ├── Clock.test.jsx   # Clock 컴포넌트 단위 테스트 파일
│   ├── Counter.jsx      # 카운터 컴포넌트
│   ├── ExchangeRate.jsx # 환율 정보 조회 컴포넌트
│   ├── Header.jsx       # 상단 브랜드 헤더 컴포넌트
│   ├── Panel.jsx        # 각 섹션 테두리 및 제목 감싸기 레이아웃 컴포넌트
│   ├── StatusBadge.jsx  # 계좌 상태(정상/휴면/지급정지) 배지 컴포넌트
│   ├── TransactionList.jsx   # 최근 입출금 거래 내역 리스트 컴포넌트
│   ├── TransactionRow.jsx    # 개별 거래 내역 행 컴포넌트
│   └── TransferForm.jsx     # 계좌 이체 입력 폼 컴포넌트
├── contexts/            # React Context 파일 모음
│   └── UserContext.jsx  # 사용자 및 계좌 상태 정보를 전달하는 Context Provider
├── data/                # 목업 데이터 파일 
│   └── mockData.js      # 
├── hooks/               # 재사용 가능한 커스텀 훅 모음
│   └── useFetch.js      # 
├── utils/               # 공통 포맷팅 유틸 함수 (format.js 등)
│   └── format.js        # 
│   └── format.test.js   # 
├── App copy.jsx         # 
├── App.jsx              # 전체 상태(State) 관리 및 데이터 흐름을 총괄하는 메인 컴포넌트
├── App.css              # 
├── index.css              # 애플리케이션 전체 스타일시트
└── main.jsx             # React 앱 진입점 (DOM 렌더링)
```

---

## 5. 사용한 React 개념
### 컴포넌트 (Component)
- UI를 독립적이고 재사용 가능한 단위로 분리했습니다.
- AccountCard.jsx(계좌 카드), Panel.jsx(섹션 레이아웃), Clock.jsx(실시간 시계) 등을 독립된 컴포넌트로 분리하여 코드의 가독성과 재사용성을 극대화했습니다.

### Props
- 부모 컴포넌트인 App.jsx에서 자식 컴포넌트로 단방향 데이터를 전달했습니다.
- AccountCard.jsx로 accountNo, balance, hideAmount, status 데이터와 입금 이벤트를 처리하는 onDeposit 함수를 전달했습니다.

### State & useState
- 컴포넌트 내에서 변경되는 화면 데이터와 조건 상태를 동적으로 관리했습니다.
- App.jsx에서 accounts(계좌 목록), transactions(거래 내역), hideAmount(금액 숨김 토글), showFullNo(계좌번호 마스킹 토글) 상태를 useState로 선언하고 업데이트했습니다.

### useContext (Context API)
- UserProvider와 UserContext.jsx를 활용해 Props Drilling(깊은 Props 전달) 없이 유저 정보 및 계좌 상태(status)를 StatusBadge.jsx 등 하위 컴포넌트에서 직접 참조할 수 있도록 전역으로 공급했습니다.

### 커스텀 훅 (Custom Hooks)
- hooks/ 폴더 내에 자주 사용되는 로직을 커스텀 훅으로 추출하여 컴포넌트 간 비즈니스 로직을 재사용하고 separation of concerns(관심사 분리)를 실현했습니다.

---

## 6. 테스트
npm test 검사 내용:
- Clock.test.jsx 등을 통해 각 컴포넌트가 오류 없이 정상적으로 타이머 및 UI를 렌더링하는지 확인합니다.
- utils/format.js 유틸리티 함수들의 포맷팅 로직(금액 단위 변환, 금액 및 계좌번호 마스킹 조건)이 기대한 값대로 반환되는지 검증합니다.

---

## 7. 앞으로 할 것
- 백엔드 API 및 DB 연동: api/ 모듈을 연동하여 새로고침 시 데이터가 초기화되지 않도록 외부 REST API 서버와 실제 데이터 통신 구현
- 비정상 계좌 제어 강화: 비정상 계좌(지급정지/휴면)의 경우 알림(alert) 제어뿐만 아니라 입금 버튼 비활성화(disabled) 및 이체 폼 대상 계좌 선택 제한 기능 추가
- 거래 내역 필터링: 입금/출금 조건별 내역 필터링 및 기간별 조회 기능 추가
---
