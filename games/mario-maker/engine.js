/**
 * =========================================================================
 * MINI MARIO MAKER 12x8 ENGINE & LOSSLESS PNG LEVEL CODEC
 * =========================================================================
 * - Lưới 12x8 (96 ô), 9 loại khối: Trống, Gạch, Xuất phát, Cờ đích, Xu, Gai, Dung nham, Lò xo, Quái.
 * - Vật lý mượt 60fps (Coyote time + giẫm đầu quái + bật lò xo + hồi sinh 0.25s).
 * - Mã hóa & Giải mã 96 ô trực tiếp vào dải mã màu 8px ở đáy ảnh PNG preview
 *   -> tương thích 100% với ArtGallery / TeamHub.gs mà không cần sửa backend!
 * - Đồng bộ đồng hồ đếm ngược chung dựa trên config.updatedAt của server.
 * =========================================================================
 */
(function (window) {
    'use strict';

    const COLS = 12;
    const ROWS = 8;
    const CELL = 32; // Preview 384 x 256 + 8px mã vạch đáy = 384 x 264 (~10-16KB PNG)
    const BAR_HEIGHT = 8;

    const PROJECT_KEY = 'GAME_MARIO_MAKER_12X8';

    // Thời lượng mặc định từng pha (giây) để đồng bộ đồng hồ chung giữa GV và 15 máy HS
    const PHASE_DURATIONS_SEC = {
        drawing: 15 * 60,
        voting: 8 * 60
    };

    const TILES = [
        { id: 0, code: '.', name: 'Xóa ô',      icon: '⬜', desc: 'Xóa khối về trống',               rgb: [20, 20, 20] },
        { id: 1, code: '#', name: 'Gạch đất',   icon: '🧱', desc: 'Tường / nền đứng lên được',       rgb: [240, 240, 240] },
        { id: 2, code: 'P', name: 'Xuất phát',  icon: '🧑', desc: 'Chỗ nhân vật bắt đầu (1 ô)',      rgb: [240, 30, 30] },
        { id: 3, code: 'F', name: 'Cờ Đích',    icon: '🚩', desc: 'Chạm cờ là thắng màn (1 ô)',      rgb: [30, 220, 50] },
        { id: 4, code: 'C', name: 'Đồng xu',    icon: '🪙', desc: 'Nhảy lên ăn xu cho vui mắt',      rgb: [250, 220, 20] },
        { id: 5, code: '^', name: 'Gai bẫy',    icon: '🔺', desc: 'Chạm vào sẽ hồi sinh lại',        rgb: [30, 110, 250] },
        { id: 6, code: '~', name: 'Dung nham',  icon: '🌊', desc: 'Hố dung nham nóng bỏng',          rgb: [240, 120, 20] },
        { id: 7, code: 'S', name: 'Lò xo',      icon: '🟢', desc: 'Đạp lên bật nhảy siêu cao!',      rgb: [20, 220, 220] },
        { id: 8, code: 'E', name: 'Quái tuần',  icon: '👾', desc: 'Đi qua lại — nhảy giẫm lên đầu!', rgb: [210, 40, 230] }
    ];

    const CODE_TO_ID = {};
    TILES.forEach(t => { CODE_TO_ID[t.code] = t.id; });

    /* ================= 3 MÀN MẪU GỢI Ý CÓ SẴN ================= */
    const TEMPLATES = [
        {
            name: 'Mẫu 1: Vượt hố dung nham',
            rows: [
                '............',
                '............',
                '.........C..',
                '.....C..###F',
                '....###.....',
                '.P..C.......',
                '####~~~#####' ,
                '############'
            ]
        },
        {
            name: 'Mẫu 2: Bật lò xo săn xu',
            rows: [
                '....C.C.....',
                '...#####...F',
                '..........##',
                '.......C....',
                '.....###....',
                '.P.S.....E..',
                '####^^^#####',
                '############'
            ]
        },
        {
            name: 'Mẫu 3: Tháp quái vật',
            rows: [
                '..........F.',
                '........####',
                '..C.C.E.....',
                '.######.....',
                '.......C..S.',
                '.P..^..#####',
                '############',
                '############'
            ]
        }
    ];

    function createEmptyGrid() {
        const g = Array.from({ length: ROWS }, () => Array(COLS).fill(0));
        for (let c = 0; c < COLS; c++) g[ROWS - 1][c] = 1;
        g[ROWS - 2][1] = 2; // P
        g[ROWS - 2][COLS - 2] = 3; // F
        return g;
    }

    function gridFromTemplate(idx) {
        const tpl = TEMPLATES[idx] || TEMPLATES[0];
        const g = Array.from({ length: ROWS }, () => Array(COLS).fill(0));
        for (let r = 0; r < ROWS; r++) {
            const line = tpl.rows[r] || '';
            for (let c = 0; c < COLS; c++) {
                const ch = line.charAt(c) || '.';
                g[r][c] = CODE_TO_ID[ch] !== undefined ? CODE_TO_ID[ch] : 0;
            }
        }
        return g;
    }

    function cloneGrid(grid) {
        return grid.map(row => row.slice());
    }

    function countTiles(grid) {
        let starts = 0;
        let flags = 0;
        let coins = 0;
        let blocks = 0;
        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                const v = grid[r][c];
                if (v === 2) starts++;
                else if (v === 3) flags++;
                else if (v === 4) coins++;
                else if (v !== 0) blocks++;
            }
        }
        return { starts, flags, coins, blocks };
    }

    /* ================= VẼ BẢN ĐỒ SẮC NÉT LÊN CANVAS ================= */
    function drawTile(ctx, id, x, y, size, tick = 0) {
        if (id === 0) return;

        if (id === 1) {
            // Gạch đất cỏ
            ctx.fillStyle = '#b45309';
            ctx.fillRect(x, y, size, size);
            ctx.fillStyle = '#d97706';
            ctx.fillRect(x + 2, y + 2, size - 4, size - 6);
            ctx.fillStyle = '#22c55e';
            ctx.fillRect(x, y, size, Math.max(5, Math.round(size * 0.22)));
            ctx.strokeStyle = '#78350f';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(x + 0.75, y + 0.75, size - 1.5, size - 1.5);
            return;
        }

        if (id === 2) {
            // Cột xuất phát
            ctx.fillStyle = 'rgba(59, 130, 246, 0.22)';
            ctx.fillRect(x + 2, y + 2, size - 4, size - 4);
            drawPlayerSprite(ctx, x + size * 0.14, y + size * 0.12, size * 0.72, size * 0.84, 1);
            return;
        }

        if (id === 3) {
            // Cờ đích
            const poleX = x + size * 0.28;
            ctx.fillStyle = '#475569';
            ctx.fillRect(poleX, y + size * 0.1, Math.max(3, size * 0.1), size * 0.86);
            ctx.fillStyle = '#facc15';
            ctx.beginPath();
            ctx.arc(poleX + size * 0.05, y + size * 0.12, size * 0.09, 0, Math.PI * 2);
            ctx.fill();
            const wave = Math.sin(tick * 0.12) * 2;
            ctx.fillStyle = '#ef4444';
            ctx.beginPath();
            ctx.moveTo(poleX + size * 0.08, y + size * 0.14);
            ctx.lineTo(x + size * 0.88, y + size * 0.28 + wave);
            ctx.lineTo(poleX + size * 0.08, y + size * 0.48);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(poleX + size * 0.28, y + size * 0.3, size * 0.07, 0, Math.PI * 2);
            ctx.fill();
            return;
        }

        if (id === 4) {
            // Đồng xu vàng
            const bob = Math.sin(tick * 0.14 + x) * 2;
            ctx.fillStyle = '#f59e0b';
            ctx.beginPath();
            ctx.arc(x + size / 2, y + size / 2 + bob, size * 0.3, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#fde047';
            ctx.beginPath();
            ctx.arc(x + size / 2, y + size / 2 + bob, size * 0.22, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#b45309';
            ctx.fillRect(x + size * 0.46, y + size * 0.34 + bob, size * 0.08, size * 0.32);
            return;
        }

        if (id === 5) {
            // Gai bẫy (2 mũi gai nhọn)
            ctx.fillStyle = '#e11d48';
            for (let i = 0; i < 2; i++) {
                const bx = x + i * (size / 2);
                ctx.beginPath();
                ctx.moveTo(bx + 2, y + size - 1);
                ctx.lineTo(bx + size / 4, y + size * 0.22);
                ctx.lineTo(bx + size / 2 - 2, y + size - 1);
                ctx.closePath();
                ctx.fill();
                ctx.strokeStyle = '#881337';
                ctx.lineWidth = 1.5;
                ctx.stroke();
            }
            return;
        }

        if (id === 6) {
            // Dung nham
            ctx.fillStyle = '#ea580c';
            ctx.fillRect(x, y + size * 0.18, size, size * 0.82);
            ctx.fillStyle = '#fb923c';
            for (let i = 0; i < 3; i++) {
                const wx = x + (i + 0.5) * (size / 3);
                const wy = y + size * 0.22 + Math.sin(tick * 0.15 + i * 2) * 2;
                ctx.beginPath();
                ctx.arc(wx, wy, size * 0.18, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.fillStyle = '#fde047';
            ctx.fillRect(x + size * 0.15, y + size * 0.45, size * 0.25, size * 0.12);
            ctx.fillRect(x + size * 0.6, y + size * 0.62, size * 0.24, size * 0.1);
            return;
        }

        if (id === 7) {
            // Lò xo nhảy cao
            ctx.strokeStyle = '#475569';
            ctx.lineWidth = Math.max(2, size * 0.09);
            ctx.beginPath();
            ctx.moveTo(x + size * 0.25, y + size * 0.92);
            ctx.lineTo(x + size * 0.75, y + size * 0.74);
            ctx.lineTo(x + size * 0.25, y + size * 0.56);
            ctx.lineTo(x + size * 0.75, y + size * 0.4);
            ctx.stroke();
            ctx.fillStyle = '#10b981';
            ctx.fillRect(x + size * 0.1, y + size * 0.24, size * 0.8, size * 0.22);
            ctx.strokeStyle = '#065f46';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(x + size * 0.1, y + size * 0.24, size * 0.8, size * 0.22);
            return;
        }

        if (id === 8) {
            // Quái đi tuần
            drawEnemySprite(ctx, x + size * 0.12, y + size * 0.2, size * 0.76, size * 0.76, tick);
        }
    }

    function drawPlayerSprite(ctx, x, y, w, h, facing = 1) {
        // Nón đỏ + thân xanh kiểu hiệp sĩ/thợ sửa ống nước vui mắt
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(x + w * 0.12, y, w * 0.76, h * 0.25);
        ctx.fillStyle = '#fde68a';
        ctx.fillRect(x + w * 0.16, y + h * 0.22, w * 0.68, h * 0.3);
        ctx.fillStyle = '#1e293b';
        const eyeX = facing >= 0 ? x + w * 0.58 : x + w * 0.28;
        ctx.fillRect(eyeX, y + h * 0.3, Math.max(2.5, w * 0.13), Math.max(3, h * 0.12));
        ctx.fillStyle = '#2563eb';
        ctx.fillRect(x + w * 0.14, y + h * 0.52, w * 0.72, h * 0.32);
        ctx.fillStyle = '#78350f';
        ctx.fillRect(x + w * 0.12, y + h * 0.84, w * 0.3, h * 0.16);
        ctx.fillRect(x + w * 0.58, y + h * 0.84, w * 0.3, h * 0.16);
    }

    function drawEnemySprite(ctx, x, y, w, h, tick = 0) {
        const wobble = Math.sin(tick * 0.25) * 1.5;
        ctx.fillStyle = '#9333ea';
        ctx.beginPath();
        ctx.arc(x + w / 2, y + h * 0.52, w * 0.48, Math.PI, 0);
        ctx.lineTo(x + w, y + h * 0.88);
        ctx.lineTo(x, y + h * 0.88);
        ctx.closePath();
        ctx.fill();
        // Mắt trắng + tròng đen
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(x + w * 0.2, y + h * 0.36, w * 0.22, h * 0.22);
        ctx.fillRect(x + w * 0.58, y + h * 0.36, w * 0.22, h * 0.22);
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(x + w * 0.27, y + h * 0.42, w * 0.1, h * 0.12);
        ctx.fillRect(x + w * 0.63, y + h * 0.42, w * 0.1, h * 0.12);
        // Chân
        ctx.fillStyle = '#4c1d95';
        ctx.fillRect(x + w * 0.12 + wobble, y + h * 0.86, w * 0.28, h * 0.14);
        ctx.fillRect(x + w * 0.6 - wobble, y + h * 0.86, w * 0.28, h * 0.14);
    }

    function drawSkyBackdrop(ctx, width, height) {
        const grad = ctx.createLinearGradient(0, 0, 0, height);
        grad.addColorStop(0, '#bae6fd');
        grad.addColorStop(1, '#e0f2fe');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);

        // Mây trắng trang trí nhẹ
        ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
        [[0.16, 0.16, 1], [0.55, 0.12, 1.2], [0.84, 0.2, 0.9]].forEach(([rx, ry, sc]) => {
            const cx = width * rx;
            const cy = height * ry;
            ctx.beginPath();
            ctx.arc(cx, cy, 14 * sc, 0, Math.PI * 2);
            ctx.arc(cx + 15 * sc, cy - 4 * sc, 16 * sc, 0, Math.PI * 2);
            ctx.arc(cx + 30 * sc, cy, 13 * sc, 0, Math.PI * 2);
            ctx.fill();
        });
    }

    function drawEditorGrid(ctx, grid, cellSize, hoverCell = null, showLines = true) {
        const w = COLS * cellSize;
        const h = ROWS * cellSize;
        drawSkyBackdrop(ctx, w, h);

        if (showLines) {
            ctx.strokeStyle = 'rgba(15, 23, 42, 0.11)';
            ctx.lineWidth = 1;
            for (let c = 0; c <= COLS; c++) {
                ctx.beginPath();
                ctx.moveTo(c * cellSize, 0);
                ctx.lineTo(c * cellSize, h);
                ctx.stroke();
            }
            for (let r = 0; r <= ROWS; r++) {
                ctx.beginPath();
                ctx.moveTo(0, r * cellSize);
                ctx.lineTo(w, r * cellSize);
                ctx.stroke();
            }
        }

        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                drawTile(ctx, grid[r][c], c * cellSize, r * cellSize, cellSize, 0);
            }
        }

        if (hoverCell && hoverCell.r >= 0 && hoverCell.r < ROWS && hoverCell.c >= 0 && hoverCell.c < COLS) {
            ctx.strokeStyle = '#f59e0b';
            ctx.lineWidth = 3;
            ctx.strokeRect(hoverCell.c * cellSize + 1.5, hoverCell.r * cellSize + 1.5, cellSize - 3, cellSize - 3);
        }
    }

    /* ================= MÃ HÓA & GIẢI MÃ MÀN CHƠI TRONG PNG ================= */
    function encodeLevelPreviewPng(grid) {
        const w = COLS * CELL; // 384
        const h = ROWS * CELL + BAR_HEIGHT; // 264
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');

        drawEditorGrid(ctx, grid, CELL, null, false);

        // Vẽ dải mã 96 ô ở đáy ảnh (mỗi ô 4px x 8px -> lossless 100%)
        const blockW = w / (COLS * ROWS); // 384 / 96 = 4
        let idx = 0;
        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                const tile = TILES[grid[r][c]] || TILES[0];
                ctx.fillStyle = `rgb(${tile.rgb[0]},${tile.rgb[1]},${tile.rgb[2]})`;
                ctx.fillRect(idx * blockW, ROWS * CELL, blockW, BAR_HEIGHT);
                idx++;
            }
        }

        const dataUrl = canvas.toDataURL('image/png');
        return {
            width: w,
            height: h,
            pngDataUrl: dataUrl,
            previewDataUrl: dataUrl,
            coverage: 65,
            colorCount: 16,
            suspectPhoto: false
        };
    }

    function closestTileId(r, g, b) {
        let bestId = 0;
        let bestDist = Infinity;
        for (let i = 0; i < TILES.length; i++) {
            const rgb = TILES[i].rgb;
            const d = (r - rgb[0]) * (r - rgb[0]) + (g - rgb[1]) * (g - rgb[1]) + (b - rgb[2]) * (b - rgb[2]);
            if (d < bestDist) {
                bestDist = d;
                bestId = TILES[i].id;
            }
        }
        return bestId;
    }

    function decodeLevelFromDataUrl(dataUrl) {
        return new Promise((resolve, reject) => {
            if (!dataUrl) { reject(new Error('Không có ảnh màn chơi.')); return; }
            const img = new Image();
            img.onload = () => {
                try {
                    const w = img.naturalWidth || (COLS * CELL);
                    const h = img.naturalHeight || (ROWS * CELL + BAR_HEIGHT);
                    const c = document.createElement('canvas');
                    c.width = w;
                    c.height = h;
                    const ctx = c.getContext('2d', { willReadFrequently: true });
                    ctx.drawImage(img, 0, 0);

                    const sampleY = h - Math.max(2, Math.round(BAR_HEIGHT / 2));
                    const blockW = w / (COLS * ROWS);
                    const grid = Array.from({ length: ROWS }, () => Array(COLS).fill(0));
                    let idx = 0;
                    for (let r = 0; r < ROWS; r++) {
                        for (let col = 0; col < COLS; col++) {
                            const sx = Math.min(w - 1, Math.floor((idx + 0.5) * blockW));
                            const px = ctx.getImageData(sx, sampleY, 1, 1).data;
                            grid[r][col] = closestTileId(px[0], px[1], px[2]);
                            idx++;
                        }
                    }
                    resolve(grid);
                } catch (err) {
                    reject(err);
                }
            };
            img.onerror = () => reject(new Error('Không tải được ảnh màn chơi.'));
            img.src = dataUrl;
        });
    }

    /* ================= ÂM THANH GAME OFFLINE (WEB AUDIO API) ================= */
    let _actx = null;
    function tone(freq, dur = 0.09, type = 'sine', vol = 0.11, delay = 0) {
        if (window.isMuted) return;
        try {
            if (!_actx) {
                const Ctx = window.AudioContext || window.webkitAudioContext;
                if (Ctx) _actx = new Ctx();
            }
            if (!_actx) return;
            if (_actx.state === 'suspended') _actx.resume().catch(() => {});
            const t = _actx.currentTime + delay;
            const osc = _actx.createOscillator();
            const g = _actx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(freq, t);
            g.gain.setValueAtTime(vol, t);
            g.gain.exponentialRampToValueAtTime(0.001, t + dur);
            osc.connect(g);
            g.connect(_actx.destination);
            osc.start(t);
            osc.stop(t + dur + 0.02);
        } catch (_) {}
    }

    const GameSfx = {
        jump() { tone(360, 0.07, 'triangle', 0.11, 0); tone(560, 0.09, 'triangle', 0.1, 0.05); },
        spring() { tone(320, 0.08, 'sine', 0.13, 0); tone(620, 0.11, 'sine', 0.13, 0.05); tone(920, 0.14, 'sine', 0.12, 0.1); },
        coin() { tone(987.77, 0.07, 'sine', 0.12, 0); tone(1318.5, 0.14, 'sine', 0.12, 0.06); },
        stomp() { tone(280, 0.07, 'square', 0.12, 0); tone(520, 0.09, 'triangle', 0.11, 0.05); },
        hurt() { tone(220, 0.11, 'sawtooth', 0.11, 0); tone(140, 0.16, 'sawtooth', 0.11, 0.09); },
        win() { [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.18, 'triangle', 0.14, i * 0.08)); }
    };

    /* ================= BỘ CHẠY GAME THẬT (PLAYABLE RUNNER) ================= */
    function createPlaySession(canvas, rawGrid, opts = {}) {
        const ctx = canvas.getContext('2d');
        const grid = cloneGrid(rawGrid);
        const cellSize = canvas.width / COLS;

        let startX = cellSize;
        let startY = (ROWS - 2) * cellSize;
        let totalCoins = 0;
        const initialEnemies = [];

        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                if (grid[r][c] === 2) {
                    startX = c * cellSize + cellSize * 0.16;
                    startY = r * cellSize + cellSize * 0.08;
                } else if (grid[r][c] === 4) {
                    totalCoins++;
                } else if (grid[r][c] === 8) {
                    initialEnemies.push({ r, c });
                }
            }
        }

        const keys = { left: false, right: false, jump: false };
        let player = null;
        let coinsCollected = new Set();
        let enemies = [];
        let deaths = 0;
        let won = false;
        let running = true;
        let rafId = 0;
        let tick = 0;
        let respawnPause = 0;

        function resetRun() {
            player = {
                x: startX,
                y: startY,
                w: cellSize * 0.66,
                h: cellSize * 0.82,
                vx: 0,
                vy: 0,
                facing: 1,
                onGround: false,
                coyote: 0
            };
            coinsCollected = new Set();
            enemies = initialEnemies.map((e, i) => ({
                id: i,
                x: e.c * cellSize + cellSize * 0.12,
                y: e.r * cellSize + cellSize * 0.22,
                w: cellSize * 0.76,
                h: cellSize * 0.76,
                vx: cellSize * 0.042 * (i % 2 === 0 ? 1 : -1),
                alive: true
            }));
            respawnPause = 0;
            if (typeof opts.onHud === 'function') {
                opts.onHud({ coins: 0, totalCoins, deaths, won });
            }
        }

        function isSolidTile(r, c) {
            if (c < 0 || c >= COLS) return true;
            if (r < 0) return false;
            if (r >= ROWS) return false;
            return grid[r][c] === 1;
        }

        function killPlayer() {
            if (respawnPause > 0 || won) return;
            deaths++;
            GameSfx.hurt();
            respawnPause = 14; // ~0.23s hồi sinh cực nhanh
            if (typeof opts.onHud === 'function') {
                opts.onHud({ coins: coinsCollected.size, totalCoins, deaths, won });
            }
        }

        function stepPhysics() {
            tick++;
            if (won) return;
            if (respawnPause > 0) {
                respawnPause--;
                if (respawnPause === 0) resetRun();
                return;
            }

            const moveSpeed = cellSize * 0.125;
            const gravity = cellSize * 0.0155;
            const jumpVel = -cellSize * 0.305;
            const springVel = -cellSize * 0.455;

            if (keys.left && !keys.right) {
                player.vx = -moveSpeed;
                player.facing = -1;
            } else if (keys.right && !keys.left) {
                player.vx = moveSpeed;
                player.facing = 1;
            } else {
                player.vx *= 0.65;
                if (Math.abs(player.vx) < 0.2) player.vx = 0;
            }

            if (player.onGround) player.coyote = 6;
            else if (player.coyote > 0) player.coyote--;

            if (keys.jump && player.coyote > 0) {
                player.vy = jumpVel;
                player.onGround = false;
                player.coyote = 0;
                GameSfx.jump();
            }

            player.vy = Math.min(cellSize * 0.42, player.vy + gravity);

            // Di chuyển ngang X
            player.x += player.vx;
            const topR = Math.floor((player.y + 2) / cellSize);
            const botR = Math.floor((player.y + player.h - 2) / cellSize);
            if (player.vx > 0) {
                const rightC = Math.floor((player.x + player.w) / cellSize);
                for (let r = topR; r <= botR; r++) {
                    if (isSolidTile(r, rightC)) {
                        player.x = rightC * cellSize - player.w - 0.01;
                        player.vx = 0;
                        break;
                    }
                }
            } else if (player.vx < 0) {
                const leftC = Math.floor(player.x / cellSize);
                for (let r = topR; r <= botR; r++) {
                    if (isSolidTile(r, leftC)) {
                        player.x = (leftC + 1) * cellSize + 0.01;
                        player.vx = 0;
                        break;
                    }
                }
            }

            // Di chuyển dọc Y
            player.y += player.vy;
            player.onGround = false;
            const leftC = Math.floor((player.x + 3) / cellSize);
            const rightC = Math.floor((player.x + player.w - 3) / cellSize);
            if (player.vy > 0) {
                const footR = Math.floor((player.y + player.h) / cellSize);
                for (let c = leftC; c <= rightC; c++) {
                    if (isSolidTile(footR, c)) {
                        player.y = footR * cellSize - player.h - 0.01;
                        player.vy = 0;
                        player.onGround = true;
                        break;
                    }
                }
            } else if (player.vy < 0) {
                const headR = Math.floor(player.y / cellSize);
                for (let c = leftC; c <= rightC; c++) {
                    if (isSolidTile(headR, c)) {
                        player.y = (headR + 1) * cellSize + 0.01;
                        player.vy = 0;
                        break;
                    }
                }
            }

            // Rơi khỏi mép dưới
            if (player.y > canvas.height + 8) {
                killPlayer();
                return;
            }

            // Kiểm tra tương tác với ô đặc biệt
            const r1 = Math.max(0, Math.floor((player.y + 4) / cellSize));
            const r2 = Math.min(ROWS - 1, Math.floor((player.y + player.h - 4) / cellSize));
            const c1 = Math.max(0, Math.floor((player.x + 4) / cellSize));
            const c2 = Math.min(COLS - 1, Math.floor((player.x + player.w - 4) / cellSize));

            for (let r = r1; r <= r2; r++) {
                for (let c = c1; c <= c2; c++) {
                    const t = grid[r][c];
                    if (t === 4) {
                        const key = `${r},${c}`;
                        if (!coinsCollected.has(key)) {
                            coinsCollected.add(key);
                            GameSfx.coin();
                            if (typeof opts.onHud === 'function') {
                                opts.onHud({ coins: coinsCollected.size, totalCoins, deaths, won });
                            }
                        }
                    } else if (t === 5 || t === 6) {
                        killPlayer();
                        return;
                    } else if (t === 7) {
                        player.vy = springVel;
                        player.onGround = false;
                        GameSfx.spring();
                    } else if (t === 3) {
                        won = true;
                        GameSfx.win();
                        if (typeof opts.onHud === 'function') {
                            opts.onHud({ coins: coinsCollected.size, totalCoins, deaths, won: true });
                        }
                        if (typeof opts.onWin === 'function') {
                            opts.onWin({ coins: coinsCollected.size, totalCoins, deaths });
                        }
                        return;
                    }
                }
            }

            // Di chuyển & va chạm Quái đi tuần
            enemies.forEach((en) => {
                if (!en.alive) return;
                const nextX = en.x + en.vx;
                const probeC = en.vx > 0 ? Math.floor((nextX + en.w) / cellSize) : Math.floor(nextX / cellSize);
                const rowMid = Math.floor((en.y + en.h * 0.5) / cellSize);
                const rowBelow = Math.floor((en.y + en.h + 4) / cellSize);
                const hitWall = isSolidTile(rowMid, probeC);
                const noFloor = rowBelow < ROWS && !isSolidTile(rowBelow, probeC);

                if (hitWall || noFloor) {
                    en.vx = -en.vx;
                } else {
                    en.x = nextX;
                }

                // Va chạm người chơi
                const overlap = player.x < en.x + en.w - 4
                    && player.x + player.w > en.x + 4
                    && player.y < en.y + en.h - 4
                    && player.y + player.h > en.y + 4;

                if (overlap) {
                    // Đạp từ trên xuống -> tiêu diệt quái + nảy lên!
                    if (player.vy > 0 && (player.y + player.h - player.vy) <= en.y + en.h * 0.55) {
                        en.alive = false;
                        player.vy = jumpVel * 0.85;
                        GameSfx.stomp();
                    } else {
                        killPlayer();
                    }
                }
            });
        }

        function renderFrame() {
            drawSkyBackdrop(ctx, canvas.width, canvas.height);

            for (let r = 0; r < ROWS; r++) {
                for (let c = 0; c < COLS; c++) {
                    const t = grid[r][c];
                    if (t === 0 || t === 2 || t === 8) continue;
                    if (t === 4 && coinsCollected.has(`${r},${c}`)) continue;
                    drawTile(ctx, t, c * cellSize, r * cellSize, cellSize, tick);
                }
            }

            enemies.forEach((en) => {
                if (en.alive) drawEnemySprite(ctx, en.x, en.y, en.w, en.h, tick);
            });

            if (respawnPause === 0) {
                drawPlayerSprite(ctx, player.x, player.y, player.w, player.h, player.facing);
            } else {
                // Hiệu ứng chớp đỏ khi vừa chạm bẫy
                ctx.fillStyle = 'rgba(239, 68, 68, 0.35)';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
            }

            if (won) {
                ctx.fillStyle = 'rgba(15, 23, 42, 0.45)';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                ctx.fillStyle = '#fef08a';
                ctx.font = `900 ${Math.round(cellSize * 0.85)}px "Be Vietnam Pro", Arial, sans-serif`;
                ctx.textAlign = 'center';
                ctx.fillText('🏆 PHÁ ĐẢO THÀNH CÔNG!', canvas.width / 2, canvas.height / 2);
            }
        }

        function loop() {
            if (!running) return;
            stepPhysics();
            renderFrame();
            rafId = requestAnimationFrame(loop);
        }

        function onKeyDown(e) {
            if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'Space', ' '].includes(e.key)) {
                e.preventDefault();
            }
            const k = e.key.toLowerCase();
            if (e.key === 'ArrowLeft' || k === 'a') keys.left = true;
            if (e.key === 'ArrowRight' || k === 'd') keys.right = true;
            if (e.key === 'ArrowUp' || k === 'w' || e.key === ' ') keys.jump = true;
            if (k === 'r') { won = false; resetRun(); }
        }

        function onKeyUp(e) {
            const k = e.key.toLowerCase();
            if (e.key === 'ArrowLeft' || k === 'a') keys.left = false;
            if (e.key === 'ArrowRight' || k === 'd') keys.right = false;
            if (e.key === 'ArrowUp' || k === 'w' || e.key === ' ') keys.jump = false;
        }

        window.addEventListener('keydown', onKeyDown, { passive: false });
        window.addEventListener('keyup', onKeyUp);
        resetRun();
        rafId = requestAnimationFrame(loop);

        return {
            setKey(name, pressed) {
                if (name in keys) keys[name] = Boolean(pressed);
            },
            restart() {
                won = false;
                resetRun();
            },
            stop() {
                running = false;
                if (rafId) cancelAnimationFrame(rafId);
                window.removeEventListener('keydown', onKeyDown);
                window.removeEventListener('keyup', onKeyUp);
            }
        };
    }

    /* ================= TIỆN ÍCH ĐỒNG HỒ CHUNG LINH HOẠT & XÁO TRỘN ================= */
    function buildRoomTitleWithDurations(baseTitle, drawingMin, votingMin) {
        const dMin = Math.max(0, Math.min(60, Math.round(Number(drawingMin) || 0)));
        const vMin = Math.max(0, Math.min(60, Math.round(Number(votingMin) || 0)));
        const dText = dMin > 0 ? `Thiết kế ${dMin}p` : 'Thiết kế tự do';
        const vText = vMin > 0 ? `Bình chọn ${vMin}p` : 'Bình chọn tự do';
        const cleanBase = String(baseTitle || 'Tiết Ngoại khóa: Xưởng Tạo Màn Chơi Game 12×8')
            .replace(/\s*\(Thiết kế [^)]*\)\s*$/i, '')
            .trim();
        return `${cleanBase} (${dText} · ${vText})`;
    }

    function parseDurationsFromRoomTitle(lessonTitle) {
        const s = String(lessonTitle || '');
        const out = { drawingMin: null, votingMin: null };
        const mDraw = s.match(/Thiết kế\s+(?:(\d+)\s*p|(tự do))/i);
        if (mDraw) out.drawingMin = mDraw[2] ? 0 : Math.max(0, Math.min(60, Number(mDraw[1])));
        const mVote = s.match(/Bình chọn\s+(?:(\d+)\s*p|(tự do))/i);
        if (mVote) out.votingMin = mVote[2] ? 0 : Math.max(0, Math.min(60, Number(mVote[1])));
        return out;
    }

    function computePhaseRemainingSeconds(config, overrideSec) {
        const phase = (config && config.phase) || 'drawing';
        const hasOverride = overrideSec !== undefined && overrideSec !== null;
        const totalSec = hasOverride ? Math.max(0, Number(overrideSec) || 0) : (PHASE_DURATIONS_SEC[phase] || 0);
        if (totalSec === 0) return -1; // -1 = Không giới hạn thời gian (tự do)
        if (!config || !config.updatedAt) return totalSec;
        const startMs = Date.parse(config.updatedAt);
        if (!Number.isFinite(startMs)) return totalSec;
        const elapsed = Math.floor((Date.now() - startMs) / 1000);
        // Nếu máy con bị lệch đồng hồ Windows âm hoặc quá xa (> 3 tiếng), kẹp an toàn về [0, totalSec]
        if (elapsed < -120 || elapsed > 10800) return totalSec;
        return Math.max(0, Math.min(totalSec, totalSec - Math.max(0, elapsed)));
    }

    function formatTimer(sec) {
        const s = Math.max(0, Math.floor(Number(sec) || 0));
        const mm = String(Math.floor(s / 60)).padStart(2, '0');
        const ss = String(s % 60).padStart(2, '0');
        return `${mm}:${ss}`;
    }

    function seededShuffle(items, seedStr) {
        const arr = items.slice();
        let h = 2166136261;
        const s = String(seedStr || 'seed');
        for (let i = 0; i < s.length; i++) {
            h ^= s.charCodeAt(i);
            h = Math.imul(h, 16777619);
        }
        const rand = () => {
            h += 0x6D2B79F5;
            let t = Math.imul(h ^ (h >>> 15), 1 | h);
            t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(rand() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    window.MarioMakerEngine = {
        COLS,
        ROWS,
        CELL,
        PROJECT_KEY,
        PHASE_DURATIONS_SEC,
        TILES,
        TEMPLATES,
        GameSfx,
        createEmptyGrid,
        gridFromTemplate,
        cloneGrid,
        countTiles,
        drawEditorGrid,
        encodeLevelPreviewPng,
        decodeLevelFromDataUrl,
        createPlaySession,
        buildRoomTitleWithDurations,
        parseDurationsFromRoomTitle,
        computePhaseRemainingSeconds,
        formatTimer,
        seededShuffle
    };
})(window);
