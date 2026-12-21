// 1. 지도 초기화 (도쿄역 중심)
const map = L.map("map").setView([35.6812, 139.7671], 12);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap contributors"
}).addTo(map);

let selectedPlaces = [];
let routeLayer = L.layerGroup().addTo(map);

// DOM 요소
const categoryFilter = document.getElementById("category-filter");
const tabelogFilter = document.getElementById("tabelog-filter");
const googleFilter = document.getElementById("google-filter");
const placeListEl = document.getElementById("place-list");
const selectedListEl = document.getElementById("selected-list");
const selectedCountEl = document.getElementById("selected-count");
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

// 3. 장소 목록 렌더링 (필터 + 코멘트 표시)
function renderPlaceList() {
  const cat = categoryFilter.value;
  const onlyTabelog = tabelogFilter.checked;
  const onlyGoogle = googleFilter.checked;

  const filtered = PLACES.filter((p) => {
    if (cat !== "all" && p.category !== cat) return false;
    if (onlyTabelog && (!p.tabelog || p.tabelog < 3.5)) return false;
    if (onlyGoogle && (!p.google || p.google < 4.5)) return false;
    return true;
  });

  placeListEl.innerHTML = "";
  filtered.forEach((place) => {
    const isSelected = selectedPlaces.some((s) => s.id === place.id);
    const li = document.createElement("li");
    li.className = "card";
    li.innerHTML = `
      <div class="card-info">
        <strong>${place.name}</strong> (${place.area})
        <small>구글 ⭐${place.google} ${place.tabelog ? `| 타베로그 🍽️${place.tabelog}` : ""}</small>
        <small style="margin-top: 6px; color: #374151; line-height: 1.4;">💬 ${place.memo}</small>
      </div>
      <button ${isSelected ? "disabled" : ""} style="flex-shrink: 0; margin-left: 10px;">${isSelected ? "담김" : "담기"}</button>
    `;
    li.querySelector("button").addEventListener("click", () => {
      selectedPlaces.push(place);
      renderAll();
    });
    placeListEl.appendChild(li);
  });
}

// 4. 내 일정 렌더링
function renderSelectedList() {
  selectedCountEl.textContent = selectedPlaces.length;
  selectedListEl.innerHTML = "";
  selectedPlaces.forEach((place, idx) => {
    const li = document.createElement("li");
    li.className = "card";
    li.innerHTML = `
      <div class="card-info">
        <strong>${idx + 1}. ${place.name}</strong>
        <small>${place.area}</small>
      </div>
      <button class="remove" style="flex-shrink: 0; margin-left: 10px;">삭제</button>
    `;
    li.querySelector("button").addEventListener("click", () => {
      selectedPlaces = selectedPlaces.filter((p) => p.id !== place.id);
      renderAll();
    });
    selectedListEl.appendChild(li);
  });
}

// 5. 최적 경로 알고리즘
function optimizeRoute() {
  if (selectedPlaces.length < 2) {
    alert("최소 2개 이상의 장소를 담아주세요!");
    return;
  }

  const unvisited = [...selectedPlaces];
  const ordered = [unvisited.shift()];

  while (unvisited.length > 0) {
    const current = ordered[ordered.length - 1];
    let nearestIdx = 0;
    let minDist = Infinity;

    unvisited.forEach((candidate, idx) => {
      const dist = getDistance(current, candidate);
      if (dist < minDist) {
        minDist = dist;
        nearestIdx = idx;
      }
    });
    ordered.push(unvisited.splice(nearestIdx, 1)[0]);
  }

  selectedPlaces = ordered;
  renderSelectedList();
  drawRouteOnMap(ordered);
  updateGoogleMapsLink(ordered);
}

// 6. 지도에 번호 마커와 경로 선 그리기
function drawRouteOnMap(places) {
  routeLayer.clearLayers();
  const latlngs = [];

  places.forEach((p, idx) => {
    latlngs.push([p.lat, p.lng]);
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

  const polyline = L.polyline(latlngs, { color: "#2563eb", weight: 4 }).addTo(routeLayer);
  map.fitBounds(polyline.getBounds(), { padding: [40, 40] });
}

// 7. 구글 지도 다중 경유지 링크 생성
function updateGoogleMapsLink(places) {
  const origin = `${places[0].lat},${places[0].lng}`;
  const destination = `${places[places.length - 1].lat},${places[places.length - 1].lng}`;
  const waypoints = places
    .slice(1, -1)
    .map((p) => `${p.lat},${p.lng}`)
    .join("|");

  let url = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}`;
  if (waypoints) url += `&waypoints=${waypoints}`;

  googleMapsLink.href = url;
  googleMapsLink.classList.remove("hidden");
}

function renderAll() {
  renderPlaceList();
  renderSelectedList();
}

[categoryFilter, tabelogFilter, googleFilter].forEach((el) =>
  el.addEventListener("change", renderPlaceList)
);
optimizeBtn.addEventListener("click", optimizeRoute);

renderAll();
