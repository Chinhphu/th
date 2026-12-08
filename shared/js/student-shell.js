/**
 * =========================================================================
 * STUDENT-SHELL.JS - BỘ KHUNG ĐỘC LẬP CHO TRANG HỌC SINH (hoc-sinh.html)
 * =========================================================================
 * Kiến trúc V3.1 (Zero-PC-Number — Phi Số Máy, Tách biệt 100% Role Học sinh):
 *  - Chỉ nạp trên hoc-sinh.html: KHÔNG chứa bất kỳ giao diện/đáp án/công cụ GV nào.
 *  - Định danh phi số máy (Stateless PC):
 *      + Chỉ cần 2 chạm: (1) Chọn Tổ 1..6 + (2) Chạm chọn Tên các bạn ngồi chung máy
 *      + Tự sinh Mã Nhóm Tất Định (GRP-TX-HASH) để chống đè bài & khôi phục đám mây khi đổi máy hỏng!
 *  - Hỗ trợ 2 kiểu sân khấu chuẩn:
 *      + 'full-focus'   : Sân chơi rộng cho Game Chuột / Bàn phím / Trắc nghiệm / Truyện
 *      + 'split-screen' : Cột đơn gọn (~580px) để chia đôi màn hình (Win + Mũi tên trái)
 *                         cạnh Microsoft Word / PowerPoint / Paint.
 *  - Tích hợp sẵn tiện ích: Nhắc luân phiên cầm chuột (khi 2-4 HS ngồi ghép), Khóa chống bấm đúp
 *    tải tệp (4s), Dải hướng dẫn Downloads, Checklist tự lưu theo Mã Nhóm, và Auto-Sync / Cloud Resume.
 * =========================================================================
 */
