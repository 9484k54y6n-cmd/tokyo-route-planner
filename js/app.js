// 0. 출발 기준점(숙소 상세 정보 비공개), 지역 권역, 일정 안내 정보
const HOTEL = {
  id: "hotel",
  name: "긴자 출발 기준점",
  area: "긴자",
  lat: 35.6712,
  lng: 139.7650,
  memo: "긴자 기준 출발지 (실제 숙소 주소는 개인 메모에 보관)"
};

const ZONES = {
  all: {
    label: "전체",
    areas: null,
    center: [HOTEL.lat, HOTEL.lng],
    zoom: 12
  },
  ginza: {
    label: "긴자·츠키지·츠키시마",
    areas: ["긴자", "츠키지", "츠키시마", "신바시", "교바시"],
    center: [35.6685, 139.7705],
    zoom: 14
  },
  shibuya: {
    label: "시부야·하라주쿠·오모테산도",
    areas: ["시부야", "하라주쿠", "오모테산도", "메이지진구", "요요기"],
    center: [35.6655, 139.7040],
    zoom: 14
  },
  shinjuku_roppongi: {
    label: "신주쿠·롯폰기",
    areas: ["신주쿠", "롯폰기", "시바공원"],
    center: [35.6760, 139.7180],
    zoom: 13
  },
  asakusa: {
    label: "아사쿠사·우에노·스카이트리",
    areas: ["아사쿠사", "우에노", "오카치마치", "스미다", "스카이트리", "오시아게"],
    center: [35.7115, 139.7930],
    zoom: 13
  },
  tokyo_nihonbashi: {
    label: "도쿄역·니혼바시",
    areas: ["도쿄역", "니혼바시", "마루노우치", "교바시", "니시칸다"],
    center: [35.6850, 139.7680],
    zoom: 14
  }
};

const DAY_INFO = {
  1: {
    label: "Day 1 · 입국일",
    type: "",
    title: "✈️ 입국 · 첫날 일정",
    desc: "도착 및 짐 보관 후 가볍게 시작하는 날! 입국 시각에 맞춰 첫 일정을 담아보세요."
  },
  2: {
    label: "Day 2 · 2일차",
    type: "full-day",
    title: "🗓️ 도쿄 풀타임 일정 (2일차)",
    desc: "아침부터 밤까지 여유롭게 돌기 좋은 날! 출발지 기준으로 최적 동선을 짜보세요."
  },
  3: {
    label: "Day 3 · 3일차",
    type: "full-day",
    title: "🗓️ 도쿄 풀타임 일정 (3일차)",
    desc: "아침부터 밤까지 여유롭게 돌기 좋은 날! 출발지 기준으로 최적 동선을 짜보세요."
  },
  4: {
    label: "Day 4 · 출국일",
    type: "departure",
    title: "✈️ 출국 · 마지막 날 일정",
    desc: "공항 이동 시간을 넉넉히 확보하세요! 오전엔 출발지 근처 1곳만 가볍게 추천해요."
  }
};

// 취향 키워드 유사어 사전
const SYNONYMS = {
  야경: ["야경", "노을", "전망대", "루프탑", "밤", "네온", "도쿄타워"],
  데이트: ["데이트", "커플", "로맨틱", "인생샷", "야경"],
  커플: ["커플", "데이트", "로맨틱"],
  로맨틱: ["로맨틱", "데이트", "커플", "도쿄타워", "야경"],
  숙소: ["숙소근처", "긴자", "도보", "교바시"],
  숙소근처: ["숙소근처", "긴자", "도보", "츠키지", "교바시"],
  근처: ["숙소근처", "긴자", "도보", "교바시"],
  비: ["실내", "쇼핑", "백화점", "복합몰", "미술관", "서점", "문구"],
  비오는날: ["실내", "쇼핑", "백화점", "복합몰", "미술관", "서점", "문구"],
  겨울: ["실내", "라멘", "우동", "샤부샤부", "스키야키", "몬자야끼"],
  추워: ["실내", "라멘", "우동", "샤부샤부", "스키야키", "몬자야끼"],
  추성훈: ["추성훈", "연예인", "사사미카츠"],
  유튜브: ["추성훈", "이자반", "강나미", "연예인"],
  유튜버: ["이자반", "강나미", "추성훈"],
  이자반: ["이자반", "가정식", "오리라멘", "하브스", "카츠동"],
  강나미: ["강나미", "새우라멘", "에비마루", "아츠기리", "하지메"],
  연예인: ["연예인", "추성훈", "강나미"],
  카츠: ["돈카츠", "규카츠", "치킨카츠", "사사미카츠", "카츠동", "타레카츠", "야키카츠동"],
  돈카츠: ["돈카츠", "카츠동", "타레카츠", "야키카츠동", "치킨카츠", "사사미카츠", "아츠기리"],
  고기: ["고기", "우설", "규카츠", "돈카츠", "샤부샤부", "스키야키", "와규", "소고기", "카츠동"],
  소고기: ["소고기", "규카츠", "와규", "우설", "스키야키", "샤부샤부"],
  해산물: ["해산물", "회", "카이센동", "초밥", "우니", "성게알", "구이", "새우", "연어"],
  회: ["회", "카이센동", "해산물", "초밥", "우니"],
  초밥: ["초밥", "회", "카이센동", "해산물"],
  면: ["면", "라멘", "츠케멘", "우동", "히모카와우동", "오리라멘", "새우라멘"],
  라멘: ["라멘", "츠케멘", "면", "오리라멘", "새우라멘"],
  새우: ["새우", "새우라멘", "에비마루", "리조또"],
  오리: ["오리", "오리라멘", "카모토네기"],
  가정식: ["가정식", "연어", "아침", "밥집", "탄보"],
  몬자: ["몬자야끼", "명란모찌치즈", "크림몬자", "철판"],
  몬자야끼: ["몬자야끼", "명란모찌치즈", "크림몬자", "철판"],
  디즈니: ["디즈니", "테마파크", "어트랙션", "퍼레이드", "마이하마"],
  디즈니씨: ["디즈니", "테마파크", "어트랙션", "퍼레이드", "마이하마"],
  전통: ["전통", "사찰", "신사", "역사", "기모노", "시장"],
  감성: ["감성", "카페", "빈티지", "산책", "문구", "사진"],
  아침: ["아침", "가정식", "시장", "신사", "사찰", "24시간"],
  점심: ["점심", "가성비", "덮밥", "우동", "돈카츠", "카이센동", "라멘"],
  저녁: ["저녁", "술안주", "야경", "데이트", "스키야키", "샤부샤부", "몬자야끼"],
  야식: ["24시간", "라멘", "돈키호테", "밤"],
  술: ["술안주", "철판", "몬자야끼", "저녁"],
  무료: ["무료", "공원", "정원", "산책", "신사", "가성비"],
  산책: ["산책", "공원", "정원", "숲길", "힐링"],
  쇼핑: ["쇼핑", "복합몰", "백화점", "패션", "스트릿", "편집숍", "면세", "빈티지", "문구", "기념품", "캐릭터", "럭셔리"],
  패션: ["패션", "스트릿", "편집숍", "백화점", "복합몰", "쇼핑", "20대", "빈티지"],
  백화점: ["백화점", "복합몰", "쇼핑", "패션", "면세", "실내"],
  브랜드: ["패션", "스트릿", "편집숍", "복합몰", "백화점", "유니클로", "휴먼메이드", "포터", "칼하트"],
  스트릿: ["스트릿", "패션", "빈티지", "휴먼메이드", "칼하트", "편집숍", "20대"],
  캐릭터: ["캐릭터", "닌텐도", "포켓몬", "굿즈", "기념품"],
  면세: ["면세", "쇼핑", "돈키호테", "백화점", "복합몰", "아웃도어"],
  카페: ["카페", "디저트", "케이크", "밀크레이프", "하브스", "간식"],
  디저트: ["디저트", "케이크", "밀크레이프", "카페", "간식", "하브스"],
  케이크: ["케이크", "밀크레이프", "디저트", "하브스", "카페"],
  실내: ["실내", "쇼핑", "복합몰", "백화점", "미술관", "서점", "전망대", "문구"],
  사진: ["사진", "인생샷", "포토스팟", "전망대", "야경"],
  인생샷: ["인생샷", "사진", "포토스팟", "전망대", "노을"],
  로컬: ["현지", "시장", "타베로그"],
  맛집: ["맛집", "타베로그", "웨이팅"]
};

