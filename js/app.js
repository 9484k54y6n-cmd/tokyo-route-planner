* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: #222; }

.container { display: flex; height: 100vh; }
.sidebar {
  width: 390px; padding: 20px; overflow-y: auto;
  border-right: 1px solid #e5e7eb; background: #fafafa;
}
#map { flex: 1; height: 100%; }

h1 { font-size: 1.3rem; margin-bottom: 14px; }
h3 { font-size: 1rem; margin: 14px 0 8px; }
hr { border: none; border-top: 1px solid #e5e7eb; margin: 16px 0; }

/* Day 1~4 탭 */
.day-tabs {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px;
  background: #e5e7eb; padding: 4px; border-radius: 10px; margin-bottom: 10px;
}
.day-tab {
  border: none; background: transparent; padding: 7px 4px; border-radius: 7px;
  font-size: 0.84rem; font-weight: 700; color: #4b5563; cursor: pointer;
  display: flex; flex-direction: column; align-items: center; gap: 2px;
}
.day-tab .tab-date {
  font-size: 0.7rem; font-weight: 500; color: #6b7280;
}
.day-tab.active {
  background: #fff; color: #111827; box-shadow: 0 1px 3px rgba(0,0,0,0.12);
}
.day-tab.active .tab-date { color: #2563eb; font-weight: 600; }

/* 항공편·일정 안내 배너 */
.day-banner {
  border-radius: 8px; padding: 10px 12px; margin-bottom: 10px;
  font-size: 0.82rem; line-height: 1.45;
  background: #eff6ff; border: 1px solid #bfdbfe; color: #1e40af;
}
.day-banner.departure {
  background: #fef2f2; border-color: #fecaca; color: #991b1b;
}
.day-banner.full-day {
  background: #f0fdf4; border-color: #bbf7d0; color: #166534;
}
.day-banner strong { display: block; margin-bottom: 2px; font-size: 0.84rem; }

/* 숙소 고정 영역 */
.hotel-box {
  background: #fff7ed; border: 1px solid #fed7aa; border-radius: 8px;
  padding: 10px 12px; margin-bottom: 12px; font-size: 0.86rem; color: #9a3412;
}
.hotel-toggle { display: flex; align-items: center; gap: 8px; cursor: pointer; }

/* 실시간 장소 검색 창 */
.search-box { margin-bottom: 12px; }
.search-input-wrap {
  position: relative; display: flex; align-items: center;
}
.search-icon {
  position: absolute; left: 10px; font-size: 0.85rem; pointer-events: none;
}
#search-input {
  width: 100%; padding: 9px 32px 9px 32px; border: 1.5px solid #cbd5e1;
  border-radius: 9px; font-size: 0.84rem; background: #fff; color: #111827;
  transition: border-color 0.15s, box-shadow 0.15s;
}
#search-input:focus {
  outline: none; border-color: #2563eb; box-shadow: 0 0 0 3px rgba(37,99,235,0.12);
}
.search-clear-btn {
  position: absolute; right: 6px; width: 22px; height: 22px;
  border: none; border-radius: 50%; background: #e5e7eb; color: #4b5563;
  font-size: 0.95rem; line-height: 1; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
}
.search-clear-btn:hover { background: #d1d5db; color: #111827; }
.search-status {
  display: flex; justify-content: space-between; align-items: center; gap: 8px;
  margin-top: 6px; padding: 0 2px; font-size: 0.76rem; color: #4b5563;
  flex-wrap: wrap;
}
.search-status a {
  color: #2563eb; font-weight: 600; text-decoration: none;
}
.search-status a:hover { text-decoration: underline; }

/* 취향 맞춤 추천 박스 */
.recommend-box {
  background: #eef2ff; border: 1px solid #c7d2fe; border-radius: 10px;
  padding: 12px; margin-bottom: 14px;
}
.recommend-header {
  display: flex; justify-content: space-between; align-items: center;
  margin-bottom: 8px; font-size: 0.86rem; font-weight: 700; color: #312e81;
}
.recommend-input-row {
  display: flex; gap: 6px; margin-bottom: 8px;
}
#recommend-input {
  flex: 1; min-width: 0; padding: 8px 10px; border: 1px solid #c7d2fe;
  border-radius: 7px; font-size: 0.82rem; background: #fff; color: #111827;
}
#recommend-input:focus {
  outline: none; border-color: #4f46e5; box-shadow: 0 0 0 2px rgba(79,70,229,0.15);
}
#recommend-btn {
  padding: 8px 12px; border: none; border-radius: 7px; cursor: pointer;
  background: #4f46e5; color: #fff; font-size: 0.82rem; font-weight: 700;
  flex-shrink: 0;
}
#recommend-btn:hover { background: #4338ca; }