(function (window, document) {
    'use strict';

    if (typeof window === 'undefined' || typeof document === 'undefined') return;

    const LS_PC_STATION_KEY = 'bgtieu_hoc_teamhub_pc_station_v1';
    const LS_STUDENT_PROGRESS_PREFIX = 'bgtieu_hoc_st_v3_';

    function esc(s) {
        return String(s == null ? '' : s)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function getTodayIso() {
        const d = new Date();
        const pad = n => String(n).padStart(2, '0');
        return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    }

    function injectStudentShellStyles() {
        if (document.getElementById('ss-v3-styles')) return;
        const st = document.createElement('style');
        st.id = 'ss-v3-styles';
        st.textContent = `
            *, *::before, *::after { box-sizing: border-box; }
            html {
                scroll-padding-top: 76px;
            }
            html, body {
                margin: 0;
                padding: 0;
                min-height: 100vh;
                height: auto !important;
                overflow-y: auto !important;
                font-family: 'Be Vietnam Pro', 'Quicksand', 'Nunito', system-ui, sans-serif;
                background: #f1f5f9;
                color: #0f172a;
            }
            button, input, select { font-family: inherit; }
            button { cursor: pointer; border: 0; }
            button:disabled { opacity: 0.5; cursor: not-allowed; }

            /* Topbar 48px cố định tuyệt đối trên đỉnh dù cuộn trang */
            #ss-topbar {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                width: 100%;
                min-height: 48px;
                background: #14213d;
                color: #ffffff;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                padding: 6px 12px;
                z-index: 9000;
                box-shadow: 0 3px 10px rgba(15, 23, 42, 0.22);
                flex-wrap: wrap;
            }
            .ss-tb-left, .ss-tb-right {
                display: flex;
                align-items: center;
                gap: 6px;
                min-width: 0;
                flex-wrap: wrap;
            }
            .ss-badge-pc {
                background: rgba(255, 216, 77, 0.16);
                color: #ffd84d;
                border: 1.5px solid rgba(255, 216, 77, 0.45);
                padding: 3px 9px;
                border-radius: 999px;
                font-size: 0.8rem;
                font-weight: 900;
                white-space: nowrap;
            }
            .ss-badge-members {
                font-size: 0.86rem;
                font-weight: 800;
                color: #e2e8f0;
                max-width: 260px;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            .ss-turn-picker {
                display: inline-flex;
                align-items: center;
                gap: 5px;
                background: linear-gradient(135deg, #facc15, #f59e0b);
                color: #1e1b4b;
                border: 2px solid #fef08a;
                padding: 3px 6px 3px 10px;
                border-radius: 999px;
                font-size: 0.84rem;
                font-weight: 900;
                white-space: nowrap;
                box-shadow: 0 2px 8px rgba(250, 204, 21, 0.28);
            }
            .ss-turn-select {
                background: #ffffff;
                color: #0f172a;
                border: 1.5px solid #b45309;
                border-radius: 999px;
                padding: 2px 10px 2px 8px;
                font-size: 0.84rem;
                font-weight: 900;
                cursor: pointer;
                max-width: 210px;
            }
            .ss-turn-select:focus { outline: 2px solid #14213d; }
            .ss-btn-edit-who {
                background: rgba(255, 255, 255, 0.16);
                color: #f8fafc;
                border: 1.5px solid rgba(255, 255, 255, 0.25);
                border-radius: 999px;
                padding: 4px 10px;
                font-size: 0.78rem;
                font-weight: 800;
            }
            .ss-btn-edit-who:hover { background: rgba(255, 255, 255, 0.26); }
            .ss-prog-pill {
                background: rgba(56, 189, 248, 0.18);
                color: #bae6fd;
                border: 1px solid rgba(56, 189, 248, 0.35);
                padding: 3px 10px;
                border-radius: 999px;
                font-size: 0.8rem;
                font-weight: 900;
                white-space: nowrap;
            }
            .ss-sync-pill {
                display: inline-flex;
                align-items: center;
                gap: 6px;
                font-size: 0.78rem;
                font-weight: 800;
                padding: 4px 10px;
                border-radius: 999px;
                background: rgba(255, 255, 255, 0.12);
                color: #f8fafc;
                white-space: nowrap;
            }
            .ss-sync-pill.ok { background: rgba(22, 163, 74, 0.28); color: #bbf7d0; }
            .ss-sync-pill.pending { background: rgba(245, 158, 11, 0.28); color: #fde68a; }
            .ss-sync-dot {
                width: 8px;
                height: 8px;
                border-radius: 50%;
                background: #22c55e;
                display: inline-block;
            }
            .ss-sync-pill.pending .ss-sync-dot { background: #f97316; }

            /* Stage Container (Mở rộng 94% thoáng mắt khi toàn màn hình, tự co mượt khi chia đôi Win + Left) */
            #ss-stage-wrap {
                width: 94%;
                margin: 0 auto;
                padding: 14px 0 48px;
            }
            #ss-stage-wrap.layout-split { max-width: 960px; }
            #ss-stage-wrap.layout-full { max-width: 1060px; }

            /* Entry Gate Overlay (2-touch student entry) */
            #ss-entry-gate {
                position: fixed;
                inset: 0;
                background: radial-gradient(circle at 20% 15%, #e0f2fe 0%, #f1f5f9 60%, #fef3c7 100%);
                z-index: 9500;
                display: flex;
                align-items: flex-start;
                justify-content: center;
                padding: 10px 14px;
                overflow-y: auto;
            }
            /* Thẻ cổng vào lớp tự co vừa 1 màn hình (1366×768): chỉ ô danh sách tên co giãn, KHÔNG còn 2 thanh cuộn lồng nhau */
            .ss-gate-card {
                width: 100%;
                max-width: 760px;
                max-height: calc(100vh - 20px);
                display: flex;
                flex-direction: column;
                background: #ffffff;
                border: 3.5px solid #14213d;
                border-radius: 24px;
                padding: 16px 20px 14px;
                box-shadow: 0 20px 50px rgba(20, 33, 61, 0.16);
                margin: auto;
            }
            .ss-gate-card > * { flex-shrink: 0; }
            .ss-gate-head {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                flex-wrap: wrap;
                padding-bottom: 10px;
                border-bottom: 2px dashed #cbd5e1;
                margin-bottom: 8px;
            }
            .ss-pc-box {
                display: inline-flex;
                align-items: center;
                gap: 6px;
                background: #eff6ff;
                border: 2px solid #60a5fa;
                border-radius: 12px;
                padding: 6px 10px;
                font-weight: 900;
                font-size: 0.9rem;
                color: #1e3a8a;
            }
            .ss-step-label {
                font-size: 0.96rem;
                font-weight: 900;
                color: #0f172a;
                margin: 12px 0 8px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                flex-wrap: wrap;
            }
            .ss-team-grid {
                display: grid;
                grid-template-columns: repeat(6, minmax(0, 1fr));
                gap: 10px;
                padding: 4px;
                border-radius: 18px;
                border: 2.5px dashed transparent;
            }
            .ss-team-grid.need-pick {
                border-color: #f59e0b;
                background: #fffbeb;
            }
            @keyframes ssShake {
                0%, 100% { transform: translateX(0); }
                20%, 60% { transform: translateX(-8px); }
                40%, 80% { transform: translateX(8px); }
            }
            .ss-shake { animation: ssShake 0.42s ease; border-color: #ef4444 !important; background: #fef2f2 !important; }
            .ss-team-pill {
                min-height: 48px;
                padding: 11px 10px;
                border-radius: 14px;
                border: 2.5px solid #cbd5e1;
                background: #f8fafc;
                font-weight: 900;
                font-size: 1rem;
                color: #1e293b;
                text-align: center;
                box-shadow: 0 4px 0 #cbd5e1;
                transition: transform 0.1s ease, box-shadow 0.1s ease, background 0.12s ease;
            }
            .ss-team-pill:hover { border-color: #3b82f6; background: #eff6ff; }
            .ss-team-pill:active { transform: translateY(3px); box-shadow: 0 1px 0 #cbd5e1; }
            .ss-team-pill.active {
                background: #14213d;
                border-color: #14213d;
                color: #ffd84d;
                box-shadow: 0 4px 0 #020617;
            }
            .ss-names-grid {
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(185px, 1fr));
                align-content: start;
                gap: 10px;
                flex: 1 1 auto !important;
                min-height: 150px;
                max-height: 310px;
                overflow-y: auto;
                padding: 10px;
                background: #f8fafc;
                border: 2px solid #cbd5e1;
                border-radius: 15px;
            }
            .ss-quick-box {
                margin: 12px 0 4px;
                padding: 10px 12px;
                border-radius: 16px;
                background: #eff6ff;
                border: 2px dashed #60a5fa;
                text-align: center;
            }
            .ss-btn-quick {
                width: 100%;
                min-height: 54px;
                padding: 12px 18px;
                border-radius: 14px;
                border: 2.5px solid #1e40af;
                background: linear-gradient(180deg, #3b82f6 0%, #2563eb 100%);
                color: #ffffff;
                font-size: 1.08rem;
                font-weight: 900;
                box-shadow: 0 4px 0 #1e40af;
                transition: transform 0.1s ease, box-shadow 0.1s ease;
            }
            .ss-btn-quick:active { transform: translateY(3px); box-shadow: 0 1px 0 #1e40af; }
            .ss-quick-hint {
                margin-top: 6px;
                font-size: 0.82rem;
                font-weight: 800;
                color: #1e3a8a;
            }
            .ss-alpha-bar {
                display: flex;
                flex-wrap: wrap;
                gap: 6px;
                margin-bottom: 8px;
            }
            .ss-alpha-btn {
                padding: 6px 11px;
                min-height: 34px;
                border-radius: 999px;
                border: 2px solid #cbd5e1;
                background: #ffffff;
                color: #334155;
                font-size: 0.84rem;
                font-weight: 900;
            }
            .ss-alpha-btn.active {
                background: #14213d;
                border-color: #14213d;
                color: #ffd84d;
            }
            .ss-picked-strip {
                display: flex;
                flex-wrap: wrap;
                gap: 6px;
                margin-bottom: 8px;
            }
            .ss-picked-strip:empty { display: none; }
            .ss-picked-chip {
                display: inline-flex;
                align-items: center;
                gap: 5px;
                padding: 4px 10px;
                border-radius: 999px;
                background: #dcfce7;
                border: 1.5px solid #16a34a;
                color: #14532d;
                font-size: 0.84rem;
                font-weight: 900;
            }
            .ss-btn-anon-warn {
                background: linear-gradient(135deg, #facc15, #f59e0b);
                color: #1e1b4b;
                border: 2px solid #fef08a;
                border-radius: 999px;
                padding: 4px 12px;
                font-size: 0.82rem;
                font-weight: 900;
                white-space: nowrap;
            }
            #ss-quick-roster-bar {
                width: 94%;
                max-width: 960px;
                margin: 10px auto 0;
            }
            .ss-roster-nudge {
                background: #fffbeb;
                border: 2.5px solid #f59e0b;
                border-radius: 16px;
                padding: 10px 14px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 10px;
                flex-wrap: wrap;
                font-size: 0.96rem;
                font-weight: 800;
                color: #92400e;
            }
            .ss-roster-nudge.urgent {
                background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
                border-width: 3px;
                padding: 14px 16px;
                box-shadow: 0 6px 18px rgba(245, 158, 11, 0.25);
            }
            .ss-roster-nudge-btn {
                min-height: 44px;
                padding: 8px 16px;
                border-radius: 12px;
                border: 2px solid #92400e;
                background: #f59e0b;
                color: #ffffff;
                font-size: 0.96rem;
                font-weight: 900;
                box-shadow: 0 3px 0 #92400e;
                white-space: nowrap;
            }
            .ss-roster-nudge.urgent .ss-roster-nudge-btn {
                width: 100%;
                min-height: 52px;
                font-size: 1.06rem;
                background: linear-gradient(180deg, #ea580c 0%, #c2410c 100%);
                border-color: #7c2d12;
                box-shadow: 0 4px 0 #7c2d12;
            }
            .ss-name-btn {
                display: flex;
                align-items: center;
                gap: 8px;
                min-height: 48px;
                padding: 10px 12px;
                border-radius: 14px;
                border: 2px solid #cbd5e1;
                background: #ffffff;
                font-size: 0.96rem;
                font-weight: 800;
                color: #0f172a;
                text-align: left;
                box-shadow: 0 3px 0 #cbd5e1;
                transition: transform 0.1s ease, box-shadow 0.1s ease;
            }
            .ss-name-btn:hover { border-color: #60a5fa; background: #eff6ff; }
            .ss-name-btn:active { transform: translateY(2px); box-shadow: 0 1px 0 #cbd5e1; }
            .ss-name-btn.picked {
                background: #dcfce7;
                border-color: #16a34a;
                color: #14532d;
                box-shadow: 0 3px 0 #15803d;
            }
            .ss-btn-start {
                margin-top: 18px;
                width: 100%;
                min-height: 60px;
                padding: 16px 24px;
                border-radius: 16px;
                border: 3px solid #14532d;
                background: linear-gradient(180deg, #22c55e 0%, #16a34a 100%);
                color: #ffffff;
                font-size: 1.24rem;
                font-weight: 900;
                box-shadow: 0 5px 0 #14532d;
                transition: transform 0.1s ease, box-shadow 0.1s ease;
            }
            .ss-btn-start:active {
                transform: translateY(4px);
                box-shadow: 0 1px 0 #14532d;
            }
            .ss-btn-start.is-quick {
                border-color: #1e40af;
                background: linear-gradient(180deg, #3b82f6 0%, #2563eb 100%);
                box-shadow: 0 5px 0 #1e40af;
            }
            .ss-btn-start.is-locked {
                border-color: #94a3b8;
                background: #e2e8f0;
                color: #475569;
                box-shadow: 0 5px 0 #94a3b8;
            }
            .ss-gate-cta-hint {
                margin-top: 7px;
                text-align: center;
                font-size: 0.86rem;
                font-weight: 800;
                color: #1e3a8a;
            }
            @media (max-width: 640px) {
                .ss-team-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
            }
            /* Nút chọn tên nhóm nằm NGAY TRONG hộp kết quả chấm (HS không phải cuộn lên đầu trang) */
            .ss-roster-cta {
                margin-top: 12px;
                width: 100%;
                min-height: 58px;
                padding: 12px 18px;
                border-radius: 15px;
                border: 3px solid #7c2d12;
                background: linear-gradient(180deg, #f97316 0%, #ea580c 100%);
                color: #ffffff;
                font-size: 1.12rem;
                font-weight: 900;
                box-shadow: 0 5px 0 #7c2d12;
                cursor: pointer;
                animation: ssDropPulse 1.6s ease-in-out infinite;
            }
            .ss-roster-cta:active { transform: translateY(3px); box-shadow: 0 2px 0 #7c2d12; }
            .ss-roster-cta.soft {
                min-height: 46px;
                font-size: 0.98rem;
                border-width: 2px;
                background: #fff7ed;
                color: #9a3412;
                border-color: #fb923c;
                box-shadow: 0 3px 0 #fb923c;
                animation: none;
            }

            /* Reusable Student Cards, Tactile Steps, Stepper & Download Helpers */
            .ss-card {
                background: #ffffff;
                border: 2.5px solid #14213d;
                border-radius: 22px;
                padding: 18px 20px 22px;
                margin-bottom: 14px;
                box-shadow: 0 8px 22px rgba(15, 23, 61, 0.07);
            }
            .ss-split-tip {
                background: #eff6ff;
                border: 1.5px solid #93c5fd;
                color: #1e3a8a;
                border-radius: 12px;
                padding: 7px 14px;
                font-size: 0.9rem;
                font-weight: 800;
                margin-bottom: 10px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
            }
            @media (max-width: 860px) {
                .ss-split-tip { display: none !important; }
            }
            .ss-stepper {
                display: flex;
                align-items: center;
                gap: 8px;
                flex-wrap: wrap;
                background: #ffffff;
                border: 2px solid #cbd5e1;
                border-radius: 18px;
                padding: 7px 9px;
                margin-bottom: 12px;
                box-shadow: 0 4px 12px rgba(15, 23, 42, 0.05);
            }
            .ss-step-pill {
                flex: 1 1 auto;
                min-height: 44px;
                padding: 8px 12px;
                border-radius: 999px;
                border: 2px solid #cbd5e1;
                background: #f8fafc;
                font-size: 0.94rem;
                font-weight: 900;
                color: #334155;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 6px;
                white-space: nowrap;
                box-shadow: 0 3px 0 #cbd5e1;
                transition: transform 0.1s ease, box-shadow 0.1s ease, background 0.14s ease;
            }
            .ss-step-pill:active { transform: translateY(2px); box-shadow: 0 1px 0 #cbd5e1; }
            .ss-step-pill.active {
                background: #14213d;
                border-color: #14213d;
                color: #ffd84d;
                box-shadow: 0 3px 0 #020617;
            }
            .ss-step-pill.pass {
                background: #dcfce7;
                border-color: #22c55e;
                color: #14532d;
                box-shadow: 0 3px 0 #16a34a;
            }
            .ss-step-pill.pass.active {
                background: #16a34a;
                border-color: #15803d;
                color: #ffffff;
                box-shadow: 0 3px 0 #14532d;
            }
            .ss-step-pill.gold {
                border-color: #f59e0b;
                color: #92400e;
                background: #fffbeb;
                box-shadow: 0 3px 0 #d97706;
            }
            .ss-step-pill.gold.active {
                background: #d97706;
                border-color: #b45309;
                color: #ffffff;
                box-shadow: 0 3px 0 #78350f;
            }
            .ss-dl-guide {
                background: #eff6ff;
                border: 1.5px solid #93c5fd;
                color: #1e3a8a;
                border-radius: 12px;
                padding: 9px 14px;
                font-size: 0.98rem;
                font-weight: 800;
                line-height: 1.45;
                margin: 10px 0 14px;
            }
            .ss-checklist {
                display: flex;
                flex-direction: column;
                gap: 11px;
                margin: 12px 0 16px;
            }
            .ss-check-item {
                display: flex;
                align-items: flex-start;
                gap: 13px;
                padding: 13px 15px;
                border-radius: 15px;
                border: 2px solid #cbd5e1;
                background: #f8fafc;
                font-size: 1.04rem;
                font-weight: 700;
                line-height: 1.55;
                color: #0f172a;
                transition: background 0.16s ease, border-color 0.16s ease;
            }
            .ss-check-item.checked,
            .ss-check-item.pass {
                background: #f0fdf4;
                border-color: #22c55e;
                color: #14532d;
            }
            .ss-check-item.fail {
                background: #fef2f2;
                border-color: #ef4444;
                color: #7f1d1d;
            }
            .ss-check-box {
                width: 30px;
                height: 30px;
                border-radius: 50%;
                border: 2.5px solid #0284c7;
                background: #e0f2fe;
                color: #0369a1;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                font-size: 0.96rem;
                font-weight: 900;
                flex-shrink: 0;
                margin-top: 1px;
            }
            .ss-check-item.checked .ss-check-box,
            .ss-check-item.pass .ss-check-box {
                background: #16a34a;
                border-color: #15803d;
                color: #ffffff;
            }
            .ss-check-item.fail .ss-check-box {
                background: #dc2626;
                border-color: #991b1b;
                color: #ffffff;
            }
            .ss-step-err {
                margin-top: 7px;
                padding: 6px 10px;
                border-radius: 10px;
                background: #fee2e2;
                border: 1.5px solid #fca5a5;
                color: #991b1b;
                font-size: 0.94rem;
                font-weight: 800;
                line-height: 1.45;
            }
            .ss-kbd {
                display: inline-block;
                padding: 1px 8px;
                margin: 0 2px;
                border-radius: 7px;
                background: #e2e8f0;
                border: 1.5px solid #94a3b8;
                border-bottom-width: 3px;
                font-size: 0.92em;
                font-weight: 900;
                color: #0f172a;
                white-space: nowrap;
            }
            /* Phím chữ A có gạch đỏ bên dưới = đúng hình nút Font Color của Word/PowerPoint */
            .ss-kbd.ss-kbd-fontcolor {
                background: #ffffff;
                border-bottom: 5px solid #ef4444;
                padding-bottom: 0;
            }
            .ss-quote {
                display: inline-block;
                padding: 1px 7px;
                border-radius: 7px;
                background: #eff6ff;
                color: #1d4ed8;
                font-weight: 900;
            }
            .ss-dl-btn {
                width: 100%;
                min-height: 52px;
                padding: 13px 18px;
                border-radius: 15px;
                border: 2.5px solid #1e3a8a;
                background: linear-gradient(180deg, #3b82f6 0%, #2563eb 100%);
                color: #ffffff;
                font-size: 1.08rem;
                font-weight: 900;
                box-shadow: 0 5px 0 #1e3a8a;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 8px;
                transition: transform 0.1s ease, box-shadow 0.1s ease;
            }
            .ss-dl-btn:active {
                transform: translateY(3px);
                box-shadow: 0 2px 0 #1e3a8a;
            }
            .ss-dl-btn.downloaded {
                background: #dcfce7;
                color: #166534;
                border: 2.5px solid #22c55e;
                box-shadow: 0 3px 0 #15803d;
            }
            .ss-redownload-link {
                display: inline-block;
                margin-top: 8px;
                font-size: 0.88rem;
                font-weight: 800;
                color: #2563eb;
                background: transparent;
                text-decoration: underline;
                padding: 4px 6px;
            }
            @keyframes ssDropPulse {
                0%, 100% { box-shadow: 0 0 0 0 rgba(22, 163, 74, 0.45); }
                50% { box-shadow: 0 0 0 8px rgba(22, 163, 74, 0.12); }
            }
            .ss-dropzone-ready {
                border-style: solid !important;
                border-color: #16a34a !important;
                background: #dcfce7 !important;
                animation: ssDropPulse 1.6s ease-in-out infinite;
            }
        `;
        document.head.appendChild(st);
    }

    const shellState = {
        cfg: null,
        lessonKey: 'LESSON',
        lessonTitle: '',
        classId: '4_1',
        teamName: 'Tổ 1',
        members: [],
        activeHolder: '',
        groupId: '',
        lockedAnonClientId: '',
        quickEntry: false,
        stationName: '',
        allClassStudents: [],
        started: false,
        cloudCheckedGroupIds: new Set()
    };

    const ALPHA_BUCKETS = [
        { id: 'ALL', label: 'Tất cả', test: () => true },
        { id: 'AC', label: 'A–C', test: ch => ch >= 'A' && ch <= 'C' },
        { id: 'DD', label: 'D–Đ', test: ch => ch === 'D' || ch === 'Đ' },
        { id: 'EK', label: 'E–K', test: ch => ch >= 'E' && ch <= 'K' },
        { id: 'LN', label: 'L–N', test: ch => ch >= 'L' && ch <= 'N' },
        { id: 'OQ', label: 'O–Q', test: ch => ch >= 'O' && ch <= 'Q' },
        { id: 'RY', label: 'R–Y', test: ch => ch >= 'R' && ch <= 'Z' }
    ];

    function getFirstNameInitial(fullName) {
        const parts = String(fullName || '').trim().split(/\s+/).filter(Boolean);
        const last = parts.length ? parts[parts.length - 1] : '';
        if (!last) return '';
        const firstChar = last.charAt(0).toUpperCase();
        if (firstChar === 'Đ') return 'Đ';
        return firstChar.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase();
    }

    function generateQuickClientId(teamName) {
        const tm = String(teamName || '').match(/\d+/);
        const tc = tm ? `T${tm[0]}` : 'T0';
        const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
        const t = Date.now().toString(36).slice(-2).toUpperCase();
        return `GRP-${tc}-Q${rand}${t}`;
    }

    function computeGroupIdentity() {
        const hasMembers = Array.isArray(shellState.members) && shellState.members.length > 0;
        if (shellState.lockedAnonClientId) {
            shellState.groupId = shellState.lockedAnonClientId;
            shellState.stationName = hasMembers
                ? (window.TeamHub && typeof window.TeamHub.buildGroupStationName === 'function'
                    ? window.TeamHub.buildGroupStationName(shellState.teamName, shellState.members)
                    : shellState.members.join(', '))
                : 'Nhóm chưa ghi tên';
            return;
        }
        if (window.TeamHub && typeof window.TeamHub.buildDeterministicGroupId === 'function') {
            shellState.groupId = window.TeamHub.buildDeterministicGroupId(shellState.teamName, shellState.members);
            shellState.stationName = hasMembers
                ? window.TeamHub.buildGroupStationName(shellState.teamName, shellState.members)
                : 'Nhóm chưa ghi tên';
            return;
        }
        const safe = (shellState.members || []).join('_').replace(/\s+/g, '');
        shellState.groupId = `GRP_${safe || 'HS'}`;
        shellState.stationName = hasMembers ? shellState.members.join(', ') : 'Nhóm chưa ghi tên';
    }

    function readSavedTeamMeta() {
        try {
            const raw = JSON.parse(localStorage.getItem(LS_PC_STATION_KEY) || 'null');
            if (raw && raw.teamName) {
                return { teamName: raw.teamName };
            }
        } catch (_) {}
        return { teamName: 'Tổ 1' };
    }

    function loadSavedSessionProfile(lessonKey, classId) {
        try {
            const raw = JSON.parse(localStorage.getItem('bgtieu_hoc_teamhub_profile_' + lessonKey) || 'null');
            if (raw && raw.date === getTodayIso() && raw.classId === classId) {
                if ((Array.isArray(raw.members) && raw.members.length > 0) || (raw.quickEntry && raw.groupId)) {
                    return raw;
                }
            }
        } catch (_) {}
        return null;
    }

    function saveSessionProfile() {
        computeGroupIdentity();
        try {
            localStorage.setItem(LS_PC_STATION_KEY, JSON.stringify({
                stationName: shellState.stationName,
                stationType: 'group',
                teamName: shellState.teamName,
                updatedAt: new Date().toISOString()
            }));
            localStorage.setItem('bgtieu_hoc_teamhub_profile_' + shellState.lessonKey, JSON.stringify({
                date: getTodayIso(),
                classId: shellState.classId,
                groupId: shellState.groupId,
                lockedAnonClientId: shellState.lockedAnonClientId || '',
                quickEntry: !!shellState.quickEntry,
                stationName: shellState.stationName,
                teamName: shellState.teamName,
                members: shellState.members,
                activeHolder: shellState.activeHolder || shellState.members[0] || ''
            }));
        } catch (_) {}
    }

    function loadStudentsForClass(classId) {
        if (typeof window.getClassStudents === 'function') {
            return window.getClassStudents(classId, classId) || [];
        }
        return [];
    }

    function renderEntryGate(forceOpen) {
        let gate = document.getElementById('ss-entry-gate');
        if (!gate) {
            gate = document.createElement('div');
            gate.id = 'ss-entry-gate';
            document.body.appendChild(gate);
        }
        gate.style.display = 'flex';

        const teams = Array.from({ length: 6 }, (_, i) => `Tổ ${i + 1}`);
        shellState.allClassStudents = loadStudentsForClass(shellState.classId);
        let activeAlpha = 'ALL';
        const isEditMode = !!(forceOpen && shellState.started);
        // Cổng vào lớp lần đầu: KHÔNG chọn sẵn Tổ 1 (tránh HS các tổ khác bấm theo phản xạ rồi dồn hết vào Tổ 1)
        let teamChosen = isEditMode;

        gate.innerHTML = `
            <div class="ss-gate-card">
                <div class="ss-gate-head">
                    <div class="ss-pc-box" style="background:#f0fdf4;border-color:#86efac;color:#166534;">
                        <span>🏫 Lớp:</span>
                        <select id="ssGateClassSel" style="border:0;background:transparent;font-weight:900;font-size:0.94rem;color:#15803d;outline:none;">
                            ${typeof window.renderAllClassOptions === 'function' ? window.renderAllClassOptions(shellState.classId) : `<option value="${esc(shellState.classId)}">${esc(shellState.classId.replace('_', '/'))}</option>`}
                        </select>
                    </div>
                    ${isEditMode
                        ? `<button type="button" id="ssBtnCloseGate" style="padding:6px 12px;border-radius:999px;background:#e2e8f0;color:#0f172a;font-size:0.84rem;font-weight:900;">✖ Đóng</button>`
                        : `<span style="font-size:0.82rem;font-weight:800;color:#475569;background:#f8fafc;border:1.5px solid #cbd5e1;padding:5px 10px;border-radius:999px;">✨ Chọn đúng Tổ (có thể chọn tên sau!)</span>`}
                </div>

                <h1 style="margin:0 0 2px;font-size:1.2rem;font-weight:900;color:#14213d;">${esc(shellState.lessonTitle)}</h1>

                <div class="ss-step-label" style="margin-top:8px;">
                    <span>1️⃣ Chạm chọn Tổ của con hôm nay:</span>
                </div>
                <div class="ss-team-grid ${teamChosen ? '' : 'need-pick'}" id="ssGateTeamGrid">
                    ${teams.map(t => `<button type="button" class="ss-team-pill ${teamChosen && shellState.teamName === t ? 'active' : ''}" data-team="${t}">🚩 ${t}</button>`).join('')}
                </div>

                <div class="ss-step-label" style="margin-top:10px;">
                    <span>2️⃣ Chạm tên các bạn ngồi chung máy (<span id="ssPickedCount">${shellState.members.length}</span> bạn)${isEditMode ? '' : ' — <span style="color:#64748b;font-weight:700;">chọn sau cũng được</span>'}:</span>
                    <input id="ssGateNameSearch" type="text" placeholder="🔍 Gõ tên tìm nhanh..." style="padding:6px 10px;border-radius:10px;border:2px solid #cbd5e1;font-size:0.86rem;font-weight:700;width:180px;">
                </div>
                <div class="ss-picked-strip" id="ssPickedStrip"></div>
                <div class="ss-alpha-bar" id="ssAlphaBar">
                    ${ALPHA_BUCKETS.map(b => `<button type="button" class="ss-alpha-btn ${b.id === activeAlpha ? 'active' : ''}" data-alpha="${b.id}">${b.label}</button>`).join('')}
                </div>
                <div class="ss-names-grid" id="ssGateNamesGrid"></div>

                <div style="margin-top:8px;display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                    <input id="ssGuestInput" type="text" placeholder="Chưa có tên? Gõ họ tên rồi bấm + Thêm..." style="flex:1;min-width:190px;padding:7px 11px;border-radius:10px;border:1.5px solid #cbd5e1;font-size:0.84rem;font-weight:700;">
                    <button type="button" id="ssBtnAddGuest" style="padding:7px 12px;border-radius:10px;background:#e2e8f0;color:#0f172a;font-size:0.82rem;font-weight:900;">+ Thêm tên</button>
                </div>

                <button type="button" class="ss-btn-start" id="ssBtnStartNow" style="margin-top:12px;"></button>
                ${isEditMode ? '' : `<div class="ss-gate-cta-hint" id="ssGateCtaHint"></div>`}
            </div>
        `;

        // 1 NÚT CHÍNH DUY NHẤT — tự đổi chữ theo trạng thái (không còn 2 nút "VÀO LÀM BÀI NGAY" giành nhau)
        const refreshPrimaryCta = () => {
            const btn = document.getElementById('ssBtnStartNow');
            const hint = document.getElementById('ssGateCtaHint');
            if (!btn) return;
            const n = shellState.members.length;
            btn.classList.remove('is-quick', 'is-locked');
            if (isEditMode) {
                if (n === 0) {
                    btn.classList.add('is-locked');
                    btn.textContent = '👆 Chạm chọn tên các bạn ở trên';
                } else {
                    btn.textContent = `✅ LƯU TÊN NHÓM (${n} bạn) & GỬI THẦY`;
                }
                return;
            }
            if (!teamChosen) {
                btn.classList.add('is-locked');
                btn.textContent = '👆 Chạm chọn Tổ của con trước nhé';
                if (hint) hint.textContent = '💡 Chọn đúng Tổ là được vào làm bài — tên các bạn có thể chọn sau!';
            } else if (n === 0) {
                btn.classList.add('is-quick');
                btn.textContent = `⚡ VÀO LÀM BÀI NGAY · ${shellState.teamName} (chọn tên sau)`;
                if (hint) hint.textContent = '💡 Chưa kịp chọn tên? Cứ vào làm trước — làm xong chọn tên sau cũng được!';
            } else {
                btn.textContent = `🚀 VÀO LÀM BÀI NGAY · ${shellState.teamName} (${n} bạn)`;
                if (hint) hint.textContent = '✅ Đã chọn tên — bấm nút xanh để vào tải bài nhé!';
            }
        };

        const renderPickedStrip = () => {
            const strip = document.getElementById('ssPickedStrip');
            if (!strip) return;
            if (!shellState.members.length) {
                strip.innerHTML = '';
                return;
            }
            strip.innerHTML = shellState.members.map(name => `
                <button type="button" class="ss-picked-chip" data-remove="${esc(name)}" title="Bấm để bỏ chọn">
                    <span>✅ ${esc(name)}</span><span style="opacity:0.75;">✕</span>
                </button>
            `).join('');
            strip.querySelectorAll('.ss-picked-chip').forEach(btn => {
                btn.addEventListener('click', () => {
                    const idx = shellState.members.indexOf(btn.dataset.remove);
                    if (idx >= 0) shellState.members.splice(idx, 1);
                    renderNames();
                });
            });
        };

        const renderNames = () => {
            const q = String(document.getElementById('ssGateNameSearch')?.value || '').trim().toLowerCase();
            const pickedSet = new Set(shellState.members);
            const countEl = document.getElementById('ssPickedCount');
            if (countEl) countEl.textContent = String(shellState.members.length);
            renderPickedStrip();
            refreshPrimaryCta();

            const bucket = ALPHA_BUCKETS.find(b => b.id === activeAlpha) || ALPHA_BUCKETS[0];
            const mergedNames = Array.from(new Set([...shellState.allClassStudents, ...shellState.members]));
            const filtered = mergedNames.filter(n => {
                if (q) return n.toLowerCase().includes(q);
                return bucket.test(getFirstNameInitial(n));
            });
            const grid = document.getElementById('ssGateNamesGrid');
            if (!grid) return;

            if (!filtered.length) {
                grid.innerHTML = `<div style="grid-column:1/-1;padding:18px;text-align:center;color:#64748b;font-weight:800;">Không có tên nào ở mục này. Con bấm "Tất cả" hoặc gõ tên vào ô bên dưới nhé!</div>`;
                return;
            }
            grid.innerHTML = filtered.map(name => {
                const picked = pickedSet.has(name);
                return `
                    <button type="button" class="ss-name-btn ${picked ? 'picked' : ''}" data-name="${esc(name)}">
                        <span>${picked ? '✅' : '⬜'}</span>
                        <span style="overflow:hidden;text-overflow:ellipsis;">${esc(name)}</span>
                    </button>
                `;
            }).join('');

            grid.querySelectorAll('.ss-name-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const n = btn.dataset.name;
                    const idx = shellState.members.indexOf(n);
                    if (idx >= 0) shellState.members.splice(idx, 1);
                    else shellState.members.push(n);
                    renderNames();
                });
            });
        };

        document.querySelectorAll('#ssAlphaBar .ss-alpha-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                activeAlpha = btn.dataset.alpha || 'ALL';
                const searchEl = document.getElementById('ssGateNameSearch');
                if (searchEl) searchEl.value = '';
                document.querySelectorAll('#ssAlphaBar .ss-alpha-btn').forEach(b => {
                    b.classList.toggle('active', b.dataset.alpha === activeAlpha);
                });
                renderNames();
            });
        });

        document.getElementById('ssGateClassSel').addEventListener('change', e => {
            shellState.classId = e.target.value;
            const saved = loadSavedSessionProfile(shellState.lessonKey, shellState.classId);
            shellState.members = saved && Array.isArray(saved.members) ? saved.members.slice() : [];
            shellState.allClassStudents = loadStudentsForClass(shellState.classId);
            renderNames();
        });

        document.querySelectorAll('#ssGateTeamGrid .ss-team-pill').forEach(btn => {
            btn.addEventListener('click', () => {
                shellState.teamName = btn.dataset.team;
                teamChosen = true;
                document.getElementById('ssGateTeamGrid')?.classList.remove('need-pick', 'ss-shake');
                document.querySelectorAll('#ssGateTeamGrid .ss-team-pill').forEach(b => {
                    b.classList.toggle('active', b.dataset.team === shellState.teamName);
                });
                refreshPrimaryCta();
            });
        });

        document.getElementById('ssGateNameSearch').addEventListener('input', renderNames);
        document.getElementById('ssBtnAddGuest').addEventListener('click', () => {
            const inp = document.getElementById('ssGuestInput');
            const val = String(inp.value || '').trim();
            if (!val) return;
            if (!shellState.members.includes(val)) shellState.members.push(val);
            inp.value = '';
            renderNames();
        });

        document.getElementById('ssBtnCloseGate')?.addEventListener('click', () => {
            gate.style.display = 'none';
        });

        document.getElementById('ssBtnStartNow').addEventListener('click', () => {
            if (!isEditMode && !teamChosen) {
                const grid = document.getElementById('ssGateTeamGrid');
                if (grid) {
                    grid.classList.remove('ss-shake');
                    void grid.offsetWidth;
                    grid.classList.add('ss-shake');
                    grid.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
                if (window.SFX && window.SFX.wrong) window.SFX.wrong();
                if (typeof window.showToast === 'function') {
                    window.showToast('👆 Con chạm chọn đúng Tổ của mình trước nhé!', 'warn');
                }
                return;
            }
            if (shellState.members.length === 0) {
                if (isEditMode) {
                    if (typeof window.showToast === 'function') {
                        window.showToast('⚠️ Con chạm vào tên các bạn ngồi chung máy ở danh sách trên nhé!', 'warn');
                    }
                    return;
                }
                // Vào nhanh (chọn tên sau): khóa 1 mã nhóm ẩn danh để lát chọn tên vẫn ghi đè đúng dòng cũ trên Sheet
                shellState.quickEntry = true;
                if (!shellState.lockedAnonClientId) {
                    shellState.lockedAnonClientId = generateQuickClientId(shellState.teamName);
                }
                saveSessionProfile();
                gate.style.display = 'none';
                launchStudentWorkspace();
                return;
            }
            const shouldPushSync = shellState.started;
            saveSessionProfile();
            gate.style.display = 'none';
            launchStudentWorkspace({ forceSyncAfterProfile: shouldPushSync });
        });

        renderNames();
    }

    function syncFixedTopbarOffset() {
        const bar = document.getElementById('ss-topbar');
        if (!bar) return;
        const h = Math.max(48, Math.ceil(bar.getBoundingClientRect().height));
        document.body.style.paddingTop = `${h}px`;
        document.documentElement.style.scrollPaddingTop = `${h + 14}px`;
    }

    function ensureTopbarAndStage() {
        let bar = document.getElementById('ss-topbar');
        if (!bar) {
            bar = document.createElement('div');
            bar.id = 'ss-topbar';
            bar.innerHTML = `
                <div class="ss-tb-left">
                    <span class="ss-badge-pc" id="ssTbStation"></span>
                    <span class="ss-badge-members" id="ssTbMembers"></span>
                    <button type="button" class="ss-btn-edit-who" id="ssBtnEditWho" title="Chọn lại Tổ hoặc thêm/bớt bạn ngồi chung máy">Sửa nhóm</button>
                </div>
                <div class="ss-tb-right">
                    <span class="ss-prog-pill" id="ssTbProgress">Đang làm bài</span>
                    <span class="ss-sync-pill" id="ssTbSync">
                        <span class="ss-sync-dot"></span>
                        <span id="ssTbSyncText">☁️ Tự động lưu</span>
                    </span>
                </div>
            `;
            document.body.prepend(bar);
            document.getElementById('ssBtnEditWho').addEventListener('click', () => renderEntryGate(true));
            window.addEventListener('resize', syncFixedTopbarOffset);
            if (typeof ResizeObserver === 'function') {
                new ResizeObserver(syncFixedTopbarOffset).observe(bar);
            }
        }

        document.getElementById('ssTbStation').textContent = `🚩 ${shellState.teamName}`;
        renderHolderControl();
        syncFixedTopbarOffset();

        let stage = document.getElementById('ss-stage-wrap');
        if (!stage) {
            stage = document.getElementById('studentAppRoot');
            if (!stage) {
                stage = document.createElement('main');
                document.body.appendChild(stage);
            }
            stage.id = 'ss-stage-wrap';
        }
        const isSplit = shellState.cfg && shellState.cfg.layout === 'split-screen';
        stage.className = isSplit ? 'layout-split' : 'layout-full';
        renderQuickRosterNudge();
        return stage;
    }

    function renderQuickRosterNudge() {
        const stage = document.getElementById('ss-stage-wrap');
        let bar = document.getElementById('ss-quick-roster-bar');
        const needRoster = shellState.started && (!Array.isArray(shellState.members) || shellState.members.length === 0);
        if (!needRoster) {
            if (bar) bar.remove();
            return;
        }
        if (!stage) return;
        const cfg = shellState.cfg || {};
        const items = typeof cfg.getStageItems === 'function' ? (cfg.getStageItems() || []) : [];
        const allPassed = items.length > 0 && items.every(x => x && (x.pass || x.passed));
        const totalScore = typeof cfg.getTotalScore === 'function' ? (Number(cfg.getTotalScore()) || 0) : 0;
        // Chưa có điểm: chỉ giữ 1 nút vàng "⚠️ Chưa chọn tên" trên thanh đỉnh → không chiếm thêm chỗ đầu trang
        if (!allPassed && totalScore <= 0) {
            if (bar) bar.remove();
            return;
        }
        if (!bar) {
            bar = document.createElement('div');
            bar.id = 'ss-quick-roster-bar';
            stage.parentNode.insertBefore(bar, stage);
        }
        bar.innerHTML = allPassed
            ? `<div class="ss-roster-nudge urgent">
                <div>🎉 <b>Xuất sắc (${totalScore} Xu)!</b> Bước cuối: con bấm nút dưới để <b>chọn tên các bạn trong nhóm</b> cho thầy ghi điểm cả nhóm nhé:</div>
                <button type="button" class="ss-roster-nudge-btn" id="ssBtnOpenRosterNudge">👥 Chọn tên nhóm ngay</button>
               </div>`
            : `<div class="ss-roster-nudge">
                <span>✨ Nhóm đang có <b>${totalScore} Xu</b> — sửa tiếp cho đủ điểm hoặc bấm chọn tên nhóm nhé!</span>
                <button type="button" class="ss-roster-nudge-btn" id="ssBtnOpenRosterNudge">👥 Chọn tên nhóm</button>
               </div>`;
        document.getElementById('ssBtnOpenRosterNudge')?.addEventListener('click', () => renderEntryGate(true));
    }

    function needsRoster() {
        return !!shellState.started && (!Array.isArray(shellState.members) || shellState.members.length === 0);
    }

    function openRosterPicker() {
        renderEntryGate(true);
    }

    function updateTopbarStatus(syncState, syncText) {
        const progEl = document.getElementById('ssTbProgress');
        if (progEl && shellState.cfg && typeof shellState.cfg.getSummaryMetric === 'function') {
            progEl.textContent = shellState.cfg.getSummaryMetric();
        }
        if (syncState) {
            const pill = document.getElementById('ssTbSync');
            const txt = document.getElementById('ssTbSyncText');
            if (pill && txt) {
                pill.classList.remove('ok', 'pending');
                pill.classList.add(syncState === 'ok' ? 'ok' : 'pending');
                txt.textContent = syncText || (syncState === 'ok' ? '☁️ Đã gửi thầy' : '🟠 Đã lưu máy');
            }
        }
        renderQuickRosterNudge();
    }

    async function tryCloudResumeIfFresh() {
        const cfg = shellState.cfg || {};
        if (typeof cfg.onCloudResume !== 'function') return;
        if (!window.TeamHub || typeof window.TeamHub.fetchCloudStationProgress !== 'function') return;
        const gid = shellState.groupId;
        if (!gid || shellState.cloudCheckedGroupIds.has(gid)) return;
        shellState.cloudCheckedGroupIds.add(gid);

        // Chỉ gọi khôi phục từ Sheet nếu trên máy hiện tại nhóm chưa có điểm (máy mới đổi sau khi máy cũ sập)
        const localScore = typeof cfg.getTotalScore === 'function' ? (Number(cfg.getTotalScore()) || 0) : 0;
        if (localScore > 0) return;

        const cloud = await window.TeamHub.fetchCloudStationProgress({
            lessonKey: shellState.lessonKey,
            classId: shellState.classId,
            clientId: gid,
            date: getTodayIso()
        });
        if (!cloud) return;
        const hasCloudProgress = (Number(cloud.score) || 0) > 0 || (Number(cloud.passedCount) || 0) > 0;
        if (!hasCloudProgress) return;

        try {
            const restored = cfg.onCloudResume(cloud);
            if (restored !== false) {
                updateTopbarStatus('ok', `☁️ Đã khôi phục (${cloud.score} Xu)`);
                if (typeof window.showToast === 'function') {
                    window.showToast(`☁️ Đã tìm thấy & khôi phục tiến độ (${cloud.score} Xu) từ máy trước của nhóm!`, 'ok', 4200);
                }
            }
        } catch (_) {}
    }

    function launchStudentWorkspace(opts = {}) {
        computeGroupIdentity();
        const stage = ensureTopbarAndStage();
        const cfg = shellState.cfg || {};

        if (window.TeamHub && typeof window.TeamHub.mountStandaloneStudent === 'function') {
            const mounted = window.TeamHub.mountStandaloneStudent({
                lessonKey: shellState.lessonKey,
                lessonTitle: shellState.lessonTitle,
                lessonPath: cfg.lessonPath || '',
                storagePrefix: cfg.storagePrefix || `${LS_STUDENT_PROGRESS_PREFIX}${shellState.lessonKey}_`,
                classId: shellState.classId,
                teamName: shellState.teamName,
                members: shellState.members,
                fixedClientId: shellState.lockedAnonClientId || '',
                activityType: cfg.activityType || 'quiz',
                getStageItems: cfg.getStageItems,
                getTotalScore: cfg.getTotalScore,
                getSummaryMetric: cfg.getSummaryMetric,
                onSyncStatusChange: (st, msg) => updateTopbarStatus(st, msg)
            });
            if (mounted && mounted.clientId) shellState.groupId = mounted.clientId;
            if (mounted && mounted.stationName) shellState.stationName = mounted.stationName;
        }

        if (!shellState.started) {
            shellState.started = true;
            if (typeof cfg.onStart === 'function') {
                cfg.onStart({
                    stageEl: stage,
                    classId: shellState.classId,
                    groupId: shellState.groupId,
                    stationName: shellState.stationName,
                    teamName: shellState.teamName,
                    members: shellState.members.slice(),
                    storageKey: buildProgressStorageKey()
                });
            }
        } else if (typeof cfg.onProfileUpdated === 'function') {
            cfg.onProfileUpdated(getProfile());
        }

        updateTopbarStatus();
        if (opts && opts.forceSyncAfterProfile && shellState.members.length > 0) {
            const items = typeof cfg.getStageItems === 'function' ? (cfg.getStageItems() || []) : [];
            const hasActivity = items.some(x => x && x.done) || (typeof cfg.getTotalScore === 'function' && Number(cfg.getTotalScore()) > 0);
            if (hasActivity) {
                notifySync(180);
                if (typeof window.showToast === 'function') {
                    window.showToast(`✅ Đã lưu tên ${shellState.members.length} bạn (${shellState.teamName}) và gửi cập nhật về máy thầy!`, 'ok');
                }
            }
        }
        if (shellState.members.length > 0 && !shellState.lockedAnonClientId) {
            tryCloudResumeIfFresh();
        }
    }

    function buildProgressStorageKey() {
        const safeCls = String(shellState.classId || '4_1').replace(/[^a-zA-Z0-9_-]/g, '-');
        const safeGrp = String(shellState.groupId || 'GRP').replace(/[^a-zA-Z0-9_-]/g, '-');
        return `${LS_STUDENT_PROGRESS_PREFIX}${shellState.lessonKey}_${safeCls}_${safeGrp}_${getTodayIso()}`;
    }

    function saveProgressData(data) {
        try {
            localStorage.setItem(buildProgressStorageKey(), JSON.stringify({
                ...data,
                __savedAt: new Date().toISOString()
            }));
        } catch (_) {}
    }

    function loadProgressData() {
        try {
            const raw = localStorage.getItem(buildProgressStorageKey());
            return raw ? JSON.parse(raw) : null;
        } catch (_) {
            return null;
        }
    }

    function notifySync(debounceMs = 500) {
        updateTopbarStatus();
        if (window.TeamHub && typeof window.TeamHub.scheduleAutoSync === 'function') {
            window.TeamHub.scheduleAutoSync(debounceMs);
        }
    }

    function bindSafeDownloadButton(btnEl, downloadFn, opts = {}) {
        if (!btnEl || typeof downloadFn !== 'function') return;
        const lockMs = Number(opts.lockMs) || 4000;
        const doneLabel = opts.doneLabel || '✅ Đã tải vào thư mục Downloads';
        const redownloadText = opts.redownloadText || '📥 Tải lại tệp nếu lỡ xóa';

        const trigger = async () => {
            if (btnEl.disabled) return;
            btnEl.disabled = true;
            const prevText = btnEl.innerHTML;
            btnEl.textContent = '⏳ Đang tải về máy...';
            try {
                await downloadFn();
                if (window.SFX && window.SFX.click) window.SFX.click();
                setTimeout(() => {
                    btnEl.disabled = false;
                    btnEl.classList.add('downloaded');
                    btnEl.innerHTML = doneLabel;
                    if (!btnEl.nextElementSibling || !btnEl.nextElementSibling.classList.contains('ss-redownload-link')) {
                        const sub = document.createElement('button');
                        sub.type = 'button';
                        sub.className = 'ss-redownload-link';
                        sub.textContent = redownloadText;
                        sub.addEventListener('click', trigger);
                        btnEl.insertAdjacentElement('afterend', sub);
                    }
                }, lockMs);
            } catch (err) {
                btnEl.disabled = false;
                btnEl.innerHTML = prevText;
                if (typeof window.showToast === 'function') {
                    window.showToast(`❌ Không tải được tệp: ${err.message || err}`, 'bad');
                }
            }
        };

        btnEl.onclick = trigger;
    }

    function renderDownloadGuideHtml() {
        return `
            <div class="ss-dl-guide">
                💡 Tải xong: bấm <b>[Save]</b> (nếu máy hỏi) → mở mục <b>[Downloads] (Tải xuống)</b> — nút <b>⬇️</b> hoặc dấu <b>⋮</b> góc phải Chrome → bấm thanh vàng <b>[Enable Editing]</b> (nếu có).
            </div>
        `;
    }

    function renderSubmitGuideHtml(appName = 'Word') {
        return `Bấm biểu tượng lưu <b>💾</b> góc trên trái (hoặc <b>File → Save</b> / <span class="ss-kbd">Ctrl + S</span>) trong ${esc(appName)} → Chọn tệp ở mục <b>[Downloads] (Tải xuống)</b>.`;
    }

    function ensureValidActiveHolder() {
        const members = Array.isArray(shellState.members) ? shellState.members : [];
        if (!members.length) {
            shellState.activeHolder = '';
            return '';
        }
        if (!shellState.activeHolder || !members.includes(shellState.activeHolder)) {
            shellState.activeHolder = members[0];
        }
        return shellState.activeHolder;
    }

    function renderHolderControl() {
        const el = document.getElementById('ssTbMembers');
        if (!el) return;
        const members = Array.isArray(shellState.members) ? shellState.members : [];
        const holder = ensureValidActiveHolder();
        // Chưa có tên: ẩn nút "Sửa nhóm" → chỉ còn DUY NHẤT 1 nút vàng mở bảng chọn tên (bớt rối mắt)
        const editBtn = document.getElementById('ssBtnEditWho');
        if (editBtn) editBtn.style.display = members.length ? '' : 'none';
        if (members.length >= 2) {
            el.className = 'ss-turn-picker';
            el.title = `Nhóm: ${members.join(', ')}`;
            el.innerHTML = `
                <span>🖱️ Cầm chuột:</span>
                <select id="ssTbHolderSelect" class="ss-turn-select" aria-label="Chọn bạn đang cầm chuột">
                    ${members.map(m => `<option value="${esc(m)}" ${m === holder ? 'selected' : ''}>${esc(m)}</option>`).join('')}
                </select>
            `;
            const sel = document.getElementById('ssTbHolderSelect');
            if (sel) {
                sel.addEventListener('change', () => {
                    shellState.activeHolder = sel.value || members[0];
                    saveSessionProfile();
                });
            }
        } else if (members.length === 1) {
            el.className = 'ss-badge-members';
            el.textContent = `👤 ${holder}`;
            el.title = holder;
        } else {
            el.className = '';
            el.innerHTML = `<button type="button" class="ss-btn-anon-warn" id="ssTbPickNamesNow">⚠️ Chưa chọn tên · Bấm điểm danh</button>`;
            el.title = 'Bấm để chọn tên các bạn ngồi chung máy';
            document.getElementById('ssTbPickNamesNow')?.addEventListener('click', () => renderEntryGate(true));
        }
    }

    function getActiveHolder() {
        return ensureValidActiveHolder() || shellState.teamName;
    }

    // Không ép đổi người cầm chuột theo mốc — chỉ đảm bảo dropdown chọn trên thanh đỉnh luôn khớp danh sách nhóm
    function setActiveTurn() {
        renderHolderControl();
    }

    function renderTurnBannerHtml() {
        renderHolderControl();
        return '';
    }

    function getProfile() {
        const active = getActiveHolder();
        return {
            classId: shellState.classId,
            groupId: shellState.groupId,
            stationName: shellState.stationName,
            teamName: shellState.teamName,
            members: shellState.members.slice(),
            activeStudent: active,
            primaryStudent: active
        };
    }

    function mount(cfg = {}) {
        injectStudentShellStyles();
        shellState.cfg = cfg;
        shellState.lessonKey = cfg.lessonKey || 'LESSON';
        shellState.lessonTitle = cfg.lessonTitle || document.title;

        const params = new URLSearchParams(window.location.search || '');
        const urlClass = params.get('class');
        shellState.classId = (urlClass && /^[1-5]_\d+$/.test(urlClass.trim()))
            ? urlClass.trim()
            : (cfg.defaultClass || '4_1');

        const teamMeta = readSavedTeamMeta();
        shellState.teamName = teamMeta.teamName;

        // Tự động phục hồi phiên đang làm dở trong cùng ca học hôm nay (Silent Crash Recovery)
        const savedProf = loadSavedSessionProfile(shellState.lessonKey, shellState.classId);
        if (savedProf && ((Array.isArray(savedProf.members) && savedProf.members.length > 0) || (savedProf.quickEntry && savedProf.groupId))) {
            shellState.teamName = savedProf.teamName || shellState.teamName;
            shellState.members = Array.isArray(savedProf.members) ? savedProf.members.slice() : [];
            shellState.activeHolder = savedProf.activeHolder || '';
            shellState.lockedAnonClientId = savedProf.lockedAnonClientId || (savedProf.quickEntry ? savedProf.groupId : '');
            shellState.quickEntry = !!savedProf.quickEntry;
            computeGroupIdentity();
            launchStudentWorkspace();
            if (typeof window.showToast === 'function') {
                window.showToast(`⚡ Đã khôi phục phiên làm bài của ${shellState.teamName} (${shellState.stationName})!`, 'ok');
            }
            return;
        }

        renderEntryGate(false);
    }

    window.StudentShell = {
        mount,
        getProfile,
        getActiveHolder,
        saveProgress: saveProgressData,
        loadProgress: loadProgressData,
        notifySync,
        updateStatus: updateTopbarStatus,
        needsRoster,
        openRosterPicker,
        bindSafeDownloadButton,
        renderDownloadGuideHtml,
        renderSubmitGuideHtml,
        setActiveTurn,
        renderTurnBannerHtml
    };
})(window, document);
