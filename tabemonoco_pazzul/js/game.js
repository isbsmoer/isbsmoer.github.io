/* tabemonoco パズルゲーム */

// === 調整しやすい主要定数 ===
const COLS = 8;
const ROWS = 14;
const INITIAL_DROP_MS = 800;
const MIN_DROP_MS = 120;

// === キャラクター定義（画像や名前を追加・変更しやすい） ===
const CHARACTERS = [
    { image: "./img/chara01.png", name: "キャラ1", color: "#ff9aa8" },
    { image: "./img/chara02.png", name: "キャラ2", color: "#ffd166" },
    { image: "./img/chara03.png", name: "キャラ3", color: "#7bdcb5" },
    { image: "./img/chara04.png", name: "キャラ4", color: "#82b1ff" },
    { image: "./img/chara05.png", name: "キャラ5", color: "#cba6ff" }
];

const TETROMINOES = {
    I: [[1,1,1,1]],
    O: [[1,1],[1,1]],
    T: [[0,1,0],[1,1,1]],
    S: [[0,1,1],[1,1,0]],
    Z: [[1,1,0],[0,1,1]],
    J: [[1,0,0],[1,1,1]],
    L: [[0,0,1],[1,1,1]]
};

const canvas = document.getElementById("game-canvas");
const ctx = canvas ? canvas.getContext("2d") : null;
const nextCanvas = document.getElementById("next-canvas");
const nextCtx = nextCanvas ? nextCanvas.getContext("2d") : null;

let board = [];
let current = null;
let nextPiece = null;
let score = 0;
let lines = 0;
let level = 1;
let state = "title";
let lastTime = 0;
let dropAccumulator = 0;
let cellSize = 0;
let particles = [];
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

function randomPiece() {
    const keys = Object.keys(TETROMINOES);
    const shapeName = keys[Math.floor(Math.random() * keys.length)];
    const charIndex = Math.floor(Math.random() * CHARACTERS.length);
    return {
        name: shapeName,
        matrix: TETROMINOES[shapeName].map(row => [...row]),
        charIndex,
        x: 0,
        y: 0
    };
}

function spawnPiece() {
    current = nextPiece || randomPiece();
    nextPiece = randomPiece();
    current.x = Math.floor((COLS - current.matrix[0].length) / 2);
    current.y = 0;
    drawNext();

    if (!isValid(current, 0, 0, current.matrix)) {
        endGame();
    }
}

function cloneMatrix(matrix) {
    return matrix.map(row => [...row]);
}

function rotateMatrix(matrix) {
    return matrix[0].map((_, column) => matrix.map(row => row[column]).reverse());
}

function isValid(piece, offsetX = 0, offsetY = 0, matrix = piece.matrix) {
    for (let y = 0; y < matrix.length; y++) {
        for (let x = 0; x < matrix[y].length; x++) {
            if (!matrix[y][x]) continue;
            const boardX = piece.x + x + offsetX;
            const boardY = piece.y + y + offsetY;
            if (boardX < 0 || boardX >= COLS || boardY >= ROWS) return false;
            if (boardY >= 0 && board[boardY][boardX]) return false;
        }
    }
    return true;
}