const STORAGE_KEY = "tokyo_route_planner_v1";

// 상태 (URL 공유 파라미터 우선, 없으면 localStorage 불러오기)
let loadedFromSharedUrl = false;
let state = loadState();
let currentZone = "all";
let currentSearchQuery = "";
let activeRecommendQuery = "";
let currentMobileView = "list";
let toastTimer = null;

function getNoteKey(day, placeId) {
  return `${day}_${placeId}`;
}

function getPlaceNote(day, placeId) {
  return (state.notes && state.notes[getNoteKey(day, placeId)]) || "";
}

function setPlaceNote(day, placeId, text) {
  if (!state.notes) state.notes = {};
  const key = getNoteKey(day, placeId);
  const trimmed = text.trim();
  if (trimmed) {
    state.notes[key] = text;
  } else {
    delete state.notes[key];
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function parseSharedUrlState() {
  const params = new URLSearchParams(window.location.search);
  const planParam = params.get("plan");
  if (planParam === null) return null;

  const validIds = new Set(PLACES.map((p) => p.id));
  const dayChunks = planParam.split("-");
  const days = { 1: [], 2: [], 3: [], 4: [] };

  [1, 2, 3, 4].forEach((day, idx) => {
    const chunk = dayChunks[idx] || "";
    const ids = chunk
      .split(",")
      .map((v) => Number(v))
      .filter((id) => Number.isInteger(id) && validIds.has(id));
    days[day] = [...new Set(ids)];
  });

  const dayParam = Number(params.get("d"));
  const currentDay = [1, 2, 3, 4].includes(dayParam) ? dayParam : 1;
  const hotelParam = params.get("h");
  const startFromHotel = hotelParam === "0" ? false : true;

  const notes = {};
  const notesParam = params.get("n");
  if (notesParam) {
    try {
      const parsedNotes = JSON.parse(notesParam);
      if (parsedNotes && typeof parsedNotes === "object") {
        Object.entries(parsedNotes).forEach(([k, v]) => {
          if (typeof v === "string" && v.trim()) {
            notes[k] = v;
          }
        });
      }
    } catch {
      // 메모 파싱 실패 시 무시
    }
  }

  return { currentDay, startFromHotel, days, notes };
}

function loadState() {
  const shared = parseSharedUrlState();
  if (shared) {
    loadedFromSharedUrl = true;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(shared));
    if (window.history && window.history.replaceState) {
      window.history.replaceState({}, document.title, window.location.pathname);
    }
    return shared;
  }

  const fallback = {
    currentDay: 1,
    startFromHotel: true,
    days: { 1: [], 2: [], 3: [], 4: [] },
    notes: {}
  };
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return fallback;
    const parsed = JSON.parse(saved);
    return {
      currentDay: [1, 2, 3, 4].includes(parsed.currentDay) ? parsed.currentDay : 1,
      startFromHotel: typeof parsed.startFromHotel === "boolean" ? parsed.startFromHotel : true,
      days: {
        1: Array.isArray(parsed.days?.[1]) ? parsed.days[1] : [],
        2: Array.isArray(parsed.days?.[2]) ? parsed.days[2] : [],
        3: Array.isArray(parsed.days?.[3]) ? parsed.days[3] : [],
        4: Array.isArray(parsed.days?.[4]) ? parsed.days[4] : []
      },
      notes: parsed.notes && typeof parsed.notes === "object" ? parsed.notes : {}
    };
  } catch {
    return fallback;
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getSelectedPlaces(day = state.currentDay) {
  return (state.days[day] || [])
    .map((id) => PLACES.find((p) => p.id === id))
    .filter(Boolean);
}

function getGoogleMapsSearchUrl(query) {
  const q = query.includes("도쿄") ? query : `도쿄 ${query}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}

function buildGoogleMapsRouteUrl(route) {
  if (!route || route.length < 2) return "";
  const origin = `${route[0].lat},${route[0].lng}`;
  const destination = `${route[route.length - 1].lat},${route[route.length - 1].lng}`;
  const waypoints = route
    .slice(1, -1)
    .map((p) => `${p.lat},${p.lng}`)
    .join("|");

  let url = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&travelmode=transit`;
  if (waypoints) url += `&waypoints=${encodeURIComponent(waypoints)}`;
  return url;
}

function buildLegTransitUrl(from, to) {
  const origin = `${from.lat},${from.lng}`;
  const destination = `${to.lat},${to.lng}`;
  return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&travelmode=transit`;
}

function formatDistanceLabel(km) {
  if (km < 1) {
    return `약 ${Math.round(km * 1000)}m`;
  }
  return `약 ${km.toFixed(1)}km`;
}

function formatPlaceMeta(place, sep = " | ") {
  const parts = [place.category];
  if (place.google != null && place.google !== "") {
    parts.push(`구글 ⭐${place.google}`);
  }
  if (place.tabelog != null && place.tabelog !== "") {
    parts.push(`타베로그 🍽️${place.tabelog}`);
  }
  if (parts.length === 1) {
    parts.push("평점 정보 없음");
  }
  return parts.join(sep);
}

function getPreviewMarkerMeta(category) {
  if (category === "관광지") return { className: "preview-marker sight", label: "관" };
  if (category === "쇼핑") return { className: "preview-marker shop", label: "쇼" };
  if (category === "카페·디저트") return { className: "preview-marker cafe", label: "카" };
  return { className: "preview-marker", label: "맛" };
}

function isMobileViewport() {
  return window.matchMedia("(max-width: 768px)").matches;
}

// 1. 지도 초기화 (긴자 기준점 중심)
const map = L.map("map").setView([HOTEL.lat, HOTEL.lng], 12);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap contributors"
}).addTo(map);

// 레이어 순서: 미리보기 핀(아래) → 내 일정 경로(중간) → 출발 기준점 핀(위)
const previewLayer = L.layerGroup().addTo(map);
const routeLayer = L.layerGroup().addTo(map);
const hotelLayer = L.layerGroup().addTo(map);

function renderHotelMarker() {
  hotelLayer.clearLayers();
  const icon = L.divIcon({
    className: "hotel-marker",
    html: "H",
    iconSize: [30, 30],
    iconAnchor: [15, 15]
  });
  L.marker([HOTEL.lat, HOTEL.lng], { icon, zIndexOffset: 1000 })
    .bindPopup(`<b>🏨 ${HOTEL.name}</b><br>${HOTEL.memo}`)
    .addTo(hotelLayer);
}

// DOM 요소
const dayTabBtns = document.querySelectorAll(".day-tab");
const dayBannerEl = document.getElementById("day-banner");
const startFromHotelEl = document.getElementById("start-from-hotel");
const searchInput = document.getElementById("search-input");
const searchClearBtn = document.getElementById("search-clear-btn");
const searchStatusEl = document.getElementById("search-status");
const recommendInput = document.getElementById("recommend-input");
const recommendBtn = document.getElementById("recommend-btn");
const recommendClearBtn = document.getElementById("recommend-clear-btn");
const recommendChipBtns = document.querySelectorAll(".recommend-chip");
const recommendListEl = document.getElementById("recommend-list");
const areaChipBtns = document.querySelectorAll(".area-chip");
const categoryFilter = document.getElementById("category-filter");
const tabelogFilter = document.getElementById("tabelog-filter");
const googleFilter = document.getElementById("google-filter");
const filteredCountEl = document.getElementById("filtered-count");
const placeListEl = document.getElementById("place-list");
const currentDayLabelEl = document.getElementById("current-day-label");
const selectedListEl = document.getElementById("selected-list");
const selectedCountEl = document.getElementById("selected-count");
const clearDayBtn = document.getElementById("clear-day-btn");
const optimizeBtn = document.getElementById("optimize-btn");
const googleMapsLink = document.getElementById("google-maps-link");
const copyLinkBtn = document.getElementById("copy-link-btn");
const copyTextBtn = document.getElementById("copy-text-btn");
const toastEl = document.getElementById("toast");
const mobileViewBtns = document.querySelectorAll(".mobile-view-btn");
const mobileSelectedCountEl = document.getElementById("mobile-selected-count");

// 토스트 알림 표시
function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.add("hidden");
  }, 2600);
}

// 클립보드 복사 (모바일 사파리 폴백 포함)
async function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // 폴백으로 진행
    }
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  textarea.style.top = "0";
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  document.body.removeChild(textarea);
  return ok;
}

// 공유 URL 생성 (일정 + 메모 포함)
function buildShareUrl() {
  const planStr = [1, 2, 3, 4]
    .map((day) => (state.days[day] || []).join(","))
    .join("-");
  const base = `${window.location.origin}${window.location.pathname}`;
  const params = new URLSearchParams();
  params.set("plan", planStr);
  params.set("h", state.startFromHotel ? "1" : "0");
  params.set("d", String(state.currentDay));

  const activeNotes = {};
  [1, 2, 3, 4].forEach((day) => {
    (state.days[day] || []).forEach((id) => {
      const note = getPlaceNote(day, id).trim();
      if (note) {
        activeNotes[getNoteKey(day, id)] = note;
      }
    });
  });
  if (Object.keys(activeNotes).length > 0) {
    params.set("n", JSON.stringify(activeNotes));
  }

  return `${base}?${params.toString()}`;
}

// 카톡 공유용 일정 텍스트 생성 (메모 포함)
function buildKakaoScheduleText() {
  const totalCount = [1, 2, 3, 4].reduce(
    (sum, day) => sum + (state.days[day]?.length || 0),
    0
  );
  if (totalCount === 0) return "";

  const lines = [
    "🗼 도쿄 여행 일정",
    `🏨 출발: ${HOTEL.name} (${HOTEL.area})`,
    ""
  ];

  [1, 2, 3, 4].forEach((day) => {
    const places = getSelectedPlaces(day);
    if (places.length === 0) return;

    const info = DAY_INFO[day];
    lines.push(`[${info.label}]`);
    if (day === 1 || day === 4) {
      lines.push(info.title);
    }
    if (state.startFromHotel) {
      lines.push(`출발: ${HOTEL.name}`);
    }
    places.forEach((p, idx) => {
      lines.push(`${idx + 1}. ${p.name} (${p.area} · ${p.category})`);
      const note = getPlaceNote(day, p.id).trim();
      if (note) {
        lines.push(`   📝 ${note}`);
      }
    });

    const fullRoute = state.startFromHotel ? [HOTEL, ...places] : [...places];
    const mapUrl = buildGoogleMapsRouteUrl(fullRoute);
    if (mapUrl) {
      lines.push(`🗺️ 길찾기: ${mapUrl}`);
    }
    lines.push("");
  });

  lines.push(`🔗 내 일정 지도에서 열기: ${buildShareUrl()}`);
  return lines.join("\n");
}

// 모바일 화면 전환 (목록 <-> 지도)
function setMobileView(view, afterMapVisible) {
  currentMobileView = view;
  document.body.classList.toggle("mobile-view-list", view === "list");
  document.body.classList.toggle("mobile-view-map", view === "map");

  mobileViewBtns.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === view);
  });

  if (view === "map") {
    requestAnimationFrame(() => {
      map.invalidateSize();
      if (typeof afterMapVisible === "function") {
        afterMapVisible();
      }
    });
  }
}

function runOnVisibleMap(action) {
  if (isMobileViewport() && currentMobileView !== "map") {
    setMobileView("map", action);
  } else {
    action();
  }
}

// 2. 두 좌표 사이 거리 계산 (하버사인 공식, km 단위)
function getDistance(p1, p2) {
  const R = 6371;
  const dLat = ((p2.lat - p1.lat) * Math.PI) / 180;
  const dLng = ((p2.lng - p1.lng) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((p1.lat * Math.PI) / 180) *
      Math.cos((p2.lat * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// 3. 검색어 + 지역 + 카테고리 + 평점 조건으로 장소 걸러내기
function getFilteredPlaces() {
  const q = currentSearchQuery.trim().toLowerCase();
  const tokens = q ? q.split(/[\s,·/|]+/).filter(Boolean) : [];
  const cat = categoryFilter.value;
  const onlyTabelog = tabelogFilter.checked;
  const onlyGoogle = googleFilter.checked;
  const zoneAreas = tokens.length > 0 ? null : ZONES[currentZone]?.areas || null;

  return PLACES.filter((p) => {
    if (zoneAreas && !zoneAreas.includes(p.area)) return false;
    if (cat !== "all" && p.category !== cat) return false;
    if (onlyTabelog && (!p.tabelog || p.tabelog < 3.5)) return false;
    if (onlyGoogle && (!p.google || p.google < 4.5)) return false;

    if (tokens.length > 0) {
      const haystack = [
        p.name,
        p.area,
        p.category,
        ...(Array.isArray(p.tags) ? p.tags : []),
        p.memo
      ]
        .join(" ")
        .toLowerCase();
      if (!tokens.every((token) => haystack.includes(token))) return false;
    }

    return true;
  });
}

// 3-1. 검색 상태 표시 및 구글 지도 검색 링크 갱신
function renderSearchStatus(filtered) {
  const q = currentSearchQuery.trim();
  if (!q) {
    searchClearBtn.classList.add("hidden");
    searchStatusEl.classList.add("hidden");
    searchStatusEl.innerHTML = "";
    return;
  }

  searchClearBtn.classList.remove("hidden");
  searchStatusEl.classList.remove("hidden");
  searchStatusEl.innerHTML = "";

  const hasExtraFilter =
    categoryFilter.value !== "all" || tabelogFilter.checked || googleFilter.checked;
  const statusSpan = document.createElement("span");
  statusSpan.textContent = `전체 지역 '${q}' · ${filtered.length}곳${hasExtraFilter ? " (필터 적용)" : ""}`;

  const mapLink = document.createElement("a");
  mapLink.href = getGoogleMapsSearchUrl(q);
  mapLink.target = "_blank";
  mapLink.rel = "noopener";
  mapLink.textContent = "구글 지도 검색 ↗";

  searchStatusEl.appendChild(statusSpan);
  searchStatusEl.appendChild(mapLink);
}

// 4. 취향 키워드 점수 계산 및 추천
function scorePlaceForQuery(place, tokens) {
  const tags = Array.isArray(place.tags) ? place.tags : [];
  const lowerTags = tags.map((t) => t.toLowerCase());
  const nameLower = place.name.toLowerCase();
  const areaLower = place.area.toLowerCase();
  const categoryLower = place.category.toLowerCase();
  const memoLower = place.memo.toLowerCase();

  let score = 0;
  let matchedTokenCount = 0;
  const matchedLabels = [];

  const addLabel = (label) => {
    if (!matchedLabels.includes(label) && matchedLabels.length < 3) {
      matchedLabels.push(label);
    }
  };

  tokens.forEach((token) => {
    let tokenScore = 0;

    const exactTagIdx = lowerTags.findIndex((t) => t === token);
    if (exactTagIdx >= 0) {
      tokenScore += 5;
      addLabel(`#${tags[exactTagIdx]}`);
    } else {
      const partialTagIdx =
        token.length >= 2 ? lowerTags.findIndex((t) => t.includes(token)) : -1;
      if (partialTagIdx >= 0) {
        tokenScore += 3.5;
        addLabel(`#${tags[partialTagIdx]}`);
      }
    }

    if (nameLower.includes(token)) {
      tokenScore += 4;
      addLabel(place.name);
    }
    if (areaLower.includes(token)) {
      tokenScore += 3;
      addLabel(`#${place.area}`);
    }
    if (categoryLower.includes(token)) {
      tokenScore += 3;
      addLabel(`#${place.category}`);
    }
    if (token.length >= 2 && memoLower.includes(token)) {
      tokenScore += 1.5;
    }

    if (tokenScore === 0) {
      const syns = SYNONYMS[token] || [];
      for (const syn of syns) {
        if (syn === token) continue;
        const synTagIdx = lowerTags.findIndex(
          (t) => t === syn || (syn.length >= 2 && t.includes(syn))
        );
        if (synTagIdx >= 0) {
          tokenScore += 2.2;
          addLabel(`#${tags[synTagIdx]}`);
          break;
        }
        if (
          syn.length >= 2 &&
          (nameLower.includes(syn) || areaLower.includes(syn) || memoLower.includes(syn))
        ) {
          tokenScore += 1.2;
          addLabel(`#${syn}`);
          break;
        }
      }
    }

    if (tokenScore > 0) {
      score += tokenScore;
      matchedTokenCount += 1;
    }
  });

  if (score === 0) {
    return { place, score: 0, matchedLabels: [] };
  }

  const multiBonus = matchedTokenCount * 3;
  const ratingBonus =
    (place.google || 0) * 0.2 + (place.tabelog ? (place.tabelog - 3) * 0.5 : 0);

  return {
    place,
    score: score + multiBonus + ratingBonus,
    matchedLabels
  };
}

