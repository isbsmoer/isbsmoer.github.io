/* tabemonoco パズル（ぷよぷよ風：8列×12段・4個消去＆連鎖） */

// ぷよぷよ風の段階的な落下速度（ミリ秒）
// レベル1をゆっくり始め、レベルが上がるほど短い間隔で落下する
const DROP_SPEED_MS_BY_LEVEL = [900, 800, 700, 600, 500, 420, 340, 270, 210, 160, 120];

// === 調整しやすい主要定数 ===
const COLS = 8;
const ROWS = 12;
const MIN_DROP_MS = DROP_SPEED_MS_BY_LEVEL[DROP_SPEED_MS_BY_LEVEL.length - 1];
const CHAIN_STEP_MS = 320; // 消去→落下のテンポ

// === キャラクター定義（画像や名前を追加・変更しやすい） ===
const CHARACTERS = [
    { image: "./img/chara01.svg", name: "キャラ1", color: "#FBBEBE" },
    { image: "./img/chara02.svg", name: "キャラ2", color: "#D26061" },
    { image: "./img/chara03.svg", name: "キャラ3", color: "#ECCF81" },
    { image: "./img/chara04.svg", name: "キャラ4", color: "#9AD67C" },
    { image: "./img/chara05.svg", name: "キャラ5", color: "#9256AC" }
];

// 子ぷよの相対位置（0:上, 1:右, 2:下, 3:左）
const DIR_OFFSETS = [
    { dx: 0, dy: -1 },
    { dx: 1, dy: 0 },
    { dx: 0, dy: 1 },
    { dx: -1, dy: 0 }
];

const canvas = document.getElementById("game-canvas");
const ctx = canvas ? canvas.getContext("2d") : null;
const nextCanvas = document.getElementById("next-canvas");
const nextCtx = nextCanvas ? nextCanvas.getContext("2d") : null;

let board = [];
let current = null;
let nextPiece = null;
let score = 0;
let clearedTotal = 0;
let level = 1;
let state = "title"; // title | playing | resolving | paused | gameover
let lastTime = 0;
let dropAccumulator = 0;
let cellSize = 0;
let particles = [];
let ringEffects = [];
let chainText = null; // { text, life, maxLife, age }
let muted = false;
let audioContext = null;

const preloadedImages = CHARACTERS.map(character => {
    const image = new Image();
    image.onload = () => {
        character.loaded = true;
        draw();
        drawNext();
    };
    image.onerror = () => { character.loaded = false; };
    image.src = character.image;
    return image;
});

function resetBoard() {
    board = Array.from({ length: ROWS }, () => Array(COLS).fill(null));
}

function randomCharIndex() {
    return Math.floor(Math.random() * CHARACTERS.length);
}

function randomPiece() {
    return {
        x: Math.floor(COLS / 2) - 1,
        y: 1,
        dir: 0, // 初期は上に子ぷよ
        axisChar: randomCharIndex(),
        subChar: randomCharIndex()
    };
}

function getCells(piece, offsetX = 0, offsetY = 0, dir = piece.dir) {
    const off = DIR_OFFSETS[dir];
    return [
        { x: piece.x + offsetX, y: piece.y + offsetY, charIndex: piece.axisChar },
        { x: piece.x + offsetX + off.dx, y: piece.y + offsetY + off.dy, charIndex: piece.subChar }
    ];
}

function isValidCells(cells) {
    for (const c of cells) {
        if (c.x < 0 || c.x >= COLS || c.y >= ROWS) return false;
        if (c.y >= 0 && board[c.y][c.x] !== null) return false;
    }
    return true;
}

function spawnPiece() {
    current = nextPiece || randomPiece();
    nextPiece = randomPiece();
    current.x = Math.floor(COLS / 2) - 1;
    current.y = 1;
    current.dir = 0;
    drawNext();

    if (!isValidCells(getCells(current))) {
        endGame();
    }
}

function move(dx, dy, soft = false) {
    if (state !== "playing" || !current) return false;
    if (isValidCells(getCells(current, dx, dy))) {
        current.x += dx;
        current.y += dy;
        if (dy > 0 && soft) {
            score += 1;
            updateHud();
        }
        playTone("move");
        return true;
    }
    if (dy > 0) lockPiece();
    return false;
}

