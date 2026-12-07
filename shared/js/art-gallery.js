/**
 * =========================================================================
 * ART-GALLERY.JS - BỘ LÕI XỬ LÝ TRANH PAINT, NÉN 2 TẦNG & TRIỂN LÃM LIVE
 * =========================================================================
 * Dùng chung cho các tiết thực hành Paint (Khối 5 Tiết 15-16 và mở rộng).
 *  - 100% Offline/Zero-CDN: thuần HTML5 Canvas + Web Crypto / SHA-256 pure JS.
 *  - Tạo khung tranh trắng chuẩn 800x500 PNG tải thẳng vào Downloads.
 *  - Kiểm tra tự động: phát hiện giấy trắng & nghi ảnh mạng (cảnh báo mềm có bypass).
 *  - Xuất 2 tầng: PNG gốc (lưu Drive để tuần sau mở Paint vẽ tiếp không nhòe thùng sơn)
 *    + WebP/JPEG xem nhanh (< 42KB) để hiển thị tức thì trên bảng duyệt & bình chọn.
 * =========================================================================
 */
(function (window, document) {
    'use strict';

    if (typeof window === 'undefined' || typeof document === 'undefined') return;

    const DEFAULT_WIDTH = 800;
    const DEFAULT_HEIGHT = 500;
    const MAX_PREVIEW_CHARS = 42000;
    const MAX_RAW_FILE_BYTES = 12 * 1024 * 1024;
    const ALLOWED_EXT_RE = /\.(png|jpe?g|bmp|webp)$/i;

    function esc(s) {
        return String(s == null ? '' : s)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function sanitizeFileSegment(str) {
        return String(str || '')
            .trim()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/đ/g, 'd')
            .replace(/Đ/g, 'D')
            .replace(/[^a-zA-Z0-9_-]+/g, '_')
            .replace(/^_+|_+$/g, '')
            .slice(0, 42) || 'Nhom';
    }

    function getGasUrl() {
        if (window.TeamHub && typeof window.TeamHub.getGasUrl === 'function') {
            return window.TeamHub.getGasUrl();
        }
        return String((window.TEAM_HUB_CONFIG && window.TEAM_HUB_CONFIG.GAS_URL) || '').trim();
    }

    function getSecretSalt() {
        return String((window.TEAM_HUB_CONFIG && window.TEAM_HUB_CONFIG.SECRET_SALT) || 'TieuHoc_TeamHub_Secret_2026_2027!@#');
    }

    // SHA-256 thuần JS (UTF-8) chạy ổn định trên cả HTTPS lẫn file:///
    function sha256PureJs(str) {
        const utf8 = unescape(encodeURIComponent(str));
        const rightRotate = (value, amount) => (value >>> amount) | (value << (32 - amount));
        const maxWord = Math.pow(2, 32);
        const words = [];
        const asciiBitLength = utf8.length * 8;
        let hash = [];
        const k = [];
        let primeCounter = 0;
        const isComposite = {};

        for (let candidate = 2; primeCounter < 64; candidate++) {
            if (!isComposite[candidate]) {
                for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
                hash[primeCounter] = (Math.pow(candidate, 0.5) * maxWord) | 0;
                k[primeCounter++] = (Math.pow(candidate, 1 / 3) * maxWord) | 0;
            }
        }

        let padded = utf8 + '\x80';
        while ((padded.length % 64) - 56) padded += '\x00';
        for (let i = 0; i < padded.length; i++) {
            const j = padded.charCodeAt(i);
            if (j >> 8) return '';
            words[i >> 2] |= j << (((3 - i) % 4) * 8);
        }
        words[words.length] = (asciiBitLength / maxWord) | 0;
        words[words.length] = asciiBitLength;

        for (let j = 0; j < words.length;) {
            const w = words.slice(j, (j += 16));
            const oldHash = hash.slice(0);
            for (let i = 0; i < 64; i++) {
                const w15 = w[i - 15];
                const w2 = w[i - 2];
                const a = hash[0];
                const e = hash[4];
                const temp1 = hash[7]
                    + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25))
                    + ((e & hash[5]) ^ (~e & hash[6]))
                    + k[i]
                    + (w[i] = (i < 16) ? w[i] : (
                        w[i - 16]
                        + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3))
                        + w[i - 7]
                        + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))
                    ) | 0);
                const temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22))
                    + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
                hash = [(temp1 + temp2) | 0].concat(hash);
                hash[4] = (hash[4] + temp1) | 0;
                hash.pop();
            }
            for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
        }

        let out = '';
        for (let i = 0; i < 8; i++) {
            for (let j = 3; j >= 0; j--) {
                const b = (hash[i] >> (j * 8)) & 255;
                out += (b < 16 ? '0' : '') + b.toString(16);
            }
        }
        return out;
    }

    async function computeSha256Hex(message) {
        try {
            if (window.crypto && window.crypto.subtle && typeof TextEncoder !== 'undefined') {
                const buf = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(message));
                return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
            }
        } catch (_) {}
        return sha256PureJs(message);
    }

    /* ================= TẠO KHUNG TRANH TRẮNG & TẢI VỀ DOWNLOADS ================= */
    function triggerBlobDownload(blob, fileName) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        setTimeout(() => {
            a.remove();
            URL.revokeObjectURL(url);
        }, 600);
    }

    function downloadBlankCanvasPng(opts = {}) {
        const width = Math.max(320, Number(opts.width) || DEFAULT_WIDTH);
        const height = Math.max(200, Number(opts.height) || DEFAULT_HEIGHT);
        const teamPart = opts.teamName ? sanitizeFileSegment(opts.teamName) : '';
        const namePart = opts.stationName ? sanitizeFileSegment(opts.stationName) : '';
        const rawFileName = opts.fileName || (
            teamPart || namePart
                ? `TranhPaint_${[teamPart, namePart].filter(Boolean).join('_')}.png`
                : 'KhungTranh_Paint_Lop5.png'
        );
        const fileName = rawFileName.endsWith('.png') ? rawFileName : `${rawFileName}.png`;

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, width, height);

        return new Promise((resolve, reject) => {
            if (typeof canvas.toBlob === 'function') {
                canvas.toBlob(blob => {
                    if (!blob) { reject(new Error('Không tạo được tệp khung tranh PNG.')); return; }
                    triggerBlobDownload(blob, fileName);
                    resolve({ fileName, width, height });
                }, 'image/png');
            } else {
                const dataUrl = canvas.toDataURL('image/png');
                const a = document.createElement('a');
                a.href = dataUrl;
                a.download = fileName;
                document.body.appendChild(a);
                a.click();
                setTimeout(() => a.remove(), 400);
                resolve({ fileName, width, height });
            }
        });
    }

    function loadImageElement(src) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => resolve(img);
            img.onerror = () => reject(new Error('Không đọc được nội dung hình ảnh.'));
            img.src = src;
        });
    }

    async function downloadDataUrlAsPng(dataUrl, fileName = 'TranhPaint_TiepTuc.png') {
        const cleanName = fileName.toLowerCase().endsWith('.png') ? fileName : `${fileName}.png`;
        if (String(dataUrl || '').startsWith('data:image/png;base64,')) {
            const res = await fetch(dataUrl);
            const blob = await res.blob();
            triggerBlobDownload(blob, cleanName);
            return { fileName: cleanName };
        }
        const img = await loadImageElement(dataUrl);
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || DEFAULT_WIDTH;
        canvas.height = img.naturalHeight || DEFAULT_HEIGHT;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0);
        return new Promise((resolve, reject) => {
            canvas.toBlob(blob => {
                if (!blob) { reject(new Error('Không chuyển đổi được tệp PNG.')); return; }
                triggerBlobDownload(blob, cleanName);
                resolve({ fileName: cleanName });
            }, 'image/png');
        });
    }

    /* ================= PHÂN TÍCH & NÉN ẢNH 2 TẦNG (CLIENT-SIDE) ================= */
    function analyzeCanvasArtwork(srcCanvas) {
        const sw = 160;
        const sh = Math.max(60, Math.round(sw * (srcCanvas.height / Math.max(1, srcCanvas.width))));
        const sample = document.createElement('canvas');
        sample.width = sw;
        sample.height = sh;
        const sctx = sample.getContext('2d', { willReadFrequently: true });
        sctx.fillStyle = '#ffffff';
        sctx.fillRect(0, 0, sw, sh);
        sctx.drawImage(srcCanvas, 0, 0, sw, sh);

        const data = sctx.getImageData(0, 0, sw, sh).data;
        const totalPixels = sw * sh;
        let nonWhite = 0;
        const colorSet = new Set();
        let flatNeighbors = 0;
        let neighborPairs = 0;

        for (let y = 0; y < sh; y++) {
            for (let x = 0; x < sw; x++) {
                const idx = (y * sw + x) * 4;
                const r = data[idx];
                const g = data[idx + 1];
                const b = data[idx + 2];
                if (r < 244 || g < 244 || b < 244) {
                    nonWhite++;
                }
                const key = ((r >> 3) << 10) | ((g >> 3) << 5) | (b >> 3);
                colorSet.add(key);

                if (x + 1 < sw) {
                    const nIdx = idx + 4;
                    const diff = Math.abs(r - data[nIdx]) + Math.abs(g - data[nIdx + 1]) + Math.abs(b - data[nIdx + 2]);
                    neighborPairs++;
                    if (diff <= 6) flatNeighbors++;
                }
            }
        }

        const coverage = Number(((nonWhite / Math.max(1, totalPixels)) * 100).toFixed(2));
        const colorCount = colorSet.size;
        const flatRatio = Number((flatNeighbors / Math.max(1, neighborPairs)).toFixed(3));
        const isBlank = coverage < 0.8;
        // Ảnh chụp / ảnh tải trên mạng thường có rất nhiều sắc độ màu (> 850 bucket 5-bit) và rất ít vùng màu phẳng (< 30%)
        const suspectPhoto = !isBlank && colorCount > 850 && flatRatio < 0.30;

        return {
            coverage,
            colorCount,
            flatRatio,
            isBlank,
            suspectPhoto,
            suspectReason: suspectPhoto
                ? `Phát hiện ${colorCount} sắc độ màu phức tạp (rất giống ảnh chụp / ảnh tải trên mạng).`
                : ''
        };
    }

    function encodeCompactPreview(srcCanvas, maxChars = MAX_PREVIEW_CHARS) {
        const mimeCandidates = ['image/webp', 'image/jpeg'];
        const scales = [1, 0.8, 0.65, 0.5];
        const qualities = [0.82, 0.72, 0.6, 0.48, 0.38];

        for (let s = 0; s < scales.length; s++) {
            const scale = scales[s];
            let target = srcCanvas;
            if (scale < 1) {
                target = document.createElement('canvas');
                target.width = Math.max(240, Math.round(srcCanvas.width * scale));
                target.height = Math.max(150, Math.round(srcCanvas.height * scale));
                const tctx = target.getContext('2d');
                tctx.fillStyle = '#ffffff';
                tctx.fillRect(0, 0, target.width, target.height);
                tctx.drawImage(srcCanvas, 0, 0, target.width, target.height);
            }

            for (let m = 0; m < mimeCandidates.length; m++) {
                const mime = mimeCandidates[m];
                for (let q = 0; q < qualities.length; q++) {
                    try {
                        const url = target.toDataURL(mime, qualities[q]);
                        if (url && url.startsWith(`data:${mime}`) && url.length <= maxChars) {
                            return url;
                        }
                    } catch (_) {}
                }
            }
        }
        return srcCanvas.toDataURL('image/jpeg', 0.35).slice(0, maxChars);
    }

    async function processImageFile(file, opts = {}) {
        if (!file) return { ok: false, error: 'Chưa chọn tệp ảnh nào!' };
        const fileName = String(file.name || '');
        const isImgMime = /^image\/(png|jpeg|jpg|bmp|webp)$/i.test(file.type || '');
        if (!isImgMime && !ALLOWED_EXT_RE.test(fileName)) {
            return { ok: false, error: '⚠️ Em hãy chọn tệp ảnh Paint (.png, .jpg hoặc .bmp) nhé!' };
        }
        if (file.size > MAX_RAW_FILE_BYTES) {
            return { ok: false, error: '⚠️ Tệp ảnh quá nặng (>12MB). Em hãy lưu lại trong Paint dưới dạng PNG nhé!' };
        }

        const objUrl = URL.createObjectURL(file);
        try {
            const img = await loadImageElement(objUrl);
            const maxW = Number(opts.maxWidth) || DEFAULT_WIDTH;
            const maxH = Number(opts.maxHeight) || DEFAULT_HEIGHT;
            let w = img.naturalWidth || DEFAULT_WIDTH;
            let h = img.naturalHeight || DEFAULT_HEIGHT;
            const ratio = Math.min(1, maxW / Math.max(1, w), maxH / Math.max(1, h));
            w = Math.max(1, Math.round(w * ratio));
            h = Math.max(1, Math.round(h * ratio));

            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, w, h);
            ctx.drawImage(img, 0, 0, w, h);

            const analysis = analyzeCanvasArtwork(canvas);
            const pngDataUrl = canvas.toDataURL('image/png');
            const previewDataUrl = encodeCompactPreview(canvas, MAX_PREVIEW_CHARS);

            return {
                ok: true,
                fileName,
                width: w,
                height: h,
                pngDataUrl,
                previewDataUrl,
                previewKb: Math.round((previewDataUrl.length * 0.75) / 1024),
                pngKb: Math.round((pngDataUrl.length * 0.75) / 1024),
                ...analysis
            };
        } catch (err) {
            return { ok: false, error: `⚠️ Không đọc được tệp ảnh: ${err.message || err}` };
        } finally {
            URL.revokeObjectURL(objUrl);
        }
    }

    function setupImageDropzone(dropzoneEl, opts = {}) {
        if (!dropzoneEl) return;
        let input = dropzoneEl.querySelector('input[type="file"]');
        if (!input) {
            input = document.createElement('input');
            input.type = 'file';
            input.accept = '.png,.jpg,.jpeg,.bmp,.webp,image/png,image/jpeg,image/bmp,image/webp';
            input.style.display = 'none';
            dropzoneEl.appendChild(input);
        }

        const handleFile = async (file) => {
            if (!file) return;
            if (typeof opts.onStart === 'function') opts.onStart(file);
            const processed = await processImageFile(file, opts);
            if (!processed.ok) {
                if (typeof opts.onError === 'function') opts.onError(processed.error);
                else if (typeof window.showToast === 'function') window.showToast(processed.error, 'warn');
                return;
            }
            if (typeof opts.onProcessed === 'function') opts.onProcessed(processed, file);
        };

        dropzoneEl.addEventListener('click', (e) => {
            if (e.target && e.target.closest('button, a, input')) return;
            input.value = '';
            input.click();
        });
        input.addEventListener('change', () => {
            if (input.files && input.files[0]) handleFile(input.files[0]);
        });
        dropzoneEl.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropzoneEl.classList.add('dragover');
        });
        dropzoneEl.addEventListener('dragleave', () => dropzoneEl.classList.remove('dragover'));
        dropzoneEl.addEventListener('drop', (e) => {
            e.preventDefault();
            dropzoneEl.classList.remove('dragover');
            const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
            if (f) handleFile(f);
        });
    }

    /* ================= GIAO TIẾP BACKEND GAS (RETRY KHI BUSY) ================= */
    async function postGasWithRetry(payload, maxAttempts = 3) {
        const gasUrl = getGasUrl();
        if (!gasUrl) throw new Error('Chưa cấu hình đường dẫn thu bài GAS!');

        let lastErr = null;
        for (let attempt = 1; attempt <= maxAttempts; attempt++) {
            try {
                const res = await fetch(gasUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                    body: JSON.stringify(payload)
                });
                const json = await res.json();
                if (json && json.status === 'busy' && attempt < maxAttempts) {
                    const waitMs = 600 + Math.floor(Math.random() * 1100);
                    await new Promise(r => setTimeout(r, waitMs));
                    continue;
                }
                return json;
            } catch (err) {
                lastErr = err;
                if (attempt < maxAttempts) {
                    await new Promise(r => setTimeout(r, 700 * attempt));
                }
            }
        }
        throw lastErr || new Error('Không kết nối được tới máy chủ lưu tranh!');
    }

    async function getGasJson(paramsObj) {
        const gasUrl = getGasUrl();
        if (!gasUrl) throw new Error('Chưa cấu hình đường dẫn thu bài GAS!');
        const q = new URLSearchParams(paramsObj || {});
        q.set('_t', String(Date.now()));
        const res = await fetch(`${gasUrl}?${q.toString()}`);
        return res.json();
    }

    async function submitArtwork(opts = {}) {
        const projectKey = String(opts.projectKey || '').trim();
        const classId = String(opts.classId || '').trim();
        const clientId = String(opts.clientId || '').trim();
        const stage = String(opts.stage || 'draft').trim();
        const processed = opts.processedImage || {};
        const signature = await computeSha256Hex(`ART_SUBMIT|${projectKey}|${classId}|${clientId}|${stage}|${getSecretSalt()}`);

        return postGasWithRetry({
            action: 'submit_art',
            projectKey,
            classId,
            clientId,
            teamName: opts.teamName || '',
            stationName: opts.stationName || '',
            members: Array.isArray(opts.members) ? opts.members : [],
            title: String(opts.title || '').trim().slice(0, 80),
            stage,
            previewDataUrl: processed.previewDataUrl || '',
            pngBase64: processed.pngDataUrl || '',
            suspectPhoto: !!processed.suspectPhoto,
            meta: {
                width: processed.width || DEFAULT_WIDTH,
                height: processed.height || DEFAULT_HEIGHT,
                coverage: processed.coverage || 0,
                colorCount: processed.colorCount || 0,
                bypassed: !!opts.bypassed,
                performer: opts.performer || '',
                lessonKey: opts.lessonKey || ''
            },
            signature
        });
    }

    async function listArtworks(opts = {}) {
        return getGasJson({
            action: 'list_art',
            projectKey: opts.projectKey || '',
            classId: opts.classId || '',
            view: opts.view || 'teacher',
            clientId: opts.clientId || '',
            includePreview: opts.includePreview === false ? '0' : '1'
        });
    }

    async function getFullArtwork(opts = {}) {
        return getGasJson({
            action: 'get_art_full',
            projectKey: opts.projectKey || '',
            classId: opts.classId || '',
            clientId: opts.clientId || '',
            driveFileId: opts.driveFileId || ''
        });
    }

    async function findMyArtwork(opts = {}) {
        return getGasJson({
            action: 'find_my_art',
            projectKey: opts.projectKey || '',
            classId: opts.classId || '',
            clientId: opts.clientId || '',
            members: Array.isArray(opts.members) ? opts.members.join(', ') : String(opts.members || '')
        });
    }

    async function setPhase(opts = {}) {
        const projectKey = String(opts.projectKey || '').trim();
        const classId = String(opts.classId || '').trim();
        const phase = String(opts.phase || 'drawing').trim();
        const signature = await computeSha256Hex(`ART_PHASE|${projectKey}|${classId}|${phase}|${getSecretSalt()}`);
        return postGasWithRetry({
            action: 'set_art_phase',
            projectKey,
            classId,
            phase,
            maxVotes: Math.max(1, Math.min(3, Number(opts.maxVotes) || 2)),
            signature
        });
    }

    async function moderateArtwork(opts = {}) {
        const projectKey = String(opts.projectKey || '').trim();
        const classId = String(opts.classId || '').trim();
        const targetClientId = String(opts.targetClientId || '').trim();
        const signature = await computeSha256Hex(`ART_MOD|${projectKey}|${classId}|${targetClientId}|${getSecretSalt()}`);
        const body = {
            action: 'moderate_art',
            projectKey,
            classId,
            targetClientId,
            signature
        };
        if (opts.title !== undefined) body.title = opts.title;
        if (opts.hidden !== undefined) body.hidden = !!opts.hidden;
        if (opts.teacherPick !== undefined) body.teacherPick = !!opts.teacherPick;
        return postGasWithRetry(body);
    }

    async function submitVote(opts = {}) {
        const projectKey = String(opts.projectKey || '').trim();
        const classId = String(opts.classId || '').trim();
        const voterClientId = String(opts.voterClientId || '').trim();
        const votedIds = Array.isArray(opts.votedIds) ? opts.votedIds.map(String) : [];
        const signature = await computeSha256Hex(`ART_VOTE|${projectKey}|${classId}|${voterClientId}|${votedIds.join(',')}|${getSecretSalt()}`);
        return postGasWithRetry({
            action: 'submit_art_vote',
            projectKey,
            classId,
            voterClientId,
            teamName: opts.teamName || '',
            stationName: opts.stationName || '',
            members: Array.isArray(opts.members) ? opts.members : [],
            votedIds,
            signature
        });
    }

    /* ================= LIGHTBOX PHÓNG TO TRANH (MÀN CHIẾU TV & PC HS) ================= */
    function ensureLightboxDom() {
        let overlay = document.getElementById('ag-lightbox-overlay');
        if (overlay) return overlay;

        const style = document.createElement('style');
        style.textContent = `
            #ag-lightbox-overlay {
                position: fixed; inset: 0; z-index: 999990;
                background: rgba(15, 23, 42, 0.88);
                display: none; align-items: center; justify-content: center;
                padding: 20px;
            }
            #ag-lightbox-overlay.open { display: flex; }
            .ag-lb-card {
                background: #ffffff; border-radius: 22px; border: 4px solid #16b89a;
                max-width: min(960px, 95vw); max-height: 92vh; width: 100%;
                padding: 18px 20px; display: flex; flex-direction: column; gap: 12px;
                box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
            }
            .ag-lb-head {
                display: flex; align-items: center; justify-content: space-between; gap: 12px;
            }
            .ag-lb-title { font-size: 1.3rem; font-weight: 900; color: #0f172a; margin: 0; }
            .ag-lb-sub { font-size: 0.96rem; font-weight: 700; color: #475569; margin: 2px 0 0; }
            .ag-lb-close {
                min-width: 44px; min-height: 44px; border-radius: 12px;
                background: #ef4444; color: #ffffff; font-size: 1.25rem; font-weight: 900;
                border: 0; cursor: pointer;
            }
            .ag-lb-img-wrap {
                background: #f1f5f9; border-radius: 16px; padding: 10px;
                display: flex; align-items: center; justify-content: center;
                overflow: auto; max-height: calc(92vh - 120px);
            }
            .ag-lb-img-wrap img {
                max-width: 100%; max-height: calc(92vh - 146px);
                object-fit: contain; border-radius: 10px;
                background: #ffffff; box-shadow: 0 4px 16px rgba(15, 23, 42, 0.14);
            }
        `;
        document.head.appendChild(style);

        overlay = document.createElement('div');
        overlay.id = 'ag-lightbox-overlay';
        overlay.innerHTML = `
            <div class="ag-lb-card">
                <div class="ag-lb-head">
                    <div>
                        <h3 class="ag-lb-title" id="agLbTitle"></h3>
                        <div class="ag-lb-sub" id="agLbSub"></div>
                    </div>
                    <button type="button" class="ag-lb-close" id="agLbClose" title="Đóng (Esc)">✖</button>
                </div>
                <div class="ag-lb-img-wrap">
                    <img id="agLbImg" alt="Xem phóng to tác phẩm">
                </div>
            </div>
        `;
        document.body.appendChild(overlay);

        const close = () => overlay.classList.remove('open');
        overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
        document.getElementById('agLbClose').addEventListener('click', close);
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && overlay.classList.contains('open')) close();
        });
        return overlay;
    }

    function openLightbox(imgSrc, title = '', subtitle = '') {
        if (!imgSrc) return;
        const overlay = ensureLightboxDom();
        document.getElementById('agLbImg').src = imgSrc;
        document.getElementById('agLbTitle').textContent = title || 'Xem phóng to tác phẩm';
        document.getElementById('agLbSub').textContent = subtitle || '';
        overlay.classList.add('open');
    }

    window.ArtGallery = {
        DEFAULT_WIDTH,
        DEFAULT_HEIGHT,
        esc,
        sanitizeFileSegment,
        downloadBlankCanvasPng,
        downloadDataUrlAsPng,
        processImageFile,
        setupImageDropzone,
        submitArtwork,
        listArtworks,
        getFullArtwork,
        findMyArtwork,
        setPhase,
        moderateArtwork,
        submitVote,
        openLightbox
    };
})(window, document);