function getRecommendedPlaces(query) {
  const tokens = query
    .toLowerCase()
    .split(/[\s,·/|]+/)
    .map((t) => t.trim())
    .filter(Boolean);

  if (tokens.length === 0) {
    return { matchedCount: 0, items: [] };
  }

  const currentIds = state.days[state.currentDay];
  const matchedAll = PLACES.map((p) => scorePlaceForQuery(p, tokens))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  const available = matchedAll.filter((entry) => !currentIds.includes(entry.place.id));
  return {
    matchedCount: matchedAll.length,
    items: available.slice(0, 5)
  };
}

function focusSinglePlace(place) {
  runOnVisibleMap(() => {
    map.flyTo([place.lat, place.lng], 16, { duration: 0.5 });

    const currentIds = state.days[state.currentDay];
    const popupEl = document.createElement("div");
    popupEl.style.minWidth = "175px";
    popupEl.innerHTML = `
      <b>${place.name}</b> (${place.area})<br>
      <small style="color:#4b5563;">${formatPlaceMeta(place, " · ")}</small>
      <div style="margin:6px 0;font-size:12px;line-height:1.4;color:#374151;">${place.memo}</div>
    `;

    if (!currentIds.includes(place.id)) {
      const addBtn = document.createElement("button");
      addBtn.textContent = `Day ${state.currentDay}에 담기`;
      addBtn.style.cssText =
        "width:100%;padding:6px 8px;border:none;border-radius:6px;background:#4f46e5;color:#fff;font-size:12px;font-weight:bold;cursor:pointer;";
      addBtn.addEventListener("click", () => {
        if (!state.days[state.currentDay].includes(place.id)) {
          state.days[state.currentDay].push(place.id);
          saveState();
          map.closePopup();
          renderAll({ fitRoute: false });
        }
      });
      popupEl.appendChild(addBtn);
    }

    L.popup().setLatLng([place.lat, place.lng]).setContent(popupEl).openOn(map);
  });
}