.recommend-chips { display: flex; flex-wrap: wrap; gap: 5px; }
.recommend-chip {
  border: 1px solid #c7d2fe; background: #fff; color: #3730a3;
  border-radius: 999px; padding: 4px 9px; font-size: 0.74rem; font-weight: 600;
  cursor: pointer; transition: background 0.15s, border-color 0.15s, color 0.15s;
}
.recommend-chip:hover { background: #e0e7ff; border-color: #818cf8; }
.recommend-chip.active {
  background: #4f46e5; border-color: #4f46e5; color: #fff;
}

.recommend-list { margin-top: 10px; gap: 6px; }
.recommend-card {
  border-color: #c7d2fe; background: #fff; gap: 8px; align-items: flex-start;
}
.recommend-card .card-info { flex: 1; min-width: 0; }
.recommend-match {
  display: inline-block; margin-top: 4px; padding: 2px 6px;
  border-radius: 4px; background: #e0e7ff; color: #3730a3;
  font-size: 0.72rem; font-weight: 600;
}
.recommend-card-actions {
  display: flex; flex-direction: column; gap: 4px; flex-shrink: 0;
}
.recommend-card-actions button {
  margin-left: 0; padding: 5px 8px; font-size: 0.75rem; width: 52px;
}
.recommend-card-actions button.locate-btn {
  background: #e5e7eb; color: #374151;
}
.recommend-card-actions button.locate-btn:hover { background: #d1d5db; }

/* 지역별 선택 버튼 */
.area-section { margin-bottom: 12px; }
.area-label {
  font-size: 0.82rem; font-weight: 700; color: #374151; margin-bottom: 6px;
}
.area-chips { display: flex; flex-wrap: wrap; gap: 6px; }
.area-chip {
  border: 1px solid #d1d5db; background: #fff; color: #374151;
  border-radius: 999px; padding: 5px 10px; font-size: 0.78rem; font-weight: 600;
  cursor: pointer; transition: background 0.15s, border-color 0.15s, color 0.15s;
}
.area-chip:hover { background: #f3f4f6; border-color: #9ca3af; }
.area-chip.active {
  background: #2563eb; border-color: #2563eb; color: #fff;
}

.filters { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin-bottom: 12px; font-size: 0.9rem; }
.filters select { padding: 6px; border-radius: 6px; border: 1px solid #ccc; }

.selected-header { display: flex; justify-content: space-between; align-items: center; margin: 14px 0 8px; }
.selected-header h3 { margin: 0; font-size: 0.96rem; }
.text-btn {
  border: none; background: none; color: #6b7280; font-size: 0.8rem;
  cursor: pointer; text-decoration: underline;
}

.list { list-style: none; display: flex; flex-direction: column; gap: 8px; }
.card {
  background: #fff; border: 1px solid #e5e7eb; border-radius: 8px;
  padding: 10px 12px; display: flex; justify-content: space-between; align-items: center;
}
.card.hotel-card {
  background: #fff7ed; border-color: #fdba74;
}
.card-info small { display: block; color: #666; margin-top: 2px; font-size: 0.8rem; }
.card button {
  padding: 6px 10px; border: none; border-radius: 6px; cursor: pointer;
  background: #2563eb; color: #fff; font-size: 0.8rem; flex-shrink: 0; margin-left: 10px;
}
.card button:disabled { background: #9ca3af; cursor: default; }
.card button.remove { background: #ef4444; }

.empty-msg {
  background: #fff; border: 1px dashed #d1d5db; border-radius: 8px;
  padding: 14px 12px; text-align: center; font-size: 0.83rem; color: #6b7280;
  line-height: 1.5;
}
.empty-msg a {
  display: inline-block; margin-top: 8px; padding: 6px 10px;
  border-radius: 6px; background: #eff6ff; border: 1px solid #bfdbfe;
  color: #1d4ed8; font-weight: 600; font-size: 0.8rem; text-decoration: none;
}
.empty-msg a:hover { background: #dbeafe; }

.actions { margin-top: 16px; display: flex; flex-direction: column; gap: 8px; }
#optimize-btn {
  padding: 12px; border: none; border-radius: 8px; cursor: pointer;
  background: #111827; color: #fff; font-weight: bold; font-size: 0.95rem;
}
#google-maps-link {
  text-align: center; padding: 10px; border-radius: 8px; text-decoration: none;
  background: #10b981; color: #fff; font-weight: bold; font-size: 0.9rem;
}
.hidden { display: none; }

/* 지도 마커 */
.num-marker {
  background: #2563eb; color: #fff; border-radius: 50%; border: 2px solid #fff;
  text-align: center; line-height: 24px; font-weight: bold; font-size: 13px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.3);
}
.hotel-marker {
  background: #f97316; color: #fff; border-radius: 50%; border: 2px solid #fff;
  text-align: center; line-height: 26px; font-weight: bold; font-size: 14px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.35);
}
.preview-marker {
  background: #64748b; color: #fff; border-radius: 50%; border: 2px solid #fff;
  text-align: center; line-height: 20px; font-weight: bold; font-size: 11px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.25); opacity: 0.92;
}
.preview-marker.sight {
  background: #0d9488;
}