function rotatePiece() {
    if (state !== "playing" || !current) return;
    const nextDir = (current.dir + 1) % 4;
    const kicks = [
        { dx: 0, dy: 0 },
        { dx: -1, dy: 0 },
        { dx: 1, dy: 0 },
        { dx: 0, dy: -1 }
    ];
    for (const k of kicks) {
        if (isValidCells(getCells(current, k.dx, k.dy, nextDir))) {
            current.x += k.dx;
            current.y += k.dy;
            current.dir = nextDir;
            playTone("rotate");
            return;
        }
    }
}

function hardDrop() {
    if (state !== "playing" || !current) return;
    let distance = 0;
    while (isValidCells(getCells(current, 0, 1))) {
        current.y++;
        distance++;
    }
    score += distance * 2;
    updateHud();
    lockPiece(true);
}

function lockPiece(hard = false) {
    if (!current) return;
    const cells = getCells(current);
    let toppedOut = false;

    for (const c of cells) {
        if (c.y < 0) {
            toppedOut = true;
        } else {
            board[c.y][c.x] = c.charIndex;
        }
    }

    current = null;
    dropAccumulator = 0;
    playTone(hard ? "land" : "lock");

    if (toppedOut) {
        endGame();
        return;
    }

    applyGravity();
    resolveChains(1);
}

function applyGravity() {
    let moved = false;
    for (let x = 0; x < COLS; x++) {
        let writeY = ROWS - 1;
        for (let y = ROWS - 1; y >= 0; y--) {
            if (board[y][x] !== null) {
                if (y !== writeY) {
                    board[writeY][x] = board[y][x];
                    board[y][x] = null;
                    moved = true;
                }
                writeY--;
            }
        }
    }
    return moved;
}

function findConnectedGroups() {
    const visited = Array.from({ length: ROWS }, () => Array(COLS).fill(false));
    const groups = [];
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];

    for (let y = 0; y < ROWS; y++) {
        for (let x = 0; x < COLS; x++) {
            const target = board[y][x];
            if (target === null || visited[y][x]) continue;

            const queue = [{ x, y }];
            const group = [];
            visited[y][x] = true;

            while (queue.length > 0) {
                const pos = queue.shift();
                group.push(pos);
                for (const [dx, dy] of dirs) {
                    const nx = pos.x + dx;
                    const ny = pos.y + dy;
                    if (nx >= 0 && nx < COLS && ny >= 0 && ny < ROWS && !visited[ny][nx] && board[ny][nx] === target) {
                        visited[ny][nx] = true;
                        queue.push({ x: nx, y: ny });
                    }
                }
            }

            if (group.length >= 4) {
                groups.push({ charIndex: target, cells: group });
            }
        }
    }
    return groups;
}

function resolveChains(chainCount) {
    const groups = findConnectedGroups();
    if (groups.length === 0) {
        if (state === "resolving") state = "playing";
        spawnPiece();
        return;
    }

    state = "resolving";
    let erasedCount = 0;

    groups.forEach(group => {
        group.cells.forEach(pos => {
            createCellParticles(pos.x, pos.y, group.charIndex, chainCount);
            board[pos.y][pos.x] = null;
            erasedCount++;
        });
    });

    const chainBonus = Math.pow(2, chainCount - 1);
    score += erasedCount * 10 * chainBonus * level;
    clearedTotal += erasedCount;
    level = Math.floor(clearedTotal / 30) + 1;
    updateHud();

    if (chainCount >= 2) {
        chainText = { text: `${chainCount} れんさ！`, life: 48, maxLife: 48, age: 0 };
    } else {
        chainText = { text: "きえた！", life: 28, maxLife: 28, age: 0 };
    }

    playTone("clear", chainCount);

    setTimeout(() => {
        if (state !== "resolving") return;
        applyGravity();
        setTimeout(() => {
            if (state !== "resolving") return;
            resolveChains(chainCount + 1);
        }, CHAIN_STEP_MS * 0.6);
    }, CHAIN_STEP_MS);
}

function createCellParticles(px, py, charIndex, chainCount) {
    if (!ctx) return;
    const color = CHARACTERS[charIndex]?.color || "#ff8fa3";
    const chainLevel = Math.min(chainCount - 1, 5);
    const particleCount = 6 + chainLevel;
    const spread = 1 + chainLevel * 0.08;
    const x = (px + 0.5) * cellSize;
    const y = (py + 0.5) * cellSize;

    for (let i = 0; i < particleCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (1.4 + Math.random() * 1.8) * spread;
        particles.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 22 + Math.random() * 8,
            size: 1.8 + Math.random() * 2.7,
            color
        });
    }

    ringEffects.push({
        x,
        y,
        startRadius: cellSize * 0.12,
        maxRadius: cellSize * (0.48 + chainLevel * 0.07),
        life: 18,
        maxLife: 18,
        color
    });
}