function renderRecommendations() {
  recommendChipBtns.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.query === activeRecommendQuery);
  });

  if (!activeRecommendQuery) {
    recommendListEl.classList.add("hidden");
    recommendClearBtn.classList.add("hidden");
    recommendListEl.innerHTML = "";
    return;
  }

  recommendListEl.classList.remove("hidden");
  recommendClearBtn.classList.remove("hidden");
  recommendListEl.innerHTML = "";

  const { matchedCount, items } = getRecommendedPlaces(activeRecommendQuery);

  if (matchedCount === 0) {
    const emptyLi = document.createElement("li");
    emptyLi.className = "empty-msg";
    emptyLi.textContent =
      "딱 맞는 키워드를 못 찾았어요. 예: 야경, 20대 쇼핑, 이자반, 강나미, 라멘, 카페";
    recommendListEl.appendChild(emptyLi);
    return;
  }

  if (items.length === 0) {
    const emptyLi = document.createElement("li");
    emptyLi.className = "empty-msg";
    emptyLi.textContent = `조건에 맞는 곳은 이미 Day ${state.currentDay} 일정에 다 담겼어요!`;
    recommendListEl.appendChild(emptyLi);
    return;
  }

  items.forEach(({ place, matchedLabels }) => {
    const li = document.createElement("li");
    li.className = "card recommend-card";
    const matchText = matchedLabels.length > 0 ? matchedLabels.join(" ") : "";
    li.innerHTML = `
      <div class="card-info">
        <strong>${place.name}</strong> (${place.area})
        <small>${formatPlaceMeta(place)}</small>
        ${matchText ? `<span class="recommend-match">${matchText}</span>` : ""}
      </div>
      <div class="recommend-card-actions">
        <button type="button" class="add-btn">담기</button>
        <button type="button" class="locate-btn">위치</button>
      </div>
    `;
    li.querySelector(".add-btn").addEventListener("click", () => {
      if (!state.days[state.currentDay].includes(place.id)) {
        state.days[state.currentDay].push(place.id);
        saveState();
        renderAll({ fitRoute: false });
      }
    });
    li.querySelector(".locate-btn").addEventListener("click", () => {
      focusSinglePlace(place);
    });
    recommendListEl.appendChild(li);
  });
}

