const WARDROBE_DATA = {
    tops: [
        { id: 'top_01', name: 'シャツ', image: 'img/tops01.png', seasons: ['spring', 'autumn', 'winter'], variants: [] },
        { id: 'top_02', name: 'ブラウス', image: 'img/tops02.png', seasons: ['spring', 'autumn', 'winter'], variants: [] },
        { id: 'top_03', name: 'カーディガン', image: 'img/tops03.png', seasons: ['spring', 'autumn', 'winter'], variants: [] },
        { id: 'top_04', name: 'カーディガン', image: 'img/tops04.png', seasons: ['spring', 'summer'], variants: [] },
        { id: 'top_05', name: 'ラグランTシャツ', image: 'img/tops05.png', seasons: ['spring', 'summer', 'autumn', 'winter'], variants: [] },
        { id: 'top_06', name: 'Tシャツ', image: 'img/tops06.png', seasons: ['spring', 'summer'], variants: [] }
    ],
    outers: [
        { id: 'outer_01', name: 'ニットカーディガン', image: 'img/outer01.png', seasons: ['autumn', 'winter'] },
         { id: 'outer_02', name: '丸襟コート', image: 'img/outer02.png', seasons: ['autumn', 'winter'] },
         { id: 'outer_03', name: 'ジャケット', image: 'img/outer03.png', seasons: ['spring','autumn', 'winter'] },
    ],
    inners: [
        { id: 'inner_01', name: 'キャミソール', image: '../img/inner01.png', seasons: ['spring', 'summer', 'autumn', 'winter'] },
        { id: 'inner_02', name: 'ハイネックTシャツ', image: '../img/inner02.png', seasons: [ 'autumn','winter'] }
    ],
    pants: [
        { id: 'pants_01', name: 'ワイドパンツ', image: 'img/pant01.png', seasons: ['spring', 'summer', 'autumn', 'winter'] },
        {
            id: 'pants_02',
            name: 'デニムショートパンツ',
            image: 'img/pant02.png',
            seasons: ['spring', 'summer'],
            variants: [
                { id: 'pants_02_navy', name: 'ネイビー', image: 'img/pant02.png', color: '#252d42' },
                { id: 'pants_02_lightblue', name: 'ライトブルー', image: 'img/pant03.png', color: '#9ed5e4' }
            ]
        },
         { id: 'pants_04', name: 'デニムパンツ', image: 'img/pant04.png', seasons: ['spring', 'summer', 'autumn', 'winter'] },
    ],
    skirts: [
        { id: 'skirt_01', name: 'ロングタイトスカート', image: 'img/skirt01.png', seasons: ['spring', 'summer', 'autumn', 'winter'] },
        { id: 'skirt_02', name: 'ミニバルーンスカート', image: 'img/skirt02.png', seasons: ['spring', 'summer', 'autumn'] },
        { id: 'skirt_03', name: 'ミニタイトスカート', image: 'img/skirt03.png', seasons: ['spring', 'summer', 'autumn', 'winter'] },
        { id: 'skirt_04', name: 'ミニプリーツスカート', image: 'img/skirt04.png', seasons: ['spring', 'summer', 'autumn'] },

    ],
    dresses: [
        { id: 'dress_01', name: '丸襟ワンピース', image: 'img/dress01.png', seasons: ['spring', 'summer', 'autumn', 'winter'] },
        { id: 'dress_02', name: 'ロングワンピース', image: 'img/dress02.png', seasons: ['spring', 'summer', 'autumn', 'winter'] },
        { id: 'dress_03', name: 'ミニドレス', image: 'img/dress03.png', seasons: ['spring', 'summer', 'autumn', 'winter'] }
    ],
    socks: [
        { id: 'socks_01', name: '黒ソックス', image: '../img/socks01.png', seasons: ['spring', 'summer', 'autumn','winter'] },
        { id: 'socks_02', name: 'ラインソックス', image: '../img/socks02.png', seasons: ['spring', 'summer', 'autumn', 'winter'] },
        { id: 'socks_03', name: 'リブソックス', image: '../img/socks03.png', seasons: ['spring', 'summer', 'autumn', 'winter']  }
    ],
    shoes: [
        { id: 'shoes_01', name: 'ミドルブーツ', image: '../img/shoes01.png', seasons:['spring', 'summer', 'autumn', 'winter'] },
        { id: 'shoes_02', name: 'パンプス', image: '../img/shoes02.png', seasons:['spring', 'summer', 'autumn', 'winter'] },
        { id: 'shoes_03', name: 'パンプス', image: '../img/shoes03.png', seasons:['spring', 'summer', 'autumn', 'winter'] }
    ],
    accessories: [
        { id: 'accessory_01', name: 'リボン', image: '../img/accessory01.png', seasons: ['spring', 'summer', 'autumn'] },
        { id: 'accessory_02', name: 'ヘアクリップ', image: '../img/accessory02.png', seasons: ['spring', 'summer', 'autumn', 'winter'] },
        { id: 'accessory_03', name: 'ヘアクリップ', image: '../img/accessory03.png', seasons: ['spring', 'summer', 'autumn', 'winter'] },
        { id: 'accessory_04', name: 'ヘアクリップ', image: '../img/accessory04.png', seasons: ['spring', 'summer', 'autumn', 'winter'] }
    ],
    bags: [
        { id: 'bag_01', name: 'ベージュバッグ', image: '../img/bag01.png', seasons: ['spring', 'summer', 'autumn'] },
        { id: 'bag_02', name: 'ピンクバッグ', image: '', seasons: ['spring', 'summer'] },
        { id: 'bag_03', name: '冬のバッグ', image: '', seasons: ['autumn', 'winter'] }
    ],
    hats: [
        { id: 'hat_01', name: '麦わら帽子', image: '', seasons: ['spring', 'summer'] },
        { id: 'hat_02', name: 'ニット帽', image: '', seasons: ['autumn', 'winter'] },
        { id: 'hat_03', name: 'ベレー帽', image: '', seasons: ['spring', 'autumn', 'winter'] }
    ]
};

const CATEGORY_TASTES = {
    tops: 'カジュアル',
    outers: 'クラシック',
    inners: 'シンプル',
    pants: 'カジュアル',
    skirts: 'ガーリー',
    dresses: 'ガーリー',
    socks: 'ポップ',
    shoes: 'クラシック',
    accessories: 'ポップ',
    bags: 'カフェ',
    hats: 'クラシック'
};

Object.entries(WARDROBE_DATA).forEach(([categoryKey, parts]) => {
    parts.forEach((part, index) => {
        part.rarity = part.rarity ?? (index % 3) + 1;
        part.taste = part.taste ?? CATEGORY_TASTES[categoryKey];
    });
});

const CATEGORIES = [
    { key: 'tops', label: 'トップス' },
    { key: 'outers', label: 'アウター' },
    { key: 'inners', label: 'インナー' },
    { key: 'pants', label: 'パンツ' },
    { key: 'skirts', label: 'スカート' },
    { key: 'dresses', label: 'ワンピース' },
    { key: 'socks', label: '靴下' },
    { key: 'shoes', label: '靴' },
    { key: 'accessories', label: 'アクセサリー' },
    { key: 'bags', label: 'バッグ' },
    { key: 'hats', label: '帽子' }
];