function move(dx, dy, soft = false) {
    if (state !== "playing" || !current) return false;
    if (isValid(current, dx, dy)) {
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
    const rotated = rotateMatrix(current.matrix);
    const kicks = [0, -1, 1, -2, 2];
    for (const kick of kicks) {
        if (isValid(current, kick, 0, rotated)) {
            current.x += kick;
            current.matrix = rotated;
            playTone("rotate");
            return;
        }
    }
}

function hardDrop() {
    if (state !== "playing" || !current) return;
    let distance = 0;
    while (isValid(current, 0, 1)) {
        current.y++;
        distance++;
    }
    score += distance * 2;
    updateHud();
    lockPiece(true);
}

function lockPiece(hard = false) {
    if (!current) return;
    let toppedOut = false;
    current.matrix.forEach((row, y) => {
        row.forEach((value, x) => {
            if (!value) return;
            const boardY = current.y + y;
            const boardX = current.x + x;
            if (boardY < 0) {
                toppedOut = true;
            } else {
                board[boardY][boardX] = current.charIndex;
            }
        });
    });

    playTone(hard ? "land" : "lock");
    if (toppedOut) {
        endGame();
        return;
    }

    clearLines();
    spawnPiece();
}

function clearLines() {
    const clearedRows = [];
    for (let y = ROWS - 1; y >= 0; y--) {
        if (board[y].every(cell => cell !== null)) {
            clearedRows.push(y);
            board.splice(y, 1);
            board.unshift(Array(COLS).fill(null));
            y++;
        }
    }

    const count = clearedRows.length;
    if (count === 0) return;

    const points = [0, 100, 300, 500, 800][count] || 800;
    score += points * level;
    lines += count;
    level = Math.floor(lines / 10) + 1;
    updateHud();
    playTone("clear");
    createParticles(clearedRows);
}

function createParticles(rows) {
    if (!ctx) return;
    rows.forEach(row => {
        for (let i = 0; i < 14; i++) {
            particles.push({
                x: (Math.random() * COLS) * cellSize,
                y: (row + 0.5) * cellSize,
                vx: (Math.random() - 0.5) * 3,
                vy: -Math.random() * 3 - 0.5,
                life: 40,
                size: 3 + Math.random() * 5,
                color: ["#ff8fa3", "#ffd166", "#7bdcb5", "#82b1ff", "#cba6ff"][i % 5]
            });
        }
    });
}

function updateParticles() {
    particles.forEach(particle => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vy += 0.12;
        particle.life--;
    });
    particles = particles.filter(particle => particle.life > 0);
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

function drawCell(px, py, charIndex) {
    if (!ctx || py < 0) return;
    const character = CHARACTERS[charIndex];
    const x = px * cellSize;
    const y = py * cellSize;
    const padding = Math.max(1.5, cellSize * 0.055);

    ctx.save();

    if (character && preloadedImages[charIndex] && preloadedImages[charIndex].naturalWidth > 0) {
        ctx.drawImage(preloadedImages[charIndex], x + padding, y + padding, cellSize - padding * 2, cellSize - padding * 2);
    } else {
        // 読み込み失敗時だけ、透過画像の代わりに番号付きフォールバックを表示
        ctx.fillStyle = character ? character.color : "#ff8fa3";
        ctx.beginPath();
        ctx.roundRect(x + 1, y + 1, cellSize - 2, cellSize - 2, cellSize * 0.16);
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
            if (cell !== null) drawCell(x, y, cell);
        });
    });

    if (current && state !== "title") {
        current.matrix.forEach((row, y) => {
            row.forEach((value, x) => {
                if (value) drawCell(current.x + x, current.y + y, current.charIndex);
            });
        });
    }

    particles.forEach(particle => {
        ctx.globalAlpha = Math.min(1, particle.life / 20);
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
    });

    ctx.restore();
}

function resizeCanvas() {
    if (!canvas) return;
    const parent = canvas.parentElement;
    const rect = parent.getBoundingClientRect();
    const style = getComputedStyle(parent);
    const horizontalBorder = parseFloat(style.borderLeftWidth) + parseFloat(style.borderRightWidth);
    const boardRatio = COLS / ROWS;

    // board-wrapの内側に収まる最大の盤面サイズを計算する
    const innerWidth = Math.max(1, rect.width - horizontalBorder);
    const innerHeight = Math.max(1, rect.height - (parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth)));
    let width = innerWidth;
    let height = width / boardRatio;

    // 縦幅が足りない場合は高さを基準に縮小する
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
    nextCanvas.width = 80 * dpr;
    nextCanvas.height = 80 * dpr;
    nextCanvas.style.width = "72px";
    nextCanvas.style.height = "72px";
    nextCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    nextCtx.clearRect(0, 0, 80, 80);

    const size = 16;
    const matrix = nextPiece.matrix;
    const offsetX = (80 - matrix[0].length * size) / 2;
    const offsetY = (80 - matrix.length * size) / 2;

    matrix.forEach((row, y) => row.forEach((value, x) => {
        if (!value) return;
        const character = CHARACTERS[nextPiece.charIndex];
        const image = preloadedImages[nextPiece.charIndex];
        if (image && image.naturalWidth > 0) {
            const imageSize = size * 0.8;
            const imageOffset = (size - imageSize) / 2;
            nextCtx.drawImage(
                image,
                offsetX + x * size + imageOffset,
                offsetY + y * size + imageOffset,
                imageSize,
                imageSize
            );
        } else {
            // 画像読み込み失敗時のみフォールバック表示
            nextCtx.fillStyle = character.color;
            nextCtx.beginPath();
            nextCtx.roundRect(offsetX + x * size + 1, offsetY + y * size + 1, size - 2, size - 2, 2);
            nextCtx.fill();
        }
    }));
}

