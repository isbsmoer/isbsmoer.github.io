const SLIDE_INTERVAL = 5000;

// 市・エリアと詳しいスポットはこの配列へ追加するだけで表示できます。
const areas = [
    {
        id: "kamiyubetsu",
        name: "上湧別",
        region: "道北",
        image: "img/kamiyubetu.webp",
        spots: [
            {
                name: "かみゆうべつチューリップ公園",
                tags: ["湧別町", "道北", "春の花"],
                description: "オホーツク海に面した湧別町で、約100種類・100万株のチューリップが咲き誇る一面の花畑。チューリップの品種ごとの色彩や香りを楽しめるほか、展望エリアからの眺めや地元の花を使った体験も人気です。春の見頃は例年5月上旬から下旬にかけてです。",
                images: ["img/kamiyubetu.webp", "Gmail/43cea85104f5434186dd8120b3af7cce_Original.jpeg", "Gmail/6bd83ec4f148d4e18da2eb5f0699ab1a_Original.jpeg"],
                mapQuery: "かみゆうべつチューリップ公園",
                address: "北海道紋別郡湧別町栄町"
            }
        ]
    },
    {
        id: "bihoro",
        name: "美幌",
        region: "道東",
        image: "img/bihoro.webp",
        spots: [
            {
                name: "美幌峠",
                tags: ["美幌町", "道東", "屈斜路湖", "絶景"],
                description: "国道243号沿いにある標高約210メートルの展望スポット。屈斜路湖とカムイシュ島を望む雄大な景観がひときわ美しく、晴れた朝は湖面の青さが鮮やかです。四季それぞれの表情を楽しめる道路沿いの絶景ポイントです。",
                images: ["img/bihoro.webp", "img/bihoro_02.webp"],
                mapQuery: "美幌峠",
                address: "北海道網走郡美幌町美富"
            }
        ]
    },
    {
        id: "kitami",
        name: "北見",
        region: "道北",
        image: "img/kitami.webp",
        spots: [
            {
                name: "ロータリー広場",
                tags: ["北見市", "道北", "街歩き", "休憩スポット"],
                description: "北見市中心部に位置する市民の集いの場。商店街や市内の主要スポットへの移動拠点となり、街歩きの途中で休憩しながら北見の街並みを楽しめます。季節の催しや人の往来も感じられるにぎわいある広場です。",
                images: ["img/kitami.webp"],
                mapQuery: "ロータリー広場",
                address: "北海道北見市北５条西２丁目１８−５"
            }
        ]
    },
     {
        id: "tsubetsu",
        name: "津別",
        region: "道東",
        image: "img/tsubetsu.webp",
        spots: [
            {
                name: "道の駅 あいおい",
                tags: ["津別町", "道東", "道の駅", "地元グルメ"],
                description: "津別町の国道240号沿いにある道の駅。町の特産品や地元ならではのお土産を選びながら、休憩やドライブの中継地点として利用できます。周辺は美幌峠や屈斜路湖を訪れる際の立ち寄りにも便利です。",
                images: ["img/tsubetsu.webp"],
                mapQuery: "道の駅 あいおい",
                address: "北海道網走郡津別町相生８３−１"
            }
        ]
    },
    {
        id: "kushiro",
        name: "釧路",
        region: "道東",
        image: "img/kushiro.webp",
        spots: [
            {
                name: "幣舞橋",
                tags: ["釧路市", "道東", "夕景", "港街散策"],
                description: "釧路川河口に架かる橋で、釧路フィッシャーマンズワーフMOOや道東観光の拠点からも歩いて訪れられます。夕暮れ時には西へ沈む太陽と釧路港の景色が重なり、夜には橋のイルミネーションも楽しめます。",
                images: ["img/kushiro.webp", "Gmail/IMG_5711_Original.jpeg", "Gmail/43cea85104f5434186dd8120b3af7cce_Original.jpeg"],
                mapQuery: "幣舞橋",
                address: "北海道釧路市末広町"
            },
            {
                name: "屋内植物園EGG",
                tags: ["釧路市", "道東", "植物", "全天候型"],
                description: "釧路市街地にある屋内型の植物園。外気の影響を受けず、熱帯植物や季節を感じる草花を通して自然を身近に楽しめます。雨天や寒い季節でもゆったりと植物を観賞できる街中の癒やしスポットです。",
                images: ["img/kushiro_02.webp"],
                mapQuery: "北海道釧路市北通り1-2",
                address: "北海道釧路市北通り1-2"
            },
            {
                name: "阿寒湖温泉",
                tags: ["釧路市阿寒町", "道東", "温泉", "湖畔"],
                description: "阿寒摩周国立公園内に広がる湖畔の温泉地。澄んだ阿寒湖の景色を眺めながら温泉に浸かり、アイヌ文化やマリモ展示を体験できます。冬は凍った湖上で展開されるイベントや樹氷の風景も魅力です。",
                images: ["img/kushiro_04.webp", "img/kushiro_03.webp"],
                mapQuery: "阿寒湖温泉",
                address: "北海道釧路市阿寒町阿寒湖温泉"
            }
        ]
    },
    {
        id: "engaru",
        name: "遠軽",
        region: "道北",
        image: "img/enngaru.webp",
        spots: [
            {
                name: "太陽の丘えんがる公園",
                tags: ["遠軽町", "道北", "コスモス", "秋の花"],
                description: "遠軽町丸瀬布にある広大な花と緑の公園。秋には丘いっぱいに咲くコスモスが主役となり、十数ヘクタールのコスモス畑を眺めながら散策できます。四季の花、遊具、キャンプ施設などを備えた家族向けの自然スポットです。",
                images: ["img/enngaru.webp", "Gmail/6bd83ec4f148d4e18da2eb5f0699ab1a_Original.jpeg", "Gmail/IMG_5711_Original.jpeg"],
                mapQuery: "太陽の丘えんがる公園",
                address: "北海道紋別郡遠軽町丸瀬布美住"
            }
        ]
    },
    {
        id: "hakodate",
        name: "函館",
        region: "道南",
        image: "img/hakodate.webp",
        spots: [
            {
                name: "五稜郭タワー",
                tags: ["函館市", "道南", "展望", "星型要塞"],
                description: "五稜郭の星型の姿を上空から眺められる展望タワー。地上約90メートルの展望台からは、五稜郭のシンボル的な構造や函館市街を一望できます。時期に合わせた限定イベントや夜間のライトアップも楽しめます。",
                images: ["img/hakodate.webp"],
                mapQuery: "五稜郭タワー",
                address: "〒040-0001 北海道函館市五稜郭町４３−９"
            },
            {
                name: "金森赤レンガ倉庫",
                tags: ["函館市", "道南", "歴史", "ショッピング"],
                description: "明治期から使用された倉庫群を改装した港のショッピングスポット。レンガ建築の中にショップやレストランが並び、函館の海鮮やスイーツを味わえます。ベイエリアや函館山を組み合わせた散策にもぴったりです。",
                images: ["Gmail/43cea85104f5434186dd8120b3af7cce_Original.jpeg", "Gmail/IMG_5711_Original.jpeg", "Gmail/6bd83ec4f148d4e18da2eb5f0699ab1a_Original.jpeg"],
                mapQuery: "金森赤レンガ倉庫",
                address: "北海道函館市末広町"
            }
        ]
    },
    {
        id: "sapporo",
        name: "札幌",
        region: "道央",
        image: "Gmail/ecf19565204fba1ac032322b1cdb9ff5_Original.jpeg",
        spots: [
            {
                name: "大通公園",
                tags: ["札幌市", "道央", "街歩き", "季節イベント"],
                description: "札幌駅からすすきの方面まで東西に続く約1.5キロメートルの市民公園。春夏は花壇や噴水、秋は園内の紅葉、冬は雪まつり会場として多彩な表情を見せます。札幌テレビ塔とセットで街歩きするのがおすすめです。",
                images: ["Gmail/ecf19565204fba1ac032322b1cdb9ff5_Original.jpeg", "Gmail/IMG_5711_Original.jpeg", "Gmail/43cea85104f5434186dd8120b3af7cce_Original.jpeg"],
                mapQuery: "大通公園",
                address: "北海道札幌市中央区大通西"
            }
        ]
    }
];