const EXCLUSIVE_CATEGORIES = {
    tops: ['dresses'],
    dresses: ['tops', 'skirts'],
    pants: ['skirts'],
    skirts: ['pants', 'dresses']
};

let layerOrder = ['socks', 'shoes', 'pants', 'skirts', 'inners', 'dresses', 'tops', 'outers', 'bags', 'accessories', 'hats'];
const ALLOW_NONE = new Set(['tops', 'outers', 'pants', 'skirts', 'dresses', 'socks', 'shoes', 'accessories', 'bags', 'hats']);
const SEASONS = [
    { key: 'all', label: 'すべて' },
    { key: 'spring', label: '春' },
    { key: 'summer', label: '夏' },
    { key: 'autumn', label: '秋' },
    { key: 'winter', label: '冬' }
];

const CHALLENGES = [
    {
        id: 'after-school-cafe',
        title: '放課後カフェコーデ',
        description: 'カフェに似合うふんわりガーリーなおしゃれを作ろう！',
        requiredCategories: ['tops', 'shoes'],
        anyCategories: ['bags', 'hats'],
        requiredBg: 'peach',
        taste: 'カフェ',
        minItems: 4
    },
    {
        id: 'sparkling-stage',
        title: 'きらきらステージ衣装',
        description: '星とピンクで輝くステージコーデに挑戦！',
        requiredCategories: ['accessories'],
        anyCategories: ['skirts', 'dresses'],
        anyBg: ['berry', 'lilac'],
        requiredPattern: 'stars',
        taste: 'ステージ',
        minItems: 4
    },
    {
        id: 'holiday-picnic',
        title: '休日ピクニック',
        description: '春風を感じるパステルピクニックコーデを選んでね。',
        anyCategories: ['hats', 'bags'],
        requiredSeason: 'spring',
        requiredSeasonCount: 2,
        anyBg: ['mint', 'sky'],
        requiredPattern: 'check',
        taste: 'ピクニック',
        minItems: 4
    },
    {
        id: 'pop-party',
        title: 'ポップパーティー',
        description: 'ビビッドなアクセサリーで楽しいパーティーコーデ！',
        requiredCategories: ['accessories'],
        anyCategories: ['hats', 'bags'],
        requiredBg: 'lemon',
        requiredPattern: 'hearts',
        taste: 'ポップ',
        minItems: 4
    },
    {
        id: 'winter-cafe',
        title: '冬のあったかカフェ',
        description: '冬アイテムを3つ以上使ったぬくもりコーデにしよう。',
        requiredCategories: ['outers'],
        requiredSeason: 'winter',
        requiredSeasonCount: 3,
        requiredBg: 'sand',
        taste: 'カフェ',
        minItems: 4
    },
    {
        id: 'rainy-day',
        title: '雨の日のおでかけ',
        description: 'ブルー系の背景と靴で雨の日も楽しく。',
        requiredCategories: ['shoes'],
        anyCategories: ['outers', 'hats'],
        requiredBg: 'blue',
        requiredPattern: 'dots',
        taste: 'クラシック',
        minItems: 3
    },
    {
        id: 'school-day',
        title: 'わくわく通学コーデ',
        description: 'トップスとボトムスを合わせて元気に出発！',
        requiredCategories: ['tops'],
        anyCategories: ['pants', 'skirts'],
        requiredSeason: 'spring',
        requiredSeasonCount: 1,
        requiredPattern: 'stripes',
        taste: 'カジュアル',
        minItems: 4
    },
    {
        id: 'pastel-sweets',
        title: 'パステルスイーツ',
        description: 'やさしい色のワンピースとバッグで甘くまとめよう。',
        requiredCategories: ['dresses'],
        anyCategories: ['bags', 'accessories'],
        anyBg: ['peach', 'lilac'],
        requiredPattern: 'hearts',
        taste: 'ガーリー',
        minItems: 3
    },
    {
        id: 'museum-date',
        title: '美術館デート',
        description: '落ち着いたアイテムを組み合わせて大人っぽく。',
        requiredCategories: ['outers', 'shoes'],
        requiredSeason: 'autumn',
        requiredSeasonCount: 2,
        requiredBg: 'lilac',
        taste: 'クラシック',
        minItems: 4
    },
    {
        id: 'night-sky',
        title: '星空のおさんぽ',
        description: '星柄とあたたかなアイテムで夜のおさんぽへ。',
        requiredCategories: ['outers'],
        anyCategories: ['hats', 'accessories'],
        requiredSeason: 'winter',
        requiredSeasonCount: 2,
        requiredBg: 'aurora',
        requiredPattern: 'stars',
        taste: 'シンプル',
        minItems: 4
    }
];

let challengeIndex = 0;

let activeCategory = 'tops';
let activeSeason = 'all';
let selectedItems = {};
let characterGender = null;
let backgroundColor = 'peach';
let backgroundPattern = 'none';
const STORAGE_KEY = 'atelier-cordinate-saves';
const CLEARED_CHALLENGES_KEY = 'atelier-cordinate-cleared';
const UNLOCKED_CONTENT_KEY = 'atelier-cordinate-unlocked';
const SERIAL_CODE = 'MAGIC2026';
const LEVELS = [
    { level: 1, title: '見習いスタイリスト', threshold: 0 },
    { level: 2, title: 'かけだしスタイリスト', threshold: 50 },
    { level: 3, title: '人気スタイリスト', threshold: 130 },
    { level: 4, title: 'トップスタイリスト', threshold: 240 },
    { level: 5, title: '伝説のマジカルスタイリスト', threshold: 380 }
];

const seasonTabs = document.getElementById('seasonTabs');
const categoryTabs = document.getElementById('categoryTabs');
const partsGrid = document.getElementById('partsGrid');
const clothingLayers = document.getElementById('clothingLayers');
const selectedList = document.getElementById('selectedList');
const selectedCount = document.getElementById('selectedCount');
const previewStatus = document.getElementById('previewStatus');
const resetButton = document.getElementById('resetButton');
const downloadButton = document.getElementById('downloadButton');
const randomButton = document.getElementById('randomButton');
const saveButton = document.getElementById('saveButton');
const saveName = document.getElementById('saveName');
const saveStatus = document.getElementById('saveStatus');
const savedList = document.getElementById('savedList');
const previewFrame = document.querySelector('.preview-frame');
const backgroundOptions = document.getElementById('backgroundOptions');
const patternOptions = document.getElementById('patternOptions');
const exportRatio = document.getElementById('exportRatio');
const exportPadding = document.getElementById('exportPadding');
const saveMemo = document.getElementById('saveMemo');
const saveTaste = document.getElementById('saveTaste');
const challengeTitle = document.getElementById('challengeTitle');
const challengeDescription = document.getElementById('challengeDescription');
const nextChallengeButton = document.getElementById('nextChallengeButton');
const judgeChallengeButton = document.getElementById('judgeChallengeButton');
const challengeResult = document.getElementById('challengeResult');
const challengeStamp = document.getElementById('challengeStamp');
const storyShareButton = document.getElementById('storyShareButton');
const shareModal = document.getElementById('shareModal');
const shareModalClose = document.getElementById('shareModalClose');
const shareModalDownload = document.getElementById('shareModalDownload');
const genderScreen = document.getElementById('genderScreen');
const appShell = document.getElementById('appShell');
const characterImage = document.getElementById('characterImage');
const challengeProgress = document.getElementById('challengeProgress');
const collectionCount = document.getElementById('collectionCount');
const serialForm = document.getElementById('serialForm');
const serialCode = document.getElementById('serialCode');
const serialStatus = document.getElementById('serialStatus');
const levelBox = document.getElementById('levelBox');
const levelTitle = document.getElementById('levelTitle');
const levelExp = document.getElementById('levelExp');
const levelMeterFill = document.getElementById('levelMeterFill');
const levelMessage = document.getElementById('levelMessage');