function updateParticles() {
    particles.forEach(particle => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vx *= 0.96;
        particle.vy *= 0.96;
        particle.life--;
    });
    particles = particles.filter(particle => particle.life > 0);

    ringEffects.forEach(ring => {
        ring.life--;
    });
    ringEffects = ringEffects.filter(ring => ring.life > 0);

    if (chainText) {
        chainText.life--;
        chainText.age++;
        if (chainText.life <= 0) chainText = null;
    }
}

function getGhostCells() {
    if (!current) return [];
    let offsetY = 0;
    while (isValidCells(getCells(current, 0, offsetY + 1))) {
        offsetY++;
    }
    const baseCells = getCells(current, 0, offsetY);
    return baseCells.map(c => {
        let gy = c.y;
        while (gy + 1 < ROWS && (board[gy + 1][c.x] === null)) {
            const conflict = baseCells.some(other => other !== c && other.x === c.x && other.y === gy + 1);
            if (conflict) break;
            gy++;
        }
        return { x: c.x, y: gy, charIndex: c.charIndex };
    });
}

function drawGrid() {
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#fff3e0";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    ctx.strokeStyle = "rgba(140, 109, 83, 0.14)";
    ctx.lineWidth = Math.max(1, cellSize * 0.025);
    for (let x = 0; x <= COLS; x++) {
        ctx.beginPath();
        ctx.moveTo(x * cellSize, 0);
        ctx.lineTo(x * cellSize, ROWS * cellSize);
        ctx.stroke();
    }
    for (let y = 0; y <= ROWS; y++) {
        ctx.beginPath();
        ctx.moveTo(0, y * cellSize);
        ctx.lineTo(COLS * cellSize, y * cellSize);
        ctx.stroke();
    }
    ctx.restore();
}