const slider = document.getElementById("area-slider");
const pagination = document.getElementById("pagination");
const areaView = document.getElementById("area-view");
const spotsView = document.getElementById("spots-view");
const spotsList = document.getElementById("spots-list");
let currentIndex = 0;
let autoSlideTimer;
let selectedRegion = "すべて";
let visibleIndexes = areas.map((_, index) => index);
let isSliderAnimating = false;
let sliderSettledTimer;

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function animateAreaCards() {
    if (reduceMotion || typeof gsap === "undefined") return;
    const cards = [...slider.querySelectorAll(".area-card")].filter(card => !card.hidden);
    gsap.fromTo(cards,
        { opacity: 0, y: 34, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.75, stagger: 0.09, ease: "power3.out", clearProps: "transform" }
    );
}

function animateHero() {
    if (reduceMotion || typeof gsap === "undefined") return;
    gsap.set(".hero img", { scale: 1.08 });
    gsap.timeline()
        .to(".hero img", { scale: 1, duration: 1.8, ease: "power2.out" })
        .fromTo(".hero-copy > *",
            { opacity: 0, y: 28 },
            { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: "power3.out" },
            "-=1.2");
}

function renderSlider() {
    slider.innerHTML = areas.map((area, index) => `
    <button class="area-card" type="button" data-area-index="${index}" data-region="${area.region}" aria-label="${area.name}のスポットを見る">
      <img src="${area.image}" alt="${area.name}の景色" loading="${index === 0 ? "eager" : "lazy"}">
      <div class="area-card-copy">
        <h3>${area.name}</h3>
        <span>このエリアのスポットを見る →</span>
      </div>
    </button>
  `).join("");

    pagination.innerHTML = areas.map((area, index) => `
    <button type="button" data-slide-index="${index}" class="${index === 0 ? "active" : ""}" aria-label="${area.name}を表示"></button>
  `).join("");

    document.getElementById("drawer-links").innerHTML = areas.map((area, index) =>
        `<a href="#spots-view" data-area-index="${index}">${area.name}</a>`
    ).join("");

    const regions = ["すべて", "道東", "道北", "道南", "道央"];
    document.getElementById("region-tabs").innerHTML = regions.map(region =>
        `<button type="button" data-region-filter="${region}" class="${region === selectedRegion ? "active" : ""}">${region}</button>`
    ).join("");
    filterAreas(selectedRegion, false);
}