let collectionFilter = 'all';
let lastJudgement = null;
let lastRenderedLevel = null;

function getCategoryLabel(categoryKey) {
    return CATEGORIES.find((category) => category.key === categoryKey)?.label ?? categoryKey;
}

function renderSeasons() {
    seasonTabs.replaceChildren();

    SEASONS.forEach((season) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = `season-tab${activeSeason === season.key ? ' active' : ''}`;
        button.textContent = season.label;
        button.setAttribute('role', 'tab');
        button.setAttribute('aria-selected', activeSeason === season.key ? 'true' : 'false');
        button.addEventListener('click', () => {
            activeSeason = season.key;
            renderSeasons();
            renderParts();
        });
        seasonTabs.appendChild(button);
    });
}

function renderTabs() {
    categoryTabs.replaceChildren();

    CATEGORIES.forEach((category) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = `category-tab${activeCategory === category.key ? ' active' : ''}`;
        button.textContent = category.label;
        button.setAttribute('role', 'tab');
        button.setAttribute('aria-selected', activeCategory === category.key ? 'true' : 'false');
        button.addEventListener('click', () => {
            activeCategory = category.key;
            renderTabs();
            renderParts();
        });
        categoryTabs.appendChild(button);
    });
}

function renderParts() {
    partsGrid.replaceChildren();

    if (ALLOW_NONE.has(activeCategory)) {
        const noneCard = createPartCard(null, 'なし・外す');
        noneCard.classList.add('none-card');
        partsGrid.appendChild(noneCard);
    }

    const filteredParts = (WARDROBE_DATA[activeCategory] ?? []).filter((part) => {
        if (activeSeason === 'all') return true;
        return !part.seasons || part.seasons.includes(activeSeason);
    });

    filteredParts.forEach((part) => {
        partsGrid.appendChild(createPartCard(part));
    });
}

const partThumbnailCache = new Map();

function getPartThumbnail(imagePath) {
    if (partThumbnailCache.has(imagePath)) {
        return partThumbnailCache.get(imagePath);
    }

    const thumbnailPromise = new Promise((resolve) => {
        const sourceImage = new Image();
        sourceImage.onload = () => {
            try {
                const sourceCanvas = document.createElement('canvas');
                sourceCanvas.width = sourceImage.naturalWidth;
                sourceCanvas.height = sourceImage.naturalHeight;
                const sourceContext = sourceCanvas.getContext('2d', { willReadFrequently: true });
                sourceContext.drawImage(sourceImage, 0, 0);

                const pixels = sourceContext.getImageData(0, 0, sourceCanvas.width, sourceCanvas.height).data;
                let minX = sourceCanvas.width;
                let minY = sourceCanvas.height;
                let maxX = -1;
                let maxY = -1;

                for (let y = 0; y < sourceCanvas.height; y += 1) {
                    for (let x = 0; x < sourceCanvas.width; x += 1) {
                        if (pixels[(y * sourceCanvas.width + x) * 4 + 3] <= 8) continue;
                        minX = Math.min(minX, x);
                        minY = Math.min(minY, y);
                        maxX = Math.max(maxX, x);
                        maxY = Math.max(maxY, y);
                    }
                }

                if (maxX < minX || maxY < minY) {
                    resolve(imagePath);
                    return;
                }

                const thumbnailCanvas = document.createElement('canvas');
                thumbnailCanvas.width = 240;
                thumbnailCanvas.height = 150;
                const thumbnailContext = thumbnailCanvas.getContext('2d');
                const cropWidth = maxX - minX + 1;
                const cropHeight = maxY - minY + 1;
                const scale = Math.min(224 / cropWidth, 134 / cropHeight);
                const drawWidth = cropWidth * scale;
                const drawHeight = cropHeight * scale;

                thumbnailContext.drawImage(
                    sourceImage,
                    minX,
                    minY,
                    cropWidth,
                    cropHeight,
                    (thumbnailCanvas.width - drawWidth) / 2,
                    (thumbnailCanvas.height - drawHeight) / 2,
                    drawWidth,
                    drawHeight
                );
                resolve(thumbnailCanvas.toDataURL('image/png'));
            } catch {
                resolve(imagePath);
            }
        };
        sourceImage.onerror = () => resolve(imagePath);
        sourceImage.src = imagePath;
    });

    partThumbnailCache.set(imagePath, thumbnailPromise);
    return thumbnailPromise;
}

function getPartVariant(part, variantId) {
    return part.variants?.find((variant) => variant.id === variantId) ?? part.variants?.[0];
}

function getPartImage(part, variantId) {
    return getPartVariant(part, variantId)?.image || part.image;
}

function createPartCard(part, noneLabel) {
    const isNone = !part;
    if (isNone) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'part-card none-card';
        button.setAttribute('aria-label', noneLabel);
        if (selectedItems[activeCategory] === undefined) button.classList.add('active');

        const art = document.createElement('div');
        art.className = 'part-art no-image';
        art.textContent = '×';
        const name = document.createElement('span');
        name.className = 'part-name';
        name.textContent = noneLabel;
        button.append(art, name);
        button.addEventListener('click', () => selectPart(null));
        return button;
    }

    const card = document.createElement('div');
    card.className = 'part-card';
    const selectedEntry = selectedItems[activeCategory];
    const isSelected = selectedEntry?.part.id === part.id;
    if (isSelected) card.classList.add('active');

    const header = document.createElement('div');
    header.className = 'part-card-header';
    const rarity = document.createElement('span');
    rarity.className = 'part-rarity';
    rarity.textContent = '★'.repeat(part.rarity);
    rarity.setAttribute('aria-label', `レア度 ${part.rarity}`);
    const taste = document.createElement('span');
    taste.className = 'part-taste';
    taste.textContent = part.taste;
    header.append(rarity, taste);

    const variants = part.variants ?? [];
    const selectedVariantId = isSelected
        ? selectedEntry.variantId
        : variants[0]?.id;
    const selectedVariant = getPartVariant(part, selectedVariantId);
    const selectButton = document.createElement('button');
    selectButton.type = 'button';
    selectButton.className = 'part-select-button';
    selectButton.setAttribute('aria-label', part.name);
    selectButton.setAttribute('aria-pressed', isSelected ? 'true' : 'false');

    const art = document.createElement('div');
    art.className = 'part-art';

    const imagePath = getPartImage(part, selectedVariantId);
    if (imagePath) {
        const image = document.createElement('img');
        image.alt = '';
        art.appendChild(image);
        getPartThumbnail(imagePath).then((thumbnail) => {
            image.src = thumbnail;
        });
    } else {
        art.classList.add('no-image');
        art.textContent = '＋';
    }

    const name = document.createElement('span');
    name.className = 'part-name';
    name.textContent = part.name;

    selectButton.append(art, name);
    selectButton.addEventListener('click', () => selectPart(part, selectedVariant));
    card.append(header, selectButton);

    if (variants.length > 0) {
        const variantOptions = document.createElement('div');
        variantOptions.className = 'part-variants';
        variantOptions.setAttribute('role', 'group');
        variantOptions.setAttribute('aria-label', `${part.name}の色`);

        variants.forEach((variant) => {
            const option = document.createElement('button');
            option.type = 'button';
            option.className = 'part-variant';
            option.title = variant.name;
            option.setAttribute('aria-label', `${part.name} ${variant.name}`);
            option.setAttribute('aria-pressed', selectedVariantId === variant.id ? 'true' : 'false');
            if (variant.color) option.style.setProperty('--variant-color', variant.color);
            option.addEventListener('click', () => selectPart(part, variant));
            variantOptions.appendChild(option);
        });
        card.appendChild(variantOptions);
    }

    return card;
}

