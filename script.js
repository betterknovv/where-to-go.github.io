/* 
   Logic for "오늘 할 거 없으면 놀러갈까.. ><" 
*/

const travelData = {
    regions: ["서울", "경기도", "강원", "충청", "전라", "경상"],
    moods: ["힐링", "핫플", "액티비티", "유적지"],
    companions: ["혼자", "친구", "연인", "가족"],
    recommendationMap: {
        "서울-핫플": ["seongsu", "hannam", "ikseon"],
        "서울-유적지": ["gyeongbokgung", "bukchon", "seochon"],
        "경기도-힐링": ["gapyeong", "yangpyeong", "namhansanseong"],
        "경기도-핫플": ["suwon", "paju", "gwangmyeong"],
        "강원-힐링": ["gangneung", "sokcho", "samcheok"],
        "강원-액티비티": ["yangyang", "hongcheon", "pyeongchang"],
        "충청-액티비티": ["danyang", "jecheon", "daejeon"],
        "충청-유적지": ["gongju", "buyeo", "cheongju"],
        "전라-유적지": ["jeonju", "damyang", "suncheon"],
        "전라-힐링": ["yeosu", "mokpo", "wando"],
        "경상-유적지": ["gyeongju", "andong", "tongyeong"],
        "경상-핫플": ["busan", "daegu", "pohang"],
    },
    destinations: {
        "seongsu": {
            id: "seongsu",
            name: "성수동",
            shortDescription: "감성 카페와 팝업스토어가 많은 서울의 대표 핫플",
            moodTag: "#핫플레이스",
            keywords: ["팝업스토어", "카페거리"],
            image: "seongsu",
            coords: { lat: 37.5446, lng: 127.0560 },
            details: {
                restaurants: [{ name: "할머니의 레시피", description: "정갈한 한식을 맛볼 수 있는 성수동 대표 밥집" }, { name: "제스티살룬", description: "육즙 가득한 수제 버거를 즐길 수 있는 성수동의 명물" }],
                cafes: [{ name: "대림창고", description: "갤러리와 카페가 결합된 상징적인 복합문화공간" }, { name: "어니언 성수", description: "폐공장의 빈티지한 매력을 살린 베이커리 카페" }],
                spots: [{ name: "서울숲", description: "도심 속에서 자연을 느끼며 산책하기 좋은 대형 공원" }, { name: "LCDC SEOUL", description: "브랜드와 전시를 만나는 공간" }],
                transport: [{ departure: "서울역 기준", method: "지하철", description: "2호선 성수역 하차", duration: "약 30분" }]
            }
        },
        "gangneung": {
            id: "gangneung",
            name: "강릉",
            shortDescription: "바다를 보며 여유롭게 쉬기 좋은 힐링 여행지",
            moodTag: "#힐링",
            keywords: ["커피거리", "에메랄드바다"],
            image: "gangneung",
            coords: { lat: 37.7519, lng: 128.8761 },
            details: {
                restaurants: [{ name: "동화가든", description: "짬뽕순두부의 원조 맛집" }, { name: "엄지네 포장마차", description: "꼬막 비빔밥이 일품" }],
                cafes: [{ name: "테라로사", description: "웅장한 커피 공장 카페" }, { name: "보사노바", description: "바다뷰 루프탑 카페" }],
                spots: [{ name: "안목해변", description: "커피 한 잔 하며 파도 소리를 즐기는 곳" }, { name: "정동진", description: "해돋이 명소" }],
                transport: [{ departure: "서울역 기준", method: "KTX", description: "강릉역까지 직통 열차", duration: "약 2시간" }]
            }
        },
        "gyeongju": {
            id: "gyeongju",
            name: "경주",
            shortDescription: "역사적인 분위기와 관광 요소를 함께 즐기는 도시",
            moodTag: "#유적지",
            keywords: ["황리단길", "야경맛집"],
            image: "gyeongju",
            coords: { lat: 35.8415, lng: 129.2136 },
            details: {
                restaurants: [{ name: "함양집", description: "90년 전통 육회물회" }, { name: "도솔마을", description: "정갈한 한정식" }],
                cafes: [{ name: "황남아데나", description: "한옥 분위기 카페" }, { name: "노워즈", description: "유적지 뷰가 멋진 카페" }],
                spots: [{ name: "동궁과 월지", description: "야경이 환상적인 곳" }, { name: "첨성대", description: "동양 최고의 천문대" }],
                transport: [{ departure: "서울역 기준", method: "KTX", description: "신경주역 하차", duration: "약 2시간" }]
            }
        },
        "jeonju": {
            id: "jeonju",
            name: "전주",
            shortDescription: "한옥의 미와 맛있는 음식이 가득한 도시",
            moodTag: "#유적지",
            keywords: ["한옥마을", "먹거리천국"],
            image: "jeonju",
            coords: { lat: 35.8242, lng: 127.1480 },
            details: {
                restaurants: [{ name: "한국집", description: "전주 비빔밥 맛집" }, { name: "베테랑 칼국수", description: "독특한 맛의 칼국수" }],
                cafes: [{ name: "교동다원", description: "차분한 전통차 카페" }, { name: "전망", description: "한옥마을 한눈에 보이는 카페" }],
                spots: [{ name: "전주 한옥마을", description: "전통 한옥들의 미를 느끼는 곳" }, { name: "경기전", description: "역사적 장소" }],
                transport: [{ departure: "서울역 기준", method: "KTX", description: "전주역 하차", duration: "1시간 40분" }]
            }
        },
        "gapyeong": {
            id: "gapyeong",
            name: "가평",
            shortDescription: "자연 속에서 여유를 즐기기 좋은 근교 여행지",
            moodTag: "#힐링",
            keywords: ["남이섬", "수목원"],
            image: "gapyeong",
            coords: { lat: 37.8315, lng: 127.5101 },
            details: {
                restaurants: [{ name: "동기간", description: "숲속 백숙 맛집" }],
                cafes: [{ name: "자잠157", description: "북한강 뷰 베이커리" }],
                spots: [{ name: "아침고요수목원", description: "아름다운 정원" }],
                transport: [{ departure: "용산역 기준", method: "ITX", description: "가평역 하차", duration: "약 1시간" }]
            }
        },
        "yangpyeong": { id: "yangpyeong", name: "양평", shortDescription: "두물머리의 평화로운 풍경이 반기는 곳", moodTag: "#힐링", keywords: ["두물머리", "드라이브"], image: "yangpyeong", coords: { lat: 37.4912, lng: 127.4875 }, details: { restaurants: [{name: "연밭", description: "유기농 쌈밥"}], cafes: [{name: "하우스 베이커리", description: "한옥 정원 카페"}], spots: [{name: "두물머리", description: "강물과 산이 만나는 명소"}], transport: [{departure: "서울 기준", method: "중앙선", description: "양평역 하차", duration: "약 1시간"}]} },
        "sokcho": { id: "sokcho", name: "속초", shortDescription: "바다와 산을 동시에 즐기는 힐링 도시", moodTag: "#힐링", keywords: ["중앙시장", "속초해변"], image: "sokcho", coords: { lat: 38.2070, lng: 128.5918 }, details: { restaurants: [{name: "봉포머구리집", description: "물회 맛집"}], cafes: [{name: "칠성조선소", description: "이색 뷰 카페"}], spots: [{name: "속초해수욕장", description: "시원한 바다 산책"}], transport: [{departure: "강남 터미널", method: "버스", description: "속초행 직행", duration: "2시간 30분"}]} },
        "danyang": { id: "danyang", name: "단양", shortDescription: "패러글라이딩과 절경의 액티비티 천국", moodTag: "#액티비티", keywords: ["패러글라이딩", "전망대"], image: "danyang", coords: { lat: 36.9847, lng: 128.3653 }, details: { restaurants: [{name: "돌집식당", description: "마늘 정식"}], cafes: [{name: "카페 산", description: "산 정상 뷰 카페"}], spots: [{name: "만천하스카이워크", description: "짜릿한 전망대"}], transport: [{departure: "청량리역", method: "KTX", description: "단양역 하차", duration: "1시간 20분"}]} },
        "hannam": { id: "hannam", name: "한남동", shortDescription: "갤러리와 편집숍이 가득한 힙한 공간", moodTag: "#핫플", keywords: ["갤러리", "편집숍"], image: "hannam", coords: { lat: 37.5348, lng: 127.0021 }, details: { restaurants: [{name: "난포", description: "퓨전 한식"}], cafes: [{name: "앤트러사이트", description: "공장형 카페"}], spots: [{name: "리움미술관", description: "예술 공간"}], transport: [{departure: "서울 내", method: "지하철", description: "한강진역 하차", duration: "10-20분"}]} },
        "busan": { id: "busan", name: "부산", shortDescription: "화려한 도심과 바다를 즐기는 도시", moodTag: "#핫플", keywords: ["해운대", "야경"], image: "busan", coords: { lat: 35.1796, lng: 129.0756 }, details: { restaurants: [{name: "돼지국밥", description: "부산 소울푸드"}], cafes: [{name: "엣지993", description: "해운대 뷰 카페"}], spots: [{name: "해운대", description: "시원한 바다"}, {name: "더베이101", description: "야경 명소"}], transport: [{departure: "서울역", method: "KTX", description: "부산역 하차", duration: "2시간 30분"}]} },
    }
};