function drawGhostCell(px, py, charIndex) {
    if (!ctx || py < 0) return;
    const character = CHARACTERS[charIndex];
    const x = px * cellSize;
    const y = py * cellSize;
    const padding = Math.max(2, cellSize * 0.1);

    ctx.save();
    ctx.globalAlpha = 0.25;
    ctx.fillStyle = character ? character.color : "#ff8fa3";
    ctx.beginPath();
    ctx.arc(x + cellSize / 2, y + cellSize / 2, (cellSize - padding * 2) / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
}

function drawCell(px, py, charIndex, isActivePair = false) {
    if (!ctx || py < 0) return;
    const character = CHARACTERS[charIndex];
    const x = px * cellSize;
    const y = py * cellSize;
    const padding = Math.max(1.5, cellSize * 0.05);

    ctx.save();
    if (isActivePair) {
        ctx.fillStyle = "rgba(255, 255, 255, 0.45)";
        ctx.beginPath();
        ctx.roundRect(x + 1.5, y + 1.5, cellSize - 3, cellSize - 3, Math.max(6, cellSize * 0.2));
        ctx.fill();
    }
    if (character && preloadedImages[charIndex] && preloadedImages[charIndex].naturalWidth > 0) {
        ctx.drawImage(preloadedImages[charIndex], x + padding, y + padding, cellSize - padding * 2, cellSize - padding * 2);
    } else {
        ctx.fillStyle = character ? character.color : "#ff8fa3";
        ctx.beginPath();
        ctx.arc(x + cellSize / 2, y + cellSize / 2, (cellSize - padding * 2) / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.font = `900 ${Math.max(10, cellSize * 0.38)}px 'Zen Maru Gothic', sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(String(charIndex + 1), x + cellSize / 2, y + cellSize / 2);
    }
    ctx.restore();
}

function draw() {
    if (!ctx || !canvas) return;

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, COLS * cellSize, ROWS * cellSize);
    ctx.clip();

    drawGrid();

    board.forEach((row, y) => {
        row.forEach((cell, x) => {
            if (cell !== null) drawCell(x, y, cell, false);
        });
    });

    if (current && state !== "title") {
        const ghostCells = getGhostCells();
        ghostCells.forEach(c => drawGhostCell(c.x, c.y, c.charIndex));

        const activeCells = getCells(current);
        activeCells.forEach(c => drawCell(c.x, c.y, c.charIndex, true));
    }

    ringEffects.forEach(ring => {
        const progress = 1 - ring.life / ring.maxLife;
        ctx.save();
        ctx.globalAlpha = (1 - progress) * 0.75;
        ctx.strokeStyle = ring.color;
        ctx.lineWidth = Math.max(1.5, cellSize * 0.055) * (1 - progress * 0.5);
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.startRadius + (ring.maxRadius - ring.startRadius) * progress, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
    });

    particles.forEach(particle => {
        ctx.globalAlpha = Math.min(1, particle.life / 20);
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
    });

    if (chainText) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, chainText.age / 5, chainText.life / (chainText.maxLife * 0.3));
        const scaleProgress = Math.min(1, chainText.age / 10);
        const scale = 1.25 - 0.25 * scaleProgress;
        const centerX = (COLS * cellSize) / 2;
        const centerY = (ROWS * cellSize) / 2;
        ctx.translate(centerX, centerY);
        ctx.scale(scale, scale);
        ctx.font = `900 ${Math.max(18, cellSize * 0.6)}px 'Zen Maru Gothic', sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.lineWidth = 5;
        ctx.strokeStyle = "#ffffff";
        ctx.strokeText(chainText.text, 0, 0);
        ctx.fillStyle = "#ff5c7c";
        ctx.fillText(chainText.text, 0, 0);
        ctx.restore();
    }

    ctx.restore();
}

function resizeCanvas() {
    if (!canvas) return;
    const parent = canvas.parentElement;
    const rect = parent.getBoundingClientRect();
    const style = getComputedStyle(parent);
    const horizontalBorder = parseFloat(style.borderLeftWidth) + parseFloat(style.borderRightWidth);
    const boardRatio = COLS / ROWS;

    const innerWidth = Math.max(1, rect.width - horizontalBorder);
    const innerHeight = Math.max(1, rect.height - (parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth)));
    let width = innerWidth;
    let height = width / boardRatio;

    if (height > innerHeight) {
        height = innerHeight;
        width = height * boardRatio;
    }

    const dpr = Math.max(1, window.devicePixelRatio || 1);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cellSize = width / COLS;
    draw();
}

function drawNext() {
    if (!nextCtx || !nextPiece || !nextCanvas) return;
    const dpr = Math.max(1, window.devicePixelRatio || 1);
    nextCanvas.width = 72 * dpr;
    nextCanvas.height = 72 * dpr;
    nextCanvas.style.width = "72px";
    nextCanvas.style.height = "72px";
    nextCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    nextCtx.clearRect(0, 0, 72, 72);

    const size = 24;
    const offsetX = (72 - size) / 2;
    const topY = 14;
    const bottomY = topY + size + 2;

    const drawItem = (charIndex, yPos) => {
        const character = CHARACTERS[charIndex];
        const image = preloadedImages[charIndex];
        if (image && image.naturalWidth > 0) {
            nextCtx.drawImage(image, offsetX, yPos, size, size);
        } else {
            nextCtx.fillStyle = character.color;
            nextCtx.beginPath();
            nextCtx.arc(offsetX + size / 2, yPos + size / 2, size / 2 - 2, 0, Math.PI * 2);
            nextCtx.fill();
        }
    };

    drawItem(nextPiece.subChar, topY);
    drawItem(nextPiece.axisChar, bottomY);
}

function dropInterval() {
    const index = Math.min(level - 1, DROP_SPEED_MS_BY_LEVEL.length - 1);
    return DROP_SPEED_MS_BY_LEVEL[index];
}

function gameLoop(time = 0) {
    const delta = Math.min(50, time - lastTime);
    lastTime = time;

    if (state === "playing") {
        dropAccumulator += delta;
        if (dropAccumulator >= dropInterval()) {
            move(0, 1);
            dropAccumulator = 0;
        }
    }

    updateParticles();
    draw();
    requestAnimationFrame(gameLoop);
}

function updateHud() {
    const scoreEl = document.getElementById("score");
    const highEl = document.getElementById("high-score");
    const titleHighEl = document.getElementById("title-high-score");
    if (scoreEl) scoreEl.textContent = score.toLocaleString("ja-JP");
    if (highEl) highEl.textContent = getHighScore().toLocaleString("ja-JP");
    if (titleHighEl) titleHighEl.textContent = getHighScore().toLocaleString("ja-JP");
}

function getHighScore() {
    return Number(localStorage.getItem("tabemonocoHighScore") || 0);
}

function getHistory() {
    try {
        return JSON.parse(localStorage.getItem("tabemonocoScoreHistory") || "[]");
    } catch {
        return [];
    }
}

function saveScore() {
    const previousHigh = getHighScore();
    const history = getHistory();
    history.push(score);
    history.sort((a, b) => b - a);
    const topScores = history.slice(0, 5);
    localStorage.setItem("tabemonocoScoreHistory", JSON.stringify(topScores));

    const newRecord = score > previousHigh;
    const best = Math.max(previousHigh, score);
    localStorage.setItem("tabemonocoHighScore", String(best));
    return { newRecord, best, topScores };
}

function startGame() {
    stopHold();
    swipeStart = null;
    resetBoard();
    score = 0;
    clearedTotal = 0;
    level = 1;
    particles = [];
    ringEffects = [];
    chainText = null;
    state = "playing";
    nextPiece = randomPiece();
    spawnPiece();
    dropAccumulator = 0;
    updateHud();
    hideOverlays();
    ensureAudio();
}

function showTitle() {
    stopHold();
    swipeStart = null;
    resetBoard();
    current = null;
    nextPiece = null;
    particles = [];
    ringEffects = [];
    chainText = null;
    state = "title";
    hideOverlays();
    document.getElementById("title-overlay")?.classList.add("active");
    updateHud();
    draw();
}

function endGame() {
    if (state === "gameover") return;
    stopHold();
    swipeStart = null;
    state = "gameover";
    playTone("gameover");

    const result = saveScore();
    const finalScore = document.getElementById("final-score");
    const finalBest = document.getElementById("final-best");
    const finalLines = document.getElementById("final-lines");
    const finalLevel = document.getElementById("final-level");
    const badge = document.getElementById("new-record-badge");
    const list = document.getElementById("top-scores-list");

    if (finalScore) finalScore.textContent = score.toLocaleString("ja-JP");
    if (finalBest) finalBest.textContent = result.best.toLocaleString("ja-JP");
    if (finalLines) finalLines.textContent = String(clearedTotal);
    if (finalLevel) finalLevel.textContent = String(level);
    if (badge) badge.classList.toggle("show", result.newRecord);
    if (list) {
        list.innerHTML = "";
        result.topScores.slice(0, 3).forEach(value => {
            const item = document.createElement("li");
            item.textContent = value.toLocaleString("ja-JP");
            list.appendChild(item);
        });
    }

    const gameover = document.getElementById("gameover-overlay");
    if (gameover) gameover.classList.add("active");
    updateHud();
}

function hideOverlays() {
    document.querySelectorAll(".overlay").forEach(overlay => overlay.classList.remove("active"));
}

function togglePause() {
    if (state === "playing") {
        stopHold();
        swipeStart = null;
        state = "paused";
        document.getElementById("pause-overlay")?.classList.add("active");
    } else if (state === "paused") {
        state = "playing";
        document.getElementById("pause-overlay")?.classList.remove("active");
    }
}

// === Web Audio API 効果音 ===
function ensureAudio() {
    if (!audioContext) {
        const AudioCtor = window.AudioContext || window.webkitAudioContext;
        if (AudioCtor) audioContext = new AudioCtor();
    }
    if (audioContext?.state === "suspended") audioContext.resume();
}

function playTone(type, chainCount = 1) {
    if (muted) return;
    ensureAudio();
    if (!audioContext) return;

    const settings = {
        move: [180, 0.025, "sine", 0.018],
        rotate: [320, 0.06, "triangle", 0.025],
        lock: [110, 0.05, "triangle", 0.03],
        land: [145, 0.08, "sine", 0.035],
        clear: [520 + (chainCount - 1) * 110, 0.18, "sine", 0.05],
        gameover: [90, 0.35, "sawtooth", 0.035]
    };
    const setting = settings[type];
    if (!setting) return;

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = setting[2];
    oscillator.frequency.setValueAtTime(setting[0], audioContext.currentTime);
    if (type === "clear") {
        oscillator.frequency.exponentialRampToValueAtTime(setting[0] * 1.4, audioContext.currentTime + setting[1]);
    }
    gain.gain.setValueAtTime(setting[3], audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + setting[1]);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + setting[1]);
}

