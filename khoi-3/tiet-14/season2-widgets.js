/**
 * =========================================================================
 * BỘ ĐỒ HỌA & WIDGET TRỰC QUAN SEASON 2 — TIẾT 14 KHỐI 3 (100% OFFLINE)
 * File: season2-widgets.js
 * =========================================================================
 * Thiết kế riêng cho Bài 6 (Tiết 2): Chiến Dịch Lễ Kết Nạp Đội Viên (4 Tập × 5 Chặng)
 * - getStageBgSvg(epId, phase, stageNum, endingKey): Nền sân khấu 16:9 đúng từng tập/chặng (20 cảnh)
 * - getHeroSvg(expr, accentColor, gender, variant): Nhân vật đồng phục học sinh (không nón/phụ kiện Tiết 13)
 * - getPropBadgeSvg(ch): Thẻ vật phẩm Art Deco đồng bộ cho màn hình phản hồi
 * - renderWidget(widget): Đủ toàn bộ widget minh họa cho cả 20 chặng
 */
(function initSeason2Widgets(window) {
    'use strict';

    let _uid = 0;
    function uid(prefix) {
        _uid = (_uid + 1) % 100000;
        return `${prefix || 's2'}_${_uid}`;
    }

    function esc(str) {
        return String(str == null ? '' : str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    /* ---------------------------------------------------------------------
     * 1. NỀN SÂN KHẤU 16:9 RIÊNG CHO TIẾT 14 — KHỚP TỪNG TẬP & TỪNG CHẶNG (1..5)
     * --------------------------------------------------------------------- */
    function getStageBgSvg(epId, phase, stageNum, endingKey) {
        const bgGrad = uid('s2bg');
        const glowGrad = uid('s2gl');
        const rayGrad = uid('s2ray');
        const stg = Number(stageNum) || 1;
        const isEnding = phase === 'ending';

        let sky1 = '#122b52';
        let sky2 = '#0d1b36';
        let accent = '#38bdf8';
        let scenery = '';

        if (epId === 'ep1') {
            if (isEnding && endingKey === 'e3') {
                // Sân trường mưa dông khi bỏ qua dự báo thời tiết
                sky1 = '#0f172a'; sky2 = '#1e293b'; accent = '#94a3b8';
                scenery = `
                    <g opacity="0.85">
                        <ellipse cx="460" cy="120" rx="150" ry="48" fill="#334155"/>
                        <ellipse cx="640" cy="100" rx="150" ry="52" fill="#475569"/>
                        <ellipse cx="820" cy="126" rx="140" ry="44" fill="#334155"/>
                        <polygon points="650,152 622,228 658,228 632,294 696,208 658,208" fill="#fde047" opacity="0.9"/>
                    </g>
                    <g stroke="#bae6fd" stroke-width="2.6" opacity="0.38" stroke-linecap="round">
                        <line x1="390" y1="190" x2="365" y2="270"/><line x1="510" y1="205" x2="485" y2="285"/>
                        <line x1="730" y1="185" x2="705" y2="265"/><line x1="860" y1="205" x2="835" y2="285"/>
                    </g>
                    <rect x="0" y="515" width="1280" height="205" fill="#1e293b" opacity="0.92"/>
                    <ellipse cx="640" cy="590" rx="220" ry="26" fill="#38bdf8" opacity="0.22"/>`;
            } else if (!isEnding && stg === 4) {
                // Chặng 4: Cửa sổ lớp học nhìn ra bầu trời mây đen & mưa rào (khớp bảng thời tiết Thứ Hai)
                sky1 = '#0c2748'; sky2 = '#1e293b'; accent = '#38bdf8';
                scenery = `
                    <rect x="0" y="510" width="1280" height="210" fill="#172554" opacity="0.85"/>
                    <rect x="360" y="95" width="560" height="350" rx="18" fill="#0f172a" fill-opacity="0.72" stroke="#fde047" stroke-width="4.5"/>
                    <ellipse cx="540" cy="165" rx="115" ry="34" fill="#475569" opacity="0.9"/>
                    <ellipse cx="705" cy="175" rx="105" ry="30" fill="#334155" opacity="0.9"/>
                    <polygon points="620,196 600,248 626,248 608,292 652,232 628,232" fill="#fde047" opacity="0.88"/>
                    <g stroke="#7dd3fc" stroke-width="2.5" opacity="0.45" stroke-linecap="round">
                        <line x1="450" y1="215" x2="430" y2="285"/><line x1="530" y1="230" x2="510" y2="300"/>
                        <line x1="720" y1="220" x2="700" y2="290"/><line x1="805" y1="235" x2="785" y2="305"/>
                    </g>
                    <line x1="640" y1="95" x2="640" y2="445" stroke="#fde047" stroke-width="3.5" opacity="0.65"/>
                    <line x1="360" y1="270" x2="920" y2="270" stroke="#fde047" stroke-width="3.5" opacity="0.65"/>`;
            } else if (!isEnding && stg === 3) {
                // Chặng 3: Bảng xanh & nốt nhạc Đội ca rộn ràng
                sky1 = '#0f3668'; sky2 = '#0d1b36'; accent = '#38bdf8';
                scenery = `
                    <rect x="310" y="130" width="660" height="320" rx="16" fill="#065f46" stroke="#d97706" stroke-width="10" opacity="0.88"/>
                    <g stroke="#fde047" stroke-width="2.5" opacity="0.32">
                        <line x1="360" y1="220" x2="920" y2="220"/><line x1="360" y1="255" x2="920" y2="255"/>
                        <line x1="360" y1="290" x2="920" y2="290"/><line x1="360" y1="325" x2="920" y2="325"/>
                    </g>
                    <path d="M510 315 L510 215 L575 200 L575 295" fill="none" stroke="#fde047" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity="0.72"/>
                    <circle cx="495" cy="320" r="18" fill="#fde047" opacity="0.75"/><circle cx="560" cy="302" r="18" fill="#fde047" opacity="0.75"/>
                    <path d="M745 290 L745 205 L805 192 L805 272" fill="none" stroke="#38bdf8" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" opacity="0.7"/>
                    <circle cx="732" cy="295" r="16" fill="#38bdf8" opacity="0.75"/><circle cx="792" cy="278" r="16" fill="#38bdf8" opacity="0.75"/>
                    <rect x="0" y="515" width="1280" height="205" fill="#1e293b" opacity="0.88"/>`;
            } else {
                // Chặng 1, 2, 5 & Ending E1/E2: Lớp học chuẩn bị Lễ Kết nạp Đội viên với cờ hoa & bảng xanh
                sky1 = '#0f3668'; sky2 = '#0d1b36'; accent = '#38bdf8';
                scenery = `
                    <path d="M0 44 Q640 120 1280 44" fill="none" stroke="#fde047" stroke-width="3.5" opacity="0.8"/>
                    <polygon points="180,62 225,68 198,112" fill="#ef4444" opacity="0.85"/>
                    <polygon points="390,82 435,86 410,130" fill="#facc15" opacity="0.85"/>
                    <polygon points="845,86 890,82 868,130" fill="#38bdf8" opacity="0.85"/>
                    <polygon points="1055,68 1100,62 1082,112" fill="#22c55e" opacity="0.85"/>
                    <rect x="330" y="135" width="620" height="310" rx="16" fill="#065f46" stroke="#d97706" stroke-width="10" opacity="0.88"/>
                    <line x1="395" y1="196" x2="885" y2="196" stroke="#fde047" stroke-width="4" opacity="0.55"/>
                    <polygon points="640,242 652,272 684,272 658,290 668,320 640,302 612,320 622,290 596,272 628,272" fill="#fde047" opacity="0.45"/>
                    <rect x="140" y="155" width="120" height="80" rx="6" fill="#dc2626" stroke="#fde047" stroke-width="2.5" opacity="0.82"/>
                    <polygon points="200,174 205,190 222,190 208,200 214,216 200,206 186,216 192,200 178,190 195,190" fill="#fde047" opacity="0.9"/>
                    <rect x="0" y="515" width="1280" height="205" fill="#1e293b" opacity="0.88"/>`;
            }
        } else if (epId === 'ep2') {
            sky1 = '#064e3b'; sky2 = '#092420'; accent = '#34d399';
            if (!isEnding && (stg === 1 || stg === 2)) {
                // Chặng 1–2: Thư viện trường & Góc học Tự nhiên - Xã hội (kệ sách & vườn cây)
                scenery = `
                    <rect x="120" y="140" width="230" height="360" rx="12" fill="#1e293b" fill-opacity="0.72" stroke="#34d399" stroke-width="3"/>
                    <line x1="120" y1="255" x2="350" y2="255" stroke="#d97706" stroke-width="6"/>
                    <line x1="120" y1="370" x2="350" y2="370" stroke="#d97706" stroke-width="6"/>
                    <rect x="142" y="178" width="26" height="74" rx="4" fill="#38bdf8" opacity="0.75"/>
                    <rect x="174" y="186" width="24" height="66" rx="4" fill="#facc15" opacity="0.75"/>
                    <rect x="204" y="172" width="28" height="80" rx="4" fill="#fb7185" opacity="0.75"/>
                    <rect x="148" y="290" width="28" height="76" rx="4" fill="#a855f7" opacity="0.75"/>
                    <rect x="184" y="298" width="26" height="68" rx="4" fill="#22c55e" opacity="0.75"/>
                    <rect x="440" y="110" width="460" height="310" rx="18" fill="#065f46" fill-opacity="0.55" stroke="#fde047" stroke-width="3.5"/>
                    <circle cx="670" cy="240" r="95" fill="#22c55e" opacity="0.18"/>
                    <path d="M670 380 L670 250 M670 310 Q625 275 605 235 M670 295 Q715 260 735 225" stroke="#86efac" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.45"/>
                    <rect x="0" y="510" width="1280" height="210" fill="#0f2922" opacity="0.92"/>`;
            } else {
                // Chặng 3–5 & Ending: Không gian Soi Nguồn & Khiên Bảo Vệ An Toàn Mạng
                scenery = `
                    <g stroke="#34d399" stroke-opacity="0.14" stroke-width="2">
                        <line x1="0" y1="180" x2="1280" y2="180"/><line x1="0" y1="300" x2="1280" y2="300"/><line x1="0" y1="420" x2="1280" y2="420"/>
                        <line x1="280" y1="0" x2="280" y2="560"/><line x1="640" y1="0" x2="640" y2="560"/><line x1="1000" y1="0" x2="1000" y2="560"/>
                    </g>
                    <path d="M640 125 L790 185 L790 320 C790 420 715 478 640 505 C565 478 490 420 490 320 L490 185 Z" fill="#065f46" fill-opacity="0.45" stroke="#fde047" stroke-width="3.5" opacity="0.65"/>
                    <circle cx="640" cy="300" r="78" fill="none" stroke="#86efac" stroke-width="5" opacity="0.38"/>
                    <line x1="696" y1="356" x2="754" y2="414" stroke="#fde047" stroke-width="10" stroke-linecap="round" opacity="0.4"/>
                    <rect x="0" y="520" width="1280" height="200" fill="#052e16" opacity="0.9"/>`;
            }
        } else if (epId === 'ep3') {
            sky1 = '#451a03'; sky2 = '#1c1917'; accent = '#f59e0b';
            if ((!isEnding && (stg === 1 || stg === 5)) || (isEnding && endingKey !== 'e3')) {
                // Chặng 1, 5 & Ending tốt: Băng rôn WELCOME TO OUR SCHOOL trong lớp
                scenery = `
                    <rect x="230" y="88" width="820" height="120" rx="18" fill="#1e3a8a" fill-opacity="0.72" stroke="#fde047" stroke-width="4"/>
                    <text x="640" y="160" text-anchor="middle" fill="#fde047" opacity="0.45" font-size="44" font-weight="900" font-family="Quicksand, sans-serif">WELCOME TO OUR SCHOOL</text>
                    <g stroke="#f59e0b" stroke-opacity="0.22" stroke-width="3" fill="none">
                        <path d="M120 340 L260 340 L310 290 L420 290"/>
                        <path d="M1160 350 L1010 350 L960 300 L860 300"/>
                        <circle cx="420" cy="290" r="8" fill="#fde047"/><circle cx="860" cy="300" r="8" fill="#fde047"/>
                    </g>
                    <rect x="0" y="515" width="1280" height="205" fill="#291509" opacity="0.92"/>`;
            } else {
                // Chặng 2–4: Phòng Đấu Trí AI & Kiểm Chứng Thông Tin
                scenery = `
                    <g stroke="#fbbf24" stroke-opacity="0.18" stroke-width="2.5" fill="none">
                        <circle cx="640" cy="285" r="145" stroke-dasharray="10 8"/>
                        <circle cx="640" cy="285" r="220" stroke-dasharray="6 10"/>
                        <path d="M140 240 L340 240 L410 190"/><path d="M1140 240 L940 240 L870 190"/>
                        <path d="M160 400 L360 400 L420 355"/><path d="M1120 400 L920 400 L860 355"/>
                    </g>
                    <rect x="0" y="520" width="1280" height="200" fill="#231208" opacity="0.92"/>`;
            }
        } else {
            // ep4: Ngày Lễ Rực Rỡ & Về Đích An Toàn
            sky1 = '#3b0764'; sky2 = '#170936'; accent = '#c084fc';
            if ((isEnding && endingKey !== 'e3') || (!isEnding && stg === 1)) {
                // Chặng 1 & Ending E1/E2: Sân khấu Lễ Kết nạp Đội viên rực rỡ cờ hoa
                scenery = `
                    <path d="M0 40 Q640 135 1280 40" fill="none" stroke="#fde047" stroke-width="4" opacity="0.9"/>
                    <polygon points="160,58 210,66 182,115" fill="#ef4444" opacity="0.92"/>
                    <polygon points="360,80 410,85 384,132" fill="#38bdf8" opacity="0.92"/>
                    <polygon points="590,94 640,95 615,144" fill="#facc15" opacity="0.95"/>
                    <polygon points="870,85 920,80 896,132" fill="#22c55e" opacity="0.92"/>
                    <polygon points="1070,66 1120,58 1098,115" fill="#f472b6" opacity="0.92"/>
                    <polygon points="360,40 580,520 260,520" fill="#fef08a" opacity="0.1"/>
                    <polygon points="920,40 1020,520 700,520" fill="#fef08a" opacity="0.1"/>
                    <rect x="0" y="515" width="1280" height="205" fill="#2e1065" opacity="0.92"/>`;
            } else if (!isEnding && stg === 3) {
                // Chặng 3: Phòng Tin học Tiểu học sáng đẹp
                scenery = `
                    <rect x="190" y="210" width="210" height="140" rx="14" fill="#0f172a" stroke="#38bdf8" stroke-width="3.5" opacity="0.72"/>
                    <rect x="535" y="185" width="210" height="140" rx="14" fill="#0f172a" stroke="#fde047" stroke-width="3.5" opacity="0.72"/>
                    <rect x="880" y="210" width="210" height="140" rx="14" fill="#0f172a" stroke="#34d399" stroke-width="3.5" opacity="0.72"/>
                    <rect x="275" y="350" width="40" height="26" fill="#475569" opacity="0.7"/>
                    <rect x="620" y="325" width="40" height="26" fill="#475569" opacity="0.7"/>
                    <rect x="965" y="350" width="40" height="26" fill="#475569" opacity="0.7"/>
                    <rect x="0" y="515" width="1280" height="205" fill="#1e1b4b" opacity="0.92"/>`;
            } else if (!isEnding && (stg === 4 || stg === 5)) {
                // Chặng 4–5: Góc học tập buổi tối ấm áp ở nhà có cửa sổ trăng sao
                sky1 = '#1e1b4b'; sky2 = '#0f172a'; accent = '#fde047';
                scenery = `
                    <rect x="420" y="100" width="440" height="310" rx="18" fill="#0c1220" fill-opacity="0.75" stroke="#fde047" stroke-width="4"/>
                    <path d="M565 160 A44 44 0 1 0 618 228 A34 34 0 1 1 565 160 Z" fill="#fef08a" opacity="0.88"/>
                    <circle cx="710" cy="175" r="5" fill="#fde047" opacity="0.85"/>
                    <circle cx="775" cy="225" r="4" fill="#fde047" opacity="0.7"/>
                    <circle cx="660" cy="245" r="3.5" fill="#ffffff" opacity="0.65"/>
                    <line x1="640" y1="100" x2="640" y2="410" stroke="#fde047" stroke-width="3" opacity="0.5"/>
                    <rect x="0" y="515" width="1280" height="205" fill="#1e1b4b" opacity="0.94"/>`;
            } else {
                // Chặng 2: Quả địa cầu Internet kết nối yêu thương với ông bà ở xa
                scenery = `
                    <circle cx="640" cy="275" r="155" fill="none" stroke="#c084fc" stroke-width="3" opacity="0.34"/>
                    <ellipse cx="640" cy="275" rx="75" ry="155" fill="none" stroke="#c084fc" stroke-width="2.5" opacity="0.28"/>
                    <line x1="485" y1="275" x2="795" y2="275" stroke="#c084fc" stroke-width="2.5" opacity="0.28"/>
                    <path d="M360 275 Q640 120 920 275" fill="none" stroke="#fde047" stroke-width="3.5" stroke-dasharray="10 8" opacity="0.5"/>
                    <rect x="0" y="515" width="1280" height="205" fill="#1e1b4b" opacity="0.92"/>`;
            }
        }

        return `
            <svg class="vn-bg-layer" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <defs>
                    <linearGradient id="${bgGrad}" x1="0" y1="0" x2="0.8" y2="1">
                        <stop offset="0%" stop-color="${sky1}"/>
                        <stop offset="100%" stop-color="${sky2}"/>
                    </linearGradient>
                    <radialGradient id="${glowGrad}" cx="50%" cy="35%" r="58%">
                        <stop offset="0%" stop-color="${accent}" stop-opacity="0.34"/>
                        <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
                    </radialGradient>
                    <linearGradient id="${rayGrad}" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.14"/>
                        <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
                    </linearGradient>
                </defs>
                <rect width="1280" height="720" fill="url(#${bgGrad})"/>
                <rect width="1280" height="720" fill="url(#${glowGrad})"/>
                <polygon points="180,0 440,0 620,720 60,720" fill="url(#${rayGrad})"/>
                <polygon points="840,0 1100,0 1220,720 660,720" fill="url(#${rayGrad})"/>
                ${scenery}
                <g fill="#fef08a" opacity="0.36">
                    <circle cx="340" cy="170" r="3"/><circle cx="430" cy="285" r="2.2"/>
                    <circle cx="860" cy="155" r="3.2"/><circle cx="940" cy="270" r="2.4"/>
                    <circle cx="640" cy="90" r="2.8"/>
                </g>
                <path d="M24 76 L24 24 L76 24 M34 62 L34 34 L62 34 M1204 24 L1256 24 L1256 76 M1218 34 L1246 34 L1246 62 M24 644 L24 696 L76 696 M34 658 L34 686 L62 686 M1204 696 L1256 696 L1256 644 M1218 686 L1246 686 L1246 658" fill="none" stroke="#fde047" stroke-width="2.5" opacity="0.6"/>
            </svg>`;
    }

    /* ---------------------------------------------------------------------
     * 2. NHÂN VẬT CHÍNH ĐỒNG PHỤC HỌC SINH (KHÔNG GẮN PHỤ KIỆN TIẾT 13)
     * --------------------------------------------------------------------- */
    function getHeroSvg(expr, accentColor, gender, variant) {
        if (window.VN_ART && typeof window.VN_ART.getHeroSvg === 'function') {
            return window.VN_ART.getHeroSvg(expr, accentColor, gender, variant, '');
        }
        return '';
    }

    /* ---------------------------------------------------------------------
     * 3. THẺ VẬT PHẨM ART DECO CHO MÀN HÌNH PHẢN HỒI (PROP CUT-IN)
     * --------------------------------------------------------------------- */
    function getPropBadgeSvg(ch) {
        const bgId = uid('s2prop');
        const srcType = (ch && ch.sourceType) || 'internet';
        const styles = {
            internet: { bg1: '#0c4a6e', bg2: '#0f172a', stroke: '#38bdf8' },
            action:   { bg1: '#065f46', bg2: '#022c22', stroke: '#34d399' },
            local:    { bg1: '#713f12', bg2: '#1c1917', stroke: '#facc15' },
            guess:    { bg1: '#7f1d1d', bg2: '#1f1014', stroke: '#fb7185' }
        };
        const st = styles[srcType] || styles.internet;

        let badgeGlyph = '';
        if (srcType === 'internet') {
            badgeGlyph = `
                <circle cx="110" cy="110" r="8" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
                <ellipse cx="110" cy="110" rx="4" ry="8" fill="none" stroke="#38bdf8" stroke-width="1.5"/>
                <line x1="102" y1="110" x2="118" y2="110" stroke="#38bdf8" stroke-width="1.5"/>`;
        } else if (srcType === 'local') {
            badgeGlyph = `
                <rect x="103" y="104" width="14" height="9" rx="1.5" fill="none" stroke="#facc15" stroke-width="1.8"/>
                <line x1="106" y1="116" x2="114" y2="116" stroke="#facc15" stroke-width="1.8" stroke-linecap="round"/>`;
        } else if (srcType === 'action') {
            badgeGlyph = `<path d="M104 110 L108 114 L116 105" fill="none" stroke="#34d399" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
        } else {
            badgeGlyph = `
                <rect x="103" y="103" width="14" height="14" rx="3" fill="none" stroke="#fb7185" stroke-width="1.8"/>
                <circle cx="107" cy="107" r="1.4" fill="#fb7185"/><circle cx="113" cy="113" r="1.4" fill="#fb7185"/>`;
        }

        const iconText = esc((ch && ch.propIcon) || '🌟');
        return `
            <svg viewBox="0 0 140 140" width="118" height="118" aria-hidden="true">
                <defs>
                    <linearGradient id="${bgId}" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stop-color="${st.bg1}"/>
                        <stop offset="100%" stop-color="${st.bg2}"/>
                    </linearGradient>
                </defs>
                <rect x="12" y="12" width="116" height="116" rx="26" fill="url(#${bgId})" stroke="${st.stroke}" stroke-width="3"/>
                <rect x="18" y="18" width="104" height="104" rx="21" fill="none" stroke="#fde047" stroke-width="1.1" opacity="0.45"/>
                <text x="68" y="84" text-anchor="middle" font-size="52">${iconText}</text>
                <circle cx="110" cy="110" r="17" fill="#0f172a" stroke="${st.stroke}" stroke-width="2.4"/>
                ${badgeGlyph}
            </svg>`;
    }

    /* ---------------------------------------------------------------------
     * 4. CÁC ICON VECTOR PHỤ TRỢ CHO WIDGET
     * --------------------------------------------------------------------- */
    function getWeatherSvg(cond) {
        if (cond === 'sun') {
            return `
            <svg viewBox="0 0 64 64" width="42" height="42" aria-hidden="true">
                <circle cx="32" cy="32" r="13" fill="#facc15" stroke="#fef08a" stroke-width="2.5"/>
                <g stroke="#fde047" stroke-width="3.2" stroke-linecap="round">
                    <line x1="32" y1="7" x2="32" y2="14"/><line x1="32" y1="50" x2="32" y2="57"/>
                    <line x1="7" y1="32" x2="14" y2="32"/><line x1="50" y1="32" x2="57" y2="32"/>
                    <line x1="14" y1="14" x2="19" y2="19"/><line x1="45" y1="45" x2="50" y2="50"/>
                    <line x1="50" y1="14" x2="45" y2="19"/><line x1="19" y1="45" x2="14" y2="50"/>
                </g>
            </svg>`;
        }
        return `
        <svg viewBox="0 0 64 64" width="42" height="42" aria-hidden="true">
            <path d="M16 38 C9 38 7 30 12 25 C14 17 24 14 31 19 C38 13 51 17 52 26 C58 27 59 38 51 38 Z" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>
            <polygon points="34,34 26,48 33,48 29,59 42,44 35,44" fill="#fde047"/>
            <g stroke="#38bdf8" stroke-width="2.8" stroke-linecap="round">
                <line x1="19" y1="43" x2="16" y2="52"/>
                <line x1="47" y1="43" x2="44" y2="52"/>
            </g>
        </svg>`;
    }

    function getBotAiSvg(size) {
        const px = size || 104;
        const gBody = uid('botB');
        const gVis = uid('botV');
        return `
        <svg viewBox="0 0 200 200" style="width:${px}px;height:${px}px;filter:drop-shadow(0 8px 16px rgba(15,23,42,0.45));" aria-hidden="true">
            <defs>
                <linearGradient id="${gBody}" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#3b82f6"/>
                    <stop offset="100%" stop-color="#1e1b4b"/>
                </linearGradient>
                <linearGradient id="${gVis}" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#0f172a"/>
                    <stop offset="100%" stop-color="#1e293b"/>
                </linearGradient>
            </defs>
            <line x1="100" y1="36" x2="100" y2="16" stroke="#facc15" stroke-width="5" stroke-linecap="round"/>
            <polygon points="102,6 92,20 100,20 96,32 110,16 101,16" fill="#fde047"/>
            <rect x="28" y="76" width="16" height="48" rx="8" fill="#6366f1" stroke="#c7d2fe" stroke-width="2.5"/>
            <rect x="156" y="76" width="16" height="48" rx="8" fill="#6366f1" stroke="#c7d2fe" stroke-width="2.5"/>
            <rect x="42" y="38" width="116" height="108" rx="28" fill="url(#${gBody})" stroke="#93c5fd" stroke-width="3.5"/>
            <rect x="56" y="56" width="88" height="74" rx="18" fill="url(#${gVis})" stroke="#38bdf8" stroke-width="2"/>
            <circle cx="80" cy="86" r="10" fill="#38bdf8"/>
            <circle cx="120" cy="86" r="10" fill="#38bdf8"/>
            <circle cx="77" cy="83" r="3.5" fill="#ffffff"/>
            <circle cx="117" cy="83" r="3.5" fill="#ffffff"/>
            <path d="M82 114 Q100 126 118 114" stroke="#38bdf8" stroke-width="4.5" fill="none" stroke-linecap="round"/>
            <rect x="66" y="148" width="68" height="36" rx="14" fill="#1e293b" stroke="#60a5fa" stroke-width="2.5"/>
            <text x="100" y="171" text-anchor="middle" fill="#fde047" font-size="14" font-weight="900" font-family="Quicksand, sans-serif">AI BOT</text>
        </svg>`;
    }

    function getPlantRootSvg() {
        return `
        <svg viewBox="0 0 110 110" width="82" height="82" aria-hidden="true">
            <rect width="110" height="110" rx="16" fill="#064e3b" stroke="#34d399" stroke-width="2.5"/>
            <rect x="2" y="64" width="106" height="44" rx="12" fill="#78350f" opacity="0.72"/>
            <line x1="6" y1="64" x2="104" y2="64" stroke="#86efac" stroke-width="3"/>
            <path d="M55 64 L55 28" stroke="#4ade80" stroke-width="5" stroke-linecap="round"/>
            <path d="M55 44 C38 42 32 28 40 22 C49 23 55 34 55 44 Z" fill="#22c55e" stroke="#bbf7d0" stroke-width="1.5"/>
            <path d="M55 38 C72 36 78 22 70 16 C61 17 55 28 55 38 Z" fill="#4ade80" stroke="#bbf7d0" stroke-width="1.5"/>
            <path d="M55 64 L55 96 M55 72 L40 84 M55 78 L71 89 M55 86 L43 96" stroke="#fde68a" stroke-width="2.8" fill="none" stroke-linecap="round"/>
        </svg>`;
    }

    function getVideoThumbSvg(kind) {
        if (kind === 'official') {
            return `
            <svg viewBox="0 0 80 54" width="76" height="52" aria-hidden="true">
                <rect width="80" height="54" rx="10" fill="#1e3a8a" stroke="#60a5fa" stroke-width="2"/>
                <polygon points="16,15 40,36 64,15" fill="#ef4444" stroke="#fde047" stroke-width="1.8" stroke-linejoin="round"/>
                <polygon points="36,33 44,33 47,46 40,42 33,46" fill="#dc2626"/>
                <circle cx="40" cy="27" r="4" fill="#fde047"/>
                <polygon points="62,36 62,48 72,42" fill="#ffffff" opacity="0.9"/>
            </svg>`;
        }
        return `
        <svg viewBox="0 0 80 54" width="76" height="52" aria-hidden="true">
            <rect width="80" height="54" rx="10" fill="#4c1d95" stroke="#c084fc" stroke-width="2"/>
            <polygon points="18,40 40,12 62,40" fill="#f97316" stroke="#fde047" stroke-width="1.8"/>
            <polygon points="40,17 44,28 54,28 46,34 49,44 40,38 31,44 34,34 26,28 36,28" fill="#fde047"/>
            <polygon points="62,36 62,48 72,42" fill="#ffffff" opacity="0.9"/>
        </svg>`;
    }

    function getAiGlitchPictureSvg() {
        return `
        <svg viewBox="0 0 120 110" width="96" height="88" aria-hidden="true">
            <rect width="120" height="110" rx="14" fill="#1e1b4b" stroke="#f59e0b" stroke-width="2.5"/>
            <!-- Hình vẽ học sinh do AI tạo ra bị lỗi: giơ tay trái & bàn tay có 6 ngón -->
            <circle cx="66" cy="40" r="17" fill="#fed7aa" stroke="#f59e0b" stroke-width="1.6"/>
            <path d="M49 38 C49 21 83 21 83 38 L79 31 Q66 26 53 31 Z" fill="#291d18"/>
            <circle cx="60" cy="40" r="2.2" fill="#0f172a"/><circle cx="72" cy="40" r="2.2" fill="#0f172a"/>
            <path d="M61 48 Q66 52 71 48" stroke="#9a3412" stroke-width="2" fill="none" stroke-linecap="round"/>
            <path d="M44 102 C46 72 54 62 66 62 C78 62 86 72 88 102 Z" fill="#2563eb"/>
            <polygon points="56,62 66,76 76,62" fill="#ef4444"/>
            <!-- Cánh tay trái giơ lên sai tay + 6 ngón tay -->
            <path d="M46 74 L30 50 L36 34" fill="none" stroke="#fed7aa" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
            <g stroke="#fed7aa" stroke-width="2.6" stroke-linecap="round">
                <line x1="28" y1="32" x2="22" y2="21"/><line x1="31" y1="30" x2="28" y2="18"/>
                <line x1="34" y1="29" x2="34" y2="17"/><line x1="37" y1="29" x2="39" y2="18"/>
                <line x1="40" y1="30" x2="44" y2="20"/><line x1="42" y1="33" x2="48" y2="25"/>
            </g>
            <!-- Vòng kính lúp soi vào bàn tay lỗi -->
            <circle cx="35" cy="26" r="16" fill="none" stroke="#fde047" stroke-width="2.4" stroke-dasharray="4 3"/>
        </svg>`;
    }

    function getGrandparentsCallSvg() {
        return `
        <svg viewBox="0 0 110 110" width="84" height="84" aria-hidden="true">
            <rect x="16" y="8" width="78" height="94" rx="14" fill="#0f172a" stroke="#c084fc" stroke-width="2.8"/>
            <rect x="23" y="16" width="64" height="68" rx="8" fill="#1e3a8a"/>
            <!-- Ông -->
            <circle cx="42" cy="48" r="12" fill="#ffedd5"/>
            <path d="M30 46 C30 35 54 35 54 46 Z" fill="#e2e8f0"/>
            <circle cx="38" cy="48" r="1.8" fill="#0f172a"/><circle cx="46" cy="48" r="1.8" fill="#0f172a"/>
            <path d="M38 54 Q42 57 46 54" stroke="#9a3412" stroke-width="1.8" fill="none"/>
            <path d="M26 84 C27 67 34 62 42 62 C50 62 56 67 57 84 Z" fill="#0284c7"/>
            <!-- Bà -->
            <circle cx="69" cy="50" r="11" fill="#ffedd5"/>
            <path d="M58 48 C58 38 80 38 80 48 Z" fill="#cbd5e1"/>
            <circle cx="65" cy="50" r="1.8" fill="#0f172a"/><circle cx="73" cy="50" r="1.8" fill="#0f172a"/>
            <path d="M65 55 Q69 58 73 55" stroke="#be123c" stroke-width="1.8" fill="none"/>
            <path d="M55 84 C56 68 62 63 69 63 C76 63 82 68 83 84 Z" fill="#db2777"/>
            <circle cx="55" cy="93" r="4.5" fill="#22c55e"/>
        </svg>`;
    }

    function getClockSvg() {
        return `
        <svg viewBox="0 0 96 96" width="80" height="80" aria-hidden="true">
            <circle cx="48" cy="50" r="36" fill="#0f172a" stroke="#fde047" stroke-width="4"/>
            <circle cx="48" cy="50" r="29" fill="#1e293b" stroke="#60a5fa" stroke-width="1.8"/>
            <path d="M48 50 L48 27 A23 23 0 0 1 68 61 Z" fill="#f59e0b" opacity="0.45"/>
            <line x1="48" y1="50" x2="48" y2="30" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/>
            <line x1="48" y1="50" x2="64" y2="58" stroke="#fde047" stroke-width="3.2" stroke-linecap="round"/>
            <circle cx="48" cy="50" r="4" fill="#fde047"/>
            <circle cx="24" cy="18" r="9" fill="#f59e0b" stroke="#fde047" stroke-width="2"/>
            <circle cx="72" cy="18" r="9" fill="#f59e0b" stroke="#fde047" stroke-width="2"/>
        </svg>`;
    }

    /* ---------------------------------------------------------------------
     * 5. RENDER TẤT CẢ WIDGET TRỰC QUAN CHO 20 CHẶNG TIẾT 14
     * --------------------------------------------------------------------- */
    function renderWidget(widget) {
        if (!widget || !widget.type) return '';

        // Tập 1 - Chặng 1: Máy tính lớp học không có sẵn video
        if (widget.type === 'class_pc_search' || widget.type === 'video_hint') {
            const files = widget.files || [
                { icon: '🖼️', name: 'Anh_Ca_Lop.jpg' },
                { icon: '📁', name: 'Bai_Tap_Tin_Hoc' },
                { icon: '📄', name: 'Danh_Sach_Lop.docx' },
                { icon: '🗑️', name: 'Thùng rác' }
            ];
            return `
            <div class="s2-widget-card">
                <div class="s2-widget-hdr">💻 MÁY TÍNH CỦA LỚP — KIỂM TRA THƯ MỤC HIỆN CÓ</div>
                <div class="s2-pc-files">
                    ${files.map(f => `
                        <div class="s2-pc-file-item">
                            <span class="s2-pc-file-ico">${esc(f.icon)}</span>
                            <span class="s2-pc-file-name">${esc(f.name)}</span>
                        </div>`).join('')}
                </div>
                <div class="s2-pc-search-bar">
                    <span>🔎 Tìm trong máy: <strong>"${esc(widget.query || 'Video thắt khăn quàng đỏ')}"</strong></span>
                    <span class="s2-pc-zero">0 kết quả</span>
                </div>
            </div>`;
        }

        // Tập 1 - Chặng 3: Tìm bản nhạc Đội ca
        if (widget.type === 'music_search') {
            const opts = widget.options || [];
            return `
            <div class="s2-widget-card">
                <div class="s2-widget-hdr">🎶 TÌM BẢN NHẠC: "${esc(widget.songTitle || 'Đội ca')}"</div>
                <div class="s2-pc-files">
                    ${opts.map(o => `
                        <div class="s2-use-item">
                            <span class="s2-use-ico">${esc(o.icon)}</span>
                            <span class="s2-use-lbl">${esc(o.label)}</span>
                        </div>`).join('')}
                </div>
                <div class="s2-article-tag" style="margin-top:8px;">🔊 Cả lớp đang chờ mở nhạc chuẩn để cùng tập hát đồng thanh!</div>
            </div>`;
        }

        // Tập 1 - Chặng 4: Bảng Dự báo thời tiết 5 CỘT NGANG chuẩn Hình 39 SGK tr.32
        if (widget.type === 'weather_table') {
            const cols = (widget.data || []).map(item => {
                const isHl = item.day === widget.highlightDay;
                return `
                <div class="s2-weather-col ${isHl ? 'highlight' : ''}">
                    <div class="s2-wc-day">${esc(item.day)}</div>
                    <div class="s2-wc-icon">${getWeatherSvg(item.cond)}</div>
                    <div class="s2-wc-temp">${esc(item.temp)}</div>
                    <div class="s2-wc-desc">${esc(item.desc)}</div>
                </div>`;
            }).join('');
            return `
            <div class="s2-widget-card s2-weather-card">
                <div class="s2-widget-hdr">🌦️ DỰ BÁO THỜI TIẾT TUẦN TỚI (HÌNH 39 — SGK TR.32)</div>
                <div class="s2-weather-cols">${cols}</div>
            </div>`;
        }

        // Tập 1 - Chặng 5: Phiếu kế hoạch Lễ Kết nạp Đội viên
        if (widget.type === 'ceremony_plan') {
            const rows = (widget.items || []).map(txt => `<div class="s2-plan-row">${esc(txt)}</div>`).join('');
            return `
            <div class="s2-widget-card">
                <div class="s2-widget-hdr">📋 PHIẾU KẾ HOẠCH LỄ KẾT NẠP ĐỘI VIÊN (THỨ HAI TUẦN TỚI)</div>
                <div class="s2-plan-list">${rows}</div>
            </div>`;
        }

        // Tập 2 - Chặng 1: Trang web toàn thuật ngữ khoa học khó hiểu về rễ thực vật
        if (widget.type === 'hard_article') {
            return `
            <div class="s2-widget-card s2-article-card">
                <div class="s2-widget-hdr">🌐 ${esc(widget.siteTitle || 'Tài liệu nghiên cứu Thực vật học')}</div>
                <div class="s2-article-body">
                    <div class="s2-article-thumb">${getPlantRootSvg()}</div>
                    <div class="s2-article-copy">
                        <div class="s2-article-text">"${esc(widget.excerpt || '')}"</div>
                        <div class="s2-article-tag">🤔 Toàn thuật ngữ khó — bạn Minh đọc mãi không hiểu!</div>
                    </div>
                </div>
            </div>`;
        }

        // Tập 2 - Chặng 2: So sánh 2 bài viết trái ngược về rễ cây lúa
        if (widget.type === 'article_compare') {
            const cards = (widget.articles || []).map(a => `
                <div class="s2-video-card">
                    <div class="s2-site-ico" style="width:44px;text-align:center;flex-shrink:0;">${esc(a.icon)}</div>
                    <div class="s2-video-meta">
                        <div class="s2-video-title">Bài ${esc(a.num)}: ${esc(a.title)}</div>
                        <div class="s2-video-channel">🔎 Nguồn: <strong>${esc(a.source)}</strong></div>
                        <div class="s2-video-desc">"${esc(a.quote)}"</div>
                    </div>
                </div>
            `).join('');
            return `
            <div class="s2-widget-card">
                <div class="s2-widget-hdr">📚 HAI BÀI VIẾT TRÁI NGƯỢC VỀ RỄ CÂY LÚA — TIN NGUỒN NÀO?</div>
                <div class="s2-video-list">${cards}</div>
            </div>`;
        }

        // Tập 2 - Chặng 3: 2 kết quả video tìm kiếm (không lộ nhãn đáp án)
        if (widget.type === 'source_inspector') {
            const cards = (widget.videos || []).map((v, idx) => `
                <div class="s2-video-card">
                    <div class="s2-video-thumb-svg">${getVideoThumbSvg(v.kind)}</div>
                    <div class="s2-video-meta">
                        <div class="s2-video-title">Video ${idx + 1}: ${esc(v.title)}</div>
                        <div class="s2-video-channel">📺 Kênh đăng tải: <strong>${esc(v.channel)}</strong></div>
                        <div class="s2-video-desc">${esc(v.desc)}</div>
                    </div>
                </div>
            `).join('');
            return `
            <div class="s2-widget-card s2-source-card">
                <div class="s2-widget-hdr">🔎 KẾT QUẢ TÌM KIẾM VIDEO: "CÁCH THẮT KHĂN QUÀNG ĐỎ"</div>
                <div class="s2-video-list">${cards}</div>
            </div>`;
        }

        // Tập 2 - Chặng 4 & Tập 4 - Chặng 4: 3 trang web / chương trình gợi ý đồng đều màu sắc
        if (widget.type === 'web_suggestions') {
            const cards = (widget.sites || []).map(s => `
                <div class="s2-site-card">
                    <div class="s2-site-num">Mục ${esc(s.num)}</div>
                    <div class="s2-site-ico">${esc(s.icon)}</div>
                    <div class="s2-site-title">${esc(s.title)}</div>
                    <div class="s2-site-desc">${esc(s.desc)}</div>
                </div>
            `).join('');
            return `
            <div class="s2-widget-card">
                <div class="s2-widget-hdr">${esc(widget.header || '🌐 BA TRANG WEB GỢI Ý HIỆN TRÊN MÀN HÌNH')}</div>
                <div class="s2-site-grid">${cards}</div>
            </div>`;
        }

        // Tập 2 - Chặng 5: Cửa sổ tin nhắn đe dọa bất ngờ
        if (widget.type === 'popup_alert') {
            return `
            <div class="s2-widget-card s2-popup-card">
                <div class="s2-widget-hdr">⚠️ ${esc(widget.sender || 'Cửa sổ lạ bật lên trên màn hình')}</div>
                <div class="s2-popup-body">
                    <div class="s2-popup-ico">👾</div>
                    <div class="s2-popup-copy">
                        <div class="s2-popup-msg">"${esc(widget.message || '')}"</div>
                        <div class="s2-popup-fake-btn">[ BẤM NHẬN QUÀ NGAY ]</div>
                    </div>
                </div>
            </div>`;
        }

        // Tập 3 - Chặng 1 & 2: Bot AI "Biết Tuốt" + Khung hỏi đáp
        if (widget.type === 'ai_chat_bubble') {
            return `
            <div class="s2-widget-card s2-ai-card">
                <div class="s2-ai-bot-wrap">${getBotAiSvg(102)}</div>
                <div class="s2-ai-chat-box">
                    ${widget.bannerText ? `<div class="s2-banner-preview">🎏 ${esc(widget.bannerText)}</div>` : ''}
                    <div class="s2-ai-badge">⚡ TRẢ LỜI TRONG 0,5 GIÂY • BOT AI "BIẾT TUỐT"</div>
                    <div class="s2-ai-msg">"${esc(widget.botQuote || '')}"</div>
                </div>
            </div>`;
        }

        // Tập 3 - Chặng 3: Tranh AI vẽ có lỗi 6 ngón & giơ sai tay
        if (widget.type === 'ai_image_glitch') {
            return `
            <div class="s2-widget-card s2-article-card" style="border-color:#f59e0b;">
                <div class="s2-widget-hdr">🎨 TRANH MINH HỌA DO BOT AI VỪA VẼ</div>
                <div class="s2-article-body">
                    <div class="s2-article-thumb">${getAiGlitchPictureSvg()}</div>
                    <div class="s2-article-copy">
                        <div class="s2-article-text">${esc(widget.caption || '')}</div>
                        <div class="s2-article-tag">🔎 Quan sát kĩ vòng kính lúp trên bức tranh AI nha!</div>
                    </div>
                </div>
            </div>`;
        }

        // Tập 3 - Chặng 4: 3 câu phát biểu về thông tin trên Internet
        if (widget.type === 'internet_claims') {
            const rows = (widget.claims || []).map(c => `
                <div class="s2-claim-row">
                    <span class="s2-claim-num">${esc(c.tag)}</span>
                    <span class="s2-claim-text">${esc(c.text)}</span>
                </div>
            `).join('');
            return `
            <div class="s2-widget-card s2-claims-card">
                <div class="s2-widget-hdr">📋 BA CÂU PHÁT BIỂU VỀ THÔNG TIN TRÊN INTERNET — CÂU NÀO SAI?</div>
                <div class="s2-claims-wrap">
                    <div class="s2-ai-bot-wrap">${getBotAiSvg(84)}</div>
                    <div class="s2-claim-list">${rows}</div>
                </div>
            </div>`;
        }

        // Tập 3 - Chặng 5: Băng rôn hoàn chỉnh & Tấm bảng Quy tắc vàng dùng AI
        if (widget.type === 'ai_golden_rule') {
            return `
            <div class="s2-widget-card" style="border-color:#fde047;">
                <div class="s2-widget-hdr">🏅 HOÀN THIỆN BĂNG RÔN &amp; DÁN QUY TẮC VÀNG</div>
                <div class="s2-golden-banner">🎏 ${esc(widget.banner || 'WELCOME TO OUR SCHOOL')} 🎏</div>
                <div class="s2-article-tag" style="margin-top:8px;text-align:center;">📌 ${esc(widget.sub || 'Chọn Quy tắc vàng đúng nhất để dán ở góc máy tính lớp!')}</div>
            </div>`;
        }

        // Tập 4 - Chặng 1: Bảng 4 hoạt động đời sống
        if (widget.type === 'internet_uses_board') {
            const items = (widget.items || []).map(it => `
                <div class="s2-use-item">
                    <span class="s2-use-ico">${esc(it.icon)}</span>
                    <span class="s2-use-lbl">${esc(it.label)}</span>
                </div>
            `).join('');
            return `
            <div class="s2-widget-card">
                <div class="s2-widget-hdr">🌍 ĐỐ VUI NGÀY LỄ: NHỮNG VIỆC NÀO LÀM ĐƯỢC NHỜ INTERNET?</div>
                <div class="s2-uses-grid">${items}</div>
            </div>`;
        }

        // Tập 4 - Chặng 2: Khoe khăn quàng đỏ với ông bà ở xa
        if (widget.type === 'family_connect') {
            return `
            <div class="s2-widget-card" style="border-color:#c084fc;">
                <div class="s2-widget-hdr">🧣 ${esc(widget.title || 'KHOE NIỀM VUI VỚI ÔNG BÀ Ở QUÊ')}</div>
                <div class="s2-article-body">
                    <div class="s2-article-thumb">${getGrandparentsCallSvg()}</div>
                    <div class="s2-article-copy">
                        <div class="s2-article-text">${esc(widget.desc || '')}</div>
                        <div class="s2-article-tag">🌐 Làm sao để ông bà nhìn thấy ngay chiếc khăn quàng đỏ mới?</div>
                    </div>
                </div>
            </div>`;
        }

        // Tập 1 - Chặng 2 & Tập 4 - Chặng 3: Màn hình máy tính trung lập
        if (widget.type === 'safe_desktop') {
            const icons = (widget.icons || []).map(ic => `
                <div class="s2-desk-icon">
                    <div class="s2-desk-emoji">${esc(ic.emoji)}</div>
                    <div class="s2-desk-label">${esc(ic.label)}</div>
                    ${ic.sub ? `<div class="s2-desk-sub">${esc(ic.sub)}</div>` : ''}
                </div>
            `).join('');
            return `
            <div class="s2-widget-card s2-desktop-card">
                <div class="s2-widget-hdr">${esc(widget.header || '🖥️ MÀN HÌNH MÁY TÍNH LỚP HỌC — CHỌN BIỂU TƯỢNG CẦN MỞ')}</div>
                <div class="s2-desktop-grid">${icons}</div>
            </div>`;
        }

        // Tập 4 - Chặng 5: Đồng hồ hết 20 phút dùng máy tính
        if (widget.type === 'screen_time_clock') {
            return `
            <div class="s2-widget-card" style="border-color:#fde047;">
                <div class="s2-widget-hdr">⏰ ${esc(widget.limitText || 'ĐÃ HẾT 20 PHÚT DÙNG MÁY TÍNH')}</div>
                <div class="s2-article-body">
                    <div class="s2-article-thumb">${getClockSvg()}</div>
                    <div class="s2-article-copy">
                        <div class="s2-article-text">${esc(widget.note || '')}</div>
                        <div class="s2-article-tag">👀 Trên màn hình vẫn hiện thêm nhiều video hoạt hình khác...</div>
                    </div>
                </div>
            </div>`;
        }

        return '';
    }

    window.S2_WIDGETS = {
        getStageBgSvg: getStageBgSvg,
        getHeroSvg: getHeroSvg,
        getPropBadgeSvg: getPropBadgeSvg,
        renderWidget: renderWidget,
        getBotAiSvg: getBotAiSvg
    };
})(window);