function runRecommend(rawQuery) {
  const trimmed = rawQuery.trim();
  if (!trimmed) {
    clearRecommendations();
    return;
  }
  activeRecommendQuery = trimmed;
  recommendInput.value = trimmed;
  renderRecommendations();
}

function clearRecommendations() {
  activeRecommendQuery = "";
  recommendInput.value = "";
  renderRecommendations();
}

// 5. 일정 안내 배너 렌더링
function renderDayBanner() {
  const info = DAY_INFO[state.currentDay];
  dayBannerEl.className = `day-banner ${info.type}`.trim();
  dayBannerEl.innerHTML = `<strong>${info.title}</strong>${info.desc}`;
}

// 6. 장소 목록 렌더링
function renderPlaceList(filtered) {
  const currentIds = state.days[state.currentDay];
  const q = currentSearchQuery.trim();
  filteredCountEl.textContent = filtered.length;
  placeListEl.innerHTML = "";

  if (filtered.length === 0) {
    const emptyLi = document.createElement("li");
    emptyLi.className = "empty-msg";

    if (q) {
      const msgText = document.createTextNode(
        `'${q}'에 맞는 장소가 저장된 목록(${PLACES.length}곳)에 없어요.`
      );
      emptyLi.appendChild(msgText);
      emptyLi.appendChild(document.createElement("br"));

      const extLink = document.createElement("a");
      extLink.href = getGoogleMapsSearchUrl(q);
      extLink.target = "_blank";
      extLink.rel = "noopener";
      extLink.textContent = `구글 지도에서 '${q}' 검색 ↗`;
      emptyLi.appendChild(extLink);
    } else {
      emptyLi.innerHTML = "조건에 맞는 장소가 아직 없어요.<br>다른 지역이나 필터를 선택해 보세요!";
    }

    placeListEl.appendChild(emptyLi);
    return;
  }

  filtered.forEach((place) => {
    const isSelected = currentIds.includes(place.id);
    const li = document.createElement("li");
    li.className = "card";
    li.innerHTML = `
      <div class="card-info">
        <strong>${place.name}</strong> (${place.area})
        <small>${formatPlaceMeta(place)}</small>
        <small style="margin-top: 6px; color: #374151; line-height: 1.4;">💬 ${place.memo}</small>
      </div>
      <button ${isSelected ? "disabled" : ""}>${isSelected ? "담김" : "담기"}</button>
    `;
    li.querySelector("button").addEventListener("click", () => {
      if (!state.days[state.currentDay].includes(place.id)) {
        state.days[state.currentDay].push(place.id);
        saveState();
        renderAll({ fitRoute: false });
      }
    });
    placeListEl.appendChild(li);
  });
}