function selectPart(part, variant) {
    invalidateJudgement();
    if (part) {
        setSelectedPart(activeCategory, part, true, variant?.id);
    } else {
        delete selectedItems[activeCategory];
    }

    renderParts();
    renderPreview();
}

function setSelectedPart(categoryKey, part, visible = true, variantId) {
    const exclusiveCategories = EXCLUSIVE_CATEGORIES[categoryKey] ?? [];
    exclusiveCategories.forEach((exclusiveCategory) => delete selectedItems[exclusiveCategory]);
    const selectedVariant = part.variants?.find((variant) => variant.id === variantId) ?? part.variants?.[0];
    selectedItems[categoryKey] = { part, visible, variantId: selectedVariant?.id };
}

function renderPreview() {
    clothingLayers.replaceChildren();

    layerOrder.forEach((categoryKey) => {
        const entry = selectedItems[categoryKey];
        const imagePath = entry?.part ? getPartImage(entry.part, entry.variantId) : '';
        if (!imagePath || !entry.visible) return;

        const image = document.createElement('img');
        image.className = 'clothing-layer visible';
        image.src = imagePath;
        image.alt = '';
        image.dataset.category = categoryKey;
        clothingLayers.appendChild(image);
    });

    renderSelectedList();
}

function renderSelectedList() {
    selectedList.replaceChildren();
    const selectedEntries = CATEGORIES
        .map((category) => ({ category, entry: selectedItems[category.key] }))
        .filter(({ entry }) => Boolean(entry));

    selectedCount.textContent = `${selectedEntries.length} アイテム`;

    if (selectedEntries.length === 0) {
        const empty = document.createElement('span');
        empty.className = 'selected-empty';
        empty.textContent = 'アイテムが選択されていません';
        selectedList.appendChild(empty);
        previewStatus.textContent = 'コーデ未選択';
        return;
    }

    selectedEntries.forEach(({ category, entry }) => {
        const part = entry.part;
        const chip = document.createElement('div');
        chip.className = 'selected-chip';
        if (!entry.visible) chip.classList.add('hidden-item');

        const label = document.createElement('span');
        const variant = getPartVariant(part, entry.variantId);
        label.textContent = `${getCategoryLabel(category.key)}：${part.name}${variant ? `（${variant.name}）` : ''}`;

        const actions = document.createElement('div');
        actions.className = 'chip-actions';

        const toggle = document.createElement('button');
        toggle.type = 'button';
        toggle.textContent = entry.visible ? 'ON' : 'OFF';
        toggle.setAttribute('aria-label', `${part.name}の表示を切り替え`);
        toggle.addEventListener('click', () => {
            invalidateJudgement();
            entry.visible = !entry.visible;
            renderPreview();
            renderParts();
        });

        const up = document.createElement('button');
        up.type = 'button';
        up.textContent = '↑';
        up.setAttribute('aria-label', `${part.name}を前面へ`);
        up.addEventListener('click', () => moveLayer(category.key, 1));

        const down = document.createElement('button');
        down.type = 'button';
        down.textContent = '↓';
        down.setAttribute('aria-label', `${part.name}を背面へ`);
        down.addEventListener('click', () => moveLayer(category.key, -1));

        const remove = document.createElement('button');
        remove.type = 'button';
        remove.textContent = '×';
        remove.setAttribute('aria-label', `${part.name}を外す`);
        remove.addEventListener('click', () => {
            invalidateJudgement();
            delete selectedItems[category.key];
            renderPreview();
            renderParts();
        });

        actions.append(toggle, up, down, remove);
        chip.appendChild(label);
        chip.appendChild(actions);
        selectedList.appendChild(chip);
    });

    previewStatus.textContent = selectedEntries
        .map(({ entry }) => entry.part.name)
        .slice(0, 2)
        .join('・');
}

function moveLayer(categoryKey, direction) {
    const index = layerOrder.indexOf(categoryKey);
    const nextIndex = index + direction;
    if (index < 0 || nextIndex < 0 || nextIndex >= layerOrder.length) return;

    [layerOrder[index], layerOrder[nextIndex]] = [layerOrder[nextIndex], layerOrder[index]];
    renderPreview();
}

function loadImage(src) {
    return new Promise((resolve) => {
        if (!src) {
            resolve(null);
            return;
        }

        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = () => resolve(null);
        image.src = src;
    });
}

function cssColor(name) {
    const styles = getComputedStyle(document.documentElement);
    return styles.getPropertyValue(name).trim();
}

function isLimitedContentUnlocked() {
    return localStorage.getItem(UNLOCKED_CONTENT_KEY) === 'true';
}