function getCard(index) {
    return slider.querySelector(`[data-area-index="${index}"]:not([data-clone="true"])`);
}

function setupLoopCards() {
    slider.querySelectorAll("[data-clone='true']").forEach(card => card.remove());
    if (visibleIndexes.length < 2) return;

    const firstAreaIndex = visibleIndexes[0];
    const lastAreaIndex = visibleIndexes[visibleIndexes.length - 1];
    const firstOriginal = getCard(firstAreaIndex);
    const lastOriginal = getCard(lastAreaIndex);
    if (!firstOriginal || !lastOriginal) return;

    const lastClone = lastOriginal.cloneNode(true);
    lastClone.dataset.clone = "true";
    lastClone.setAttribute("aria-hidden", "true");
    lastClone.tabIndex = -1;
    slider.insertBefore(lastClone, slider.firstElementChild);

    const firstClone = firstOriginal.cloneNode(true);
    firstClone.dataset.clone = "true";
    firstClone.setAttribute("aria-hidden", "true");
    firstClone.tabIndex = -1;
    slider.appendChild(firstClone);
}

function centerCard(card, smooth = true) {
    if (!card) return;
    const left = card.offsetLeft - (slider.clientWidth - card.offsetWidth) / 2;
    if (!smooth || reduceMotion || typeof gsap === "undefined") {
        isSliderAnimating = false;
        slider.scrollTo({ left, behavior: "auto" });
        return;
    }

    isSliderAnimating = true;
    gsap.killTweensOf(slider);
    gsap.to(slider, {
        scrollLeft: left,
        duration: 0.72,
        ease: "power2.inOut",
        overwrite: true,
        onComplete: () => {
            isSliderAnimating = false;
            if (card.dataset.clone === "true") {
                centerCard(getCard(Number(card.dataset.areaIndex)), false);
            }
        }
    });
}