// === タッチ／スワイプ操作 ===
let holdTimer = null;
let holdInterval = null;

function stopHold() {
    clearTimeout(holdTimer);
    clearInterval(holdInterval);
    holdTimer = null;
    holdInterval = null;
    document.querySelectorAll(".control-btn.pressed").forEach(button => button.classList.remove("pressed"));
}

function performAction(action) {
    if (state !== "playing") return;
    if (action === "left") move(-1, 0);
    if (action === "right") move(1, 0);
    if (action === "down") move(0, 1, true);
    if (action === "rotate") rotatePiece();
    if (action === "hard") hardDrop();
}

document.querySelectorAll(".control-btn").forEach(button => {
    button.addEventListener("pointerdown", event => {
        event.preventDefault();
        button.setPointerCapture?.(event.pointerId);
        button.classList.add("pressed");
        const action = button.dataset.action;
        performAction(action);

        if (["left", "right", "down"].includes(action)) {
            holdTimer = setTimeout(() => {
                holdInterval = setInterval(() => performAction(action), action === "down" ? 55 : 90);
            }, 220);
        }
    });
    button.addEventListener("pointerup", stopHold);
    button.addEventListener("pointercancel", stopHold);
    button.addEventListener("pointerleave", event => {
        if (event.buttons === 0) stopHold();
    });
});

