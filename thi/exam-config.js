/**
 * =========================================================================
 * THI/EXAM-CONFIG.JS - CẤU HÌNH ĐỀ THI THỰC HÀNH ĐA KỲ & ĐA MÃ ĐỀ (A / B / C)
 * =========================================================================
 * Nguồn sự thật duy nhất (SSOT) cho cổng /thi/, /gv/, /vao/ và các tiết thi.
 *  - Hỗ trợ nhiều mã đề tương đương 100% độ khó (Đề A, Đề B, Đề C), tự chia
 *    tất định theo STT học sinh (1->A, 2->B, 3->C, 4->A...):
 *      + 2 học sinh ngồi cạnh nhau chắc chắn khác đề.
 *      + Đổi máy hỏng hay đẩy hàng loạt cuối giờ vẫn chấm đúng mã đề của em đó.
 *  - Đề bài Câu 14 được NHÚNG TRỰC TIẾP BÊN TRONG tệp Word (.docx) / PowerPoint (.pptx).
 *  - Tới Học kì II (HK2), chỉ cần cập nhật trong `terms.hk2` (có thể để 1 hoặc 3 đề).
 * =========================================================================
 */
(function (window) {
    'use strict';

    /* ================= HÀM DỰNG NHANH MÃ ĐỀ TƯƠNG ĐƯƠNG (DRY) ================= */
    function makeGrade4Variant({ code, rootDir, subDir, copyDir, fileName, renameTo, slideTitle, lines }) {
        return {
            code,
            c13: {
                title: `Câu 13: Thao tác với tệp và thư mục (2,0 điểm · Đề ${code})`,
                pointsPerQuestion: 0.5,
                contextTitle: `Quan sát cấu trúc thư mục (Đề ${code}):`,
                visualDiagram: [
                    `📁 ${rootDir}`,
                    ` ├── 📁 ${subDir}`,
                    ` │    └── 📊 ${fileName}`,
                    ` └── 📁 ${copyDir}`
                ].join('\n'),
                questions: [
                    {
                        id: `k4_${code}_q1`,
                        text: `Tạo thư mục mới trong ${rootDir}, em chọn lệnh nào?`,
                        options: [
                            { key: 'A', text: 'New folder', correct: true },
                            { key: 'B', text: 'Delete', correct: false },
                            { key: 'C', text: 'Rename', correct: false },
                            { key: 'D', text: 'Close', correct: false }
                        ]
                    },
                    {
                        id: `k4_${code}_q2`,
                        text: `SAO CHÉP ${fileName} sang ${copyDir} (cả 2 nơi đều có), em dùng lệnh nào?`,
                        options: [
                            { key: 'A', text: 'Copy → Paste (Ctrl+C, Ctrl+V)', correct: true },
                            { key: 'B', text: 'Cut → Paste (Ctrl+X, Ctrl+V)', correct: false },
                            { key: 'C', text: 'Delete → Paste', correct: false },
                            { key: 'D', text: 'Rename → Paste', correct: false }
                        ]
                    },
                    {
                        id: `k4_${code}_q3`,
                        text: `DI CHUYỂN ${fileName} sang ${copyDir} (${subDir} không còn tệp), em dùng lệnh nào?`,
                        options: [
                            { key: 'A', text: 'Cut → Paste (Ctrl+X, Ctrl+V)', correct: true },
                            { key: 'B', text: 'Copy → Paste (Ctrl+C, Ctrl+V)', correct: false },
                            { key: 'C', text: 'New folder → Paste', correct: false },
                            { key: 'D', text: 'Rename → Copy', correct: false }
                        ]
                    },
                    {
                        id: `k4_${code}_q4`,
                        text: `Đổi tên thư mục ${copyDir} thành ${renameTo}, em chọn lệnh nào?`,
                        options: [
                            { key: 'A', text: 'Rename', correct: true },
                            { key: 'B', text: 'Copy', correct: false },
                            { key: 'C', text: 'Cut', correct: false },
                            { key: 'D', text: 'Paste', correct: false }
                        ]
                    }
                ]
            },
            c14: {
                title: `Câu 14: Thực hành PowerPoint (2,0 điểm · Đề ${code})`,
                totalPoints: 2.0,
                workSlideIndex: 1,
                promptTitle: `ĐỀ ${code} — CÂU 14 (Bấm sang Trang 2 để làm)`,
                promptLines: [
                    `1. Tiêu đề "${slideTitle}": In đậm (B), cỡ ≥ 36, đổi màu chữ khác đen.`,
                    '2. Nội dung 3 dòng: Bật gạch đầu dòng (Bullets), cỡ ≥ 22.',
                    '3. Làm xong bấm Ctrl + S để lưu bài rồi nộp!'
                ],
                workSlide: {
                    title: slideTitle,
                    titleStyle: {
                        fontSizePt: 26,
                        bold: false,
                        color: '000000',
                        fontName: 'Arial',
                        align: 'ctr'
                    },
                    lines: lines,
                    bodyStyle: {
                        fontSizePt: 18,
                        bold: false,
                        color: '000000',
                        fontName: 'Arial',
                        align: 'l',
                        bullet: false
                    },
                    bgHex: 'FFFFFF',
                    hasImage: false
                },
                rules: [
                    {
                        id: `k4_${code}_title_bold_size`,
                        name: 'Tiêu đề In đậm & Cỡ ≥ 36',
                        points: 0.5,
                        type: 'slide_para_format',
                        slideIndex: 1,
                        target: 'title',
                        requireBold: true,
                        minSizePt: 36
                    },
                    {
                        id: `k4_${code}_title_color`,
                        name: 'Tiêu đề đổi màu nổi bật',
                        points: 0.5,
                        type: 'slide_para_format',
                        slideIndex: 1,
                        target: 'title',
                        requireNonBlackColor: true
                    },
                    {
                        id: `k4_${code}_body_bullets`,
                        name: 'Nội dung có Gạch đầu dòng (Bullets)',
                        points: 0.5,
                        type: 'slide_para_format',
                        slideIndex: 1,
                        target: 'body',
                        requireBullet: true,
                        minMatchedParas: 2
                    },
                    {
                        id: `k4_${code}_body_size`,
                        name: 'Nội dung cỡ chữ ≥ 22',
                        points: 0.5,
                        type: 'slide_para_format',
                        slideIndex: 1,
                        target: 'body',
                        minSizePt: 22,
                        minMatchedParas: 2
                    }
                ]
            }
        };
    }

    function makeGrade5Variant({ code, rootDir, branch1, fileName, branch2, branch3, docTitle, titleMatch, colorCode, colorLabel, bodyMatch, bodyPreview, paragraphs, imageTheme }) {
        return {
            code,
            c13: {
                title: `Câu 13: Cây thư mục (2,0 điểm · Đề ${code})`,
                pointsPerQuestion: 0.5,
                contextTitle: `Quan sát sơ đồ cây thư mục (Đề ${code}):`,
                visualDiagram: [
                    `📁 ${rootDir}`,
                    ` ├── 📁 ${branch1}`,
                    ` │    └── 📝 ${fileName}`,
                    ` ├── 📁 ${branch2}`,
                    ` └── 📁 ${branch3}`
                ].join('\n'),
                questions: [
                    {
                        id: `k5_${code}_q1`,
                        text: `Thư mục mẹ trực tiếp của ${branch1} là thư mục nào?`,
                        options: [
                            { key: 'A', text: rootDir, correct: true },
                            { key: 'B', text: branch2, correct: false },
                            { key: 'C', text: branch3, correct: false },
                            { key: 'D', text: fileName, correct: false }
                        ]
                    },
                    {
                        id: `k5_${code}_q2`,
                        text: `Tạo thư mục con ${branch2} trong ${rootDir}, em mở thư mục nào trước?`,
                        options: [
                            { key: 'A', text: rootDir, correct: true },
                            { key: 'B', text: branch1, correct: false },
                            { key: 'C', text: branch3, correct: false },
                            { key: 'D', text: fileName, correct: false }
                        ]
                    },
                    {
                        id: `k5_${code}_q3`,
                        text: `Chuyển ${branch3} từ trong ${branch2} ra lại ${rootDir}, em dùng lệnh nào?`,
                        options: [
                            { key: 'A', text: 'Cut → Paste (Ctrl+X, Ctrl+V)', correct: true },
                            { key: 'B', text: 'Copy → Paste (Ctrl+C, Ctrl+V)', correct: false },
                            { key: 'C', text: 'Rename → Delete', correct: false },
                            { key: 'D', text: 'New folder → Copy', correct: false }
                        ]
                    },
                    {
                        id: `k5_${code}_q4`,
                        text: `Đường dẫn nào đúng vị trí tệp ${fileName}?`,
                        options: [
                            { key: 'A', text: `${rootDir} \\ ${branch1} \\ ${fileName}`, correct: true },
                            { key: 'B', text: `${branch1} \\ ${rootDir} \\ ${fileName}`, correct: false },
                            { key: 'C', text: `${rootDir} \\ ${branch2} \\ ${fileName}`, correct: false },
                            { key: 'D', text: `${rootDir} \\ ${fileName}`, correct: false }
                        ]
                    }
                ]
            },
            c14: {
                title: `Câu 14: Thực hành soạn thảo văn bản Word (2,0 điểm · Đề ${code})`,
                totalPoints: 2.0,
                imageTheme: imageTheme || 'tree',
                promptHeading: `ĐỀ ${code} — CÂU 14 WORD (2,0 ĐIỂM) — KHÔNG XÓA KHUNG NÀY`,
                promptLines: [
                    `1. Tiêu đề "${docTitle}": In đậm (B), căn giữa, cỡ ≥ 16, ${colorLabel}.`,
                    `2. Đoạn 1 ("${bodyPreview}..."): Cỡ chữ ≥ 14.`,
                    '3. Hình ảnh: Layout Options → Square → Bấm Ctrl + S lưu bài!'
                ],
                starterDocx: {
                    title: docTitle,
                    paragraphs: paragraphs
                },
                rules: [
                    {
                        id: `k5_${code}_title_bold_center`,
                        name: 'Tiêu đề In đậm & Căn giữa',
                        points: 0.5,
                        type: 'paragraph_format',
                        match: titleMatch,
                        bold: true,
                        align: 'center'
                    },
                    {
                        id: `k5_${code}_title_size_color`,
                        name: `Tiêu đề Cỡ ≥ 16 & ${colorLabel}`,
                        points: 0.5,
                        type: 'paragraph_format',
                        match: titleMatch,
                        fontSize: { min: 16 },
                        color: colorCode
                    },
                    {
                        id: `k5_${code}_body_size`,
                        name: 'Đoạn nội dung cỡ chữ ≥ 14',
                        points: 0.5,
                        type: 'paragraph_format',
                        match: bodyMatch,
                        fontSize: { min: 14 }
                    },
                    {
                        id: `k5_${code}_img_square`,
                        name: 'Bố trí hình ảnh kiểu Square',
                        points: 0.5,
                        type: 'image_wrap',
                        expectedWrap: 'square'
                    }
                ]
            }
        };
    }

    const EXAM_CONFIG = {
        defaultTerm: 'hk1',

        // Dán URL Web App (/exec) sau khi triển khai backend-gas/ExamHub.gs vào đây:
        // (Hoặc bấm nút ⚙️ GV trên trang /thi/index.html để nhập nhanh và test ngay)
        GAS_URL: 'https://script.google.com/macros/s/AKfycbyKGkWbcMbhROhbJdQNLuBT1Y0VYTl_ki-m7JZXn91RrhbZcQoLIwf4FUden4TW6PX80Q/exec',
        SECRET_SALT: 'TieuHoc_ExamHub_HK1_2026_2027!@#',

        maxFileSizeMB: 10,

        weekFilters: [
            { id: 'all', label: 'Tất cả' },
            { id: 'w16', label: 'Ca 1 (STT 1–25)', min: 1, max: 25 },
            { id: 'w17', label: 'Ca 2 (STT 26+)', min: 26, max: 999 },
            { id: 'todo', label: 'Chưa nộp' }
        ],

        terms: {
            // =================================================================
            // HỌC KÌ I (2026 - 2027) — 3 MÃ ĐỀ TƯƠNG ĐƯƠNG (A / B / C) MỖI KHỐI
            // =================================================================
            hk1: {
                key: 'hk1',
                id: 'HK1_2026_2027',
                code: 'THI1',
                shortLabel: 'HK1',
                title: 'Kiểm tra Thực hành Tin học cuối HK1',
                grades: {
                    4: {
                        grade: 4,
                        label: 'Tin học Lớp 4',
                        ext: 'pptx',
                        appName: 'PowerPoint',
                        appIcon: '📊',
                        variants: [
                            makeGrade4Variant({
                                code: 'A',
                                rootDir: 'HocTap',
                                subDir: 'BaiTrinhChieu',
                                copyDir: 'BanSao',
                                fileName: 'QueHuong.pptx',
                                renameTo: 'HinhAnh',
                                slideTitle: 'QUÊ HƯƠNG EM',
                                lines: [
                                    'Trường Tiểu học Trưng Vương thân yêu',
                                    'Cánh đồng lúa xanh mát trải dài',
                                    'Con người hiền hòa và mến khách'
                                ]
                            }),
                            makeGrade4Variant({
                                code: 'B',
                                rootDir: 'DuAnLop4',
                                subDir: 'TrinhChieu',
                                copyDir: 'LuuTru',
                                fileName: 'MaiTruong.pptx',
                                renameTo: 'TuLieu',
                                slideTitle: 'MÁI TRƯỜNG CỦA EM',
                                lines: [
                                    'Sân trường rộng rãi có nhiều hàng cây xanh',
                                    'Thầy cô tận tâm hướng dẫn chúng em mỗi ngày',
                                    'Bạn bè đoàn kết cùng nhau thi đua học tốt'
                                ]
                            }),
                            makeGrade4Variant({
                                code: 'C',
                                rootDir: 'TaiLieu',
                                subDir: 'SanPham',
                                copyDir: 'Nhom4',
                                fileName: 'NgayTet.pptx',
                                renameTo: 'KetQua',
                                slideTitle: 'NGÀY TẾT QUÊ EM',
                                lines: [
                                    'Hoa mai vàng nở rộ trước hiên nhà',
                                    'Cả gia đình quây quần gói bánh tét ngày xuân',
                                    'Trẻ em háo hức chúc Tết ông bà và người thân'
                                ]
                            })
                        ]
                    },

                    5: {
                        grade: 5,
                        label: 'Tin học Lớp 5',
                        ext: 'docx',
                        appName: 'Word',
                        appIcon: '📝',
                        variants: [
                            makeGrade5Variant({
                                code: 'A',
                                rootDir: 'HocTap',
                                branch1: 'TinHoc',
                                fileName: 'BaiThi.docx',
                                branch2: 'Toan',
                                branch3: 'TiengViet',
                                docTitle: 'CÂY XANH QUANH EM',
                                titleMatch: 'CAY XANH QUANH EM',
                                colorCode: 'RED',
                                colorLabel: 'Màu đỏ',
                                bodyMatch: 'mang lai bong mat',
                                bodyPreview: 'Cây xanh mang lại',
                                imageTheme: 'tree',
                                paragraphs: [
                                    'Cây xanh mang lại bóng mát và giúp không khí quanh trường luôn trong lành.',
                                    'Chúng em cùng nhau tưới nước, nhặt lá rụng để giữ sân trường xanh, sạch, đẹp.'
                                ]
                            }),
                            makeGrade5Variant({
                                code: 'B',
                                rootDir: 'TuSach',
                                branch1: 'TruyenTranh',
                                fileName: 'Doraemon.docx',
                                branch2: 'KhoaHoc',
                                branch3: 'LichSu',
                                docTitle: 'BẢO VỆ MÔI TRƯỜNG',
                                titleMatch: 'BAO VE MOI TRUONG',
                                colorCode: 'BLUE',
                                colorLabel: 'Màu xanh dương',
                                bodyMatch: 'bo rac dung noi',
                                bodyPreview: 'Mỗi học sinh hãy',
                                imageTheme: 'ocean',
                                paragraphs: [
                                    'Mỗi học sinh hãy bỏ rác đúng nơi quy định và hạn chế sử dụng túi ni lông.',
                                    'Giữ gìn môi trường sạch đẹp giúp cuộc sống quanh ta luôn khỏe mạnh và tươi vui.'
                                ]
                            }),
                            makeGrade5Variant({
                                code: 'C',
                                rootDir: 'HoatDong',
                                branch1: 'TheThao',
                                fileName: 'BongDa.docx',
                                branch2: 'AmNhac',
                                branch3: 'MyThuat',
                                docTitle: 'THƯ VIỆN TRƯỜNG EM',
                                titleMatch: 'THU VIEN TRUONG EM',
                                colorCode: 'PURPLE',
                                colorLabel: 'Màu tím',
                                bodyMatch: 'nhieu cuon sach hay',
                                bodyPreview: 'Thư viện có rất',
                                imageTheme: 'books',
                                paragraphs: [
                                    'Thư viện có rất nhiều cuốn sách hay về khoa học, lịch sử và thế giới tự nhiên.',
                                    'Vào giờ ra chơi, chúng em thường ghé đọc sách và giữ gìn trang sách thật cẩn thận.'
                                ]
                            })
                        ]
                    }
                }
            },

            // =================================================================
            // HỌC KÌ II (2026 - 2027) — Sẵn khung mẫu, tới HK2 chỉ cần sửa đề ở đây!
            // =================================================================
            hk2: {
                key: 'hk2',
                id: 'HK2_2026_2027',
                code: 'THI2',
                shortLabel: 'HK2',
                title: 'Kiểm tra Thực hành Tin học cuối HK2',
                grades: {
                    4: {
                        grade: 4,
                        label: 'Tin học Lớp 4',
                        ext: 'pptx',
                        appName: 'PowerPoint',
                        appIcon: '📊',
                        variants: [
                            {
                                code: 'A',
                                c13: {
                                    title: 'Câu 13: Ôn tập kĩ năng thực hành HK2 (2,0 điểm · Đề A)',
                                    pointsPerQuestion: 0.5,
                                    contextTitle: 'Câu hỏi mẫu HK2 (Giáo viên cập nhật theo Ma trận HK2):',
                                    visualDiagram: '📌 Thay nội dung đề HK2 tại file thi/exam-config.js (mục terms.hk2)',
                                    questions: [
                                        {
                                            id: 'hk2_k4_q1',
                                            text: 'Để tạo hiệu ứng chuyển trang chiếu trong PowerPoint, em vào thẻ lệnh nào?',
                                            options: [
                                                { key: 'A', text: 'Transitions', correct: true },
                                                { key: 'B', text: 'Insert', correct: false },
                                                { key: 'C', text: 'Design', correct: false },
                                                { key: 'D', text: 'View', correct: false }
                                            ]
                                        },
                                        {
                                            id: 'hk2_k4_q2',
                                            text: 'Để chèn hình ảnh từ máy tính vào trang chiếu, em chọn Insert rồi chọn lệnh nào?',
                                            options: [
                                                { key: 'A', text: 'Pictures', correct: true },
                                                { key: 'B', text: 'New Slide', correct: false },
                                                { key: 'C', text: 'Shapes', correct: false },
                                                { key: 'D', text: 'WordArt', correct: false }
                                            ]
                                        },
                                        {
                                            id: 'hk2_k4_q3',
                                            text: 'Phím tắt nào giúp lưu nhanh bài trình chiếu đang làm?',
                                            options: [
                                                { key: 'A', text: 'Ctrl + S', correct: true },
                                                { key: 'B', text: 'Ctrl + P', correct: false },
                                                { key: 'C', text: 'Ctrl + Z', correct: false },
                                                { key: 'D', text: 'Ctrl + A', correct: false }
                                            ]
                                        },
                                        {
                                            id: 'hk2_k4_q4',
                                            text: 'Để trình chiếu bài PowerPoint từ trang đầu tiên, em nhấn phím nào?',
                                            options: [
                                                { key: 'A', text: 'F5', correct: true },
                                                { key: 'B', text: 'F1', correct: false },
                                                { key: 'C', text: 'Esc', correct: false },
                                                { key: 'D', text: 'Delete', correct: false }
                                            ]
                                        }
                                    ]
                                },
                                c14: {
                                    title: 'Câu 14: Thực hành PowerPoint HK2 (2,0 điểm · Đề A)',
                                    totalPoints: 2.0,
                                    workSlideIndex: 1,
                                    promptTitle: 'ĐỀ BÀI HK2 — CÂU 14 (Đọc xong bấm sang Trang 2 để làm)',
                                    promptLines: [
                                        '1. Tiêu đề "MÙA HÈ CỦA EM": In đậm (B) và chỉnh cỡ chữ từ 36 trở lên.',
                                        '2. Tiêu đề "MÙA HÈ CỦA EM": Đổi màu chữ nổi bật (khác màu đen).',
                                        '3. Nội dung 3 dòng: Bật Gạch đầu dòng (Bullets).',
                                        '4. Nội dung 3 dòng: Chỉnh cỡ chữ từ 22 trở lên → Bấm Ctrl + S lưu bài!'
                                    ],
                                    workSlide: {
                                        title: 'MÙA HÈ CỦA EM',
                                        titleStyle: { fontSizePt: 26, bold: false, color: '000000', fontName: 'Arial', align: 'ctr' },
                                        lines: [
                                            'Nghỉ hè em được về thăm ông bà ngoại',
                                            'Em tập bơi và đọc nhiều sách hay',
                                            'Chuẩn bị sẵn sàng cho năm học lớp 5'
                                        ],
                                        bodyStyle: { fontSizePt: 18, bold: false, color: '000000', fontName: 'Arial', align: 'l', bullet: false },
                                        bgHex: 'FFFFFF',
                                        hasImage: false
                                    },
                                    rules: [
                                        { id: 'hk2_k4_r1', name: 'Tiêu đề In đậm & Cỡ ≥ 36', points: 0.5, type: 'slide_para_format', slideIndex: 1, target: 'title', requireBold: true, minSizePt: 36 },
                                        { id: 'hk2_k4_r2', name: 'Tiêu đề đổi màu nổi bật', points: 0.5, type: 'slide_para_format', slideIndex: 1, target: 'title', requireNonBlackColor: true },
                                        { id: 'hk2_k4_r3', name: 'Nội dung có Bullets', points: 0.5, type: 'slide_para_format', slideIndex: 1, target: 'body', requireBullet: true, minMatchedParas: 2 },
                                        { id: 'hk2_k4_r4', name: 'Nội dung cỡ chữ ≥ 22', points: 0.5, type: 'slide_para_format', slideIndex: 1, target: 'body', minSizePt: 22, minMatchedParas: 2 }
                                    ]
                                }
                            }
                        ]
                    },
                    5: {
                        grade: 5,
                        label: 'Tin học Lớp 5',
                        ext: 'docx',
                        appName: 'Word',
                        appIcon: '📝',
                        variants: [
                            {
                                code: 'A',
                                c13: {
                                    title: 'Câu 13: Ôn tập kĩ năng thực hành HK2 (2,0 điểm · Đề A)',
                                    pointsPerQuestion: 0.5,
                                    contextTitle: 'Câu hỏi mẫu HK2 (Giáo viên cập nhật theo Ma trận HK2):',
                                    visualDiagram: '📌 Thay nội dung đề HK2 tại file thi/exam-config.js (mục terms.hk2)',
                                    questions: [
                                        {
                                            id: 'hk2_k5_q1',
                                            text: 'Trong Scratch, nhóm lệnh nào chứa các lệnh giúp nhân vật di chuyển?',
                                            options: [
                                                { key: 'A', text: 'Chuyển động (Motion)', correct: true },
                                                { key: 'B', text: 'Hiển thị (Looks)', correct: false },
                                                { key: 'C', text: 'Âm thanh (Sound)', correct: false },
                                                { key: 'D', text: 'Sự kiện (Events)', correct: false }
                                            ]
                                        },
                                        {
                                            id: 'hk2_k5_q2',
                                            text: 'Cấu trúc rẽ nhánh dạng đủ trong lập trình có dạng nào?',
                                            options: [
                                                { key: 'A', text: 'Nếu <điều kiện> thì ... không thì ...', correct: true },
                                                { key: 'B', text: 'Lặp lại 10 lần ...', correct: false },
                                                { key: 'C', text: 'Thực hiện tuần tự từng bước', correct: false },
                                                { key: 'D', text: 'Dừng lại tất cả', correct: false }
                                            ]
                                        },
                                        {
                                            id: 'hk2_k5_q3',
                                            text: 'Để bố trí văn bản chảy bao quanh hình ảnh gọn gàng trong Word, em chọn kiểu nào trong Layout Options?',
                                            options: [
                                                { key: 'A', text: 'Square', correct: true },
                                                { key: 'B', text: 'In Line with Text', correct: false },
                                                { key: 'C', text: 'Font Color', correct: false },
                                                { key: 'D', text: 'Bold', correct: false }
                                            ]
                                        },
                                        {
                                            id: 'hk2_k5_q4',
                                            text: 'Phím tắt nào giúp lưu cập nhật tệp đang làm việc trên máy tính?',
                                            options: [
                                                { key: 'A', text: 'Ctrl + S', correct: true },
                                                { key: 'B', text: 'Ctrl + X', correct: false },
                                                { key: 'C', text: 'Ctrl + F', correct: false },
                                                { key: 'D', text: 'Alt + F4', correct: false }
                                            ]
                                        }
                                    ]
                                },
                                c14: {
                                    title: 'Câu 14: Thực hành Word HK2 (2,0 điểm · Đề A)',
                                    totalPoints: 2.0,
                                    imageTheme: 'tree',
                                    promptHeading: 'ĐỀ BÀI HK2 — CÂU 14 THỰC HÀNH WORD (2,0 ĐIỂM) — KHÔNG CẦN XÓA KHUNG NÀY',
                                    promptLines: [
                                        '1. Tiêu đề "KỈ NIỆM LỚP 5": bấm In đậm (B) và Căn giữa (Center).',
                                        '2. Tiêu đề "KỈ NIỆM LỚP 5": chọn cỡ chữ từ 16 trở lên và đổi sang Màu đỏ.',
                                        '3. Đoạn văn "Năm năm học dưới mái trường...": chọn cỡ chữ từ 14 trở lên.',
                                        '4. Nháy vào hình ảnh → bấm Layout Options → chọn kiểu Square → Bấm Ctrl + S lưu bài!'
                                    ],
                                    starterDocx: {
                                        title: 'KỈ NIỆM LỚP 5',
                                        paragraphs: [
                                            'Năm năm học dưới mái trường Tiểu học Trưng Vương là kỉ niệm thật đẹp của chúng em.',
                                            'Chúng em luôn nhớ công ơn thầy cô và những giờ học Tin học thật vui.'
                                        ]
                                    },
                                    rules: [
                                        { id: 'hk2_k5_r1', name: 'Tiêu đề In đậm & Căn giữa', points: 0.5, type: 'paragraph_format', match: 'KI NIEM LOP 5', bold: true, align: 'center' },
                                        { id: 'hk2_k5_r2', name: 'Tiêu đề Cỡ ≥ 16 & Màu đỏ', points: 0.5, type: 'paragraph_format', match: 'KI NIEM LOP 5', fontSize: { min: 16 }, color: 'RED' },
                                        { id: 'hk2_k5_r3', name: 'Đoạn nội dung cỡ chữ ≥ 14', points: 0.5, type: 'paragraph_format', match: 'mai truong', fontSize: { min: 14 } },
                                        { id: 'hk2_k5_r4', name: 'Bố trí hình ảnh kiểu Square', points: 0.5, type: 'image_wrap', expectedWrap: 'square' }
                                    ]
                                }
                            }
                        ]
                    }
                }
            }
        }
    };

    function getTerm(termKey) {
        const clean = String(termKey || EXAM_CONFIG.defaultTerm || 'hk1').trim().toLowerCase();
        return EXAM_CONFIG.terms[clean] || EXAM_CONFIG.terms[EXAM_CONFIG.defaultTerm] || EXAM_CONFIG.terms.hk1;
    }

    function listTerms() {
        return Object.keys(EXAM_CONFIG.terms).map(k => EXAM_CONFIG.terms[k]);
    }

    /**
     * Lấy đúng mã đề (A / B / C) tất định theo STT học sinh:
     * STT 1 -> A, STT 2 -> B, STT 3 -> C, STT 4 -> A...
     */
    function getVariantForStudent(termKey, gradeNum, stt) {
        const term = getTerm(termKey);
        const gObj = term.grades[Number(gradeNum)] || term.grades[5];
        const list = Array.isArray(gObj.variants) && gObj.variants.length > 0 ? gObj.variants : null;
        if (!list) {
            return Object.assign({}, gObj, {
                variantCode: 'A',
                variantLabel: 'Đề A',
                variantCount: 1
            });
        }
        const safeStt = Math.max(1, Number(stt) || 1);
        const picked = list[(safeStt - 1) % list.length];
        return Object.assign({}, gObj, {
            variantCode: picked.code || String.fromCharCode(65 + ((safeStt - 1) % list.length)),
            variantLabel: 'Đề ' + (picked.code || 'A'),
            variantCount: list.length,
            c13: picked.c13,
            c14: picked.c14
        });
    }

    /* ================= SINH ẢNH MINH HỌA CANVAS THEO CHỦ ĐỀ (TREE / OCEAN / BOOKS) ================= */
    const _cachedSamplePngs = {};

    async function loadSamplePngBytes(theme = 'tree') {
        const key = String(theme || 'tree');
        if (_cachedSamplePngs[key]) return _cachedSamplePngs[key];
        try {
            const canvas = document.createElement('canvas');
            canvas.width = 280;
            canvas.height = 220;
            const ctx = canvas.getContext('2d');
            if (ctx) {
                if (key === 'ocean') {
                    // Biển xanh & Mặt trời (Bảo vệ môi trường)
                    const sky = ctx.createLinearGradient(0, 0, 0, 130);
                    sky.addColorStop(0, '#38bdf8');
                    sky.addColorStop(1, '#e0f2fe');
                    ctx.fillStyle = sky;
                    ctx.fillRect(0, 0, 280, 130);

                    ctx.beginPath();
                    ctx.arc(220, 48, 26, 0, Math.PI * 2);
                    ctx.fillStyle = '#facc15';
                    ctx.fill();

                    ctx.fillStyle = '#0284c7';
                    ctx.fillRect(0, 126, 280, 94);
                    ctx.fillStyle = '#38bdf8';
                    for (let i = 0; i < 4; i++) {
                        ctx.fillRect(24 + i * 62, 146 + (i % 2) * 16, 40, 6);
                    }
                    // Thuyền buồm nhỏ
                    ctx.fillStyle = '#92400e';
                    ctx.beginPath();
                    ctx.moveTo(64, 138); ctx.lineTo(144, 138); ctx.lineTo(130, 156); ctx.lineTo(78, 156);
                    ctx.closePath(); ctx.fill();
                    ctx.fillStyle = '#ffffff';
                    ctx.beginPath();
                    ctx.moveTo(104, 80); ctx.lineTo(104, 134); ctx.lineTo(142, 134);
                    ctx.closePath(); ctx.fill();
                } else if (key === 'books') {
                    // Kệ sách thư viện (Thư viện trường em)
                    ctx.fillStyle = '#fef3c7';
                    ctx.fillRect(0, 0, 280, 220);
                    ctx.fillStyle = '#92400e';
                    ctx.fillRect(24, 150, 232, 18);
                    ctx.fillRect(24, 72, 232, 14);
                    const colors = ['#ef4444', '#3b82f6', '#22c55e', '#a855f7', '#f59e0b', '#06b6d4', '#ec4899'];
                    for (let i = 0; i < 7; i++) {
                        ctx.fillStyle = colors[i % colors.length];
                        const h = 52 + (i % 3) * 10;
                        ctx.fillRect(36 + i * 30, 150 - h, 24, h);
                    }
                    for (let i = 0; i < 6; i++) {
                        ctx.fillStyle = colors[(i + 2) % colors.length];
                        const h = 36 + (i % 2) * 10;
                        ctx.fillRect(46 + i * 32, 72 - h, 24, h);
                    }
                } else {
                    // Cây xanh quanh em
                    const sky = ctx.createLinearGradient(0, 0, 0, 175);
                    sky.addColorStop(0, '#bae6fd');
                    sky.addColorStop(1, '#f0f9ff');
                    ctx.fillStyle = sky;
                    ctx.fillRect(0, 0, 280, 220);
                    ctx.fillStyle = '#4ade80';
                    ctx.fillRect(0, 165, 280, 55);
                    ctx.beginPath();
                    ctx.arc(232, 42, 22, 0, Math.PI * 2);
                    ctx.fillStyle = '#facc15';
                    ctx.fill();
                    ctx.fillStyle = '#92400e';
                    ctx.fillRect(126, 118, 28, 62);
                    ctx.fillStyle = '#15803d';
                    ctx.beginPath(); ctx.arc(140, 88, 44, 0, Math.PI * 2); ctx.fill();
                    ctx.fillStyle = '#16a34a';
                    ctx.beginPath(); ctx.arc(108, 102, 30, 0, Math.PI * 2); ctx.fill();
                    ctx.beginPath(); ctx.arc(172, 102, 30, 0, Math.PI * 2); ctx.fill();
                    ctx.fillStyle = '#22c55e';
                    ctx.beginPath(); ctx.arc(140, 68, 32, 0, Math.PI * 2); ctx.fill();
                }

                ctx.strokeStyle = '#cbd5e1';
                ctx.lineWidth = 4;
                ctx.strokeRect(2, 2, 276, 216);

                const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
                if (blob) {
                    _cachedSamplePngs[key] = new Uint8Array(await blob.arrayBuffer());
                    return _cachedSamplePngs[key];
                }
            }
        } catch (_) {}
        const b64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
        const bin = atob(b64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        return bytes;
    }

    function xmlEsc(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&apos;');
    }

    async function buildGrade5StarterDocxBlob(termKey, stt) {
        const Core = window.OoxmlCore;
        if (!Core || !Core.SimpleZipBuilder) {
            throw new Error('Thiếu OoxmlCore.SimpleZipBuilder để sinh tệp Word mẫu.');
        }
        const exam = getVariantForStudent(termKey, 5, stt);
        const c14 = exam.c14;
        const spec = c14.starterDocx;
        const imgBytes = await loadSamplePngBytes(c14.imageTheme || 'tree');
        const zip = new Core.SimpleZipBuilder();

        zip.addFile('[Content_Types].xml',
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Default Extension="png" ContentType="image/png"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`);

        zip.addFile('_rels/.rels',
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`);

        zip.addFile('word/_rels/document.xml.rels',
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rIdImg1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/image1.png"/>
</Relationships>`);

        zip.addFile('word/media/image1.png', imgBytes);

        const promptLinesXml = (c14.promptLines || []).map(line =>
`    <w:p>
      <w:pPr>
        <w:shd w:val="clear" w:color="auto" w:fill="FEF9C3"/>
        <w:spacing w:before="40" w:after="40"/>
      </w:pPr>
      <w:r>
        <w:rPr><w:sz w:val="22"/><w:szCs w:val="22"/><w:color w:val="1E293B"/></w:rPr>
        <w:t xml:space="preserve">${xmlEsc(line)}</w:t>
      </w:r>
    </w:p>`).join('\n');

        const promptBlockXml =
`    <w:p>
      <w:pPr>
        <w:shd w:val="clear" w:color="auto" w:fill="FDE68A"/>
        <w:spacing w:before="60" w:after="60"/>
      </w:pPr>
      <w:r>
        <w:rPr><w:b/><w:sz w:val="24"/><w:szCs w:val="24"/><w:color w:val="1E3A8A"/></w:rPr>
        <w:t>${xmlEsc(c14.promptHeading || 'ĐỀ BÀI CÂU 14 — THỰC HÀNH WORD')}</w:t>
      </w:r>
    </w:p>
${promptLinesXml}
    <w:p>
      <w:pPr>
        <w:jc w:val="center"/>
        <w:spacing w:before="140" w:after="160"/>
      </w:pPr>
      <w:r>
        <w:rPr><w:b/><w:sz w:val="20"/><w:szCs w:val="20"/><w:color w:val="0F766E"/></w:rPr>
        <w:t>========== BÀI LÀM CỦA HỌC SINH (Em làm ở phần bên dưới dòng này) ==========</w:t>
      </w:r>
    </w:p>`;

        const bodyParasXml = spec.paragraphs.map((text, idx) => {
            const imgDrawing = idx === 0 ? `
      <w:r>
        <w:drawing>
          <wp:inline distT="0" distB="0" distL="0" distR="0">
            <wp:extent cx="1828800" cy="1436914"/>
            <wp:docPr id="1" name="HinhMinhHoa"/>
            <wp:cNvGraphicFramePr>
              <a:graphicFrameLocks xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" noChangeAspect="1"/>
            </wp:cNvGraphicFramePr>
            <a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">
              <a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">
                <pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">
                  <pic:nvPicPr>
                    <pic:cNvPr id="0" name="image1.png"/>
                    <pic:cNvPicPr/>
                  </pic:nvPicPr>
                  <pic:blipFill>
                    <a:blip r:embed="rIdImg1"/>
                    <a:stretch><a:fillRect/></a:stretch>
                  </pic:blipFill>
                  <pic:spPr>
                    <a:xfrm><a:off x="0" y="0"/><a:ext cx="1828800" cy="1436914"/></a:xfrm>
                    <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
                  </pic:spPr>
                </pic:pic>
              </a:graphicData>
            </a:graphic>
          </wp:inline>
        </w:drawing>
      </w:r>` : '';

            return `    <w:p>
      <w:pPr><w:jc w:val="left"/></w:pPr>${imgDrawing}
      <w:r>
        <w:rPr><w:sz w:val="22"/><w:szCs w:val="22"/><w:color w:val="000000"/></w:rPr>
        <w:t xml:space="preserve">${xmlEsc(text)}</w:t>
      </w:r>
    </w:p>`;
        }).join('\n');

        zip.addFile('word/document.xml',
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"
            xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
            xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"
            xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
            xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">
  <w:body>
${promptBlockXml}
    <w:p>
      <w:pPr><w:jc w:val="left"/></w:pPr>
      <w:r>
        <w:rPr><w:sz w:val="24"/><w:szCs w:val="24"/><w:color w:val="000000"/></w:rPr>
        <w:t>${xmlEsc(spec.title)}</w:t>
      </w:r>
    </w:p>
${bodyParasXml}
    <w:sectPr>
      <w:pgSz w:w="11906" w:h="16838"/>
      <w:pgMar w:top="1080" w:right="1180" w:bottom="1080" w:left="1180"/>
    </w:sectPr>
  </w:body>
</w:document>`);

        const bytes = zip.buildUint8Array();
        return new Blob([bytes], {
            type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
        });
    }

    async function buildGrade4StarterPptxBlob(termKey, stt) {
        if (!window.PptxGrader || typeof window.PptxGrader.createPptxBlob !== 'function') {
            throw new Error('Thiếu PptxGrader để sinh tệp PowerPoint mẫu.');
        }
        const exam = getVariantForStudent(termKey, 4, stt);
        const c14 = exam.c14;

        const slidesSpec = [
            {
                title: c14.promptTitle || 'ĐỀ BÀI CÂU 14 (Bấm sang Trang 2 để làm)',
                titleStyle: {
                    fontSizePt: 25,
                    bold: true,
                    color: '1E3A8A',
                    fontName: 'Arial',
                    align: 'ctr'
                },
                lines: c14.promptLines || [],
                bodyStyle: {
                    fontSizePt: 19,
                    bold: false,
                    color: '1E293B',
                    fontName: 'Arial',
                    align: 'l',
                    bullet: false
                },
                bgHex: 'FFFBEB',
                hasImage: false
            },
            c14.workSlide
        ];
        return await window.PptxGrader.createPptxBlob(slidesSpec, {});
    }

    async function buildStarterBlobForGrade(grade, termKey, stt) {
        if (Number(grade) === 4) {
            return await buildGrade4StarterPptxBlob(termKey, stt);
        }
        return await buildGrade5StarterDocxBlob(termKey, stt);
    }

    EXAM_CONFIG.getTerm = getTerm;
    EXAM_CONFIG.listTerms = listTerms;
    EXAM_CONFIG.getVariantForStudent = getVariantForStudent;
    EXAM_CONFIG.buildStarterBlobForGrade = buildStarterBlobForGrade;

    window.EXAM_CONFIG = EXAM_CONFIG;
})(typeof window !== 'undefined' ? window : globalThis);