function goToSlide(index, smooth = true) {
    const nextPosition = (index + visibleIndexes.length) % visibleIndexes.length;
    currentIndex = visibleIndexes[nextPosition];
    let card = getCard(currentIndex);

    if (visibleIndexes.length > 1) {
        if (nextPosition === 0 && index < 0) {
            card = slider.querySelector(`[data-area-index="${currentIndex}"][data-clone="true"]`);
        } else if (nextPosition === 0 && index >= visibleIndexes.length) {
            card = slider.querySelector(`[data-area-index="${currentIndex}"][data-clone="true"]`);
        } else if (nextPosition === visibleIndexes.length - 1 && index < 0) {
            card = slider.querySelector(`[data-area-index="${currentIndex}"][data-clone="true"]`);
        }
    }

    centerCard(card, smooth);
    pagination.querySelectorAll("button").forEach((dot, dotIndex) => dot.classList.toggle("active", dotIndex === nextPosition));
    if (!reduceMotion && typeof gsap !== "undefined" && card) {
        gsap.fromTo(card,
            { scale: 0.94 },
            { scale: 1, duration: 0.45, ease: "back.out(1.6)", clearProps: "transform" }
        );
    }
}

function filterAreas(region, smooth = true) {
    selectedRegion = region;
    visibleIndexes = region === "すべて"
        ? areas.map((_, index) => index)
        : areas.map((area, index) => area.region === region ? index : -1).filter(index => index !== -1);

    slider.querySelectorAll(".area-card").forEach(card => {
        card.hidden = region !== "すべて" && card.dataset.region !== region;
    });
    document.querySelectorAll("[data-region-filter]").forEach(button =>
        button.classList.toggle("active", button.dataset.regionFilter === region)
    );
    pagination.innerHTML = visibleIndexes.map((areaIndex, position) => `
    <button type="button" data-slide-position="${position}" class="${position === 0 ? "active" : ""}" aria-label="${areas[areaIndex].name}を表示"></button>
  `).join("");

    currentIndex = visibleIndexes[0];
    setupLoopCards();
    centerCard(getCard(currentIndex), smooth);
    animateAreaCards();
}

function startAutoSlide() {
    clearInterval(autoSlideTimer);
    autoSlideTimer = setInterval(() => {
        const position = visibleIndexes.indexOf(currentIndex);
        goToSlide(position + 1);
    }, SLIDE_INTERVAL);
}

function openArea(index) {
    const area = areas[index];
    if (!area) return;
    currentIndex = index;
    areaView.hidden = true;
    spotsView.hidden = false;
    document.getElementById("spots-title").textContent = `${area.name}のおすすめスポット`;
    document.getElementById("spots-subtitle").textContent = `${area.name.toUpperCase()} · AREA GUIDE`;

    document.getElementById("area-switcher").innerHTML = areas.map((item, itemIndex) =>
        `<button type="button" data-switch-area="${itemIndex}" class="${itemIndex === index ? "active" : ""}">${item.name}</button>`
    ).join("");

    spotsList.innerHTML = area.spots.map((spot, spotIndex) => `
    <article class="spot-card" data-spot-index="${spotIndex}">
      <div class="spot-gallery">
        <img class="spot-main-image" src="${spot.images[0]}" alt="${spot.name}のメイン画像">
        <div class="spot-thumbnails" aria-label="${spot.name}の画像ギャラリー">
          ${spot.images.map((image, imageIndex) => `
            <button type="button" class="${imageIndex === 0 ? "active" : ""}" data-gallery-image="${image}" aria-label="${spot.name}の画像${imageIndex + 1}">
              <img src="${image}" alt="" loading="lazy">
            </button>
          `).join("")}
        </div>
      </div>
      <div class="spot-content">
        <div class="spot-tags">${spot.tags.map(tag => `<span>${tag}</span>`).join("")}</div>
        <h3>${spot.name}</h3>
        <p>${spot.description}</p>
        <div class="map-wrap">
          <iframe title="${spot.name}の地図" loading="lazy" src="https://maps.google.com/maps?q=${encodeURIComponent(spot.mapQuery)}&output=embed" referrerpolicy="no-referrer-when-downgrade"></iframe>
        </div>
        <a class="map-link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(spot.address)}" target="_blank" rel="noopener noreferrer">Googleマップで見る（${spot.address}） ↗</a>
      </div>
    </article>
  `).join("");

    closeDrawer();
    spotsView.scrollIntoView({ behavior: "smooth", block: "start" });
    if (!reduceMotion && typeof gsap !== "undefined") {
        gsap.timeline()
            .fromTo("#spots-view",
                { opacity: 0, y: 24 },
                { opacity: 1, y: 0, duration: 0.55, ease: "power2.out" })
            .fromTo(".spot-card",
                { opacity: 0, y: 54 },
                { opacity: 1, y: 0, duration: 0.7, stagger: 0.14, ease: "power3.out" },
                "-=0.2");
    }
}