let swipeStart = null;
if (canvas) {
    canvas.addEventListener("pointerdown", event => {
        event.preventDefault();
        swipeStart = { x: event.clientX, y: event.clientY, time: Date.now() };
    });

    canvas.addEventListener("pointercancel", () => {
        swipeStart = null;
    });

    canvas.addEventListener("pointerup", event => {
        if (!swipeStart || state !== "playing") {
            swipeStart = null;
            return;
        }
        const dx = event.clientX - swipeStart.x;
        const dy = event.clientY - swipeStart.y;
        const elapsed = Date.now() - swipeStart.time;

        if (Math.max(Math.abs(dx), Math.abs(dy)) < 18 && elapsed < 350) {
            rotatePiece();
        } else if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 25) {
            move(dx > 0 ? 1 : -1, 0);
        } else if (dy > 35) {
            hardDrop();
        }
        swipeStart = null;
    });
}

// === キーボード操作 ===
document.addEventListener("keydown", event => {
    if (event.key.toLowerCase() === "p" || event.key === "Escape") {
        togglePause();
        return;
    }
    if (state !== "playing") return;

    if (["ArrowLeft", "ArrowRight", "ArrowDown", "ArrowUp", " ", "Space"].includes(event.key)) {
        event.preventDefault();
    }
    if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") move(-1, 0);
    if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") move(1, 0);
    if (event.key === "ArrowDown" || event.key.toLowerCase() === "s") move(0, 1, true);
    if (["ArrowUp", "w", "W", "x", "X", "z", "Z"].includes(event.key)) rotatePiece();
    if (event.key === " " || event.code === "Space") hardDrop();
});

// === ボタン／画面初期化 ===
document.getElementById("start-btn")?.addEventListener("click", startGame);
document.getElementById("restart-btn")?.addEventListener("click", startGame);
document.getElementById("title-btn")?.addEventListener("click", showTitle);
document.getElementById("resume-btn")?.addEventListener("click", togglePause);
document.getElementById("pause-btn")?.addEventListener("click", togglePause);

document.getElementById("sound-btn")?.addEventListener("click", event => {
    muted = !muted;
    event.currentTarget.textContent = muted ? "🔇" : "🔊";
    event.currentTarget.setAttribute("aria-label", muted ? "サウンドをオン" : "サウンドをミュート");
    if (!muted) {
        ensureAudio();
        playTone("rotate");
    }
});

function setupTitleCharacters() {
    const container = document.getElementById("title-chars");
    if (!container) return;
    CHARACTERS.forEach((character, index) => {
        const image = document.createElement("img");
        image.className = "title-char";
        image.src = character.image;
        image.alt = character.name;
        image.onerror = () => {
            const fallback = document.createElement("span");
            fallback.className = "title-char";
            fallback.style.display = "inline-grid";
            fallback.style.placeItems = "center";
            fallback.style.borderRadius = "50%";
            fallback.style.background = character.color;
            fallback.textContent = String(index + 1);
            image.replaceWith(fallback);
        };
        container.appendChild(image);
    });
}

resetBoard();
setupTitleCharacters();
updateHud();
resizeCanvas();
window.addEventListener("resize", resizeCanvas);
window.addEventListener("orientationchange", () => setTimeout(resizeCanvas, 120));
requestAnimationFrame(gameLoop);