function dropInterval() {
    return Math.max(MIN_DROP_MS, INITIAL_DROP_MS - (level - 1) * 55);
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
    if (scoreEl) scoreEl.textContent = score.toLocaleString("ja-JP");
    if (highEl) highEl.textContent = getHighScore().toLocaleString("ja-JP");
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
    resetBoard();
    score = 0;
    lines = 0;
    level = 1;
    particles = [];
    state = "playing";
    nextPiece = randomPiece();
    spawnPiece();
    dropAccumulator = 0;
    updateHud();
    hideOverlays();
    ensureAudio();
}

function endGame() {
    if (state === "gameover") return;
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
    if (finalLines) finalLines.textContent = String(lines);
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

function playTone(type) {
    if (muted) return;
    ensureAudio();
    if (!audioContext) return;

    const settings = {
        move: [180, 0.025, "sine", 0.018],
        rotate: [320, 0.06, "triangle", 0.025],
        lock: [110, 0.05, "triangle", 0.03],
        land: [145, 0.08, "sine", 0.035],
        clear: [620, 0.18, "sine", 0.05],
        gameover: [90, 0.35, "sawtooth", 0.035]
    };
    const setting = settings[type];
    if (!setting) return;

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = setting[2];
    oscillator.frequency.setValueAtTime(setting[0], audioContext.currentTime);
    if (type === "clear") oscillator.frequency.exponentialRampToValueAtTime(880, audioContext.currentTime + setting[1]);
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
    if (action === "left") move(-1, 0);
    if (action === "right") move(1, 0);
    if (action === "down") move(0, 1, true);
    if (action === "rotate") rotatePiece();
    if (action === "hard") hardDrop();
}

document.querySelectorAll(".control-btn").forEach(button => {
    button.addEventListener("pointerdown", event => {
        event.preventEvent?.();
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

    canvas.addEventListener("pointerup", event => {
        if (!swipeStart) return;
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
    if (["ArrowLeft", "ArrowRight", "ArrowDown", "ArrowUp", " ", "Space"].includes(event.key)) {
        event.preventDefault();
    }
    if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") move(-1, 0);
    if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") move(1, 0);
    if (event.key === "ArrowDown" || event.key.toLowerCase() === "s") move(0, 1, true);
    if (["ArrowUp", "w", "W", "x", "X", "z", "Z"].includes(event.key)) rotatePiece();
    if (event.key === " " || event.code === "Space") hardDrop();
    if (event.key.toLowerCase() === "p" || event.key === "Escape") togglePause();
});

// === ボタン／画面初期化 ===
document.getElementById("start-btn")?.addEventListener("click", startGame);
document.getElementById("restart-btn")?.addEventListener("click", startGame);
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
const titleHighScore = document.getElementById("title-high-score");
if (titleHighScore) titleHighScore.textContent = getHighScore().toLocaleString("ja-JP");
updateHud();
resizeCanvas();
window.addEventListener("resize", resizeCanvas);
window.addEventListener("orientationchange", () => setTimeout(resizeCanvas, 120));
requestAnimationFrame(gameLoop);
