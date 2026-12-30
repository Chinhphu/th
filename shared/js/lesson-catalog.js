/**
 * =========================================================================
 * LESSON-CATALOG.JS - DANH MỤC BÀI GIẢNG TRUNG TÂM TOÀN HỆ THỐNG (V3)
 * =========================================================================
 * Mục đích:
 *  - Nguồn dữ liệu tập trung cho Cổng Giáo Viên (/gv/) và Cổng Học Sinh (/vao/).
 *  - Loại bỏ hoàn toàn nguy cơ mở nhầm vào các thư mục tiết học 0KB chưa phát hành.
 *  - Định tuyến thông minh theo Role (Giáo viên -> index.html | Học sinh -> hoc-sinh.html).
 *  - Tương thích lùi 100% cho các tiết chưa tách file hoc-sinh.html riêng.
 *  - 100% Offline-first & Đường dẫn tương đối chuẩn GitHub Pages.
 * =========================================================================
 */
(function (window) {
    'use strict';

    if (typeof window === 'undefined') return;

    const getSubject = (subjectId) => {
        if (window.SubjectRegistry && typeof window.SubjectRegistry.get === 'function') {
            return window.SubjectRegistry.get(subjectId || 'tin-hoc');
        }
        return {
            id: 'tin-hoc',
            name: 'Tin học',
            folder: '',
            keyPrefix: '',
            csvPrefix: 'TinHoc',
            features: { lab: true }
        };
    };

    const normalizeSubjectId = (subjectId) => {
        const raw = String(subjectId || 'tin-hoc').trim().toLowerCase();
        if (!raw) return 'tin-hoc';
        const subject = getSubject(raw);
        return (subject && subject.id) ? subject.id : 'tin-hoc';
    };

    const normalizedLesson = (lesson) => {
        if (!lesson || typeof lesson !== 'object') return lesson;
        const subjectId = normalizeSubjectId(lesson.subjectId);
        const subject = getSubject(subjectId);
        const tvOnly = Boolean(lesson.tvOnly)
            || Boolean(subject && subject.features && subject.features.lab === false);
        return {
            ...lesson,
            subjectId,
            subjectName: lesson.subjectName || subject.name,
            tvOnly
        };
    };

    const LESSONS = [
        // ================= KHỐI 1 (5 TIẾT ĐÃ PHÁT HÀNH) =================
        { key: 'K1_T01', code: '101', grade: 1, tiet: '01', path: 'khoi-1/tiet-01', title: 'Tiết 01: Làm quen với chuột máy tính', type: 'mouse', hasStudentPage: true },
        { key: 'K1_T05', code: '105', grade: 1, tiet: '05', path: 'khoi-1/tiet-05', title: 'Tiết 05: Trạm Gacha nháy đúp chuột (Bài 5)', type: 'mouse', hasStudentPage: false },
        { key: 'K1_T08', code: '108', grade: 1, tiet: '08', path: 'khoi-1/tiet-08', title: 'Tiết 08: Vui học bảng chữ cái cùng máy tính (Bài 7 - Tiết 2)', type: 'game', hasStudentPage: false },
        { key: 'K1_T09', code: '109', grade: 1, tiet: '09', path: 'khoi-1/tiet-09', title: 'Tiết 09: Đoàn tàu vui nhộn – Tiếp sức đếm quả', type: 'game', hasStudentPage: false },
        { key: 'K1_T10', code: '110', grade: 1, tiet: '10', path: 'khoi-1/tiet-10', title: 'Tiết 10: Đoàn tàu bất tận – Về ga kho báu', type: 'game', hasStudentPage: false },

        // ================= KHỐI 2 (13 TIẾT ĐÃ PHÁT HÀNH) =================
        { key: 'K2_T02', code: '202', grade: 2, tiet: '02', path: 'khoi-2/tiet-02', title: 'Tiết 02: Hàng phím cơ sở – Thi đấu Lớp 2', type: 'typing', hasStudentPage: false },
        { key: 'K2_T03', code: '203', grade: 2, tiet: '03', path: 'khoi-2/tiet-03', title: 'Tiết 03: Thực hành hàng phím cơ sở', type: 'typing', hasStudentPage: false },
        { key: 'K2_T04', code: '204', grade: 2, tiet: '04', path: 'khoi-2/tiet-04', title: 'Tiết 04: Bài 3 – Hàng phím trên', type: 'typing', hasStudentPage: false },
        { key: 'K2_T05', code: '205', grade: 2, tiet: '05', path: 'khoi-2/tiet-05', title: 'Tiết 05: Ếch xanh bắt phím (Bài 3)', type: 'typing', hasStudentPage: false },
        { key: 'K2_T06', code: '206', grade: 2, tiet: '06', path: 'khoi-2/tiet-06', title: 'Tiết 06: Bài 4 – Hàng phím dưới (Tiết 1)', type: 'typing', hasStudentPage: false },
        { key: 'K2_T07', code: '207', grade: 2, tiet: '07', path: 'khoi-2/tiet-07', title: 'Tiết 07: Bài 4 – Hàng phím dưới (Tiết 2)', type: 'typing', hasStudentPage: false },
        { key: 'K2_T08', code: '208', grade: 2, tiet: '08', path: 'khoi-2/tiet-08', title: 'Tiết 08: Bài 5 – Kết hợp các hàng phím với phím Shift', type: 'typing', hasStudentPage: false },
        { key: 'K2_T09', code: '209', grade: 2, tiet: '09', path: 'khoi-2/tiet-09', title: 'Tiết 09: Bài 6 – Vui học Toán cùng máy tính (Tiết 1)', type: 'quiz', hasStudentPage: false },
        { key: 'K2_T10', code: '210', grade: 2, tiet: '10', path: 'khoi-2/tiet-10', title: 'Tiết 10: Bài 6 – Vui học Toán cùng máy tính (Tiết 2)', type: 'quiz', hasStudentPage: false },
        { key: 'K2_T11', code: '211', grade: 2, tiet: '11', path: 'khoi-2/tiet-11', title: 'Tiết 11: Bài 7 – Vui học Tiếng Anh cùng máy tính (Tiết 1)', type: 'quiz', hasStudentPage: false },
        { key: 'K2_T12', code: '212', grade: 2, tiet: '12', path: 'khoi-2/tiet-12', title: 'Tiết 12: Bài 7 – Vui học Tiếng Anh cùng máy tính (Tiết 2)', type: 'quiz', hasStudentPage: true },
        { key: 'K2_T13', code: '213', grade: 2, tiet: '13', path: 'khoi-2/tiet-13', title: 'Tiết 13: Ôn tập luyện chuột & gõ bàn phím', type: 'typing', hasStudentPage: false },
        { key: 'K2_T14', code: '214', grade: 2, tiet: '14', path: 'khoi-2/tiet-14', title: 'Tiết 14: Bài 8 – Em lập trình hoạt hình & Ôn tập tổng hợp', type: 'typing', hasStudentPage: false },

        // ================= KHỐI 3 (15 TIẾT ĐÃ PHÁT HÀNH) =================
        { key: 'K3_T02', code: '302', grade: 3, tiet: '02', path: 'khoi-3/tiet-02', title: 'Tiết 02: Bài 1 – Thông tin và quyết định (Tiết 2)', type: 'story', hasStudentPage: false },
        { key: 'K3_T03', code: '303', grade: 3, tiet: '03', path: 'khoi-3/tiet-03', title: 'Tiết 03: Bài 2 – Quá trình xử lí thông tin (Tiết 1)', type: 'quiz', hasStudentPage: false },
        { key: 'K3_T04', code: '304', grade: 3, tiet: '04', path: 'khoi-3/tiet-04', title: 'Tiết 04: Bài 2 – Xử lí thông tin (Tiết 2)', type: 'quiz', hasStudentPage: false },
        { key: 'K3_T05', code: '305', grade: 3, tiet: '05', path: 'khoi-3/tiet-05', title: 'Tiết 05: Bài 3 – Máy tính và em (Tiết 1)', type: 'quiz', hasStudentPage: false },
        { key: 'K3_T06', code: '306', grade: 3, tiet: '06', path: 'khoi-3/tiet-06', title: 'Tiết 06: Bài 3 – Xưởng ráp PC (Tiết 2)', type: 'game', hasStudentPage: false },
        { key: 'K3_T07', code: '307', grade: 3, tiet: '07', path: 'khoi-3/tiet-07', title: 'Tiết 07: Bài 4 – Làm việc với máy tính (Tiết 1)', type: 'quiz', hasStudentPage: false },
        { key: 'K3_T08', code: '308', grade: 3, tiet: '08', path: 'khoi-3/tiet-08', title: 'Tiết 08: Bài 4 – Osu! Luyện chuột phản xạ (Tiết 2)', type: 'mouse', hasStudentPage: false },
        { key: 'K3_T09', code: '309', grade: 3, tiet: '09', path: 'khoi-3/tiet-09', title: 'Tiết 09: Bài 4 – Làm việc với máy tính (Tiết 3)', type: 'quiz', hasStudentPage: false },
        { key: 'K3_T10', code: '310', grade: 3, tiet: '10', path: 'khoi-3/tiet-10', title: 'Tiết 10: Bài 5 – Sử dụng bàn phím: 4 Khu vực & Gờ F-J (Tiết 1)', type: 'quiz', hasStudentPage: false },
        { key: 'K3_T11', code: '311', grade: 3, tiet: '11', path: 'khoi-3/tiet-11', title: 'Tiết 11: Bài 5 – Đường đua tiếp sức 10 ngón (Tiết 2)', type: 'typing', hasStudentPage: false },
        { key: 'K3_T12', code: '312', grade: 3, tiet: '12', path: 'khoi-3/tiet-12', title: 'Tiết 12: Bài 5 – Sử dụng bàn phím: Tam hạng tranh hùng (Tiết 3)', type: 'typing', hasStudentPage: false },
        { key: 'K3_T13', code: '313', grade: 3, tiet: '13', path: 'khoi-3/tiet-13', title: 'Tiết 13: Bài 6 – Khám phá thông tin trên Internet (Tiết 1)', type: 'story', hasStudentPage: false },
        { key: 'K3_T14', code: '314', grade: 3, tiet: '14', path: 'khoi-3/tiet-14', title: 'Tiết 14: Bài 6 – Khám phá thông tin trên Internet (Tiết 2)', type: 'story', hasStudentPage: false, tvOnly: true },
        { key: 'K3_T15', code: '315', grade: 3, tiet: '15', path: 'khoi-3/tiet-15', title: 'Tiết 15: Bài 7 – Sắp xếp để dễ tìm', type: 'game', hasStudentPage: false, tvOnly: true },
        { key: 'K3_T16', code: '316', grade: 3, tiet: '16', path: 'khoi-3/tiet-16', title: 'Tiết 16: Bài 8 – Sơ đồ hình cây & Ôn tập cuối học kì I', type: 'quiz', hasStudentPage: false, tvOnly: true },
        { key: 'K3_T99', code: '399', grade: 3, tiet: '99', path: 'games/co-ca-ngua', title: 'Tiết Ngoại khóa: Cờ Cá Ngựa Đấu Trí (Cuối Học kì I)', type: 'game', hasStudentPage: false, tvOnly: true },

        // ================= KHỐI 4 (13 TIẾT ĐÃ PHÁT HÀNH) =================
        { key: 'K4_T03', code: '403', grade: 4, tiet: '03', path: 'khoi-4/tiet-03', title: 'Tiết 03: Bài 2 – Gõ bàn phím đúng cách (Tiết 1)', type: 'typing', hasStudentPage: false },
        { key: 'K4_T04', code: '404', grade: 4, tiet: '04', path: 'khoi-4/tiet-04', title: 'Tiết 04: Bài 2 – Đại chiến gõ tiếp sức (Tiết 2)', type: 'typing', hasStudentPage: false },
        { key: 'K4_T05', code: '405', grade: 4, tiet: '05', path: 'khoi-4/tiet-05', title: 'Tiết 05: Bài 3 – Thông tin trên trang Web (Caro Trí Tuệ)', type: 'quiz', hasStudentPage: false },
        { key: 'K4_T06', code: '406', grade: 4, tiet: '06', path: 'khoi-4/tiet-06', title: 'Tiết 06: Bài 3 – Mạng nhện an toàn (Tiết 2)', type: 'quiz', hasStudentPage: false },
        { key: 'K4_T07', code: '407', grade: 4, tiet: '07', path: 'khoi-4/tiet-07', title: 'Tiết 07: Bài 4 – Tìm kiếm thông tin trên Internet (Tiết 1)', type: 'quiz', hasStudentPage: false },
        { key: 'K4_T08', code: '408', grade: 4, tiet: '08', path: 'khoi-4/tiet-08', title: 'Tiết 08: Bài 4 – Tìm kiếm thông tin trên Internet (Tiết 2)', type: 'quiz', hasStudentPage: false },
        { key: 'K4_T09', code: '409', grade: 4, tiet: '09', path: 'khoi-4/tiet-09', title: 'Tiết 09: Bài 5 – Thao tác với tệp và thư mục (Tiết 1)', type: 'quiz', hasStudentPage: false },
        { key: 'K4_T10', code: '410', grade: 4, tiet: '10', path: 'khoi-4/tiet-10', title: 'Tiết 10: Bài 5 – Thao tác với tệp và thư mục (Tiết 2)', type: 'quiz', hasStudentPage: false },
        { key: 'K4_T11', code: '411', grade: 4, tiet: '11', path: 'khoi-4/tiet-11', title: 'Tiết 11: Bài 6 – Sử dụng phần mềm khi được phép', type: 'story', hasStudentPage: false },
        { key: 'K4_T12', code: '412', grade: 4, tiet: '12', path: 'khoi-4/tiet-12', title: 'Tiết 12: Bài 7 – Tạo bài trình chiếu (Tiết 1)', type: 'quiz', hasStudentPage: false },
        { key: 'K4_T13', code: '413', grade: 4, tiet: '13', path: 'khoi-4/tiet-13', title: 'Tiết 13: Bài 7 – Tạo bài trình chiếu PowerPoint & AI (Tiết 2)', type: 'pptx', hasStudentPage: true },
        { key: 'K4_T14', code: '414', grade: 4, tiet: '14', path: 'khoi-4/tiet-14', title: 'Tiết 14: Bài 8 – Định dạng văn bản trên trang chiếu (Tiết 1)', type: 'pptx', hasStudentPage: true },
        { key: 'K4_T15', code: '415', grade: 4, tiet: '15', path: 'khoi-4/tiet-15', title: 'Tiết 15: Ôn tập kiểm tra cuối Học kì I (Trắc nghiệm phòng máy)', type: 'quiz', hasStudentPage: true, tvOnly: false },
        { key: 'K4_T16', code: '416', grade: 4, tiet: '16', path: 'khoi-4/tiet-16', title: 'Tiết 16: Bài 9 – Hiệu ứng chuyển trang', type: 'pptx', hasStudentPage: true, tvOnly: false },
        { key: 'K4_T17', code: '417', grade: 4, tiet: '17', path: 'khoi-4/tiet-17', title: 'Tiết 17: Bài 8 – Định dạng văn bản trên trang chiếu (Tiết 2)', type: 'quiz', hasStudentPage: false },
        { key: 'K4_T18', code: '418', grade: 4, tiet: '18', path: 'khoi-4/tiet-18', title: 'Kiểm tra Thực hành Cuối Học kì I – Tuần 16–17 (PowerPoint)', type: 'exam', hasStudentPage: true },
        { key: 'K4_T99', code: '499', grade: 4, tiet: '99', path: 'games/mario-maker', title: 'Tiết Ngoại khóa: Xưởng Tạo Màn Chơi Game 12×8 (Thiết kế & Bình chọn)', type: 'game', hasStudentPage: true, tvOnly: false },

        // ================= KHỐI 5 (12 TIẾT ĐÃ PHÁT HÀNH) =================
        { key: 'K5_T03', code: '503', grade: 5, tiet: '03', path: 'khoi-5/tiet-03', title: 'Tiết 03: Bài 2 – Tìm kiếm thông tin trên website (Tiết 1)', type: 'quiz', hasStudentPage: false },
        { key: 'K5_T04', code: '504', grade: 5, tiet: '04', path: 'khoi-5/tiet-04', title: 'Tiết 04: Bài 2 – Tìm kiếm thông tin trên website (Tiết 2)', type: 'quiz', hasStudentPage: false },
        { key: 'K5_T05', code: '505', grade: 5, tiet: '05', path: 'khoi-5/tiet-05', title: 'Tiết 05: Bài 3 – Tìm kiếm thông tin trong giải quyết vấn đề (Tiết 1)', type: 'quiz', hasStudentPage: false },
        { key: 'K5_T06', code: '506', grade: 5, tiet: '06', path: 'khoi-5/tiet-06', title: 'Tiết 06: Bài 3 – Điệp vụ tìm kiếm & nhận diện trang web (Tiết 2)', type: 'quiz', hasStudentPage: false },
        { key: 'K5_T07', code: '507', grade: 5, tiet: '07', path: 'khoi-5/tiet-07', title: 'Tiết 07: Bài 4 – Cây thư mục (Tiết 1)', type: 'quiz', hasStudentPage: false },
        { key: 'K5_T08', code: '508', grade: 5, tiet: '08', path: 'khoi-5/tiet-08', title: 'Tiết 08: Bài 4 – Cây thư mục (Tiết 2)', type: 'quiz', hasStudentPage: false },
        { key: 'K5_T09', code: '509', grade: 5, tiet: '09', path: 'khoi-5/tiet-09', title: 'Tiết 09: Bài 5 – Bản quyền nội dung thông tin (Tiết 1)', type: 'story', hasStudentPage: false },
        { key: 'K5_T10', code: '510', grade: 5, tiet: '10', path: 'khoi-5/tiet-10', title: 'Tiết 10: Bài 5 – Bản quyền nội dung thông tin (Tiết 2: Tòa Án)', type: 'story', hasStudentPage: false },
        { key: 'K5_T11', code: '511', grade: 5, tiet: '11', path: 'khoi-5/tiet-11', title: 'Tiết 11: Bài 6 – Định dạng kí tự & bố trí hình ảnh (Tiết 1)', type: 'docx', hasStudentPage: false },
        { key: 'K5_T12', code: '512', grade: 5, tiet: '12', path: 'khoi-5/tiet-12', title: 'Tiết 12: Bài 6 – Định dạng kí tự & bố trí hình ảnh (Tiết 2)', type: 'docx', hasStudentPage: false },
        { key: 'K5_T13', code: '513', grade: 5, tiet: '13', path: 'khoi-5/tiet-13', title: 'Tiết 13: Bài 7 – Thực hành soạn thảo văn bản Word (Tiết 1)', type: 'docx', hasStudentPage: true },
        { key: 'K5_T14', code: '514', grade: 5, tiet: '14', path: 'khoi-5/tiet-14', title: 'Tiết 14: Bài 7 – Thực hành soạn thảo văn bản Word (Tiết 2)', type: 'docx', hasStudentPage: true },
        { key: 'K5_T15', code: '515', grade: 5, tiet: '15', path: 'khoi-5/tiet-15', title: 'Tiết 15: Ôn tập kiểm tra cuối Học kì I (Trắc nghiệm phòng máy & Thực hành)', type: 'quiz', hasStudentPage: true, tvOnly: false },
        { key: 'K5_T16', code: '516', grade: 5, tiet: '16', path: 'khoi-5/tiet-16', title: 'Tiết 16–17: Kiểm tra Thực hành Cuối Học kì I (Word & Cây thư mục)', type: 'exam', hasStudentPage: true, tvOnly: false },
        { key: 'K5_T17', code: '517', grade: 5, tiet: '17', path: 'khoi-5/tiet-17', title: 'Tiết 17: Bài 8A – Làm quen với phần mềm đồ họa (Tiết 1)', type: 'paint', hasStudentPage: true },
        { key: 'K5_T18', code: '518', grade: 5, tiet: '18', path: 'khoi-5/tiet-18', title: 'Tiết 18: Bài 8A – Làm quen với phần mềm đồ họa (Tiết 2: Triển lãm & Bình chọn)', type: 'paint', hasStudentPage: true },
        { key: 'K5_T99', code: '599', grade: 5, tiet: '99', path: 'games/mario-maker', title: 'Tiết Ngoại khóa: Xưởng Tạo Màn Chơi Game 12×8 (Thiết kế & Bình chọn)', type: 'game', hasStudentPage: true, tvOnly: false },
        { key: "CN_K3_T01", code: "CN301", subjectId: "cong-nghe", subjectName: "Công nghệ", grade: 3, tiet: "01", path: "cn/khoi-3/tiet-01", title: "Nhận diện nguồn điện", type: "quiz", hasStudentPage: false, tvOnly: true },
        { key: "CN_K3_T15", code: "CN315", subjectId: "cong-nghe", subjectName: "Công nghệ", grade: 3, tiet: "15", path: "cn/khoi-3/tiet-15", title: "Bài 6: An toàn với môi trường công nghệ trong gia đình (Tiết 1)", type: "game", hasStudentPage: false, tvOnly: true },
        { key: "CN_K3_T16", code: "CN316", subjectId: "cong-nghe", subjectName: "Công nghệ", grade: 3, tiet: "16", path: "cn/khoi-3/tiet-16", title: "Bài 6: An toàn với môi trường công nghệ trong gia đình (Tiết 2)", type: "quiz", hasStudentPage: false, tvOnly: true },
        { key: "CN_K3_T17", code: "CN317", subjectId: "cong-nghe", subjectName: "Công nghệ", grade: 3, tiet: "17", path: "cn/khoi-3/tiet-17", title: "Ôn tập kiểm tra cuối Học kì I (Đề cương)", type: "quiz", hasStudentPage: false, tvOnly: true },
        { key: "CN_K4_T16", code: "CN416", subjectId: "cong-nghe", subjectName: "Công nghệ", grade: 4, tiet: "16", path: "cn/khoi-4/tiet-16", title: "Ôn tập kiểm tra cuối Học kì I (Đề cương)", type: "quiz", hasStudentPage: false, tvOnly: true },
    ].map(normalizedLesson);

    const TYPE_LABELS = {
        mouse: { icon: '🖱️', label: 'Luyện Chuột' },
        typing: { icon: '⌨️', label: 'Bàn Phím' },
        game: { icon: '🎮', label: 'Trò Chơi' },
        quiz: { icon: '🎯', label: 'Tương Tác / Quiz' },
        story: { icon: '📖', label: 'Tình Huống' },
        pptx: { icon: '📊', label: 'PowerPoint (.pptx)' },
        docx: { icon: '📝', label: 'Word (.docx)' },
        paint: { icon: '🎨', label: 'Vẽ Paint' },
        exam: { icon: '📝', label: 'Kiểm tra Thực hành' }
    };

    function cleanPath(p) {
        return String(p || '')
            .replace(/\\/g, '/')
            .replace(/^\/+|\/+$/g, '')
            .replace(/\/(index|hoc-sinh)\.html$/i, '');
    }

    function findByKey(lessonKey) {
        const k = String(lessonKey || '').trim().toUpperCase();
        return LESSONS.find(x => x.key === k) || null;
    }

    function findByPath(lessonPath) {
        const cp = cleanPath(lessonPath).toLowerCase();
        return LESSONS.find(x => x.path.toLowerCase() === cp) || null;
    }

    function parseCodeInput(rawCode) {
        const raw = String(rawCode || '').trim();
        if (!raw) return null;

        const compact = raw.toUpperCase().replace(/[\s_-]+/g, '');
        let subjectId = 'tin-hoc';
        let code = compact;

        const subjects = (window.SubjectRegistry && typeof window.SubjectRegistry.all === 'function')
            ? window.SubjectRegistry.all()
            : [];

        for (const subject of subjects) {
            if (!subject || subject.id === 'tin-hoc') continue;
            const aliases = [subject.keyPrefix, subject.folder, subject.id, subject.name]
                .filter(Boolean)
                .map(alias => String(alias).toUpperCase().replace(/[^A-Z0-9]/g, ''));
            for (const alias of aliases) {
                if (!alias || compact.indexOf(alias) !== 0) continue;
                const remainder = compact.slice(alias.length);
                if (!remainder) continue;
                subjectId = subject.id;
                code = remainder;
                break;
            }
            if (subjectId !== 'tin-hoc') break;
        }

        // Alias ngắn TH dành cho việc nhập mã Tin học thủ công; mã gốc vẫn là 101/414/K4_T14.
        if (subjectId === 'tin-hoc' && /^TH\d/.test(compact)) {
            code = compact.slice(2);
        }

        let grade = '';
        let tiet = '';
        const m3 = code.match(/^([1-5])(\d{1,2})$/);
        const mFlex = code.match(/^[kK]?([1-5])[-_tT\s]+(\d{1,2})$/);
        const mKey = code.match(/^K([1-5])T(\d{1,2})$/i);
        if (m3) {
            grade = Number(m3[1]);
            tiet = String(Number(m3[2])).padStart(2, '0');
        } else if (mFlex) {
            grade = Number(mFlex[1]);
            tiet = String(Number(mFlex[2])).padStart(2, '0');
        } else if (mKey) {
            grade = Number(mKey[1]);
            tiet = String(Number(mKey[2])).padStart(2, '0');
        } else {
            return null;
        }
        const subject = getSubject(subjectId);
        const key = subjectId === 'tin-hoc'
            ? `K${grade}_T${tiet}`
            : `${subject.keyPrefix || subject.id.toUpperCase()}_K${grade}_T${tiet}`;
        const folder = subject.folder
            ? `${subject.folder}/khoi-${grade}/tiet-${tiet}`
            : `khoi-${grade}/tiet-${tiet}`;
        return {
            validSyntax: true,
            grade,
            tiet,
            key,
            subjectId,
            subjectName: subject.name,
            path: folder,
            lesson: findByKey(key)
        };
    }

    function findByCode(rawCode) {
        const parsed = parseCodeInput(rawCode);
        return parsed ? parsed.lesson : null;
    }

    function listBySubject(subjectId = 'tin-hoc') {
        if (!subjectId || String(subjectId).toLowerCase() === 'all') return LESSONS.slice();
        const normalized = normalizeSubjectId(subjectId);
        return LESSONS.filter(x => x.subjectId === normalized);
    }

    function listByGrade(grade, subjectId = 'tin-hoc') {
        let subjectLessons = listBySubject(subjectId);
        if (!grade || grade === 'all') return subjectLessons;
        const g = Number(grade);
        return subjectLessons.filter(x => x.grade === g);
    }

    function buildTeacherUrl(lessonOrPath, opts = {}) {
        const item = typeof lessonOrPath === 'string'
            ? (findByPath(lessonOrPath) || findByKey(lessonOrPath) || { path: cleanPath(lessonOrPath) })
            : lessonOrPath;
        if (!item || !item.path) return '';
        const normalized = normalizedLesson(item);
        const basePrefix = opts.basePrefix !== undefined ? opts.basePrefix : '../';
        const isFileProto = typeof window.location !== 'undefined' && window.location.protocol === 'file:';
        const entry = isFileProto ? '/index.html' : '/';
        const q = new URLSearchParams();
        if (normalized.tvOnly) {
            q.set('mode', 'tv');
        } else if (opts.mode === 'lab') {
            q.set('mode', 'lab');
        } else if (opts.mode === 'tv') {
            q.set('mode', 'tv');
        }
        if (opts.classId) q.set('class', opts.classId);
        const qs = q.toString();
        return `${basePrefix}${cleanPath(normalized.path)}${entry}${qs ? '?' + qs : ''}`;
    }

    function buildStudentUrl(lessonOrPath, opts = {}) {
        const rawPath = typeof lessonOrPath === 'string' ? cleanPath(lessonOrPath) : cleanPath(lessonOrPath && lessonOrPath.path);
        const item = (typeof lessonOrPath === 'object' && lessonOrPath)
            ? (findByKey(lessonOrPath.key) || findByPath(rawPath) || lessonOrPath)
            : (findByPath(rawPath) || findByKey(lessonOrPath));
        const targetPath = (item && item.path) ? cleanPath(item.path) : rawPath;
        if (!targetPath) return '';
        const normalized = item ? normalizedLesson(item) : null;
        if (
            normalized &&
            normalized.subjectId !== 'tin-hoc' &&
            getSubject(normalized.subjectId).features?.lab === false
        ) return '';

        const basePrefix = opts.basePrefix !== undefined ? opts.basePrefix : '../';
        const useDedicatedStudentPage = Boolean(
            (normalized && normalized.hasStudentPage) ||
            opts.forceStudentPage ||
            (typeof lessonOrPath === 'string' && /hoc-sinh\.html/i.test(lessonOrPath))
        );

        const q = new URLSearchParams();
        if (useDedicatedStudentPage) {
            if (opts.classId) q.set('class', opts.classId);
            const qs = q.toString();
            return `${basePrefix}${targetPath}/hoc-sinh.html${qs ? '?' + qs : ''}`;
        }

        // Tương thích lùi cho các bài chưa tách hoc-sinh.html riêng
        const isFileProto = typeof window.location !== 'undefined' && window.location.protocol === 'file:';
        const entry = isFileProto ? '/index.html' : '/';
        q.set('role', 'team');
        if (opts.classId) q.set('class', opts.classId);
        return `${basePrefix}${targetPath}${entry}?${q.toString()}`;
    }

    function isTvOnly(lessonOrKey) {
        const item = typeof lessonOrKey === 'string'
            ? (findByKey(lessonOrKey) || findByPath(lessonOrKey))
            : lessonOrKey;
        if (!item) return false;
        const normalized = normalizedLesson(item);
        const subject = getSubject(normalized.subjectId);
        return Boolean(normalized.tvOnly || (subject && subject.features && subject.features.lab === false));
    }

    function registerLesson(lesson) {
        if (!lesson || typeof lesson !== 'object') return null;
        const normalized = normalizedLesson(lesson);
        if (!normalized.key || !normalized.path) return null;

        const key = normalized.key.toUpperCase();
        const path = cleanPath(normalized.path).toLowerCase();
        const foundIndex = LESSONS.findIndex(x =>
            x.key.toUpperCase() === key ||
            cleanPath(x.path).toLowerCase() === path
        );
        if (foundIndex >= 0) LESSONS[foundIndex] = normalized;
        else LESSONS.push(normalized);
        return normalized;
    }

    function registerLessons(items) {
        if (!Array.isArray(items)) return [];
        return items.map(registerLesson).filter(Boolean);
    }

    window.LESSON_CATALOG = LESSONS;
    window.LessonCatalog = {
        all: () => LESSONS.slice(),
        listByGrade,
        listBySubject,
        findByKey,
        findByPath,
        findByCode,
        isTvOnly,
        parseCodeInput,
        getTypeMeta: (type) => TYPE_LABELS[type] || TYPE_LABELS.quiz,
        buildTeacherUrl,
        buildStudentUrl,
        registerLesson,
        registerLessons
    };
})(window);