function drawExportBackground(context, width, height) {
    const colorNames = {
        peach: '--background-peach',
        mint: '--background-mint',
        blue: '--background-blue',
        lilac: '--background-lilac',
        sand: '--background-sand',
        berry: '--background-berry',
        sky: '--background-sky',
        lemon: '--background-lemon',
        aurora: '--background-aurora'
    };

    context.fillStyle = cssColor(colorNames[backgroundColor] || '--background-peach');
    context.fillRect(0, 0, width, height);

    if (backgroundPattern === 'dots') {
        context.fillStyle = cssColor('--pattern-dot');
        const spacing = Math.round(Math.min(width, height) * 0.018);
        for (let y = spacing; y < height; y += spacing * 2) {
            for (let x = spacing; x < width; x += spacing * 2) {
                context.beginPath();
                context.arc(x, y, Math.max(2, spacing * 0.12), 0, Math.PI * 2);
                context.fill();
            }
        }
    } else if (backgroundPattern === 'check') {
        context.fillStyle = cssColor('--pattern-check');
        const size = Math.round(Math.min(width, height) * 0.05);
        for (let y = 0; y < height; y += size * 2) {
            for (let x = 0; x < width; x += size * 2) {
                context.fillRect(x, y, size, size);
                context.fillRect(x + size, y + size, size, size);
            }
        }
    } else if (backgroundPattern === 'stripes') {
        context.fillStyle = cssColor('--pattern-stripe');
        const size = Math.round(Math.min(width, height) * 0.04);
        context.save();
        context.translate(width / 2, height / 2);
        context.rotate(Math.PI / 4);
        context.translate(-width / 2, -height / 2);
        for (let x = -height; x < width + height; x += size * 2) {
            context.fillRect(x, -height, size, height * 3);
        }
        context.restore();
    } else if (backgroundPattern === 'hearts') {
        context.fillStyle = cssColor('--heart-pattern');
        const size = Math.round(Math.min(width, height) * 0.025);
        for (let y = size; y < height; y += size * 5) {
            for (let x = size; x < width; x += size * 5) {
                context.save();
                context.translate(x, y);
                context.beginPath();
                context.moveTo(0, size * 0.6);
                context.bezierCurveTo(-size, size * 0.1, -size, -size, 0, -size * 0.3);
                context.bezierCurveTo(size, -size, size, size * 0.1, 0, size * 0.6);
                context.fill();
                context.restore();
            }
        }
    } else if (backgroundPattern === 'stars') {
        context.fillStyle = cssColor('--star-pattern');
        const size = Math.round(Math.min(width, height) * 0.012);
        for (let y = size * 4; y < height; y += size * 12) {
            for (let x = size * 4; x < width; x += size * 12) {
                context.beginPath();
                for (let point = 0; point < 10; point++) {
                    const radius = point % 2 === 0 ? size * 4 : size * 1.8;
                    const angle = -Math.PI / 2 + point * Math.PI / 5;
                    const px = x + Math.cos(angle) * radius;
                    const py = y + Math.sin(angle) * radius;
                    if (point === 0) context.moveTo(px, py);
                    else context.lineTo(px, py);
                }
                context.closePath();
                context.fill();
            }
        }
    }
}

function renderAppearanceOptions() {
    const colors = [
        ['peach', 'ピーチ'],
        ['mint', 'ミント'],
        ['blue', 'ブルー'],
        ['lilac', 'ライラック'],
        ['sand', 'サンド'],
        ['berry', 'ベリー'],
        ['sky', 'スカイ'],
        ['lemon', 'レモン'],
        ['aurora', 'オーロラ']
    ];

    backgroundOptions.replaceChildren();
    colors.forEach(([key, label]) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = `option-button color-swatch background-${key}${backgroundColor === key ? ' active' : ''}`;
        button.title = label;
        const isLocked = key === 'aurora' && !isLimitedContentUnlocked();
        button.disabled = isLocked;
        button.setAttribute('aria-label', `${label}背景${isLocked ? '（合言葉で解放）' : ''}`);
        if (isLocked) button.textContent = '🔒';
        button.addEventListener('click', () => {
            invalidateJudgement();
            backgroundColor = key;
            previewFrame.className = `preview-frame${backgroundPattern === 'none' ? '' : ` pattern-${backgroundPattern}`}`;
            previewFrame.classList.add(`background-${key}`);
            previewFrame.style.backgroundColor = cssColor({
                peach: '--background-peach',
                mint: '--background-mint',
                blue: '--background-blue',
                lilac: '--background-lilac',
                sand: '--background-sand',
                berry: '--background-berry',
                sky: '--background-sky',
                lemon: '--background-lemon',
                aurora: '--background-aurora'
            }[key]);
            renderAppearanceOptions();
        });
        backgroundOptions.appendChild(button);
    });

    const patterns = [
        ['none', '無地'],
        ['dots', 'ドット'],
        ['check', 'チェック'],
        ['stripes', 'ストライプ'],
        ['hearts', 'ハート'],
        ['stars', 'スター']
    ];

    patternOptions.replaceChildren();
    patterns.forEach(([key, label]) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = `option-button${backgroundPattern === key ? ' active' : ''}`;
        button.textContent = label;
        button.addEventListener('click', () => {
            invalidateJudgement();
            backgroundPattern = key;
            previewFrame.classList.remove('pattern-dots', 'pattern-check', 'pattern-stripes', 'pattern-hearts', 'pattern-stars');
            if (key === 'dots') previewFrame.classList.add('pattern-dots');
            if (key === 'check') previewFrame.classList.add('pattern-check');
            if (key === 'stripes') previewFrame.classList.add('pattern-stripes');
            if (key === 'hearts') previewFrame.classList.add('pattern-hearts');
            if (key === 'stars') previewFrame.classList.add('pattern-stars');
            previewFrame.style.backgroundColor = cssColor({
                peach: '--background-peach',
                mint: '--background-mint',
                blue: '--background-blue',
                lilac: '--background-lilac',
                sand: '--background-sand',
                berry: '--background-berry',
                sky: '--background-sky',
                lemon: '--background-lemon',
                aurora: '--background-aurora'
            }[backgroundColor]);
            renderAppearanceOptions();
        });
        patternOptions.appendChild(button);
    });
}

function randomCoordinate() {
    invalidateJudgement();
    randomButton.classList.remove('is-spinning');
    void randomButton.offsetWidth;
    randomButton.classList.add('is-spinning');
    setTimeout(() => randomButton.classList.remove('is-spinning'), 500);
    selectedItems = {};
    CATEGORIES.forEach((category) => {
        if (activeSeason === 'all') {
            const parts = WARDROBE_DATA[category.key] ?? [];
            if (parts.length > 0) {
                const part = parts[Math.floor(Math.random() * parts.length)];
                setSelectedPart(category.key, part);
            }
        } else {
            const parts = (WARDROBE_DATA[category.key] ?? []).filter((part) =>
                !part.seasons || part.seasons.includes(activeSeason)
            );
            if (parts.length > 0) {
                const part = parts[Math.floor(Math.random() * parts.length)];
                setSelectedPart(category.key, part);
            }
        }
    });
    renderParts();
    renderPreview();
}

function renderChallenge() {
    const challenge = CHALLENGES[challengeIndex];
    challengeTitle.textContent = challenge.title;
    challengeDescription.textContent = challenge.description;
    challengeResult.textContent = '';
    challengeStamp.textContent = '';
    challengeStamp.classList.remove('achieved');
    renderChallengeProgress();
}

function getClearedChallengeIds() {
    try {
        const clearedIds = JSON.parse(localStorage.getItem(CLEARED_CHALLENGES_KEY) || '[]');
        return Array.isArray(clearedIds) ? clearedIds : [];
    } catch {
        return [];
    }
}

function renderChallengeProgress() {
    const knownChallengeIds = new Set(CHALLENGES.map((challenge) => challenge.id));
    const clearedCount = new Set(getClearedChallengeIds().filter((id) => knownChallengeIds.has(id))).size;
    challengeProgress.textContent = `(${clearedCount} / ${CHALLENGES.length} クリア)`;
}

function invalidateJudgement() {
    if (!lastJudgement) return;
    lastJudgement = null;
    challengeStamp.textContent = '';
    challengeStamp.classList.remove('achieved');
    challengeResult.textContent = 'コーデが変更されました。判定し直してね。';
}