// 7. 아직 담지 않은 지역·검색 장소 미리보기 핀 렌더링 (4개 카테고리 색상 구분)
function renderPreviewMarkers(filtered) {
  previewLayer.clearLayers();
  const currentIds = state.days[state.currentDay];

  filtered.forEach((place) => {
    if (currentIds.includes(place.id)) return;

    const { className, label } = getPreviewMarkerMeta(place.category);
    const icon = L.divIcon({
      className,
      html: label,
      iconSize: [24, 24],
      iconAnchor: [12, 12]
    });

    const popupEl = document.createElement("div");
    popupEl.style.minWidth = "170px";
    popupEl.innerHTML = `
      <b>${place.name}</b> (${place.area})<br>
      <small style="color:#4b5563;">${formatPlaceMeta(place, " · ")}</small>
      <div style="margin:6px 0;font-size:12px;line-height:1.4;color:#374151;">${place.memo}</div>
    `;

    const addBtn = document.createElement("button");
    addBtn.textContent = `Day ${state.currentDay}에 담기`;
    addBtn.style.cssText =
      "width:100%;padding:6px 8px;border:none;border-radius:6px;background:#2563eb;color:#fff;font-size:12px;font-weight:bold;cursor:pointer;";
    addBtn.addEventListener("click", () => {
      if (!state.days[state.currentDay].includes(place.id)) {
        state.days[state.currentDay].push(place.id);
        saveState();
        renderAll({ fitRoute: false });
      }
    });
    popupEl.appendChild(addBtn);

    L.marker([place.lat, place.lng], { icon, zIndexOffset: 0 })
      .bindPopup(popupEl)
      .addTo(previewLayer);
  });
}

// 8. 선택한 지역으로 지도 이동
function focusMapOnZone(zone, switchToMapOnMobile = false) {
  const move = () => {
    if (zone === "all") {
      const places = getSelectedPlaces();
      const fullRoute = state.startFromHotel ? [HOTEL, ...places] : [...places];
      if (fullRoute.length >= 2) {
        const bounds = L.latLngBounds(fullRoute.map((p) => [p.lat, p.lng]));
        map.flyToBounds(bounds, { padding: [45, 45], maxZoom: 15, duration: 0.6 });
      } else {
        map.flyTo([HOTEL.lat, HOTEL.lng], 12, { duration: 0.6 });
      }
      return;
    }

    const filtered = getFilteredPlaces();
    if (filtered.length > 0) {
      const bounds = L.latLngBounds(filtered.map((p) => [p.lat, p.lng]));
      map.flyToBounds(bounds, { padding: [60, 60], maxZoom: 15, duration: 0.6 });
    } else if (ZONES[zone]) {
      map.flyTo(ZONES[zone].center, ZONES[zone].zoom, { duration: 0.6 });
    }
  };

  if (switchToMapOnMobile) {
    runOnVisibleMap(move);
  } else {
    move();
  }
}

// 8-1. 검색어 입력 후 Enter 시 결과로 지도 이동
function focusMapOnSearchResults(filtered) {
  if (filtered.length === 1) {
    focusSinglePlace(filtered[0]);
  } else if (filtered.length >= 2) {
    runOnVisibleMap(() => {
      const bounds = L.latLngBounds(filtered.map((p) => [p.lat, p.lng]));
      map.flyToBounds(bounds, { padding: [55, 55], maxZoom: 15, duration: 0.5 });
    });
  }
}

// 9. 일정 순서 변경 (↑ / ↓) 및 다른 Day로 이동
function movePlaceOrder(idx, delta) {
  const list = state.days[state.currentDay];
  const targetIdx = idx + delta;
  if (targetIdx < 0 || targetIdx >= list.length) return;

  const temp = list[idx];
  list[idx] = list[targetIdx];
  list[targetIdx] = temp;
  saveState();
  renderAll({ fitRoute: false });
}

