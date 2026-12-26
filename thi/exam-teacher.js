/**
 * =========================================================================
 * THI/EXAM-TEACHER.JS - LÕI MÀN HÌNH GIÁO VIÊN (TV) CHO TIẾT KIỂM TRA THỰC HÀNH
 * =========================================================================
 * Dùng chung cho mọi tiết kiểm tra trong khoi-4/tiet-XX, khoi-5/tiet-XX
 * (cả HK1 lẫn HK2 sau này — không lặp lại code HTML/JS).
 *  - Setup: Chọn Lớp (48 lớp) → mở cổng /vao/ ngay.
 *  - Bộ lọc TV: Tất cả / Chưa nộp (tiện cho tuần sau thi nốt các em còn dư).
 *  - Tự mở cổng /vao/ qua TeamHub.publishActiveRoom (y hệt tiết Phòng máy).
 *  - Chiếu TV bố cục 1/3 – 2/3: Quy trình 3 bước chữ to + Bảng Tiến Độ STT Live (ẩn điểm).
 * =========================================================================
 */
(function (window, document) {
    'use strict';

    if (typeof window === 'undefined' || typeof document === 'undefined') return;

    const LS_GAS_URL = 'bgtieu_hoc_examhub_gas_url_v1';
    const SS_VOICE_ENABLED = 'bgtieu_hoc_exam_tv_voice_v1';

    let _cachedViVoice = null;
    let _viVoiceTipShown = false;

    function refreshViVoice() {
        try {
            if (typeof window.speechSynthesis === 'undefined' || typeof window.speechSynthesis.getVoices !== 'function') {
                return null;
            }
            const voices = window.speechSynthesis.getVoices() || [];
            if (!voices.length) return _cachedViVoice;
            _cachedViVoice =
                voices.find(v => v.lang && /^vi([-_]|$)/i.test(v.lang) && /natural|online|hoaimy|namminh|linh|lan|an/i.test(v.name || '')) ||
                voices.find(v => v.lang && /^vi[-_]vn$/i.test(v.lang)) ||
                voices.find(v => v.lang && v.lang.toLowerCase().startsWith('vi')) ||
                voices.find(v => /vietnam|tiếng việt|tieng viet/i.test(v.name || '')) ||
                _cachedViVoice;
            return _cachedViVoice;
        } catch (_) {
            return _cachedViVoice;
        }
    }

    try {
        if (typeof window.speechSynthesis !== 'undefined') {
            refreshViVoice();
            if (typeof window.speechSynthesis.addEventListener === 'function') {
                window.speechSynthesis.addEventListener('voiceschanged', refreshViVoice);
            } else if ('onvoiceschanged' in window.speechSynthesis) {
                window.speechSynthesis.onvoiceschanged = refreshViVoice;
            }
        }
    } catch (_) {}

    function playPenaltyBeep(isRedCard) {
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return;
            const ctx = new AudioCtx();
            const now = ctx.currentTime;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = isRedCard ? 'sawtooth' : 'triangle';
            osc.frequency.setValueAtTime(isRedCard ? 300 : 380, now);
            osc.frequency.exponentialRampToValueAtTime(isRedCard ? 150 : 210, now + 0.22);
            gain.gain.setValueAtTime(0.14, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now);
            osc.stop(now + 0.25);
            osc.onended = () => { try { ctx.close(); } catch (_) {} };
        } catch (_) {}
    }

    function speakPenaltyName(studentName, isRedCard, voiceEnabled) {
        if (!voiceEnabled) return;
        playPenaltyBeep(isRedCard);
        if (typeof window.speechSynthesis === 'undefined' || typeof window.SpeechSynthesisUtterance === 'undefined') {
            return;
        }
        const voice = refreshViVoice();
        if (!voice) {
            if (!_viVoiceTipShown && typeof window.showToast === 'function') {
                _viVoiceTipShown = true;
                window.showToast('💡 Mở bằng Microsoft Edge để máy đọc tên Tiếng Việt (Hoài My / Nam Minh) rõ nhất!', 'info');
            }
            return;
        }
        const cleanName = String(studentName || '').replace(/\s+/g, ' ').trim();
        if (!cleanName) return;
        setTimeout(() => {
            try {
                window.speechSynthesis.cancel();
                const utter = new SpeechSynthesisUtterance(`Trừ điểm bạn ${cleanName}`);
                utter.lang = 'vi-VN';
                utter.voice = voice;
                utter.rate = 1.0;
                utter.pitch = 1.0;
                utter.volume = 1.0;
                window.speechSynthesis.speak(utter);
            } catch (_) {}
        }, 120);
    }

    function esc(s) {
        return String(s == null ? '' : s)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function pad2(n) {
        return Number(n) < 10 ? ('0' + Number(n)) : String(Number(n));
    }

    function getExamGasUrl() {
        try {
            const saved = String(localStorage.getItem(LS_GAS_URL) || '').trim();
            if (saved) return saved;
        } catch (_) {}
        return String((window.EXAM_CONFIG && window.EXAM_CONFIG.GAS_URL) || '').trim();
    }

    function injectStyles() {
        if (document.getElementById('exam-tv-styles')) return;
        const st = document.createElement('style');
        st.id = 'exam-tv-styles';
        st.textContent = `
            *, *::before, *::after { box-sizing: border-box; }
            body {
                margin: 0;
                min-height: 100vh;
                font-family: 'Be Vietnam Pro', 'Nunito', system-ui, sans-serif;
                background: #f1f5f9;
                color: #0f172a;
            }
            button, select, input { font-family: inherit; }
            button { cursor: pointer; border: 0; }
            button:disabled { opacity: 0.55; cursor: not-allowed; }
            .hidden { display: none !important; }

            /* Màn hình Setup */
            #setup-screen {
                min-height: 100vh;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 24px 16px;
                background: radial-gradient(circle at 18% 18%, #e0f2fe 0%, #f1f5f9 55%, #fef3c7 100%);
            }
            .setup-card {
                width: 100%;
                max-width: 660px;
                background: #ffffff;
                border: 4px solid #14213d;
                border-radius: 28px;
                padding: 28px 30px;
                box-shadow: 0 22px 52px rgba(20, 33, 61, 0.14);
            }
            .setup-kicker {
                display: inline-flex;
                align-items: center;
                gap: 6px;
                background: #14213d;
                color: #ffd84d;
                padding: 6px 14px;
                border-radius: 999px;
                font-size: 0.88rem;
                font-weight: 900;
            }
            .setup-title {
                margin: 14px 0 6px;
                font-size: clamp(1.45rem, 2.6vw, 1.9rem);
                font-weight: 900;
                color: #0f172a;
                line-height: 1.3;
            }
            .setup-sub {
                margin: 0 0 20px;
                font-size: 0.98rem;
                font-weight: 700;
                color: #475569;
            }
            .field-label {
                display: block;
                font-size: 0.9rem;
                font-weight: 900;
                color: #1e293b;
                margin-bottom: 6px;
            }
            .field-sel {
                width: 100%;
                padding: 12px 14px;
                border-radius: 14px;
                border: 2.5px solid #94a3b8;
                background: #ffffff;
                color: #0f172a;
                font-size: 1rem;
                font-weight: 800;
            }
            .field-sel:focus { outline: none; border-color: #2563eb; }

            .btn-start-lesson {
                width: 100%;
                min-height: 58px;
                padding: 14px 20px;
                border-radius: 16px;
                border: 3px solid #14532d;
                background: linear-gradient(180deg, #22c55e 0%, #16a34a 100%);
                color: #ffffff;
                font-size: 1.18rem;
                font-weight: 900;
                box-shadow: 0 5px 0 #14532d;
                transition: transform 0.08s ease, box-shadow 0.08s ease;
            }
            .btn-start-lesson:active:not(:disabled) { transform: translateY(3px); box-shadow: 0 2px 0 #14532d; }

            .setup-secondary-row {
                display: flex;
                gap: 10px;
                margin-top: 12px;
                flex-wrap: wrap;
                justify-content: space-between;
            }
            .btn-ghost {
                padding: 9px 14px;
                border-radius: 12px;
                background: #f1f5f9;
                color: #1e293b;
                border: 2px solid #cbd5e1;
                font-size: 0.88rem;
                font-weight: 800;
                text-decoration: none;
                display: inline-flex;
                align-items: center;
                gap: 6px;
            }
            .btn-ghost:hover { background: #e2e8f0; }

            /* Màn hình TV khi đang thi */
            .top-nav {
                position: sticky;
                top: 0;
                z-index: 1000;
                background: #14213d;
                color: #ffffff;
                padding: 10px 18px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 12px;
                flex-wrap: wrap;
                box-shadow: 0 4px 14px rgba(15, 23, 42, 0.22);
            }
            .top-lesson-meta {
                display: flex;
                align-items: center;
                gap: 10px;
                flex-wrap: wrap;
            }
            .meta-title {
                font-size: 1.1rem;
                font-weight: 900;
                color: #ffd84d;
            }
            .meta-pill {
                background: rgba(255, 255, 255, 0.14);
                color: #ffffff;
                border: 1.5px solid rgba(255, 255, 255, 0.25);
                padding: 4px 12px;
                border-radius: 999px;
                font-size: 0.88rem;
                font-weight: 800;
            }
            .meta-pill.live {
                background: #15803d;
                border-color: #86efac;
                color: #ffffff;
            }
            .nav-actions {
                display: flex;
                align-items: center;
                gap: 8px;
                flex-wrap: wrap;
            }
            .btn-nav {
                padding: 8px 13px;
                border-radius: 10px;
                background: rgba(255, 255, 255, 0.14);
                color: #ffffff;
                border: 1.5px solid rgba(255, 255, 255, 0.25);
                font-size: 0.86rem;
                font-weight: 800;
            }
            .btn-nav:hover { background: rgba(255, 255, 255, 0.24); }
            .btn-nav.danger {
                background: #dc2626;
                border-color: #fca5a5;
            }
            .btn-nav.accent {
                background: #2563eb;
                border-color: #93c5fd;
            }

            /* Bố cục TV 2 cột tỉ lệ vàng 1/3 - 2/3 */
            .tv-stage {
                max-width: 1520px;
                margin: 16px auto;
                padding: 0 18px 28px;
                display: grid;
                grid-template-columns: minmax(320px, 1fr) minmax(0, 2fr);
                gap: 18px;
                align-items: start;
            }
            @media (max-width: 960px) {
                .tv-stage { grid-template-columns: 1fr; }
            }
            .tv-panel {
                background: #ffffff;
                border: 3px solid #cbd5e1;
                border-radius: 22px;
                padding: 20px 22px;
                box-shadow: 0 10px 26px rgba(15, 23, 42, 0.06);
            }
            .panel-head {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 10px;
                flex-wrap: wrap;
                margin-bottom: 14px;
            }
            .panel-title {
                margin: 0;
                font-size: 1.3rem;
                font-weight: 900;
                color: #14213d;
            }

            /* Quy trình 3 bước chữ to cự ly 8-10m */
            .step-card {
                display: flex;
                gap: 12px;
                align-items: flex-start;
                background: #f8fafc;
                border: 2px solid #cbd5e1;
                border-radius: 16px;
                padding: 14px 15px;
                margin-bottom: 12px;
            }
            .step-num {
                min-width: 38px;
                height: 38px;
                border-radius: 12px;
                background: #14213d;
                color: #ffd84d;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                font-size: 1.15rem;
                font-weight: 900;
                flex-shrink: 0;
            }
            .step-body {
                font-size: 1.05rem;
                font-weight: 700;
                color: #1e293b;
                line-height: 1.48;
            }
            .step-body b { color: #0f172a; }
            .kbd-big {
                display: inline-block;
                background: #ffffff;
                border: 2px solid #64748b;
                border-bottom-width: 4px;
                border-radius: 8px;
                padding: 1px 8px;
                font-weight: 900;
                color: #0f172a;
            }
            .portal-url-box {
                background: #eff6ff;
                border: 2.5px solid #3b82f6;
                border-radius: 14px;
                padding: 12px 14px;
                text-align: center;
                font-size: 1.05rem;
                font-weight: 900;
                color: #1d4ed8;
                margin-bottom: 14px;
            }
            .tv-tip-card {
                background: #fef9c3;
                border: 2.5px solid #eab308;
                border-radius: 16px;
                padding: 13px 15px;
                margin-top: 12px;
                color: #713f12;
                font-size: 0.98rem;
                font-weight: 800;
                line-height: 1.52;
            }
            .tv-tip-title {
                font-size: 1.04rem;
                font-weight: 900;
                color: #854d0e;
                margin-bottom: 6px;
            }
            .tv-tip-list {
                margin: 0;
                padding-left: 20px;
            }
            .tv-tip-list li {
                margin-bottom: 5px;
            }
            .tv-tip-list li:last-child {
                margin-bottom: 0;
            }
            .tv-preview-card {
                background: #f8fafc;
                border: 2.5px solid #94a3b8;
                border-radius: 16px;
                padding: 12px 14px;
                margin-top: 12px;
                text-align: center;
            }
            .tv-preview-title {
                font-size: 0.98rem;
                font-weight: 900;
                color: #14213d;
                margin-bottom: 8px;
            }
            .tv-preview-img {
                display: block;
                width: 100%;
                max-height: 240px;
                object-fit: contain;
                border-radius: 10px;
                background: #ffffff;
                border: 1.5px solid #cbd5e1;
            }

            /* Thanh lọc & Lưới STT Live */
            .stat-pills {
                display: flex;
                gap: 8px;
                flex-wrap: wrap;
                align-items: center;
            }
            .stat-chip {
                padding: 6px 12px;
                border-radius: 999px;
                font-size: 0.92rem;
                font-weight: 900;
            }
            .stat-chip.done { background: #dcfce7; color: #15803d; border: 2px solid #86efac; }
            .stat-chip.wait { background: #f1f5f9; color: #475569; border: 2px solid #cbd5e1; }

            .tv-filter-bar {
                display: flex;
                gap: 6px;
                flex-wrap: wrap;
                margin-bottom: 14px;
            }
            .tv-filter-btn {
                padding: 7px 14px;
                border-radius: 999px;
                background: #f1f5f9;
                color: #334155;
                border: 2px solid #cbd5e1;
                font-size: 0.9rem;
                font-weight: 800;
            }
            .tv-filter-btn.active {
                background: #14213d;
                color: #ffd84d;
                border-color: #14213d;
            }

            .live-grid {
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
                gap: 10px;
            }
            .live-tile {
                display: flex;
                align-items: center;
                gap: 9px;
                padding: 10px 11px;
                border-radius: 14px;
                background: #f8fafc;
                border: 2px solid #cbd5e1;
                transition: background 0.15s ease, border-color 0.15s ease, transform 0.1s ease;
                position: relative;
            }
            .live-tile.done {
                background: #dcfce7;
                border-color: #22c55e;
            }
            .live-tile.penalty-yellow {
                background: #fef9c3;
                border-color: #eab308;
                box-shadow: 0 0 0 2px rgba(234, 179, 8, 0.24);
            }
            .live-tile.penalty-red {
                background: #fee2e2;
                border-color: #dc2626;
                box-shadow: 0 0 0 2px rgba(220, 38, 38, 0.24);
            }
            .live-tile.quick-mode {
                cursor: pointer;
            }
            .live-tile.quick-mode:hover {
                transform: translateY(-1px);
                border-color: #ef4444;
            }
            .live-tile.shake-hit {
                animation: tvTileShake 0.45s ease;
            }
            @keyframes tvTileShake {
                0%, 100% { transform: translateX(0); }
                20% { transform: translateX(-6px); }
                40% { transform: translateX(6px); }
                60% { transform: translateX(-4px); }
                80% { transform: translateX(4px); }
            }
            .tile-stt {
                min-width: 34px;
                height: 34px;
                border-radius: 10px;
                background: #14213d;
                color: #ffd84d;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                font-size: 0.95rem;
                font-weight: 900;
                flex-shrink: 0;
            }
            .live-tile.done .tile-stt {
                background: #16a34a;
                color: #ffffff;
            }
            .live-tile.penalty-yellow .tile-stt {
                background: #ca8a04;
                color: #ffffff;
            }
            .live-tile.penalty-red .tile-stt {
                background: #dc2626;
                color: #ffffff;
            }
            .tile-info {
                flex: 1;
                min-width: 0;
            }
            .tile-name {
                font-size: 1rem;
                font-weight: 900;
                color: #0f172a;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            .tile-sub {
                font-size: 0.8rem;
                font-weight: 800;
                color: #64748b;
                margin-top: 2px;
            }
            .live-tile.done .tile-sub { color: #15803d; }

            .tile-actions {
                display: flex;
                align-items: center;
                gap: 4px;
                flex-shrink: 0;
            }
            .penalty-pill {
                display: inline-flex;
                align-items: center;
                gap: 3px;
                padding: 3px 7px;
                border-radius: 8px;
                font-size: 0.84rem;
                font-weight: 900;
                line-height: 1.1;
                white-space: nowrap;
            }
            .penalty-pill.yellow {
                background: #facc15;
                color: #713f12;
                border: 1.5px solid #ca8a04;
            }
            .penalty-pill.red {
                background: #dc2626;
                color: #ffffff;
                border: 1.5px solid #991b1b;
            }
            .btn-tile-pen {
                min-width: 30px;
                height: 30px;
                padding: 0 7px;
                border-radius: 8px;
                background: rgba(239, 68, 68, 0.1);
                color: #b91c1c;
                border: 1.5px solid rgba(239, 68, 68, 0.35);
                font-size: 0.82rem;
                font-weight: 900;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                opacity: 0.72;
                transition: opacity 0.12s ease, background 0.12s ease, transform 0.08s ease;
            }
            .live-tile:hover .btn-tile-pen,
            .live-tile.penalty-yellow .btn-tile-pen,
            .live-tile.penalty-red .btn-tile-pen,
            .live-tile.quick-mode .btn-tile-pen {
                opacity: 1;
            }
            .btn-tile-pen:hover {
                background: #dc2626;
                color: #ffffff;
                border-color: #991b1b;
            }
            .btn-tile-pen:active { transform: scale(0.94); }
            .btn-tile-undo {
                width: 28px;
                height: 28px;
                padding: 0;
                border-radius: 8px;
                background: #ffffff;
                color: #334155;
                border: 1.5px solid #94a3b8;
                font-size: 0.82rem;
                font-weight: 900;
                display: inline-flex;
                align-items: center;
                justify-content: center;
            }
            .btn-tile-undo:hover {
                background: #e2e8f0;
                color: #0f172a;
            }

            /* Nút chế độ trừ nhanh & thanh thông báo trừ ảo chữ to trên TV */
            .btn-nav.warn-active {
                background: #f59e0b;
                color: #14213d;
                border-color: #fde047;
            }
            .btn-nav.sound-off {
                opacity: 0.72;
            }
            .tv-filter-row {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                flex-wrap: wrap;
                margin-bottom: 14px;
            }
            .tv-filter-row .tv-filter-bar {
                margin-bottom: 0;
            }
            .tv-conduct-tools {
                display: flex;
                align-items: center;
                gap: 6px;
                flex-wrap: wrap;
            }
            .tv-tool-btn {
                padding: 6px 12px;
                border-radius: 999px;
                background: #fff7ed;
                color: #9a3412;
                border: 2px solid #fdba74;
                font-size: 0.85rem;
                font-weight: 900;
            }
            .tv-tool-btn:hover { background: #ffedd5; }
            .tv-tool-btn.active {
                background: #dc2626;
                color: #ffffff;
                border-color: #991b1b;
            }
            .tv-tool-btn.clear {
                background: #f1f5f9;
                color: #334155;
                border-color: #cbd5e1;
            }
            .tv-tool-btn.clear:hover { background: #e2e8f0; }

            .tv-penalty-banner {
                position: fixed;
                top: 66px;
                left: 50%;
                transform: translateX(-50%) translateY(-16px);
                z-index: 3000;
                padding: 14px 26px;
                border-radius: 18px;
                font-size: clamp(1.15rem, 2.2vw, 1.55rem);
                font-weight: 900;
                letter-spacing: 0.01em;
                box-shadow: 0 18px 42px rgba(15, 23, 42, 0.34);
                opacity: 0;
                pointer-events: none;
                transition: opacity 0.2s ease, transform 0.2s ease;
                text-align: center;
                max-width: min(92vw, 820px);
            }
            .tv-penalty-banner.show {
                opacity: 1;
                transform: translateX(-50%) translateY(0);
            }
            .tv-penalty-banner.yellow {
                background: #fef08a;
                color: #713f12;
                border: 4px solid #ca8a04;
            }
            .tv-penalty-banner.red {
                background: #dc2626;
                color: #ffffff;
                border: 4px solid #fef08a;
            }

            .gas-alert {
                background: #fffbeb;
                border: 2px solid #f59e0b;
                color: #92400e;
                border-radius: 14px;
                padding: 12px 14px;
                font-size: 0.92rem;
                font-weight: 800;
                margin-bottom: 14px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 10px;
                flex-wrap: wrap;
            }
            .gas-alert button {
                background: #d97706;
                color: #ffffff;
                padding: 7px 14px;
                border-radius: 10px;
                font-weight: 900;
                font-size: 0.86rem;
            }
        `;
        document.head.appendChild(st);
    }

    function initExamTeacherLesson(opts) {
        injectStyles();

        const CFG = window.EXAM_CONFIG;
        const termKey = String((opts && opts.termKey) || 'hk1').toLowerCase();
        const term = CFG ? CFG.getTerm(termKey) : { key: termKey, id: 'HK1_2026_2027', shortLabel: 'HK1', title: 'Kiểm tra Thực hành' };
        const grade = Number((opts && opts.grade) || 5);
        const lessonPath = String((opts && opts.lessonPath) || `khoi-${grade}/tiet-16`);
        const baseLessonKey = String((opts && opts.lessonKey) || `K${grade}_T16`);
        const lessonTitle = String((opts && opts.lessonTitle) || `Kiểm tra Thực hành Cuối ${term.shortLabel}`);
        const defaultClass = String((opts && opts.defaultClass) || `${grade}_1`);
        const gradeExam = CFG ? (term.grades[grade] || term.grades[5]) : { appName: grade === 4 ? 'PowerPoint' : 'Word', ext: grade === 4 ? 'pptx' : 'docx' };

        const params = new URLSearchParams(window.location.search);
        const urlClass = params.get('class') || params.get('lop');
        const initClass = (urlClass && /^[1-5]_\d+$/.test(urlClass)) ? urlClass : defaultClass;

        let initVoiceEnabled = true;
        try {
            if (sessionStorage.getItem(SS_VOICE_ENABLED) === '0') initVoiceEnabled = false;
        } catch (_) {}

        const state = {
            classId: initClass,
            weekFilter: 'all',
            students: [],
            submittedMap: {},
            penaltyMap: {}, // Trừ ảo trên TV: { [stt]: count } (1 = Thẻ vàng -1, >=2 = Thẻ đỏ -2,-3...)
            quickPenaltyMode: false,
            voiceEnabled: initVoiceEnabled,
            lastPenaltyStt: 0,
            bannerTimer: null,
            pollTimer: null,
            portalOpen: false
        };

        const filters = (CFG && Array.isArray(CFG.weekFilters))
            ? CFG.weekFilters
            : [
                { id: 'all', label: 'Tất cả' },
                { id: 'todo', label: 'Chưa nộp' }
            ];

        document.body.innerHTML = `
            <div id="setup-screen">
                <div class="setup-card">
                    <span class="setup-kicker">📝 ${esc(term.shortLabel)} · KHỐI ${grade} · ${esc(gradeExam.appName.toUpperCase())} (.${esc(gradeExam.ext)})</span>
                    <h1 class="setup-title">${esc(lessonTitle)}</h1>
                    <p class="setup-sub">Tự mở cổng <b>/vao/</b> khi bắt đầu. Nếu tuần này chưa thi hết lớp, sang tuần sau chỉ cần bấm lọc <b>Chưa nộp</b> để thi nốt các em còn lại.</p>

                    <div style="margin-bottom:18px;">
                        <label class="field-label" for="classSel">Chọn Lớp đang thi</label>
                        <select id="classSel" class="field-sel"></select>
                    </div>

                    <button type="button" id="btnStartExamSession" class="btn-start-lesson">
                        🚀 Bắt đầu &amp; Mở cổng /vao/
                    </button>

                    <div class="setup-secondary-row">
                        <a class="btn-ghost" href="../../gv/index.html">⬅️ Về Cổng GV</a>
                        <div style="display:flex;gap:8px;flex-wrap:wrap;">
                            <button type="button" id="btnSetupGas" class="btn-ghost">⚙️ Gắn link ExamHub.gs</button>
                            <button type="button" id="btnOpenStudentDirectSetup" class="btn-ghost">👁️ Mở trang HS (/thi/)</button>
                        </div>
                    </div>
                </div>
            </div>

            <div id="tvDashboard" class="hidden">
                <header class="top-nav">
                    <div class="top-lesson-meta">
                        <span class="meta-title">📝 ${esc(lessonTitle)}</span>
                        <span class="meta-pill" id="tvClassPill">Lớp 5/1</span>
                        <span class="meta-pill live" id="tvPortalPill">📡 Cổng /vao/: Đang mở</span>
                    </div>
                    <div class="nav-actions">
                        <button type="button" id="btnTvVoiceToggle" class="btn-nav" title="Bật/tắt đọc tên Tiếng Việt khi trừ ảo">🔊 Đọc tên</button>
                        <button type="button" id="btnTvRefresh" class="btn-nav">🔄 Làm mới</button>
                        <button type="button" id="btnTvOpenThi" class="btn-nav accent">👁️ Mở /thi/ (Đẩy bù)</button>
                        <button type="button" id="btnTvSwitchClass" class="btn-nav">🔁 Đổi lớp</button>
                        <button type="button" id="btnTvClosePortal" class="btn-nav danger">🔕 Đóng /vao/</button>
                    </div>
                </header>

                <div id="tvPenaltyBanner" class="tv-penalty-banner" aria-live="polite"></div>

                <main class="tv-stage">
                    <!-- CỘT TRÁI 1/3: QUY TRÌNH 3 BƯỚC CHỮ TO CHO CẢ LỚP NHÌN -->
                    <section class="tv-panel">
                        <div class="panel-head">
                            <h2 class="panel-title">📋 Quy trình làm bài thi</h2>
                        </div>
                        <div class="portal-url-box">🌐 Mở cổng: <b>/vao/</b> → Bấm <b>VÀO LÀM BÀI THI</b></div>

                        <div class="step-card">
                            <span class="step-num">1</span>
                            <div class="step-body">Chạm đúng <b>STT &amp; Họ tên</b> của em → Bấm <b>Đúng là em</b>.</div>
                        </div>
                        <div class="step-card">
                            <span class="step-num">2</span>
                            <div class="step-body"><b>Câu 13:</b> Làm 2 câu hỏi nhanh → Bấm <b>Xong Câu 13 → Tải bài Câu 14</b> (tệp tự tải về máy).</div>
                        </div>
                        <div class="step-card">
                            <span class="step-num">3</span>
                            <div class="step-body">
                                <b>Câu 14:</b> Mở tệp vừa tải → Bấm thanh vàng <span class="kbd-big">Enable Editing</span> → Làm bài trong <b>${esc(gradeExam.appName)}</b> → Bấm <span class="kbd-big">Ctrl + S</span> → <b>✋ Giơ tay gọi Thầy tới kiểm tra &amp; thu bài!</b>
                            </div>
                        </div>

                        <div class="tv-tip-card">
                            <div class="tv-tip-title">💡 Mẹo không cần kéo chuột bôi đen (dùng được mọi bản Office):</div>
                            <ul class="tv-tip-list">
                                ${grade === 4
                                    ? '<li>Đọc đề ở <b>khung vàng bên trái</b>, sửa chữ ở <b>phần trắng bên phải</b> (ngay trên 1 trang duy nhất).</li>' +
                                      '<li><b>Chọn hết chữ trong khung:</b> Nháy chuột vào chữ → bấm <span class="kbd-big">Ctrl + A</span> → nhấc tay khỏi bàn phím → bấm <b>B</b> / đổi <b>Màu</b> / bấm <b>Bullets</b>.</li>'
                                    : '<li><b>Chọn cả dòng Tiêu đề:</b> Nháy <b>3 lần liên tiếp</b> vào tiêu đề (hoặc bấm 1 cái ở <b>lề trắng bên trái</b>) → nhấc tay khỏi bàn phím → bấm <b>B</b> và đổi <b>Màu</b>.</li>' +
                                      '<li><b>Đặt ảnh Square:</b> Nháy vào ảnh → thẻ <b>Format / Picture Format</b> trên cùng → <b>Wrap Text</b> → <b>Square</b> (hoặc nút nổi góc ảnh nếu có).</li>'}
                                <li><b>Lỡ xóa mất chữ hoặc hình?</b> Đừng bấm lưu! Bấm ngay <b>mũi tên quay ngược (<span class="kbd-big">↶</span>)</b> ở góc trên cùng bên trái cửa sổ.</li>
                            </ul>
                        </div>

                        <div id="tvPreviewCard" class="tv-preview-card hidden">
                            <div class="tv-preview-title">🖼️ Ảnh minh họa kết quả mẫu Câu 14</div>
                            <img id="tvPreviewImg" class="tv-preview-img" alt="Kết quả mẫu Câu 14">
                        </div>
                    </section>

                    <!-- CỘT PHẢI 2/3: BẢNG TIẾN ĐỘ NỘP BÀI LIVE THEO STT (ẨN ĐIỂM) -->
                    <section class="tv-panel">
                        <div class="panel-head">
                            <h2 class="panel-title">📡 Tiến độ nộp bài Live</h2>
                            <div class="stat-pills">
                                <span class="stat-chip done" id="tvDoneCount">✅ Đã nộp: 0</span>
                                <span class="stat-chip wait" id="tvWaitCount">⏳ Chờ thi: 0</span>
                            </div>
                        </div>

                        <div id="tvGasAlert" class="gas-alert hidden">
                            <span>⚠️ Chưa gắn link <b>ExamHub.gs</b> nên chưa đọc được tiến độ nộp bài từ Google Sheets.</span>
                            <button type="button" id="btnTvSetGas">Gắn link ngay</button>
                        </div>

                        <div class="tv-filter-row">
                            <div id="tvFilterBar" class="tv-filter-bar"></div>
                            <div class="tv-conduct-tools">
                                <button type="button" id="btnTvQuickPenalty" class="tv-tool-btn" title="Bật để chạm thẳng vào ô học sinh là trừ -1 ngay">🤫 Bấm ô trừ nhanh: Tắt</button>
                                <button type="button" id="btnTvClearPenalties" class="tv-tool-btn clear hidden" title="Gỡ toàn bộ thẻ vàng/đỏ trừ ảo của lớp này">🧹 Gỡ hết thẻ</button>
                            </div>
                        </div>
                        <div id="tvLiveGrid" class="live-grid"></div>
                    </section>
                </main>
            </div>
        `;

        // Gắn ảnh minh họa kết quả mẫu trên TV (tự hiện ngay khi có ảnh trong assets/images/minh-hoa/)
        const tvPreviewCard = document.getElementById('tvPreviewCard');
        const tvPreviewImg = document.getElementById('tvPreviewImg');
        const firstVariant = CFG ? CFG.getVariantForStudent(termKey, grade, 1) : null;
        const previewFile = (firstVariant && firstVariant.c14 && firstVariant.c14.resultPreviewFile) || '';
        if (tvPreviewCard && tvPreviewImg && previewFile) {
            tvPreviewImg.onload = () => tvPreviewCard.classList.remove('hidden');
            tvPreviewImg.onerror = () => tvPreviewCard.classList.add('hidden');
            tvPreviewImg.src = ['..', '..', 'assets', 'images', 'minh-hoa', previewFile].join('/');
        }

        // Nạp dropdown lớp
        const classSel = document.getElementById('classSel');
        if (typeof window.renderAllClassOptions === 'function') {
            classSel.innerHTML = window.renderAllClassOptions(state.classId);
        } else {
            classSel.innerHTML = `<option value="${esc(state.classId)}">Lớp ${esc(state.classId.replace('_', '/'))}</option>`;
        }
        classSel.value = state.classId;

        function buildStudentPageHref() {
            const entry = window.location.protocol === 'file:' ? '/index.html' : '/';
            const q = new URLSearchParams({ ky: term.key, khoi: String(grade), lop: state.classId });
            if (state.weekFilter && state.weekFilter !== 'all') q.set('tuan', state.weekFilter);
            return `../../thi${entry}?${q.toString()}`;
        }

        function penaltyStorageKey(classId) {
            return `bgtieu_hoc_exam_tv_penalty_${term.id}_${classId}`;
        }

        function loadPenaltyMap(classId) {
            try {
                const raw = sessionStorage.getItem(penaltyStorageKey(classId));
                const parsed = raw ? JSON.parse(raw) : {};
                return (parsed && typeof parsed === 'object') ? parsed : {};
            } catch (_) {
                return {};
            }
        }

        function savePenaltyMap() {
            try {
                sessionStorage.setItem(penaltyStorageKey(state.classId), JSON.stringify(state.penaltyMap || {}));
            } catch (_) {}
        }

        function updateConductControlButtons() {
            const voiceBtn = document.getElementById('btnTvVoiceToggle');
            if (voiceBtn) {
                voiceBtn.textContent = state.voiceEnabled ? '🔊 Đọc tên' : '🔇 Tắt tiếng';
                voiceBtn.classList.toggle('sound-off', !state.voiceEnabled);
            }
            const quickBtn = document.getElementById('btnTvQuickPenalty');
            if (quickBtn) {
                quickBtn.textContent = state.quickPenaltyMode ? '🤫 Bấm ô trừ nhanh: BẬT' : '🤫 Bấm ô trừ nhanh: Tắt';
                quickBtn.classList.toggle('active', state.quickPenaltyMode);
            }
            const clearBtn = document.getElementById('btnTvClearPenalties');
            if (clearBtn) {
                const penalizedCount = Object.values(state.penaltyMap || {}).filter(v => Number(v) > 0).length;
                clearBtn.classList.toggle('hidden', penalizedCount === 0);
                if (penalizedCount > 0) {
                    clearBtn.textContent = `🧹 Gỡ hết thẻ (${penalizedCount})`;
                }
            }
        }

        function showPenaltyBanner(student, count) {
            const el = document.getElementById('tvPenaltyBanner');
            if (!el || !student) return;
            const isRed = count >= 2;
            const cardLabel = isRed ? `🟥 THẺ ĐỎ (-${count})` : `🟨 THẺ VÀNG (-${count})`;
            el.className = `tv-penalty-banner ${isRed ? 'red' : 'yellow'} show`;
            el.textContent = `${cardLabel} · Trừ điểm bạn ${pad2(student.stt)} – ${student.name}`;
            if (state.bannerTimer) clearTimeout(state.bannerTimer);
            state.bannerTimer = setTimeout(() => {
                el.classList.remove('show');
            }, 3200);
        }

        function applyVirtualPenalty(stt) {
            const student = state.students.find(x => Number(x.stt) === Number(stt));
            if (!student) return;
            const key = String(student.stt);
            const nextCount = (Number(state.penaltyMap[key]) || 0) + 1;
            state.penaltyMap[key] = nextCount;
            state.lastPenaltyStt = student.stt;
            savePenaltyMap();
            updateConductControlButtons();
            renderLiveGrid();
            showPenaltyBanner(student, nextCount);
            speakPenaltyName(student.name, nextCount >= 2, state.voiceEnabled);
            setTimeout(() => {
                if (state.lastPenaltyStt === student.stt) state.lastPenaltyStt = 0;
            }, 500);
        }

        function undoVirtualPenalty(stt) {
            const key = String(stt);
            const cur = Number(state.penaltyMap[key]) || 0;
            if (cur <= 1) delete state.penaltyMap[key];
            else state.penaltyMap[key] = cur - 1;
            savePenaltyMap();
            updateConductControlButtons();
            renderLiveGrid();
        }

        function loadRoster() {
            const raw = (window.SCHOOL_STUDENTS_2026_2027 && window.SCHOOL_STUDENTS_2026_2027[state.classId]) || [];
            state.students = raw.map((item, idx) => ({
                stt: idx + 1,
                name: typeof item === 'string' ? item : String(item.hoTen || item.name || ('Học sinh ' + (idx + 1))).trim()
            }));
        }

        function renderFilterBar() {
            const bar = document.getElementById('tvFilterBar');
            const todoCnt = state.students.filter(s => !state.submittedMap[String(s.stt)]).length;
            bar.innerHTML = filters.map(f => {
                const label = f.id === 'todo' ? `${f.label} (${todoCnt})` : f.label;
                return `<button type="button" class="tv-filter-btn ${state.weekFilter === f.id ? 'active' : ''}" data-fid="${esc(f.id)}">${esc(label)}</button>`;
            }).join('');
            bar.querySelectorAll('.tv-filter-btn').forEach(btn => {
                btn.onclick = () => {
                    state.weekFilter = btn.dataset.fid;
                    renderFilterBar();
                    renderLiveGrid();
                    publishRoomToVao(true);
                };
            });
        }

        function renderLiveGrid() {
            const fObj = filters.find(f => f.id === state.weekFilter) || filters[0];
            const list = state.students.filter(s => {
                if (fObj.id === 'todo' && state.submittedMap[String(s.stt)]) return false;
                if (typeof fObj.min === 'number' && (s.stt < fObj.min || s.stt > fObj.max)) return false;
                return true;
            });

            const doneInList = list.filter(s => !!state.submittedMap[String(s.stt)]).length;
            const totalDoneAll = state.students.filter(s => !!state.submittedMap[String(s.stt)]).length;
            document.getElementById('tvDoneCount').textContent = `✅ Đã nộp: ${fObj.id === 'todo' ? totalDoneAll : doneInList}/${fObj.id === 'todo' ? state.students.length : list.length}`;
            document.getElementById('tvWaitCount').textContent = `⏳ Chờ thi: ${list.length - doneInList}`;

            const grid = document.getElementById('tvLiveGrid');
            if (list.length === 0) {
                grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:30px;font-size:1.1rem;font-weight:900;color:#15803d;">🎉 Tất cả học sinh trong nhóm này đã nộp bài!</div>';
                return;
            }
            grid.innerHTML = list.map(s => {
                const sub = state.submittedMap[String(s.stt)];
                const pen = Number(state.penaltyMap[String(s.stt)]) || 0;
                const penCls = pen >= 2 ? 'penalty-red' : (pen === 1 ? 'penalty-yellow' : '');
                const quickCls = state.quickPenaltyMode ? 'quick-mode' : '';
                const shakeCls = (state.lastPenaltyStt === s.stt) ? 'shake-hit' : '';
                const badgeHtml = pen > 0
                    ? `<span class="penalty-pill ${pen >= 2 ? 'red' : 'yellow'}" title="${pen >= 2 ? 'Thẻ đỏ (trừ ảo)' : 'Thẻ vàng (trừ ảo)'}">${pen >= 2 ? '🟥' : '🟨'} -${pen}</span>`
                    : '';
                const undoHtml = pen > 0
                    ? `<button type="button" class="btn-tile-undo" data-undo-stt="${s.stt}" title="Gỡ 1 lần nhắc (hoàn +1)">↩️</button>`
                    : '';
                return `
                    <div class="live-tile ${sub ? 'done' : ''} ${penCls} ${quickCls} ${shakeCls}" data-tile-stt="${s.stt}">
                        <span class="tile-stt">${pad2(s.stt)}</span>
                        <div class="tile-info">
                            <div class="tile-name">${esc(s.name)}${s.isExtra ? ' <span style="font-size:0.75rem;color:#b45309;font-weight:900;">(Mới)</span>' : ''}</div>
                            <div class="tile-sub">${sub ? ('✅ Đã nộp · ' + esc(sub.displayTime || 'Xong')) : '⏳ Chưa nộp'}</div>
                        </div>
                        <div class="tile-actions">
                            ${badgeHtml}
                            ${undoHtml}
                            <button type="button" class="btn-tile-pen" data-pen-stt="${s.stt}" title="Trừ ảo -1 (Thẻ vàng / Thẻ đỏ & đọc tên)">-1</button>
                        </div>
                    </div>
                `;
            }).join('');

            grid.querySelectorAll('[data-pen-stt]').forEach(btn => {
                btn.onclick = (e) => {
                    e.stopPropagation();
                    applyVirtualPenalty(Number(btn.dataset.penStt));
                };
            });
            grid.querySelectorAll('[data-undo-stt]').forEach(btn => {
                btn.onclick = (e) => {
                    e.stopPropagation();
                    undoVirtualPenalty(Number(btn.dataset.undoStt));
                };
            });
            if (state.quickPenaltyMode) {
                grid.querySelectorAll('[data-tile-stt]').forEach(tile => {
                    tile.onclick = () => applyVirtualPenalty(Number(tile.dataset.tileStt));
                });
            }
        }

        async function fetchStatus(silent) {
            const gasUrl = getExamGasUrl();
            document.getElementById('tvGasAlert').classList.toggle('hidden', Boolean(gasUrl));
            if (!gasUrl) return;
            try {
                const res = await fetch(`${gasUrl}?action=status&examId=${encodeURIComponent(term.id)}&classId=${encodeURIComponent(state.classId)}&_t=${Date.now()}`, { cache: 'no-store' });
                const json = await res.json();
                if (json && json.status === 'success' && Array.isArray(json.submitted)) {
                    const nextMap = {};
                    const existingStts = new Set(state.students.map(s => Number(s.stt)));
                    let addedWalkIn = false;
                    json.submitted.forEach(it => {
                        const sNum = Number(it.stt) || 0;
                        nextMap[String(sNum)] = { displayTime: it.displayTime || '', submitCount: it.submitCount || 1 };
                        if (sNum > 0 && !existingStts.has(sNum) && it.studentName) {
                            state.students.push({ stt: sNum, name: String(it.studentName).trim(), isExtra: true });
                            existingStts.add(sNum);
                            addedWalkIn = true;
                        }
                    });
                    if (addedWalkIn) {
                        state.students.sort((a, b) => a.stt - b.stt);
                    }
                    state.submittedMap = nextMap;
                    renderFilterBar();
                    renderLiveGrid();
                    if (!silent && typeof window.showToast === 'function') {
                        window.showToast(`🔄 Đã cập nhật: ${json.submitted.length} em đã nộp!`, 'ok');
                    }
                }
            } catch (err) {
                if (!silent && typeof window.showToast === 'function') {
                    window.showToast('⚠️ Chưa tải được trạng thái: ' + err.message, 'warn');
                }
            }
        }

        async function publishRoomToVao(silent) {
            const pill = document.getElementById('tvPortalPill');
            if (!window.TeamHub || typeof window.TeamHub.publishActiveRoom !== 'function') {
                if (pill) pill.textContent = '⚠️ Chưa nạp TeamHub';
                return false;
            }
            const fObj = filters.find(f => f.id === state.weekFilter) || filters[0];
            const filterSuffix = (state.weekFilter && state.weekFilter !== 'all') ? `__${state.weekFilter.toUpperCase()}` : '';
            const fullKey = `${baseLessonKey}${filterSuffix}`;
            const titleWithFilter = (state.weekFilter && state.weekFilter !== 'all')
                ? `${lessonTitle} (${fObj.label})`
                : lessonTitle;

            const ok = await window.TeamHub.publishActiveRoom({
                lessonPath,
                lessonKey: fullKey,
                lessonTitle: titleWithFilter,
                classId: state.classId,
                subjectId: 'tin-hoc',
                hasStudentPage: true,
                silent: !!silent
            });
            state.portalOpen = !!ok;
            if (pill) {
                pill.textContent = ok ? '🟢 Cổng /vao/: Đang mở' : '⚠️ Cổng /vao/: Chưa mở được';
                pill.classList.toggle('live', !!ok);
            }
            return ok;
        }

        function promptSetExamGasUrl() {
            const cur = getExamGasUrl();
            const next = window.prompt('Dán URL Web App ExamHub.gs (đuôi /exec) để theo dõi tiến độ nộp bài:', cur);
            if (next === null) return;
            try {
                if (next.trim()) localStorage.setItem(LS_GAS_URL, next.trim());
                else localStorage.removeItem(LS_GAS_URL);
            } catch (_) {}
            if (typeof window.showToast === 'function') {
                window.showToast('✅ Đã lưu link ExamHub.gs!', 'ok');
            }
            fetchStatus(false);
        }

        async function startSession() {
            state.classId = classSel.value || state.classId;
            state.weekFilter = 'all';
            state.submittedMap = {};
            state.penaltyMap = loadPenaltyMap(state.classId);
            state.lastPenaltyStt = 0;

            document.getElementById('setup-screen').classList.add('hidden');
            document.getElementById('tvDashboard').classList.remove('hidden');
            document.getElementById('tvClassPill').textContent = `Lớp ${state.classId.replace('_', '/')}`;

            loadRoster();
            updateConductControlButtons();
            renderFilterBar();
            renderLiveGrid();
            await publishRoomToVao(false);
            await fetchStatus(true);

            if (state.pollTimer) clearInterval(state.pollTimer);
            state.pollTimer = setInterval(() => {
                if (!document.hidden) fetchStatus(true);
            }, 8000);
        }

        // Gắn sự kiện
        document.getElementById('btnStartExamSession').onclick = startSession;
        document.getElementById('btnSetupGas').onclick = promptSetExamGasUrl;
        document.getElementById('btnTvSetGas').onclick = promptSetExamGasUrl;

        document.getElementById('btnTvVoiceToggle').onclick = () => {
            state.voiceEnabled = !state.voiceEnabled;
            try { sessionStorage.setItem(SS_VOICE_ENABLED, state.voiceEnabled ? '1' : '0'); } catch (_) {}
            if (!state.voiceEnabled && typeof window.speechSynthesis !== 'undefined') {
                try { window.speechSynthesis.cancel(); } catch (_) {}
            }
            updateConductControlButtons();
        };
        document.getElementById('btnTvQuickPenalty').onclick = () => {
            state.quickPenaltyMode = !state.quickPenaltyMode;
            updateConductControlButtons();
            renderLiveGrid();
        };
        document.getElementById('btnTvClearPenalties').onclick = () => {
            state.penaltyMap = {};
            savePenaltyMap();
            updateConductControlButtons();
            renderLiveGrid();
            if (typeof window.showToast === 'function') {
                window.showToast('🧹 Đã gỡ toàn bộ thẻ vàng/đỏ trừ ảo của lớp!', 'ok');
            }
        };

        document.getElementById('btnOpenStudentDirectSetup').onclick = () => {
            state.classId = classSel.value || state.classId;
            state.weekFilter = 'all';
            window.open(buildStudentPageHref(), '_blank');
        };
        document.getElementById('btnTvOpenThi').onclick = () => {
            window.open(buildStudentPageHref(), '_blank');
        };
        document.getElementById('btnTvRefresh').onclick = () => fetchStatus(false);
        document.getElementById('btnTvSwitchClass').onclick = () => {
            if (state.pollTimer) { clearInterval(state.pollTimer); state.pollTimer = null; }
            if (state.bannerTimer) { clearTimeout(state.bannerTimer); state.bannerTimer = null; }
            const banner = document.getElementById('tvPenaltyBanner');
            if (banner) banner.classList.remove('show');
            classSel.value = state.classId;
            document.getElementById('tvDashboard').classList.add('hidden');
            document.getElementById('setup-screen').classList.remove('hidden');
        };
        document.getElementById('btnTvClosePortal').onclick = async () => {
            if (window.TeamHub && typeof window.TeamHub.closePortalRoom === 'function') {
                const ok = await window.TeamHub.closePortalRoom();
                if (ok) {
                    const pill = document.getElementById('tvPortalPill');
                    if (pill) {
                        pill.textContent = '🔕 Cổng /vao/: Đã đóng';
                        pill.classList.remove('live');
                    }
                }
            }
        };
    }

    window.ExamTeacher = { init: initExamTeacherLesson };
})(window, document);