function judgeChallenge() {
    const challenge = CHALLENGES[challengeIndex];
    const selectedEntries = Object.entries(selectedItems).filter(([, entry]) => Boolean(entry.part));
    const selectedCategories = new Set(selectedEntries.map(([category]) => category));
    const minItems = Math.max(0, challenge.minItems ?? 4);
    const itemPoints = minItems === 0 ? 25 : 25 * Math.min(selectedEntries.length / minItems, 1);
    const categoryConditions = [
        ...(challenge.requiredCategories || []).map((category) => ({
            passed: selectedCategories.has(category),
            hint: `${getCategoryLabel(category)}を選ぼう`
        }))
    ];
    if (challenge.anyCategories?.length) {
        categoryConditions.push({
            passed: challenge.anyCategories.some((category) => selectedCategories.has(category)),
            hint: `${challenge.anyCategories.map(getCategoryLabel).join('・')}のどれかを選ぼう`
        });
    }
    const categoryPoints = categoryConditions.length
        ? 25 * categoryConditions.filter((condition) => condition.passed).length / categoryConditions.length
        : 25;

    const conditionChecks = [];
    if (challenge.requiredSeason) {
        const seasonalCount = selectedEntries.filter(([, entry]) =>
            entry.part.seasons?.includes(challenge.requiredSeason)
        ).length;
        const requiredCount = challenge.requiredSeasonCount ?? 1;
        const seasonLabel = SEASONS.find((season) => season.key === challenge.requiredSeason)?.label || challenge.requiredSeason;
        conditionChecks.push({
            passed: seasonalCount >= requiredCount,
            hint: `${seasonLabel}アイテムを${requiredCount}つ以上選ぼう`
        });
    }
    if (challenge.requiredBg) {
        conditionChecks.push({ passed: backgroundColor === challenge.requiredBg, hint: '指定の背景カラーにしよう' });
    }
    if (challenge.anyBg?.length) {
        const allowedBackgrounds = Array.isArray(challenge.anyBg) ? challenge.anyBg : [challenge.anyBg];
        conditionChecks.push({ passed: allowedBackgrounds.includes(backgroundColor), hint: 'お題に合う背景カラーを選ぼう' });
    }
    if (challenge.requiredPattern) {
        conditionChecks.push({
            passed: backgroundPattern === challenge.requiredPattern,
            hint: 'お題に合う背景パターンを選ぼう'
        });
    }
    const conditionPoints = conditionChecks.length
        ? 30 * conditionChecks.filter((condition) => condition.passed).length / conditionChecks.length
        : 30;
    const hasTasteMatch = saveTaste.value === challenge.taste;
    const score = Math.round(
        itemPoints
        + (hasTasteMatch ? 20 : 0)
        + categoryPoints
        + conditionPoints
    );
    const rank = score >= 85 ? 'S' : score >= 60 ? 'A' : 'B';
    const stars = rank === 'S' ? '★★★' : rank === 'A' ? '★★' : '★';
    const hints = [];

    if (selectedEntries.length < minItems) hints.push(`あと${minItems - selectedEntries.length}アイテム選ぼう`);
    if (!hasTasteMatch) hints.push(`テイストを「${challenge.taste}」にしよう`);
    categoryConditions.forEach((condition) => {
        if (!condition.passed) hints.push(condition.hint);
    });
    conditionChecks.forEach((condition) => {
        if (!condition.passed) hints.push(condition.hint);
    });

    lastJudgement = { rank, stars, score, challengeTitle: challenge.title, challengeId: challenge.id };
    challengeStamp.classList.remove('achieved');
    void challengeStamp.offsetWidth;
    challengeStamp.classList.add('achieved');
    challengeStamp.textContent = `${rank} ${stars}`;
    challengeStamp.setAttribute('aria-label', `${rank}ランク ${score}点`);
    challengeResult.textContent = `${score}点！ ${rank === 'S' ? '最高のコーデ！' : rank === 'A' ? 'すてきなコーデ！' : 'もっと素敵にできそう！'} ヒント：${hints[0] || '別のお題にも挑戦してみよう'}`;

    if (score >= 60) {
        const clearedIds = new Set(getClearedChallengeIds());
        clearedIds.add(challenge.id);
        localStorage.setItem(CLEARED_CHALLENGES_KEY, JSON.stringify([...clearedIds]));
        renderChallengeProgress();
    }
}

function getSavedCoordinates() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch {
        return [];
    }
}

function getCoordinateSignature(coordinate) {
    const items = coordinate.items || {};
    const categories = Object.keys(items).sort();
    const categorySet = new Set(categories);
    const storedOrder = Array.isArray(coordinate.layerOrder) ? coordinate.layerOrder : layerOrder;
    const orderedCategories = [...new Set(storedOrder.filter((category) => categorySet.has(category)))];
    const missingCategories = categories.filter((category) => !orderedCategories.includes(category));
    const normalizedItems = categories.map((category) => {
        const entry = items[category] || {};
        const isLegacyShortsVariant = category === 'pants' && entry.partId === 'pants_03';
        const partId = isLegacyShortsVariant ? 'pants_02' : entry.partId ?? entry.part?.id ?? null;
        const variantId = isLegacyShortsVariant ? 'pants_02_lightblue' : entry.variantId ?? null;
        return [category, partId, variantId, entry.visible !== false];
    });

    return JSON.stringify({
        gender: coordinate.gender || 'girl',
        backgroundColor: coordinate.backgroundColor || 'peach',
        backgroundPattern: coordinate.backgroundPattern || 'none',
        items: normalizedItems,
        layerOrder: [...orderedCategories, ...missingCategories]
    });
}

