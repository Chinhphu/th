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

    // folder: thư mục môn ở gốc repo ('' = môn gốc, bài nằm ở khoi-N/...)
    // features.lab: có chế độ Phòng máy (TeamHub lab, hoc-sinh.html, cổng /vao/) hay không
    const SUBJECTS = [
        { id: 'tin-hoc', name: 'Tin học', folder: '', keyPrefix: '', csvPrefix: 'TinHoc', features: { lab: true } },
        { id: 'cong-nghe', name: 'Công nghệ', folder: 'cn', keyPrefix: 'CN', csvPrefix: 'CongNghe', features: { lab: false } }
    ].map(s => Object.freeze({ ...s, features: Object.freeze({ ...s.features }) }));

    const byId = new Map(SUBJECTS.map(s => [s.id, s]));
    const byFolder = new Map(SUBJECTS.filter(s => s.folder).map(s => [s.folder, s]));
    // Neo theo ranh giới thư mục để "cn" không khớp nhầm với tên repo hay thư mục như "xcn/"
    const folderRe = byFolder.size
        ? new RegExp('(?:^|/)(' + [...byFolder.keys()].join('|') + ')/khoi-\\d+(?:/|$)')
        : null;

    // Rỗng là môn mặc định (bài cũ không khai báo môn); id lạ trả về null
    function get(id) {
        const key = String(id == null ? '' : id).trim().toLowerCase();
        return byId.get(key || DEFAULT_ID) || null;
    }

    // Nhận pathname, URL đầy đủ hoặc đường dẫn catalog; không khớp thư mục môn nào thì là môn mặc định
    function fromPath(input) {
        const path = String(input == null ? '' : input).replace(/\\/g, '/').split(/[?#]/)[0];
        const m = folderRe && path.match(folderRe);
        return (m && byFolder.get(m[1])) || byId.get(DEFAULT_ID);
    }

    window.SubjectRegistry = Object.freeze({
        DEFAULT_ID,
        all: () => SUBJECTS.slice(),
        get,
        fromPath,
        current: () => fromPath(window.location && window.location.pathname)
    });
})(window);