document.addEventListener("DOMContentLoaded", () => {
    const pageId = document.body.dataset.page;

    if (pageId === "index") initIndex();
    if (pageId === "result") initResult();
    if (pageId === "detail") initDetail();
});

/* Index Page Logic */
function initIndex() {
    let selected = { region: "", mood: "", companion: "" };
    const errorMsg = document.getElementById("error-msg");

    document.querySelectorAll(".option-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const group = btn.closest(".selection-group").dataset.group;
            const value = btn.dataset.value;

            // Update UI
            btn.closest(".btn-grid").querySelectorAll(".option-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            // Update State
            selected[group] = value;
            errorMsg.classList.add("hide");
        });
    });

    document.getElementById("recommend-btn").addEventListener("click", () => {
        if (!selected.region || !selected.mood || !selected.companion) {
            errorMsg.classList.remove("hide");
            return;
        }

        // Save selection
        localStorage.setItem("travel_region", selected.region);
        localStorage.setItem("travel_mood", selected.mood);
        localStorage.setItem("travel_companion", selected.companion);

        window.location.href = "result.html";
    });
}

/* Result Page Logic */
function initResult() {
    const region = localStorage.getItem("travel_region");
    const mood = localStorage.getItem("travel_mood");
    const companion = localStorage.getItem("travel_companion");

    if (!region || !mood) {
        window.location.href = "index.html";
        return;
    }

    document.getElementById("search-info").textContent = `${region} / ${mood} / ${companion} 추천 결과`;

    const resultGrid = document.getElementById("result-grid");
    const messageEl = document.getElementById("fallback-msg");

    // Search Logic
    const key = `${region}-${mood}`;
    let ids = travelData.recommendationMap[key] || [];
    let isFallback = false;

    if (ids.length === 0) {
        isFallback = true;
        const sameRegionKeys = Object.keys(travelData.recommendationMap).filter(k => k.startsWith(`${region}-`));
        ids = sameRegionKeys.flatMap(k => travelData.recommendationMap[k]);
    }

    if (ids.length === 0) {
        isFallback = true;
        ids = ["gangneung", "jeonju", "gyeongju"];
        messageEl.textContent = "조건과 일치하는 장소가 없어 인기 여행지를 추천드려요!";
    } else if (isFallback) {
        messageEl.textContent = "비슷한 분위기의 주변 여행지를 추천해드려요.";
    }

    if (isFallback) messageEl.classList.remove("hide");

    // Render cards
    const uniqueIds = Array.from(new Set(ids)).slice(0, 3);
    uniqueIds.forEach(id => {
        const data = travelData.destinations[id];
        if (!data) return;

        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <div class="card-img">
                <img src="https://picsum.photos/seed/${data.image}/800/600" alt="${data.name}" referrerPolicy="no-referrer">
                <span class="tag">${data.moodTag}</span>
            </div>
            <h3>${data.name}</h3>
            <p>${data.shortDescription}</p>
            <div class="keywords">
                ${data.keywords.map(k => `<span class="keyword">#${k}</span>`).join('')}
            </div>
        `;
        card.addEventListener("click", () => {
            localStorage.setItem("selected_dest", id);
            window.location.href = "detail.html";
        });
        resultGrid.appendChild(card);
    });
}

/* Detail Page Logic */
function initDetail() {
    const destId = localStorage.getItem("selected_dest");
    const dest = travelData.destinations[destId];

    if (!dest) {
        window.location.href = "index.html";
        return;
    }

    document.getElementById("dest-name").textContent = dest.name;
    document.getElementById("dest-mood").textContent = dest.moodTag;

    const contentArea = document.getElementById("detail-content");
    const transportArea = document.getElementById("transport-content");

    const tabs = document.querySelectorAll(".tab-btn");
    
    const showTab = (tabId) => {
        tabs.forEach(t => t.classList.remove("active"));
        document.querySelector(`[data-tab="${tabId}"]`).classList.add("active");

        contentArea.innerHTML = "";
        transportArea.classList.add("hide");

        if (tabId === "transport") {
            transportArea.classList.remove("hide");
            renderTransport(dest);
        } else {
            const items = dest.details[tabId];
            items.forEach(item => {
                const div = document.createElement("div");
                div.className = "detail-item";
                div.innerHTML = `<h4>${item.name}</h4><p>${item.description}</p>`;
                contentArea.appendChild(div);
            });
        }
    };

    tabs.forEach(tab => {
        tab.addEventListener("click", () => showTab(tab.dataset.tab));
    });

    // Handle Geolocation for Transport
    document.getElementById("find-way").addEventListener("click", () => {
        const url = `https://map.kakao.com/link/to/${dest.name},${dest.coords.lat},${dest.coords.lng}`;
        window.open(url, '_blank');
    });

    // Default Tab
    showTab("restaurants");
}

function renderTransport(dest) {
    const list = document.getElementById("t-list");
    list.innerHTML = "";
    
    dest.details.transport.forEach(t => {
        const div = document.createElement("div");
        div.className = "t-card";
        div.innerHTML = `
            <div class="t-icon">🚅</div>
            <div class="t-text">
                <span>${t.method}</span>
                <h5>${t.departure} 발</h5>
                <p>${t.description} (소요시간: ${t.duration})</p>
            </div>
        `;
        list.appendChild(div);
    });

    // Geo Check
    const geoStatus = document.getElementById("geo-status");
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            () => { geoStatus.textContent = "📍 현재 위치 기반 안내 가능"; geoStatus.style.color = "#4caf50"; },
            () => { geoStatus.textContent = "⚠️ 위치 권한이 없어 기본 안내 중"; geoStatus.style.color = "#ff9800"; }
        );
    }
}