function movePlaceToDay(place, targetDay) {
  const fromDay = state.currentDay;
  if (targetDay === fromDay) return;

  state.days[fromDay] = state.days[fromDay].filter((id) => id !== place.id);
  const alreadyInTarget = state.days[targetDay].includes(place.id);
  if (!alreadyInTarget) {
    state.days[targetDay].push(place.id);
  }

  const prevNote = getPlaceNote(fromDay, place.id);
  if (prevNote) {
    if (!getPlaceNote(targetDay, place.id)) {
      setPlaceNote(targetDay, place.id, prevNote);
    }
    setPlaceNote(fromDay, place.id, "");
  }

  saveState();
  renderAll({ fitRoute: false });
  showToast(
    alreadyInTarget
      ? `'${place.name}'은 이미 Day ${targetDay}에 있어 현재 일정에서 뺐어요.`
      : `'${place.name}'을 Day ${targetDay}로 옮겼어요.`
  );
}

// 9-1. 구간별 대중교통 연결 줄 생성 (A -> B)
function createLegRow(from, to) {
  const distKm = getDistance(from, to);
  const li = document.createElement("li");
  li.className = "leg-row";
  li.innerHTML = `
    <span class="leg-dist">↓ 직선 ${formatDistanceLabel(distKm)}</span>
    <a class="leg-transit-link" href="${buildLegTransitUrl(from, to)}" target="_blank" rel="noopener">
      🚇 대중교통 ↗
    </a>
  `;
  return li;
}

// 9-2. 현재 Day 일정 렌더링 (순서 변경 · Day 이동 · 구간 길찾기 · 시간/예약 메모)
function renderSelectedList() {
  const places = getSelectedPlaces();
  currentDayLabelEl.textContent = DAY_INFO[state.currentDay].label;
  selectedCountEl.textContent = places.length;
  if (mobileSelectedCountEl) {
    mobileSelectedCountEl.textContent = places.length;
  }
  selectedListEl.innerHTML = "";

  if (state.startFromHotel) {
    const hotelLi = document.createElement("li");
    hotelLi.className = "card hotel-card";
    hotelLi.innerHTML = `
      <div class="card-info">
        <strong>🏨 출발 · ${HOTEL.name}</strong>
        <small>${HOTEL.area} (고정 출발지)</small>
      </div>
    `;
    selectedListEl.appendChild(hotelLi);
  }

  places.forEach((place, idx) => {
    const prevStop = idx === 0 ? (state.startFromHotel ? HOTEL : null) : places[idx - 1];
    if (prevStop) {
      selectedListEl.appendChild(createLegRow(prevStop, place));
    }

    const li = document.createElement("li");
    li.className = "card selected-card";

    const dayOptions = [1, 2, 3, 4]
      .map(
        (d) =>
          `<option value="${d}" ${d === state.currentDay ? "selected" : ""}>Day ${d}</option>`
      )
      .join("");

    li.innerHTML = `
      <div class="selected-card-top">
        <div class="card-info">
          <strong>${idx + 1}. ${place.name}</strong>
          <small>${place.area} · ${place.category}</small>
        </div>
        <div class="selected-card-controls">
          <button type="button" class="order-btn up-btn" aria-label="위로 이동" ${idx === 0 ? "disabled" : ""}>↑</button>
          <button type="button" class="order-btn down-btn" aria-label="아래로 이동" ${idx === places.length - 1 ? "disabled" : ""}>↓</button>
          <select class="move-day-select" aria-label="다른 날짜로 이동">${dayOptions}</select>
          <button type="button" class="remove compact">삭제</button>
        </div>
      </div>
      <input
        type="text"
        class="note-input"
        placeholder="시간·예약 메모 (예: 17:30 시부야 스카이 예약)"
      />
    `;

    const noteInput = li.querySelector(".note-input");
    noteInput.value = getPlaceNote(state.currentDay, place.id);
    noteInput.addEventListener("input", () => {
      setPlaceNote(state.currentDay, place.id, noteInput.value);
      saveState();
    });

    li.querySelector(".up-btn").addEventListener("click", () => movePlaceOrder(idx, -1));
    li.querySelector(".down-btn").addEventListener("click", () => movePlaceOrder(idx, 1));
    li.querySelector(".move-day-select").addEventListener("change", (e) => {
      movePlaceToDay(place, Number(e.target.value));
    });
    li.querySelector(".remove").addEventListener("click", () => {
      state.days[state.currentDay] = state.days[state.currentDay].filter((id) => id !== place.id);
      setPlaceNote(state.currentDay, place.id, "");
      saveState();
      renderAll({ fitRoute: false });
    });

    selectedListEl.appendChild(li);
  });
}

// 10. 최적 경로 알고리즘
function optimizeRoute() {
  const places = getSelectedPlaces();
  const minCount = state.startFromHotel ? 1 : 2;
  if (places.length < minCount) {
    alert(state.startFromHotel ? "최소 1개 이상의 장소를 담아주세요!" : "최소 2개 이상의 장소를 담아주세요!");
    return;
  }

  const unvisited = [...places];
  const ordered = [];
  let current = state.startFromHotel ? HOTEL : unvisited.shift();
  if (!state.startFromHotel) ordered.push(current);

  while (unvisited.length > 0) {
    let nearestIdx = 0;
    let minDist = Infinity;

    unvisited.forEach((candidate, idx) => {
      const dist = getDistance(current, candidate);
      if (dist < minDist) {
        minDist = dist;
        nearestIdx = idx;
      }
    });

    current = unvisited.splice(nearestIdx, 1)[0];
    ordered.push(current);
  }

  state.days[state.currentDay] = ordered.map((p) => p.id);
  saveState();

  if (isMobileViewport()) {
    renderAll({ fitRoute: false });
    setMobileView("map", () => updateRouteDisplay(true));
  } else {
    renderAll({ fitRoute: true });
  }
}