function showTop() {
    spotsView.hidden = true;
    areaView.hidden = false;
    closeDrawer();
    document.getElementById("top").scrollIntoView({ behavior: "smooth" });
    startAutoSlide();
    animateAreaCards();
}

function openDrawer() {
    const drawer = document.getElementById("drawer");
    const backdrop = document.querySelector(".drawer-backdrop");
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    backdrop.hidden = false;
    document.querySelector(".menu-button").setAttribute("aria-expanded", "true");
    document.querySelector(".drawer-close").focus();
    if (!reduceMotion && typeof gsap !== "undefined") {
        gsap.set(backdrop, { opacity: 0 });
        gsap.to(backdrop, { opacity: 1, duration: 0.25 });
        gsap.fromTo(drawer,
            { xPercent: 100 },
            { xPercent: 0, duration: 0.38, ease: "power3.out" });
        gsap.fromTo("#drawer nav a",
            { opacity: 0, x: 18 },
            { opacity: 1, x: 0, duration: 0.35, stagger: 0.04, ease: "power2.out", delay: 0.12 });
    }
}

function closeDrawer() {
    const drawer = document.getElementById("drawer");
    const backdrop = document.querySelector(".drawer-backdrop");
    if (!reduceMotion && typeof gsap !== "undefined" && drawer.classList.contains("open")) {
        gsap.to(drawer, {
            xPercent: 100,
            duration: 0.28,
            ease: "power2.in",
            onComplete: () => {
                drawer.classList.remove("open");
                drawer.setAttribute("aria-hidden", "true");
                gsap.set(drawer, { clearProps: "transform" });
            }
        });
        gsap.to(backdrop, {
            opacity: 0,
            duration: 0.22,
            onComplete: () => { backdrop.hidden = true; gsap.set(backdrop, { clearProps: "opacity" }); }
        });
    } else {
        drawer.classList.remove("open");
        drawer.setAttribute("aria-hidden", "true");
        backdrop.hidden = true;
    }
    document.querySelector(".menu-button").setAttribute("aria-expanded", "false");
}

slider.addEventListener("click", event => {
    const card = event.target.closest("[data-area-index]");
    if (card) openArea(Number(card.dataset.areaIndex));
});
pagination.addEventListener("click", event => {
    const dot = event.target.closest("[data-slide-position]");
    if (dot) {
        goToSlide(Number(dot.dataset.slidePosition));
        startAutoSlide();
    }
});
document.querySelector(".prev").addEventListener("click", () => {
    const position = visibleIndexes.indexOf(currentIndex);
    goToSlide(position - 1);
    startAutoSlide();
});
document.querySelector(".next").addEventListener("click", () => {
    const position = visibleIndexes.indexOf(currentIndex);
    goToSlide(position + 1);
    startAutoSlide();
});
document.getElementById("region-tabs").addEventListener("click", event => {
    const button = event.target.closest("[data-region-filter]");
    if (button) {
        filterAreas(button.dataset.regionFilter);
        startAutoSlide();
    }
});
slider.addEventListener("scroll", () => {
    if (isSliderAnimating) return;

    const cards = visibleIndexes.map(index => getCard(index)).filter(Boolean);
    const center = slider.scrollLeft + slider.clientWidth / 2;
    let nearestIndex = 0;
    let nearestDistance = Infinity;
    cards.forEach((card, index) => {
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const distance = Math.abs(cardCenter - center);
        if (distance < nearestDistance) {
            nearestDistance = distance;
            nearestIndex = index;
        }
    });
    const nearestAreaIndex = visibleIndexes[nearestIndex];
    if (nearestAreaIndex !== currentIndex) {
        currentIndex = nearestAreaIndex;
        pagination.querySelectorAll("button").forEach((dot, index) => dot.classList.toggle("active", index === nearestIndex));
    }

    clearTimeout(sliderSettledTimer);
    sliderSettledTimer = setTimeout(() => {
        const settledCenter = slider.scrollLeft + slider.clientWidth / 2;
        const clones = [...slider.querySelectorAll("[data-clone='true']")];
        let nearestClone = null;
        let nearestCloneDistance = Infinity;
        clones.forEach(clone => {
            const cloneCenter = clone.offsetLeft + clone.offsetWidth / 2;
            const distance = Math.abs(cloneCenter - settledCenter);
            if (distance < nearestCloneDistance) {
                nearestClone = clone;
                nearestCloneDistance = distance;
            }
        });
        if (!nearestClone) return;
        if (Math.abs(nearestClone.offsetLeft + nearestClone.offsetWidth / 2 - settledCenter) > nearestClone.offsetWidth / 2) return;

        if (nearestClone === slider.firstElementChild) {
            const lastAreaIndex = visibleIndexes[visibleIndexes.length - 1];
            centerCard(getCard(lastAreaIndex), false);
        } else if (nearestClone === slider.lastElementChild) {
            const firstAreaIndex = visibleIndexes[0];
            centerCard(getCard(firstAreaIndex), false);
        } else {
            centerCard(getCard(nearestAreaIndex), true);
        }
    }, 180);
});

