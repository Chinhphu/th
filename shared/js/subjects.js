/**
 * =========================================================================
 * SUBJECTS.JS - DANH MỤC MÔN HỌC DÙNG CHUNG (SubjectRegistry)
 * =========================================================================
 *  - Tin học là môn gốc: bài nằm ở khoi-N/tiet-NN, giữ nguyên khóa bài (K4_T14),
 *    tiền tố lưu trữ (bgtieu_hoc_k4_tiet_14_) và tên CSV (KetQua_TinHoc4_...).
 *  - Môn khác nằm trong thư mục mã môn ở gốc repo (vd cn/khoi-N/tiet-NN) và dùng tiền tố
 *    riêng để dữ liệu các môn không đè lên nhau.
 *  - Trang không nạp tệp này (58 tiết Tin học cũ) được coi là Tin học: mã dùng chung phải
 *    kiểm tra window.SubjectRegistry trước khi dùng và quay về mặc định Tin học nếu không có.
 * =========================================================================
 */
(function (window) {
    'use strict';

    if (typeof window === 'undefined') return;

    const DEFAULT_ID = 'tin-hoc';
    const _scriptSrc = (typeof document !== 'undefined' && document.currentScript && document.currentScript.src) || '';

    // folder: thư mục môn ở gốc repo ('' = môn gốc mặc định, bài nằm ở khoi-N/...)
    // features: bảng cờ năng lực của môn — mọi module dùng chung đọc theo cờ, không hardcode tên môn
    const SUBJECTS = [
        {
            id: 'tin-hoc',
            name: 'Tin học',
            folder: '',
            keyPrefix: '',
            csvPrefix: 'TinHoc',
            features: { lab: true, demonMode: true, office: true }
        },
        {
            id: 'cong-nghe',
            name: 'Công nghệ',
            folder: 'cn',
            keyPrefix: 'CN',
            csvPrefix: 'CongNghe',
            features: { lab: false, demonMode: false, office: false }
        }
    ].map(s => Object.freeze({ ...s, features: Object.freeze({ ...s.features }) }));

    const byId = new Map(SUBJECTS.map(s => [s.id, s]));
    const byFolder = new Map(SUBJECTS.filter(s => s.folder).map(s => [s.folder, s]));
    const byAlias = new Map();
    SUBJECTS.forEach(s => {
        byAlias.set(s.id.toLowerCase(), s);
        if (s.folder) byAlias.set(s.folder.toLowerCase(), s);
        if (s.keyPrefix) byAlias.set(s.keyPrefix.toLowerCase(), s);
    });
    byAlias.set('th', byId.get(DEFAULT_ID));
    // Neo theo ranh giới thư mục để "cn" không khớp nhầm với tên repo hay thư mục như "xcn/"
    const folderRe = byFolder.size
        ? new RegExp('(?:^|/)(' + [...byFolder.keys()].join('|') + ')/khoi-\\d+(?:/|$)')
        : null;

    // Bản sắc Khối — các môn mới dùng chung shared/css/lesson-shell.css kết hợp biến
    // màu/font theo [data-grade="1..5"], tuyệt đối không kéo CSS game cũ từ khoi-N/.
    const SHELL_CSS_PATH = 'shared/css/lesson-shell.css';

    const GRADE_IDENTITIES = Object.freeze({
        1: Object.freeze({
            grade: 1,
            fontName: 'Baloo 2',
            fontFamily: "'Baloo 2', 'Nunito', sans-serif",
            cssPath: SHELL_CSS_PATH,
            legacyCssPath: 'khoi-1/shared/style.css',
            layout: 'k1-layout',
            layoutLabel: 'Sân khấu chính + Sidebar mini',
            palette: Object.freeze({ primary: '#f97316', yellow: '#facc15', success: '#10b981' })
        }),
        2: Object.freeze({
            grade: 2,
            fontName: 'Nunito',
            fontFamily: "'Nunito', sans-serif",
            cssPath: SHELL_CSS_PATH,
            legacyCssPath: 'khoi-2/theme/style.css',
            layout: 'k2-slide-scroll-bottom-nav',
            layoutLabel: 'Slide cuộn flexbox + Bottom Navbar',
            palette: Object.freeze({ primary: '#0284c7', danger: '#ef4444', yellow: '#facc15' })
        }),
        3: Object.freeze({
            grade: 3,
            fontName: 'Quicksand',
            fontFamily: "'Quicksand', sans-serif",
            cssPath: SHELL_CSS_PATH,
            legacyCssPath: 'khoi-3/shared/style.css',
            layout: 'k3-main-sidebar-pc',
            layoutLabel: '2 cột: Màn hình chính + Sidebar ráp PC',
            palette: Object.freeze({ primary: '#4361ee', accent: '#ffb703', neutral: '#64748b' })
        }),
        4: Object.freeze({
            grade: 4,
            fontName: 'Be Vietnam Pro',
            fontFamily: "'Be Vietnam Pro', sans-serif",
            cssPath: SHELL_CSS_PATH,
            legacyCssPath: 'khoi-4/theme/style.css',
            layout: 'k4-header-grid',
            layoutLabel: 'Header tab trên đỉnh + Grid 2 cột',
            palette: Object.freeze({ primary: '#14213d', paper: '#fffdf7', accent: '#ff914d' })
        }),
        5: Object.freeze({
            grade: 5,
            fontName: 'Be Vietnam Pro',
            fontFamily: "'Be Vietnam Pro', sans-serif",
            cssPath: SHELL_CSS_PATH,
            legacyCssPath: 'khoi-5/shared/style.css',
            layout: 'k5-web-components',
            layoutLabel: 'Web Components + Sidebar',
            palette: Object.freeze({ primary: '#16b89a', blue: '#3178f6', neutral: '#64748b' })
        })
    });

    function getGradeIdentity(grade) {
        const match = String(grade == null ? '' : grade).match(/[1-5]/);
        if (!match) return null;
        return GRADE_IDENTITIES[Number(match[0])] || null;
    }

    function getGradeStylePath(grade) {
        const identity = getGradeIdentity(grade);
        return identity ? identity.cssPath : '';
    }

    function getLegacyGradeStylePath(grade) {
        const identity = getGradeIdentity(grade);
        return identity ? identity.legacyCssPath : '';
    }

    function resolveRelativeAsset(assetPath) {
        const clean = String(assetPath || '').replace(/^\/+/, '');
        if (!clean) return '';
        if (typeof window.resolveRepoRelativeUrl === 'function') {
            return window.resolveRepoRelativeUrl(clean);
        }
        try {
            const root = _scriptSrc
                ? new URL('../../', _scriptSrc).href
                : new URL('./', window.location.href || window.location.pathname).href;
            const target = new URL(clean, root);
            const page = new URL(window.location.href || window.location.pathname, root);
            const rawPagePath = page.pathname || '/';
            const pageSegments = rawPagePath.replace(/\/+$/, '').split('/').filter(Boolean);
            const currentDirSegments = rawPagePath.endsWith('/')
                ? pageSegments
                : pageSegments.slice(0, -1);
            const targetSegments = target.pathname.replace(/\/+$/, '').split('/').filter(Boolean);
            let common = 0;
            while (
                common < currentDirSegments.length &&
                common < targetSegments.length &&
                currentDirSegments[common] === targetSegments[common]
            ) common++;
            const ups = currentDirSegments.length - common;
            const downs = targetSegments.slice(common);
            let relative = ups ? '../'.repeat(ups) : '';
            relative += downs.join('/');
            if (!relative) relative = './';
            else if (clean.endsWith('/') && !relative.endsWith('/')) relative += '/';
            return relative;
        } catch (_) {
            return clean;
        }
    }

    function resolveGradeStyleHref(grade) {
        const path = getGradeStylePath(grade);
        return path ? resolveRelativeAsset(path) : '';
    }

    // Chỉ áp dụng bản sắc Khối qua data-grade + biến CSS (--grade-font, --grade-primary),
    // KHÔNG tự tiêm thẻ <link> kéo CSS game cũ của khoi-N/ gây xung đột layout.
    function applyGradeIdentity(grade) {
        const identity = getGradeIdentity(grade);
        if (!identity) return null;
        if (typeof document === 'undefined') return identity;

        if (document.documentElement) {
            if (!document.documentElement.dataset) document.documentElement.dataset = {};
            if (!document.documentElement.style) {
                document.documentElement.style = { setProperty() {} };
            }
            document.documentElement.dataset.grade = String(identity.grade);
            document.documentElement.style.setProperty('--grade-font', identity.fontFamily);
            document.documentElement.style.setProperty('--grade-primary', identity.palette.primary);
        }
        if (document.body) {
            if (!document.body.dataset) document.body.dataset = {};
            if (!document.body.style) {
                document.body.style = { setProperty() {} };
            }
            document.body.dataset.grade = String(identity.grade);
            document.body.style.setProperty('--grade-font', identity.fontFamily);
            for (let i = 1; i <= 5; i++) {
                document.body.classList && document.body.classList.remove(`grade-${i}`);
            }
            document.body.classList && document.body.classList.add(`grade-${identity.grade}`);
        }
        return identity;
    }

    function applyGradeIdentityFromCurrentPage() {
        const subject = fromPath(window.location && window.location.pathname);
        if (!subject || !subject.folder) return null;
        const pathname = typeof window.location !== 'undefined'
            ? String(window.location.pathname || '').replace(/\\/g, '/')
            : '';
        const escapedFolder = subject.folder.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const match = pathname.match(new RegExp(`(?:^|/)${escapedFolder}/khoi-([1-5])(?:/|$)`, 'i'));
        return match ? applyGradeIdentity(match[1]) : null;
    }

    // Rỗng là môn mặc định (bài cũ không khai báo môn); id lạ trả về null
    function get(id) {
        const key = String(id == null ? '' : id).trim().toLowerCase();
        return byId.get(key || DEFAULT_ID) || null;
    }

    // Nhận id, folder hoặc keyPrefix (vd 'cn', 'CN', 'cong-nghe', 'th', 'tin-hoc')
    function resolve(input) {
        const key = String(input == null ? '' : input).trim().toLowerCase();
        if (!key) return byId.get(DEFAULT_ID);
        return byAlias.get(key) || null;
    }

    // Nhận pathname, URL đầy đủ hoặc đường dẫn catalog; không khớp thư mục môn nào thì là môn mặc định
    function fromPath(input) {
        const path = String(input == null ? '' : input).replace(/\\/g, '/').split(/[?#]/)[0];
        const m = folderRe && path.match(folderRe);
        return (m && byFolder.get(m[1])) || byId.get(DEFAULT_ID);
    }

    function current() {
        return fromPath(window.location && window.location.pathname);
    }

    function hasFeature(featureName, subjectOrId) {
        const subject = (subjectOrId && typeof subjectOrId === 'object')
            ? subjectOrId
            : (subjectOrId ? get(subjectOrId) : current());
        return Boolean(subject && subject.features && subject.features[featureName]);
    }

    function padLesson(lesson) {
        return String(lesson == null ? '01' : lesson).replace(/\D/g, '').padStart(2, '0');
    }

    function normalizeSubjectObj(subjectOrId) {
        if (subjectOrId && typeof subjectOrId === 'object' && subjectOrId.id) return subjectOrId;
        return resolve(subjectOrId) || byId.get(DEFAULT_ID);
    }

    function buildLessonKey(subjectOrId, grade, lesson) {
        const s = normalizeSubjectObj(subjectOrId);
        const g = Number(String(grade).replace(/\D/g, ''));
        const l = padLesson(lesson);
        return s.keyPrefix ? `${s.keyPrefix}_K${g}_T${l}` : `K${g}_T${l}`;
    }

    function buildLessonCode(subjectOrId, grade, lesson) {
        const s = normalizeSubjectObj(subjectOrId);
        const g = Number(String(grade).replace(/\D/g, ''));
        const l = padLesson(lesson);
        return s.keyPrefix ? `${s.keyPrefix}${g}${l}` : `${g}${l}`;
    }

    function buildLessonPath(subjectOrId, grade, lesson) {
        const s = normalizeSubjectObj(subjectOrId);
        const g = Number(String(grade).replace(/\D/g, ''));
        const l = padLesson(lesson);
        return s.folder ? `${s.folder}/khoi-${g}/tiet-${l}` : `khoi-${g}/tiet-${l}`;
    }

    function buildStoragePrefix(subjectOrId, grade, lesson) {
        const s = normalizeSubjectObj(subjectOrId);
        const g = Number(String(grade).replace(/\D/g, ''));
        const l = padLesson(lesson);
        return s.folder ? `bgtieu_hoc_${s.id}_k${g}_tiet_${l}_` : `bgtieu_hoc_k${g}_tiet_${l}_`;
    }

    window.SubjectRegistry = Object.freeze({
        DEFAULT_ID,
        all: () => SUBJECTS.slice(),
        get,
        resolve,
        fromPath,
        current,
        hasFeature,
        buildLessonKey,
        buildLessonCode,
        buildLessonPath,
        buildStoragePrefix,
        getGradeIdentity,
        getGradeStylePath,
        resolveGradeStyleHref,
        applyGradeIdentity
    });

    window.GradeIdentity = Object.freeze({
        SHELL_CSS_PATH,
        all: () => [1, 2, 3, 4, 5].map(getGradeIdentity),
        get: getGradeIdentity,
        getStylePath: getGradeStylePath,
        getLegacyStylePath: getLegacyGradeStylePath,
        resolveStyleHref: resolveGradeStyleHref,
        apply: applyGradeIdentity,
        applyFromCurrentPage: applyGradeIdentityFromCurrentPage
    });

    if (typeof document !== 'undefined') {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', applyGradeIdentityFromCurrentPage);
        } else {
            applyGradeIdentityFromCurrentPage();
        }
    }
})(window);