// 11. 지도에 현재 Day 경로 표시 & 구글 지도 링크 갱신
function updateRouteDisplay(fitRoute = true) {
  routeLayer.clearLayers();
  const places = getSelectedPlaces();
  const fullRoute = state.startFromHotel ? [HOTEL, ...places] : [...places];

  const stopLatLngs = [];
  places.forEach((p, idx) => {
    stopLatLngs.push([p.lat, p.lng]);
    const icon = L.divIcon({
      className: "num-marker",
      html: idx + 1,
      iconSize: [28, 28],
      iconAnchor: [14, 14]
    });
    const userNote = getPlaceNote(state.currentDay, p.id).trim();
    const noteHtml = userNote
      ? `<div style="margin-top:4px;padding:4px 6px;border-radius:4px;background:#fef3c7;color:#92400e;font-size:12px;">📝 ${escapeHtml(userNote)}</div>`
      : "";
    L.marker([p.lat, p.lng], { icon, zIndexOffset: 500 })
      .bindPopup(`<b>${idx + 1}. ${p.name}</b><br>${p.memo}${noteHtml}`)
      .addTo(routeLayer);
  });

  const canFit = fitRoute && (!isMobileViewport() || currentMobileView === "map");

  if (fullRoute.length >= 2) {
    const lineCoords = fullRoute.map((p) => [p.lat, p.lng]);
    const polyline = L.polyline(lineCoords, { color: "#2563eb", weight: 4 }).addTo(routeLayer);
    if (canFit) {
      map.fitBounds(polyline.getBounds(), { padding: [45, 45] });
    }
    googleMapsLink.href = buildGoogleMapsRouteUrl(fullRoute);
    googleMapsLink.classList.remove("hidden");
  } else {
    googleMapsLink.classList.add("hidden");
    if (canFit) {
      if (stopLatLngs.length === 1) {
        map.setView(stopLatLngs[0], 13);
      } else {
        map.setView([HOTEL.lat, HOTEL.lng], 12);
      }
    }
  }
}

function syncTabUI() {
  dayTabBtns.forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.day) === state.currentDay);
  });
  areaChipBtns.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.zone === currentZone);
  });
  startFromHotelEl.checked = state.startFromHotel;
}

function updateFilterView() {
  const filtered = getFilteredPlaces();
  renderSearchStatus(filtered);
  renderPlaceList(filtered);
  renderPreviewMarkers(filtered);
}

function renderAll({ fitRoute = true } = {}) {
  syncTabUI();
  renderDayBanner();
  renderRecommendations();
  updateFilterView();
  renderSelectedList();
  updateRouteDisplay(fitRoute);
}

// 이벤트 연결
dayTabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    state.currentDay = Number(btn.dataset.day);
    saveState();
    renderAll({ fitRoute: true });
  });
});

mobileViewBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const view = btn.dataset.view;
    if (view === "map") {
      setMobileView("map", () => updateRouteDisplay(true));
    } else {
      setMobileView("list");
    }
  });
});

window.addEventListener("resize", () => {
  if (!isMobileViewport() || currentMobileView === "map") {
    map.invalidateSize();
  }
});

searchInput.addEventListener("input", () => {
  currentSearchQuery = searchInput.value;
  updateFilterView();
});

searchInput.addEventListener("keydown", (e) => {
  if (e.isComposing) return;
  if (e.key === "Enter" && currentSearchQuery.trim()) {
    focusMapOnSearchResults(getFilteredPlaces());
  }
});

searchClearBtn.addEventListener("click", () => {
  currentSearchQuery = "";
  searchInput.value = "";
  updateFilterView();
  focusMapOnZone(currentZone, false);
  searchInput.focus();
});

recommendBtn.addEventListener("click", () => {
  runRecommend(recommendInput.value);
});

recommendInput.addEventListener("keydown", (e) => {
  if (e.isComposing) return;
  if (e.key === "Enter") {
    runRecommend(recommendInput.value);
  }
});

recommendClearBtn.addEventListener("click", clearRecommendations);

recommendChipBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const query = btn.dataset.query;
    if (activeRecommendQuery === query) {
      clearRecommendations();
    } else {
      runRecommend(query);
    }
  });
});

areaChipBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentZone = btn.dataset.zone;
    if (currentSearchQuery) {
      currentSearchQuery = "";
      searchInput.value = "";
    }
    syncTabUI();
    updateFilterView();
    focusMapOnZone(currentZone, true);
  });
});

startFromHotelEl.addEventListener("change", () => {
  state.startFromHotel = startFromHotelEl.checked;
  saveState();
  renderAll({ fitRoute: false });
});

clearDayBtn.addEventListener("click", () => {
  if (state.days[state.currentDay].length === 0) return;
  if (confirm(`${DAY_INFO[state.currentDay].label} 일정을 모두 비울까요?`)) {
    state.days[state.currentDay].forEach((id) => setPlaceNote(state.currentDay, id, ""));
    state.days[state.currentDay] = [];
    saveState();
    renderAll({ fitRoute: false });
  }
});

copyLinkBtn.addEventListener("click", async () => {
  const totalCount = [1, 2, 3, 4].reduce(
    (sum, day) => sum + (state.days[day]?.length || 0),
    0
  );
  if (totalCount === 0) {
    showToast("먼저 일정을 1개 이상 담아주세요!");
    return;
  }
  const url = buildShareUrl();
  const ok = await copyToClipboard(url);
  showToast(ok ? "일정 링크를 복사했어요! 카톡에 붙여넣어 공유하세요." : "복사에 실패했어요. 다시 시도해 주세요.");
});

copyTextBtn.addEventListener("click", async () => {
  const text = buildKakaoScheduleText();
  if (!text) {
    showToast("먼저 일정을 1개 이상 담아주세요!");
    return;
  }
  const ok = await copyToClipboard(text);
  showToast(ok ? "카톡용 일정을 복사했어요! 카톡방에 붙여넣기 하세요." : "복사에 실패했어요. 다시 시도해 주세요.");
});

[categoryFilter, tabelogFilter, googleFilter].forEach((el) =>
  el.addEventListener("change", updateFilterView)
);
optimizeBtn.addEventListener("click", optimizeRoute);

renderHotelMarker();
renderAll({ fitRoute: true });

if (loadedFromSharedUrl) {
  showToast("공유된 도쿄 일정을 불러왔어요!");
}