function saveCoordinate() {
    const now = new Date();
    const saved = getSavedCoordinates();
    const dateName = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(saved.length + 1).padStart(2, '0')}`;
    const item = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name: saveName.value.trim() || dateName,
        memo: saveMemo.value.trim(),
        taste: saveTaste.value,
        gender: characterGender,
        rank: lastJudgement?.rank ?? null,
        stars: lastJudgement?.stars ?? null,
        score: lastJudgement?.score ?? null,
        challengeTitle: lastJudgement?.challengeTitle ?? null,
        createdAt: now.toISOString(),
        backgroundColor,
        backgroundPattern,
        layerOrder: [...layerOrder],
        items: Object.fromEntries(
            Object.entries(selectedItems).map(([categoryKey, entry]) => [
                categoryKey,
                { partId: entry.part.id, variantId: entry.variantId, visible: entry.visible }
            ])
        )
    };

    saveStatus.classList.remove('error');
    const signature = getCoordinateSignature(item);
    if (saved.some((savedItem) => getCoordinateSignature(savedItem) === signature)) {
        saveStatus.classList.add('error');
        saveStatus.textContent = '同じコーディネートはすでに保存されています。';
        return;
    }

    saved.unshift(item);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    saveName.value = '';
    saveMemo.value = '';
    saveStatus.textContent = 'コーデをコレクションに保存しました！';
    renderSavedCoordinates();
}

function findPart(categoryKey, partId) {
    return (WARDROBE_DATA[categoryKey] ?? []).find((part) => part.id === partId);
}

function loadCoordinate(saved) {
    if (saved.gender === 'boy' || saved.gender === 'girl') {
        setCharacterGender(saved.gender);
    }
    lastJudgement = saved.rank
        ? {
            rank: saved.rank,
            stars: saved.stars,
            score: saved.score,
            challengeTitle: saved.challengeTitle,
            challengeId: null
        }
        : null;
    selectedItems = {};
    Object.entries(saved.items || {}).forEach(([categoryKey, entry]) => {
        const isLegacyShortsVariant = categoryKey === 'pants' && entry.partId === 'pants_03';
        const part = findPart(categoryKey, isLegacyShortsVariant ? 'pants_02' : entry.partId);
        const variantId = isLegacyShortsVariant ? 'pants_02_lightblue' : entry.variantId;
        if (part) setSelectedPart(categoryKey, part, entry.visible !== false, variantId);
    });
    layerOrder = Array.isArray(saved.layerOrder)
        ? [...saved.layerOrder, ...layerOrder.filter((key) => !saved.layerOrder.includes(key))]
        : [...layerOrder];
    const innersIndex = layerOrder.indexOf('inners');
    const dressesIndex = layerOrder.indexOf('dresses');
    if (innersIndex > dressesIndex) {
        layerOrder.splice(innersIndex, 1);
        layerOrder.splice(dressesIndex, 0, 'inners');
    }
    backgroundColor = saved.backgroundColor === 'aurora' && !isLimitedContentUnlocked()
        ? 'peach'
        : saved.backgroundColor || 'peach';
    backgroundPattern = saved.backgroundPattern || 'none';
    previewFrame.className = 'preview-frame';
    if (backgroundPattern === 'dots') previewFrame.classList.add('pattern-dots');
    if (backgroundPattern === 'check') previewFrame.classList.add('pattern-check');
    if (backgroundPattern === 'stripes') previewFrame.classList.add('pattern-stripes');
    if (backgroundPattern === 'hearts') previewFrame.classList.add('pattern-hearts');
    if (backgroundPattern === 'stars') previewFrame.classList.add('pattern-stars');
    previewFrame.classList.add(`background-${backgroundColor}`);
    previewFrame.style.backgroundColor = cssColor({
        peach: '--background-peach',
        mint: '--background-mint',
        blue: '--background-blue',
        lilac: '--background-lilac',
        sand: '--background-sand',
        berry: '--background-berry',
        sky: '--background-sky',
        lemon: '--background-lemon',
        aurora: '--background-aurora'
    }[backgroundColor]);
    renderAppearanceOptions();
    renderParts();
    renderPreview();
}

function renderSavedCoordinates() {
    savedList.replaceChildren();
    const saved = getSavedCoordinates();
    collectionCount.textContent = `${saved.length} 枚`;
    renderLevelBox(saved);

    const filteredSaved = collectionFilter === 'all'
        ? saved
        : saved.filter((item) => item.rank === collectionFilter);

    if (filteredSaved.length === 0) {
        const empty = document.createElement('span');
        empty.className = 'selected-empty';
        empty.textContent = saved.length === 0
            ? '保存済みコーデはありません'
            : 'このランクのコーデはありません';
        savedList.appendChild(empty);
        return;
    }

    filteredSaved.forEach((item) => {
        const card = document.createElement('div');
        card.className = 'saved-card fashion-card';
        card.setAttribute('role', 'button');
        card.tabIndex = 0;
        card.addEventListener('click', (event) => {
            if (!event.target.closest('.saved-delete')) loadCoordinate(item);
        });
        card.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') loadCoordinate(item);
        });

        const itemCount = Object.keys(item.items || {}).length;
        const body = document.createElement('div');
        body.className = 'saved-card-body';

        const name = document.createElement('strong');
        name.className = 'saved-load';
        name.textContent = item.name;

        const meta = document.createElement('div');
        meta.className = 'saved-card-meta';
        const taste = document.createElement('span');
        taste.className = 'taste-badge';
        taste.textContent = item.taste || 'ガーリー';
        const parts = document.createElement('span');
        parts.className = 'parts-badge';
        parts.textContent = `収集 ${itemCount}パーツ`;
        meta.append(taste, parts);

        const memo = document.createElement('span');
        memo.className = 'saved-memo';
        memo.textContent = item.memo || 'ひとことメモなし';

        const result = document.createElement('div');
        result.className = 'saved-card-result';
        if (item.rank && item.stars) {
            const rank = document.createElement('span');
            rank.className = `rank-badge rank-${item.rank}`;
            rank.textContent = `${item.rank} ${item.stars}`;
            result.appendChild(rank);
        } else {
            const unranked = document.createElement('span');
            unranked.className = 'rank-badge rank-B';
            unranked.textContent = '未判定';
            result.appendChild(unranked);
        }
        const score = document.createElement('span');
        score.textContent = item.score === null || item.score === undefined ? '—点' : `${item.score}点`;
        result.appendChild(score);
        if (item.challengeTitle) {
            const challenge = document.createElement('span');
            challenge.className = 'saved-challenge';
            challenge.textContent = item.challengeTitle;
            result.appendChild(challenge);
        }
        body.append(name, meta, result, memo);

        const remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'saved-delete';
        remove.textContent = '×';
        remove.setAttribute('aria-label', `${item.name}を削除`);
        remove.addEventListener('click', () => {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(saved.filter((entry) => entry.id !== item.id)));
            renderSavedCoordinates();
        });

        card.append(body, remove);
        savedList.appendChild(card);
    });
}

function renderLevelBox(saved) {
    const experience = saved.reduce((total, item) => {
        if (item.rank === 'S') return total + 30;
        if (item.rank === 'A') return total + 15;
        if (item.rank === 'B') return total + 5;
        return total;
    }, 0);
    const currentLevelIndex = LEVELS.reduce((index, level, candidateIndex) =>
        experience >= level.threshold ? candidateIndex : index, 0);
    const currentLevel = LEVELS[currentLevelIndex];
    const nextLevel = LEVELS[currentLevelIndex + 1];
    const progress = nextLevel
        ? ((experience - currentLevel.threshold) / (nextLevel.threshold - currentLevel.threshold)) * 100
        : 100;
    const remaining = nextLevel ? Math.max(0, nextLevel.threshold - experience) : 0;

    levelTitle.textContent = `Lv.${currentLevel.level} ${currentLevel.title}`;
    levelExp.textContent = `${experience} EXP`;
    levelMeterFill.style.width = `${progress}%`;
    levelBox.querySelector('.level-meter').setAttribute('aria-valuenow', String(Math.round(progress)));
    levelBox.querySelector('.level-meter').setAttribute('aria-valuetext', `${Math.round(progress)}%`);

    if (lastRenderedLevel !== null && currentLevel.level > lastRenderedLevel) {
        levelBox.classList.remove('level-up');
        void levelBox.offsetWidth;
        levelBox.classList.add('level-up');
        levelMessage.textContent = `レベルアップ！ ${currentLevel.title}になったよ！`;
    } else {
        levelMessage.textContent = nextLevel
            ? `次のレベルまであと${remaining} EXP`
            : '最高レベル達成！';
    }
    lastRenderedLevel = currentLevel.level;
}

document.querySelectorAll('.collection-filter').forEach((button) => {
    button.addEventListener('click', () => {
        collectionFilter = button.dataset.rank;
        document.querySelectorAll('.collection-filter').forEach((filterButton) => {
            const isActive = filterButton === button;
            filterButton.classList.toggle('active', isActive);
            filterButton.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });
        renderSavedCoordinates();
    });
});

async function downloadPng() {
    const canvas = document.getElementById('exportCanvas');
    const context = canvas.getContext('2d');
    const ratio = exportRatio.value;
    const sizes = {
        square: [1080, 1080],
        portrait: [1080, 1350],
        story: [1080, 1920],
        standard: [1280, 720]
    };
    const [width, height] = sizes[ratio] || sizes.square;
    const paddingValues = { none: 0, narrow: 0.04, wide: 0.10 };
    const paddingRatio = paddingValues[exportPadding.value] ?? 0;

    canvas.width = width;
    canvas.height = height;
    context.clearRect(0, 0, width, height);
    drawExportBackground(context, width, height);

    const padding = Math.round(Math.min(width, height) * paddingRatio);
    const drawWidth = width - padding * 2;
    const drawHeight = height - padding * 2;

    const baseImage = await loadImage(characterImage.src);
    if (baseImage) context.drawImage(baseImage, padding, padding, drawWidth, drawHeight);

    for (const categoryKey of layerOrder) {
        const entry = selectedItems[categoryKey];
        const imagePath = entry?.part ? getPartImage(entry.part, entry.variantId) : '';
        if (!entry?.visible || !imagePath) continue;

        const image = await loadImage(imagePath);
        if (image) {
            context.drawImage(image, padding, padding, drawWidth, drawHeight);
        }
    }

    const link = document.createElement('a');
    link.download = 'atelier-cordinate.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
}

async function createStoryBlob() {
    const canvas = document.getElementById('exportCanvas');
    const context = canvas.getContext('2d');
    const width = 1080;
    const height = 1920;
    canvas.width = width;
    canvas.height = height;
    drawExportBackground(context, width, height);

    const paddingValues = { none: 80, narrow: 120, wide: 180 };
    const padding = paddingValues[exportPadding.value] ?? 120;
    const frameInset = padding;
    context.save();
    context.strokeStyle = cssColor('--pop-pink-soft');
    context.lineWidth = 24;
    context.fillStyle = cssColor('--card-cream');
    context.beginPath();
    context.roundRect(frameInset, frameInset + 180, width - frameInset * 2, height - frameInset * 2 - 360, 70);
    context.fill();
    context.stroke();
    context.restore();

    context.fillStyle = cssColor('--text-color');
    context.font = `600 72px ${cssColor('--font_en')}`;
    context.textAlign = 'center';
    context.fillText('MY MAGICAL CODE', width / 2, 170);

    const baseImage = await loadImage(characterImage.src);
    if (baseImage) {
        context.drawImage(
            baseImage,
            frameInset + 70,
            frameInset + 250,
            width - (frameInset + 70) * 2,
            height - frameInset * 2 - 560
        );
    }

    for (const categoryKey of layerOrder) {
        const entry = selectedItems[categoryKey];
        const imagePath = entry?.part ? getPartImage(entry.part, entry.variantId) : '';
        if (!entry?.visible || !imagePath) continue;
        const image = await loadImage(imagePath);
        if (image) {
            context.drawImage(image, frameInset + 70, frameInset + 250, width - (frameInset + 70) * 2, height - frameInset * 2 - 560);
        }
    }

    context.fillStyle = cssColor('--pop-pink');
    context.beginPath();
    context.roundRect(230, height - 310, width - 460, 130, 65);
    context.fill();
    context.fillStyle = cssColor('--white');
    context.font = `700 48px ${cssColor('--font_ja')}`;
    context.textAlign = 'center';
    context.fillText(saveName.value.trim() || CHALLENGES[challengeIndex].title, width / 2, height - 225);

    return new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
}

async function shareToStory() {
    const blob = await createStoryBlob();
    if (!blob) return;

    const file = new File([blob], 'magical-cordinate-story.png', { type: 'image/png' });
    if (navigator.share && (!navigator.canShare || navigator.canShare({ files: [file] }))) {
        try {
            await navigator.share({
                files: [file],
                title: 'Magical Cordinate',
                text: '今日のコーデをシェア！'
            });
            return;
        } catch (error) {
            if (error?.name === 'AbortError') return;
        }
    }

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = 'magical-cordinate-story.png';
    link.href = url;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    shareModal.hidden = false;
}

function setCharacterGender(gender) {
    characterGender = gender;
    characterImage.src = gender === 'boy' ? 'img/boy.png' : 'img/girl.png';
    characterImage.alt = gender === 'boy' ? '男の子のイラスト' : '女の子のイラスト';
}

document.querySelectorAll('.gender-option').forEach((button) => {
    button.addEventListener('click', () => {
        setCharacterGender(button.dataset.gender);
        genderScreen.hidden = true;
        appShell.hidden = false;
    });
});

resetButton.addEventListener('click', () => {
    invalidateJudgement();
    selectedItems = {};
    layerOrder = ['socks', 'shoes', 'pants', 'skirts', 'dresses', 'inners', 'tops', 'outers', 'accessories', 'bags', 'hats'];
    backgroundColor = 'peach';
    backgroundPattern = 'none';
    previewFrame.className = 'preview-frame';
    previewFrame.style.backgroundColor = '';
    renderAppearanceOptions();
    renderPreview();
    renderParts();
});

saveTaste.addEventListener('change', invalidateJudgement);
randomButton.addEventListener('click', randomCoordinate);
saveButton.addEventListener('click', saveCoordinate);
downloadButton.addEventListener('click', downloadPng);
nextChallengeButton.addEventListener('click', () => {
    challengeIndex = (challengeIndex + 1) % CHALLENGES.length;
    renderChallenge();
});
judgeChallengeButton.addEventListener('click', judgeChallenge);
storyShareButton.addEventListener('click', shareToStory);
shareModalClose.addEventListener('click', () => {
    shareModal.hidden = true;
});
shareModalDownload.addEventListener('click', shareToStory);
serialForm.addEventListener('submit', (event) => {
    event.preventDefault();
    serialStatus.classList.remove('error');
    if (serialCode.value.trim().toUpperCase() !== SERIAL_CODE) {
        serialStatus.classList.add('error');
        serialStatus.textContent = '合言葉が違うみたい。もう一度確認してね。';
        return;
    }

    localStorage.setItem(UNLOCKED_CONTENT_KEY, 'true');
    serialCode.value = '';
    serialStatus.textContent = '限定背景「オーロラ」を解放しました！';
    renderAppearanceOptions();
});

renderSeasons();
renderTabs();
renderParts();
renderPreview();
renderAppearanceOptions();
renderSavedCoordinates();
renderChallenge();
if (isLimitedContentUnlocked()) {
    serialStatus.textContent = '合言葉で限定背景を解放済みです。';
}