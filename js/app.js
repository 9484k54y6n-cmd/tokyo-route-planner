// 0. 숙소(출발지) 및 날짜별 항공편 안내 정보
const HOTEL = {
  id: "hotel",
  name: "호텔 무스 긴자 메이테츠",
  area: "긴자 7초메",
  lat: 35.6686,
  lng: 139.7647,
  memo: "숙소(출발지) · 7 Chome-12-9 Ginza, Chuo City"
};

const DAY_INFO = {
  1: {
    label: "Day 1 · 1/26(화)",
    type: "",
    title: "✈️ 가는 편 · ZE609 (인천 T1 07:00 → 나리타 T3 10:00)",
    desc: "입국 후 긴자 호텔에 짐 맡기면 오후 12:30~13:00쯤 첫 일정 시작 추천!"
  },
  2: {
    label: "Day 2 · 1/27(수)",
    type: "full-day",
    title: "🗓️ 도쿄 풀타임 일정 (2일차)",
    desc: "아침부터 밤까지 여유롭게 돌기 좋은 날! 숙소 출발로 최적 동선을 짜보세요."
  },
  3: {
    label: "Day 3 · 1/28(목)",
    type: "full-day",
    title: "🗓️ 도쿄 풀타임 일정 (3일차)",
    desc: "아침부터 밤까지 여유롭게 돌기 좋은 날! 숙소 출발로 최적 동선을 짜보세요."
  },
  4: {
    label: "Day 4 · 1/29(금)",
    type: "departure",
    title: "✈️ 오는 편 · 7C1104 (나리타 T3 14:00 → 인천 T1 17:05)",
    desc: "긴자에서 늦어도 10:00~10:30 공항 출발 권장! 오전엔 숙소 근처 1곳만 가볍게 추천해요."
  }
};

const STORAGE_KEY = "tokyo_route_planner_v1";

// 상태 (localStorage에 날짜별 장소 id 저장)
let state = loadState();

function loadState() {
  const fallback = {
    currentDay: 1,
    startFromHotel: true,
    days: { 1: [], 2: [], 3: [], 4: [] }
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
      }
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

// 1. 지도 초기화 (호텔 중심)
const map = L.map("map").setView([HOTEL.lat, HOTEL.lng], 12);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap contributors"
}).addTo(map);

const hotelLayer = L.layerGroup().addTo(map);
const routeLayer = L.layerGroup().addTo(map);

function renderHotelMarker() {
  hotelLayer.clearLayers();
  const icon = L.divIcon({
    className: "hotel-marker",
    html: "H",
    iconSize: [30, 30],
    iconAnchor: [15, 15]
  });
  L.marker([HOTEL.lat, HOTEL.lng], { icon })
    .bindPopup(`<b>🏨 ${HOTEL.name}</b><br>${HOTEL.memo}`)
    .addTo(hotelLayer);
}

// DOM 요소
const dayTabBtns = document.querySelectorAll(".day-tab");
const dayBannerEl = document.getElementById("day-banner");
const startFromHotelEl = document.getElementById("start-from-hotel");
const categoryFilter = document.getElementById("category-filter");
const tabelogFilter = document.getElementById("tabelog-filter");
const googleFilter = document.getElementById("google-filter");
const placeListEl = document.getElementById("place-list");
const currentDayLabelEl = document.getElementById("current-day-label");
const selectedListEl = document.getElementById("selected-list");
const selectedCountEl = document.getElementById("selected-count");
const clearDayBtn = document.getElementById("clear-day-btn");
const optimizeBtn = document.getElementById("optimize-btn");
const googleMapsLink = document.getElementById("google-maps-link");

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

// 3. 항공편·일정 배너 렌더링
function renderDayBanner() {
  const info = DAY_INFO[state.currentDay];
  dayBannerEl.className = `day-banner ${info.type}`.trim();
  dayBannerEl.innerHTML = `<strong>${info.title}</strong>${info.desc}`;
}

