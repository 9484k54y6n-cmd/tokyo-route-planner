# 🗼 도쿄 여행 경로 플래너 (Tokyo Route Planner)

실제 3박 4일(1/26~1/29) 도쿄 여행을 준비하며 직접 기획·개발한 **모바일 최적화 인터랙티브 일정·동선 웹 애플리케이션**입니다.
별도의 백엔드나 빌드 도구 없이 **HTML · CSS · Vanilla JavaScript · Leaflet**만으로 구현하고 GitHub Pages로 배포했습니다.

- **Live Demo:** https://9484k54y6n-cmd.github.io/tokyo-route-planner/
- **Repository:** https://github.com/9484k54y6n-cmd/tokyo-route-planner

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla_JS-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Leaflet](https://img.shields.io/badge/Leaflet-1.9.4-199900?style=flat-square&logo=leaflet&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub_Pages-181717?style=flat-square&logo=github&logoColor=white)

---

## 1. 기획 배경 및 해결하고자 한 문제

기존 지도 앱과 메모장을 번갈아 쓰며 해외여행 일정을 짤 때 겪은 불편함을 직접 해결하고자 제작했습니다.

| 기존 방식의 불편함 | 본 프로젝트의 해결 방식 |
| :--- | :--- |
| 여러 후보지가 흩어져 있어 하루 동선이 효율적인지 파악하기 어려움 | Leaflet 지도 위 카테고리별 마커 + **하버사인 거리 기반 최적 경로 자동 정렬** |
| `localStorage` 기반 플래너는 다른 기기나 동행인과 일정을 공유하기 어려움 | 별도 DB 없이 **URL 쿼리 파라미터(`?plan=...`) 직렬화 공유** 및 카톡용 텍스트 Export |
| 구글 지도 다중 경유지 링크에서 대중교통(`transit`) 모드가 안정적으로 동작하지 않음 | 일정 카드 사이에 **`A → B` 구간별 직선 거리와 대중교통 직행 링크** 개별 제공 |
| 스마트폰에서 리스트와 지도를 동시에 띄우면 조작 영역이 지나치게 좁아짐 | `768px` 이하 모바일 전용 **하단 전환 바(`목록·일정` / `지도 보기`) 및 자동 화면 전환** |

---

## 2. 데이터 구성 (총 51개 장소)

숙소(**호텔 무스 긴자 메이테츠**)를 기본 출발점으로 두고, 타베로그·구글 지도 평점과 실제 동선을 고려해 큐레이션한 **51곳**을 `js/places.js`에 구조화했습니다.

| 카테고리 | 개수 | 지도 미리보기 핀 | 대표 구성 |
| :--- | :---: | :---: | :--- |
| **관광지** | 16곳 | `관` (`#0d9488`) | 센소지, 시부야 스카이, 도쿄 타워, 도쿄 디즈니씨, 메이지 신궁, 롯폰기 힐즈 등 |
| **맛집** | 21곳 | `맛` (`#64748b`) | 츠지한, 몬자 모헤지, 고다이메 하나야마 우동, 에비마루 라멘, 규탄노 레몬 긴자점 등 |
| **쇼핑** | 13곳 | `쇼` (`#7c3aed`) | 파르코 시부야, 시부야 스크램블 스퀘어, 하라카도, 라포레, 이세탄, 긴자 식스 등 |
| **카페·디저트** | 1곳 | `카` (`#db2777`) | 하브스 카페 우에노점 |
| **합계** | **51곳** | — | 5개 주요 권역 필터(긴자·시부야·신주쿠/롯폰기·아사쿠사/우에노·도쿄역/니혼바시) + 전체 검색 |

- 선택 완료된 일정 핀: `1, 2, 3...` 파란색 번호 마커 (`#2563eb`) 및 경로 폴리라인 연결
- 고정 숙소 출발 핀: `H` 주황색 마커 (`#f97316`)

---

## 3. 주요 기능

### 일정 관리 & 편집
- **Day 1~4 탭 & 여행 일정 배너:** 입국일·풀타임 일정·출국일 권장 출발 시각을 날짜별 배너로 안내
- **숙소 출발지 토글:** 숙소(`HOTEL`) 출발 포함 여부를 실시간으로 켜고 끄며 경로 재계산
- **순서 변경(`↑`/`↓`) 및 날짜 이동:** 거리 최적화 이후에도 시간대(예: 노을 시간 전망대)에 맞게 순서 수정 및 다른 Day로 이동(작성한 메모 자동 이전)
- **일정별 시간·예약 메모:** 각 카드에 예약 시간·주의사항 등을 입력하면 자동 저장되며 **지도 팝업·링크 공유·카톡 복사**에 일괄 반영

### 탐색·검색·추천
- **실시간 다중 키워드 검색:** 장소명·지역·카테고리·태그·메모를 공백 토큰 단위로 교차 검색(검색 중에는 지역 탭 제약을 자동 해제, 결과가 없으면 구글 지도 외부 검색 링크 제공)
- **유사어 사전 기반 취향 추천:** `야경 데이트`, `20대 쇼핑`, `비 오는 날`, `라멘`, `유튜브 추천` 같은 키워드로 미선택 장소 중 상위 5곳을 추천하고 사유 태그 표시
- **복합 필터링:** 5개 권역 칩, 4개 카테고리 드롭다운, 타베로그 `3.5+` / 구글 `4.5+` 체크박스 조합 필터

### 경로 계산 & 공유
- **최적 경로 추천:** 선택된 장소들의 위도·경도 좌표로 최단 방문 순서 자동 산출
- **구간별 대중교통 길찾기:** 인접한 두 지점(`호텔 → 1번`, `1번 → 2번` …)의 직선 거리를 표기하고 구글 지도 `travelmode=transit` 링크를 개별 생성
- **링크 공유 & 카톡용 복사:** 현재 Day 1~4 일정·숙소 출발 여부·메모를 한 번에 URL로 직렬화하거나 카카오톡 메신저용 포맷으로 복사(토스트 알림 제공)

### 모바일 최적화 UX
- `768px` 이하 환경에서 **`📋 목록·일정` / `🗺️ 지도 보기` 하단 고정 전환 바** 제공
- 지역 칩 클릭, 추천 카드의 `위치` 클릭, `최적 경로 추천` 실행 시 지도 화면으로 자동 전환

---

## 4. 기술적 구현 포인트

### 1) 거리 계산 & 최적 경로 정렬 (Haversine + Nearest Neighbor)
- 지구의 곡률을 반영한 **하버사인(Haversine) 공식**(`R = 6371km`)으로 두 좌표 간 직선 거리를 계산합니다.
- **Nearest Neighbor 탐욕 알고리즘**으로 숙소(또는 첫 선택지)에서 가장 가까운 미방문 장소를 순차적으로 선택해 초기 동선을 빠르게 정렬합니다.

### 2) 가중치 기반 키워드 추천 스코어링
단순 `includes` 검색 대신 `SYNONYMS` 유사어 사전과 필드별 가중치를 적용해 추천 정확도를 높였습니다.

| 매칭 조건 | 가중치 |
| :--- | :---: |
| 태그 완전 일치 | `+5.0` |
| 장소명 포함 | `+4.0` |
| 태그 부분 일치 (2글자 이상) | `+3.5` |
| 지역 / 카테고리 포함 | `+3.0` |
| 메모 포함 (2글자 이상) | `+1.5` |
| 유사어 사전 태그 / 텍스트 보완 매칭 | `+2.2` / `+1.2` |
| 다중 키워드 동시 만족 보너스 | 토큰당 `+3.0` |
| 동점 보정 | 구글·타베로그 평점 가중합 |

### 3) 무서버 상태 영속화 & URL 공유 직렬화
백엔드 없이 기기 간 일정 공유가 가능하도록 `localStorage`와 URL 쿼리 파라미터를 이중 연동했습니다.

```text
[https://9484k54y6n-cmd.github.io/tokyo-route-planner/?plan=12,36-39,21-34,3-28,11&h=1&d=2&n=](https://9484k54y6n-cmd.github.io/tokyo-route-planner/?plan=12,36-39,21-34,3-28,11&h=1&d=2&n=)...
```

- `plan`: Day 1~4 장소 ID 배열을 `-`(날짜 구분), `,`(장소 구분)으로 직렬화
- `h`: 숙소 출발 포함 여부 (`1` / `0`)
- `d`: 공유 링크를 열 때 활성화할 기본 탭 (`1`~`4`)
- `n`: 장소별 사용자 메모 JSON (`"${day}_${placeId}": "메모"`)
- 공유 링크 진입 시 `Set`으로 유효한 ID만 필터링·중복 제거해 복원하고, `history.replaceState`로 주소창 파라미터를 정리하여 새로고침 시 이후 편집 내용이 덮어씌워지는 문제를 방지했습니다.

### 4) 실사용 환경 트러블슈팅 & 보안 처리
- **Leaflet 지도 타일 깨짐 방지:** 모바일에서 `display: none` 상태였던 지도를 열 때 `requestAnimationFrame` 내부에서 `map.invalidateSize()`를 호출해 타일 영역을 재계산
- **iOS 사파리 UX 이슈 해결:** `100dvh` 및 `env(safe-area-inset-bottom)`으로 하단 주소창·홈 인디케이터 겹침 방지, 입력창 `font-size: 16px` 지정으로 포커스 시 자동 확대 방지
- **한글 IME 입력 버그 방지:** 검색·추천 입력창의 `Enter` 이벤트에서 `e.isComposing`을 확인해 조합 중 중복 실행 차단
- **클립보드 호환성:** `navigator.clipboard.writeText` 실패 또는 비보안 환경 시 `textarea` + `execCommand('copy')` 폴백 처리
- **XSS 방어:** 사용자가 입력한 일정 메모가 Leaflet 팝업 HTML로 렌더링될 때 `escapeHtml()`로 이스케이프 처리

---

## 5. 폴더 구조 & 기술 스택

```text
tokyo-route-planner/
├── index.html      # 반응형 레이아웃, 날짜 탭, 검색/추천 UI, 모바일 하단 전환 바
├── css/
│   └── style.css   # PC 분할 레이아웃, 4색 마커, 토스트, 모바일 미디어 쿼리(768px)
├── js/
│   ├── places.js   # 도쿄 51개 장소 데이터 (좌표, 카테고리, 평점, 태그, 메모)
│   └── app.js      # 지도 렌더링, 검색/추천, 최적화, URL 직렬화·공유, 메모 관리
└── README.md
```

- **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Map:** Leaflet `1.9.4`, OpenStreetMap
- **State & Persistence:** Web Storage API (`localStorage`), URLSearchParams, History API
- **Deployment:** GitHub Pages

---

## 6. 로컬 실행 방법

별도 패키지 설치나 빌드 과정 없이 실행할 수 있습니다.

```bash
git clone [https://github.com/9484k54y6n-cmd/tokyo-route-planner.git](https://github.com/9484k54y6n-cmd/tokyo-route-planner.git)
cd tokyo-route-planner
```

클론한 폴더에서 `index.html`을 브라우저로 열거나, VS Code의 Live Server 확장 프로그램으로 실행하면 됩니다.

---

## 7. 향후 개선 계획

- `규탄노 레몬 긴자점` 등 일부 항목의 정확한 좌표·구글/타베로그 평점 현행화 및 `google` 값이 `null`일 때 UI 예외 처리(`정보 없음` 표기)
- 마커/리스트 간 드래그 앤 드롭(Drag & Drop) 일정 순서 변경 및 일자 간 이동 지원
- 실제 대중교통·도보 소요 시간 API 연동 및 경로 선(Polyline) 정교화
- PWA(Manifest + Service Worker) 적용으로 해외 현지 오프라인 환경 사용성 강화
- 사용자가 직접 새로운 장소를 추가·수정할 수 있는 커스텀 장소 등록 폼

---

## Author

- **문찬우** · [Live Demo](https://9484k54y6n-cmd.github.io/tokyo-route-planner/)