let touchStartX = 0;
slider.addEventListener("touchstart", event => { touchStartX = event.changedTouches[0].clientX; clearInterval(autoSlideTimer); }, { passive: true });
slider.addEventListener("touchend", event => {
    const delta = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 45) {
        const position = visibleIndexes.indexOf(currentIndex);
        goToSlide(position + (delta < 0 ? 1 : -1));
    }
    startAutoSlide();
}, { passive: true });

spotsList.addEventListener("click", event => {
    const thumbnail = event.target.closest("[data-gallery-image]");
    if (!thumbnail) return;
    const gallery = thumbnail.closest(".spot-gallery");
    const mainImage = gallery.querySelector(".spot-main-image");
    if (!reduceMotion && typeof gsap !== "undefined") {
        gsap.to(mainImage, {
            opacity: 0,
            scale: 0.985,
            duration: 0.18,
            ease: "power1.out",
            onComplete: () => {
                mainImage.src = thumbnail.dataset.galleryImage;
                gsap.fromTo(mainImage,
                    { opacity: 0, scale: 1.015 },
                    { opacity: 1, scale: 1, duration: 0.32, ease: "power2.out", clearProps: "transform" }
                );
            }
        });
    } else {
        mainImage.src = thumbnail.dataset.galleryImage;
    }
    gallery.querySelectorAll(".spot-thumbnails button").forEach(button => button.classList.toggle("active", button === thumbnail));
});
document.getElementById("area-switcher").addEventListener("click", event => {
    const button = event.target.closest("[data-switch-area]");
    if (button) openArea(Number(button.dataset.switchArea));
});
document.getElementById("back-to-top").addEventListener("click", showTop);
document.querySelector(".menu-button").addEventListener("click", openDrawer);
document.querySelector(".brand").addEventListener("click", event => {
    event.preventDefault();
    showTop();
});
document.querySelector(".drawer-close").addEventListener("click", closeDrawer);
document.querySelector(".drawer-backdrop").addEventListener("click", closeDrawer);
document.getElementById("drawer").addEventListener("click", event => {
    const areaLink = event.target.closest("[data-area-index]");
    if (areaLink) openArea(Number(areaLink.dataset.areaIndex));
    if (event.target.matches("[data-view='top']")) showTop();
});
document.querySelector("footer").addEventListener("click", event => {
    if (event.target.matches("[data-view='top']")) { event.preventDefault(); showTop(); }
});
document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeDrawer();
    if (event.key === "ArrowLeft" && spotsView.hidden) {
        const position = visibleIndexes.indexOf(currentIndex);
        goToSlide(position - 1);
    }
    if (event.key === "ArrowRight" && spotsView.hidden) {
        const position = visibleIndexes.indexOf(currentIndex);
        goToSlide(position + 1);
    }
});

renderSlider();
startAutoSlide();
animateHero();

//#lang-jaのURLを日本語ページに変更
document.getElementById('lang-ja').href = 'https://translate.google.com/translate?sl=ja&amp;tl=ja&amp;u=https://isbsmoer.github.io/hokkaido/';

// #lang-enのURLを英語ページに変更
document.getElementById('lang-en').href = 'https://translate.google.com/translate?sl=ja&amp;tl=en&amp;u=https://isbsmoer.github.io/hokkaido/';

// #lang-zhのURLを中国語ページに変更
document.getElementById('lang-zh').href = 'https://translate.google.com/translate?sl=ja&amp;tl=ko&amp;u=https://isbsmoer.github.io/hokkaido';