// 4. 장소 목록 렌더링
function renderPlaceList() {
  const cat = categoryFilter.value;
  const onlyTabelog = tabelogFilter.checked;
  const onlyGoogle = googleFilter.checked;
  const currentIds = state.days[state.currentDay];

  const filtered = PLACES.filter((p) => {
    if (cat !== "all" && p.category !== cat) return false;
    if (onlyTabelog && (!p.tabelog || p.tabelog < 3.5)) return false;
    if (onlyGoogle && (!p.google || p.google < 4.5)) return false;
    return true;
  });

  placeListEl.innerHTML = "";
  filtered.forEach((place) => {
    const isSelected = currentIds.includes(place.id);
    const li = document.createElement("li");
    li.className = "card";
    li.innerHTML = `
      <div class="card-info">
        <strong>${place.name}</strong> (${place.area})
        <small>구글 ⭐${place.google} ${place.tabelog ? `| 타베로그 🍽️${place.tabelog}` : ""}</small>
        <small style="margin-top: 6px; color: #374151; line-height: 1.4;">💬 ${place.memo}</small>
      </div>
      <button ${isSelected ? "disabled" : ""}>${isSelected ? "담김" : "담기"}</button>
    `;
    li.querySelector("button").addEventListener("click", () => {
      if (!state.days[state.currentDay].includes(place.id)) {
        state.days[state.currentDay].push(place.id);
        saveState();
        renderAll();
      }
    });
    placeListEl.appendChild(li);
  });
}

// 5. 현재 Day 일정 렌더링
function renderSelectedList() {
  const places = getSelectedPlaces();
  currentDayLabelEl.textContent = DAY_INFO[state.currentDay].label;
  selectedCountEl.textContent = places.length;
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
    const li = document.createElement("li");
    li.className = "card";
    li.innerHTML = `
      <div class="card-info">
        <strong>${idx + 1}. ${place.name}</strong>
        <small>${place.area}</small>
      </div>
      <button class="remove">삭제</button>
    `;
    li.querySelector("button").addEventListener("click", () => {
      state.days[state.currentDay] = state.days[state.currentDay].filter((id) => id !== place.id);
      saveState();
      renderAll();
    });
    selectedListEl.appendChild(li);
  });
}

// 6. 최적 경로 알고리즘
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
  renderAll();
}

// 7. 지도에 현재 Day 경로 표시 & 구글 지도 링크 갱신
function updateRouteDisplay() {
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
    L.marker([p.lat, p.lng], { icon })
      .bindPopup(`<b>${idx + 1}. ${p.name}</b><br>${p.memo}`)
      .addTo(routeLayer);
  });

  if (fullRoute.length >= 2) {
    const lineCoords = fullRoute.map((p) => [p.lat, p.lng]);
    const polyline = L.polyline(lineCoords, { color: "#2563eb", weight: 4 }).addTo(routeLayer);
    map.fitBounds(polyline.getBounds(), { padding: [45, 45] });
    updateGoogleMapsLink(fullRoute);
  } else {
    googleMapsLink.classList.add("hidden");
    if (stopLatLngs.length === 1) {
      map.setView(stopLatLngs[0], 13);
    } else {
      map.setView([HOTEL.lat, HOTEL.lng], 12);
    }
  }
}

// 8. 구글 지도 다중 경유지 대중교통 링크 생성
function updateGoogleMapsLink(route) {
  const origin = `${route[0].lat},${route[0].lng}`;
  const destination = `${route[route.length - 1].lat},${route[route.length - 1].lng}`;
  const waypoints = route
    .slice(1, -1)
    .map((p) => `${p.lat},${p.lng}`)
    .join("|");

  let url = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&travelmode=transit`;
  if (waypoints) url += `&waypoints=${encodeURIComponent(waypoints)}`;

  googleMapsLink.href = url;
  googleMapsLink.classList.remove("hidden");
}

function syncTabUI() {
  dayTabBtns.forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.day) === state.currentDay);
  });
  startFromHotelEl.checked = state.startFromHotel;
}

function renderAll() {
  syncTabUI();
  renderDayBanner();
  renderPlaceList();
  renderSelectedList();
  updateRouteDisplay();
}

// 이벤트 연결
dayTabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    state.currentDay = Number(btn.dataset.day);
    saveState();
    renderAll();
  });
});

startFromHotelEl.addEventListener("change", () => {
  state.startFromHotel = startFromHotelEl.checked;
  saveState();
  renderAll();
});

clearDayBtn.addEventListener("click", () => {
  if (state.days[state.currentDay].length === 0) return;
  if (confirm(`${DAY_INFO[state.currentDay].label} 일정을 모두 비울까요?`)) {
    state.days[state.currentDay] = [];
    saveState();
    renderAll();
  }
});

[categoryFilter, tabelogFilter, googleFilter].forEach((el) =>
  el.addEventListener("change", renderPlaceList)
);
optimizeBtn.addEventListener("click", optimizeRoute);

renderHotelMarker();
renderAll();
