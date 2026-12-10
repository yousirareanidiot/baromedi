# 바로메디 (BaroMedi) — 내 약, 바로 알기

복용 중인 약 이름을 검색하면 **주의할 음식, 부작용, 식전·식후 복용 시점, 함께 먹으면 안 되는 약**을 한 화면에서 알려 주는 웹사이트입니다.
웹사이트기획및구축 기말 프로젝트 · 순수 HTML / CSS / JavaScript · GitHub Pages 배포

## 타겟
처방약을 오래 복용하는 만성질환 환자(고혈압·당뇨·고지혈증·갑상선 등)와 보호자

## 페이지 구성
| 파일 | 내용 |
|---|---|
| `index.html` | 홈 · 약 검색 · 질환별 찾기 |
| `drug.html` | 약 상세 (복용 시점, 주의 음식, 부작용, 맞춤 주의사항, 식약처 원문) |
| `check.html` | 함께 복용 체크 (병용금기·성분 중복·계열 중복, 나이·임신 맞춤, 인쇄) |
| `food.html` | 주의 음식 가이드 (질환 필터) |
| `about.html` | 서비스 안내 · 데이터 출처 · FAQ · 면책 |
| `api-test.html` | 식약처 API 연결 테스트 (개발용) |

## 외부 연동 (공공데이터포털 · 식품의약품안전처)
1. 의약품 제품 허가정보 — 처방약 포함 검색, 효능·용법·주의사항 원문
2. 의약품개요정보(e약은요) — 일반의약품 설명
3. 의약품안전사용서비스(DUR) 품목정보 — 병용금기, 노인주의, 임부금기, 특정연령대금기

API 키가 없거나 호출이 실패하면 **내장 데이터(대표 약 15종)** 로 자동 전환되어 사이트가 멈추지 않습니다.

## API 키 설정
1. data.go.kr에서 위 3개 API **활용 신청** (개발계정 자동 승인, 반영까지 1~2시간)
2. 마이페이지에서 **일반 인증키(Decoding)** 복사
3. 배포된 사이트의 `api-test.html`에서 키 입력 → 전체 테스트로 확인 (sessionStorage에만 보관, 탭을 닫으면 삭제)
4. **키를 `js/config.js`나 저장소에 커밋하지 않습니다** (보안 체크리스트 3번)
5. 엔드포인트 버전이 바뀌었다면 `js/config.js`의 `ENDPOINTS` 주소 수정

> 키가 입력되지 않은 방문자는 내장 데이터(대표 약 15종)로 이용합니다. 모든 방문자에게 실시간 검색을 제공하려면 서버리스 함수로 키를 숨기는 것이 개선 방향입니다.

## 보안
- 복용 약 목록·나이·임신 여부·API 키는 localStorage가 아닌 **sessionStorage**에 보관 (탭을 닫으면 삭제, 서버 전송 없음)
- 사용자 입력과 API 응답은 화면에 넣기 전에 모두 이스케이프 처리 (`BM.esc`)
- 인증키는 코드와 커밋 이력에 포함하지 않음
- 식약처 API는 바로메디 전용 Cloudflare Worker(`worker/baromedi-api.js`)를 거쳐 호출: 키는 Worker의 Secret에만 저장, 바로메디 사이트에서 온 요청과 정해 둔 API 7개만 중계

## GitHub Pages 배포
1. GitHub에서 새 저장소 생성 (예: `baromedi`, Public)
2. 이 폴더의 파일을 모두 업로드 (`index.html`이 저장소 최상위에 있어야 함)
3. Settings → Pages → Source: `Deploy from a branch`, Branch: `main` / `(root)` → Save
4. 1~2분 뒤 `https://<아이디>.github.io/baromedi/` 접속

## 폴더 구조
```
baromedi/
├─ index.html  drug.html  check.html  food.html  about.html  api-test.html
├─ css/style.css
├─ js/
│  ├─ config.js       API 키·엔드포인트
│  ├─ api.js          식약처 API 호출·응답 정리
│  ├─ common.js       레이아웃, 검색, 복용 체크 목록, 식전/식후·음식 자동 분석
│  └─ data/
│     ├─ drugs.js     대표 약 15종, 약물 조합 주의 데이터
│     └─ foods.js     음식 상호작용 9종
└─ assets/favicon.svg
```

## 면책
바로메디의 정보는 참고용이며 진단·처방을 대신하지 않습니다. 약은 처방전·약봉투·의사·약사의 지시를 우선합니다.
