/**
 * =========================================================================
 * THI/EXAM-CONFIG.JS - CẤU HÌNH ĐỀ THI THỰC HÀNH ĐA KỲ (HK1 · HK2 · MỞ RỘNG)
 * =========================================================================
 * Nguồn sự thật duy nhất (SSOT) cho cổng /thi/, /gv/ và /vao/.
 *  - Đề bài Câu 14 được NHÚNG TRỰC TIẾP BÊN TRONG tệp Word (.docx) / PowerPoint (.pptx)
 *    tải về để học sinh không phải chuyển qua lại giữa cửa sổ web và Office.
 *  - Tới Học kì II (HK2), Giáo viên chỉ cần sửa nội dung trong `terms.hk2`
 *    (không cần tạo trang mới hay triển khai lại ExamHub.gs).
 * =========================================================================
 */
(function (window) {
    'use strict';

    const EXAM_CONFIG = {
        defaultTerm: 'hk1',

        // Dán URL Web App (/exec) sau khi triển khai backend-gas/ExamHub.gs vào đây:
        // (Hoặc bấm nút ⚙️ GV trên trang /thi/index.html để nhập nhanh và test ngay)
        GAS_URL: 'https://script.google.com/macros/s/AKfycbyKGkWbcMbhROhbJdQNLuBT1Y0VYTl_ki-m7JZXn91RrhbZcQoLIwf4FUden4TW6PX80Q/exec',
        SECRET_SALT: 'TieuHoc_ExamHub_HK1_2026_2027!@#',

        // Giới hạn dung lượng tệp nộp (MB)
        maxFileSizeMB: 10,

        // Các nút lọc STT nhanh trên 1 phiên bản duy nhất:
        weekFilters: [
            { id: 'all', label: 'Tất cả' },
            { id: 'w16', label: 'Ca 1 (STT 1–25)', min: 1, max: 25 },
            { id: 'w17', label: 'Ca 2 (STT 26+)', min: 26, max: 999 },
            { id: 'todo', label: 'Chưa nộp' }
        ],

        terms: {
            // =================================================================
            // HỌC KÌ I (2026 - 2027)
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

                        c13: {
                            title: 'Câu 13: Thao tác với tệp và thư mục (2,0 điểm)',
                            pointsPerQuestion: 0.5,
                            contextTitle: 'Tình huống thực hành trên Windows Explorer:',
                            visualDiagram: [
                                '📁 HocTap',
                                ' ├── 📁 BaiTrinhChieu',
                                ' │    └── 📊 QueHuong.pptx',
                                ' └── 📁 BanSao'
                            ].join('\n'),
                            questions: [
                                {
                                    id: 'hk1_k4_q1',
                                    text: 'Để tạo thêm một thư mục mới bên trong thư mục HocTap, em chọn lệnh nào?',
                                    options: [
                                        { key: 'A', text: 'New folder', correct: true },
                                        { key: 'B', text: 'Delete', correct: false },
                                        { key: 'C', text: 'Rename', correct: false },
                                        { key: 'D', text: 'Close', correct: false }
                                    ]
                                },
                                {
                                    id: 'hk1_k4_q2',
                                    text: 'Muốn SAO CHÉP tệp QueHuong.pptx sang thư mục BanSao (để cả hai thư mục đều có tệp), em dùng cặp lệnh nào?',
                                    options: [
                                        { key: 'A', text: 'Copy → Paste (Ctrl + C rồi Ctrl + V)', correct: true },
                                        { key: 'B', text: 'Cut → Paste (Ctrl + X rồi Ctrl + V)', correct: false },
                                        { key: 'C', text: 'Delete → Paste', correct: false },
                                        { key: 'D', text: 'Rename → Paste', correct: false }
                                    ]
                                },
                                {
                                    id: 'hk1_k4_q3',
                                    text: 'Muốn DI CHUYỂN tệp QueHuong.pptx sang thư mục BanSao (thư mục cũ không còn tệp nữa), em dùng cặp lệnh nào?',
                                    options: [
                                        { key: 'A', text: 'Cut → Paste (Ctrl + X rồi Ctrl + V)', correct: true },
                                        { key: 'B', text: 'Copy → Paste (Ctrl + C rồi Ctrl + V)', correct: false },
                                        { key: 'C', text: 'New folder → Paste', correct: false },
                                        { key: 'D', text: 'Rename → Copy', correct: false }
                                    ]
                                },
                                {
                                    id: 'hk1_k4_q4',
                                    text: 'Để đổi tên thư mục BanSao thành HinhAnh, em nháy chuột phải vào thư mục đó rồi chọn lệnh nào?',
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
                            title: 'Câu 14: Thực hành PowerPoint (2,0 điểm)',
                            totalPoints: 2.0,
                            workSlideIndex: 1, // Trang 1 chứa Đề bài, học sinh làm trên Trang 2 (index 1)
                            // Yêu cầu đề bài được nhúng thẳng vào TRANG 1 của tệp .pptx tải về:
                            promptTitle: 'ĐỀ BÀI CÂU 14 (Đọc xong bấm sang Trang 2 để làm)',
                            promptLines: [
                                '1. Tiêu đề "QUÊ HƯƠNG EM": In đậm (B) và chỉnh cỡ chữ từ 36 trở lên.',
                                '2. Tiêu đề "QUÊ HƯƠNG EM": Đổi sang màu chữ nổi bật (khác màu đen).',
                                '3. Khung nội dung 3 dòng: Bật Gạch đầu dòng (Bullets).',
                                '4. Khung nội dung 3 dòng: Chỉnh cỡ chữ từ 22 trở lên → Bấm Ctrl + S lưu bài!'
                            ],
                            // Nội dung TRANG 2 (chưa định dạng, để HS chỉnh trong ~1,5–2 phút)
                            workSlide: {
                                title: 'QUÊ HƯƠNG EM',
                                titleStyle: {
                                    fontSizePt: 26,
                                    bold: false,
                                    color: '000000',
                                    fontName: 'Arial',
                                    align: 'ctr'
                                },
                                lines: [
                                    'Trường Tiểu học Trưng Vương thân yêu',
                                    'Cánh đồng lúa xanh mát trải dài',
                                    'Con người hiền hòa và mến khách'
                                ],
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
                            // 4 tiêu chí chấm tự động trên Trang 2 (slideIndex: 1) — mỗi ý 0,5đ = 2,0đ
                            rules: [
                                {
                                    id: 'k4_title_bold_size',
                                    name: 'Tiêu đề In đậm & Cỡ ≥ 36',
                                    points: 0.5,
                                    type: 'slide_para_format',
                                    slideIndex: 1,
                                    target: 'title',
                                    requireBold: true,
                                    minSizePt: 36
                                },
                                {
                                    id: 'k4_title_color',
                                    name: 'Tiêu đề đổi màu nổi bật',
                                    points: 0.5,
                                    type: 'slide_para_format',
                                    slideIndex: 1,
                                    target: 'title',
                                    requireNonBlackColor: true
                                },
                                {
                                    id: 'k4_body_bullets',
                                    name: 'Nội dung có Gạch đầu dòng (Bullets)',
                                    points: 0.5,
                                    type: 'slide_para_format',
                                    slideIndex: 1,
                                    target: 'body',
                                    requireBullet: true,
                                    minMatchedParas: 2
                                },
                                {
                                    id: 'k4_body_size',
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
                    },

                    5: {
                        grade: 5,
                        label: 'Tin học Lớp 5',
                        ext: 'docx',
                        appName: 'Word',
                        appIcon: '📝',

                        c13: {
                            title: 'Câu 13: Cây thư mục (2,0 điểm)',
                            pointsPerQuestion: 0.5,
                            contextTitle: 'Quan sát sơ đồ cây thư mục dưới đây:',
                            visualDiagram: [
                                '📁 HocTap',
                                ' ├── 📁 TinHoc',
                                ' │    └── 📝 BaiThi.docx',
                                ' ├── 📁 Toan',
                                ' └── 📁 TiengViet'
                            ].join('\n'),
                            questions: [
                                {
                                    id: 'hk1_k5_q1',
                                    text: 'Theo sơ đồ trên, thư mục nào là thư mục mẹ trực tiếp của thư mục TinHoc?',
                                    options: [
                                        { key: 'A', text: 'HocTap', correct: true },
                                        { key: 'B', text: 'Toan', correct: false },
                                        { key: 'C', text: 'TiengViet', correct: false },
                                        { key: 'D', text: 'BaiThi.docx', correct: false }
                                    ]
                                },
                                {
                                    id: 'hk1_k5_q2',
                                    text: 'Để tạo thư mục con Toan nằm đúng bên trong HocTap, em cần mở thư mục nào trước rồi mới bấm New folder?',
                                    options: [
                                        { key: 'A', text: 'Mở thư mục HocTap', correct: true },
                                        { key: 'B', text: 'Mở thư mục TinHoc', correct: false },
                                        { key: 'C', text: 'Mở thư mục TiengViet', correct: false },
                                        { key: 'D', text: 'Mở tệp BaiThi.docx', correct: false }
                                    ]
                                },
                                {
                                    id: 'hk1_k5_q3',
                                    text: 'Em lỡ tạo thư mục TiengViet bên trong thư mục Toan. Để chuyển TiengViet ra đúng vị trí trong HocTap, em dùng cặp lệnh nào?',
                                    options: [
                                        { key: 'A', text: 'Cut → Paste (Ctrl + X rồi Ctrl + V)', correct: true },
                                        { key: 'B', text: 'Copy → Paste (Ctrl + C rồi Ctrl + V)', correct: false },
                                        { key: 'C', text: 'Rename → Delete', correct: false },
                                        { key: 'D', text: 'New folder → Copy', correct: false }
                                    ]
                                },
                                {
                                    id: 'hk1_k5_q4',
                                    text: 'Đường dẫn nào sau đây chỉ đúng vị trí tệp BaiThi.docx theo sơ đồ?',
                                    options: [
                                        { key: 'A', text: 'HocTap \\ TinHoc \\ BaiThi.docx', correct: true },
                                        { key: 'B', text: 'TinHoc \\ HocTap \\ BaiThi.docx', correct: false },
                                        { key: 'C', text: 'HocTap \\ Toan \\ BaiThi.docx', correct: false },
                                        { key: 'D', text: 'HocTap \\ BaiThi.docx', correct: false }
                                    ]
                                }
                            ]
                        },

                        c14: {
                            title: 'Câu 14: Thực hành soạn thảo văn bản Word (2,0 điểm)',
                            totalPoints: 2.0,
                            // Khung Đề Bài được nhúng ngay ĐẦU TỆP .docx (DocxGrader tự bỏ qua phần trên dòng phân cách!)
                            promptHeading: 'ĐỀ BÀI CÂU 14 — THỰC HÀNH WORD (2,0 ĐIỂM) — KHÔNG CẦN XÓA KHUNG NÀY',
                            promptLines: [
                                '1. Tiêu đề "CÂY XANH QUANH EM": bấm In đậm (B) và Căn giữa (Center).',
                                '2. Tiêu đề "CÂY XANH QUANH EM": chọn cỡ chữ từ 16 trở lên và đổi sang Màu đỏ.',
                                '3. Đoạn văn "Cây xanh mang lại...": chọn cỡ chữ từ 14 trở lên.',
                                '4. Nháy vào hình cây xanh → bấm Layout Options → chọn kiểu Square → Bấm Ctrl + S lưu bài!'
                            ],
                            starterDocx: {
                                title: 'CÂY XANH QUANH EM',
                                paragraphs: [
                                    'Cây xanh mang lại bóng mát và giúp không khí quanh trường luôn trong lành.',
                                    'Chúng em cùng nhau tưới nước, nhặt lá rụng để giữ sân trường xanh, sạch, đẹp.'
                                ]
                            },
                            // 4 tiêu chí chấm tự động (mỗi ý 0,5đ = 2,0đ) — dùng DocxGrader
                            rules: [
                                {
                                    id: 'k5_title_bold_center',
                                    name: 'Tiêu đề In đậm & Căn giữa',
                                    points: 0.5,
                                    type: 'paragraph_format',
                                    match: 'CAY XANH QUANH EM',
                                    bold: true,
                                    align: 'center'
                                },
                                {
                                    id: 'k5_title_size_red',
                                    name: 'Tiêu đề Cỡ ≥ 16 & Màu đỏ',
                                    points: 0.5,
                                    type: 'paragraph_format',
                                    match: 'CAY XANH QUANH EM',
                                    fontSize: { min: 16 },
                                    color: 'RED'
                                },
                                {
                                    id: 'k5_body_size',
                                    name: 'Đoạn nội dung cỡ chữ ≥ 14',
                                    points: 0.5,
                                    type: 'paragraph_format',
                                    match: 'mang lai bong mat',
                                    fontSize: { min: 14 }
                                },
                                {
                                    id: 'k5_img_square',
                                    name: 'Bố trí hình ảnh kiểu Square',
                                    points: 0.5,
                                    type: 'image_wrap',
                                    expectedWrap: 'square'
                                }
                            ]
                        }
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
                        c13: {
                            title: 'Câu 13: Ôn tập kĩ năng thực hành HK2 (2,0 điểm)',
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
                            title: 'Câu 14: Thực hành PowerPoint HK2 (2,0 điểm)',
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
                    },
                    5: {
                        grade: 5,
                        label: 'Tin học Lớp 5',
                        ext: 'docx',
                        appName: 'Word',
                        appIcon: '📝',
                        c13: {
                            title: 'Câu 13: Ôn tập kĩ năng thực hành HK2 (2,0 điểm)',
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
                            title: 'Câu 14: Thực hành Word HK2 (2,0 điểm)',
                            totalPoints: 2.0,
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

    /* ================= SINH ẢNH MINH HỌA & PHÔI WORD / POWERPOINT CÓ SẴN ĐỀ BÀI ================= */
    let _cachedTreePngBytes = null;

    async function loadTreeSamplePngBytes() {
        if (_cachedTreePngBytes) return _cachedTreePngBytes;
        try {
            const canvas = document.createElement('canvas');
            canvas.width = 280;
            canvas.height = 220;
            const ctx = canvas.getContext('2d');
            if (ctx) {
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

                ctx.strokeStyle = '#cbd5e1';
                ctx.lineWidth = 4;
                ctx.strokeRect(2, 2, 276, 216);

                const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
                if (blob) {
                    _cachedTreePngBytes = new Uint8Array(await blob.arrayBuffer());
                    return _cachedTreePngBytes;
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

    async function buildGrade5StarterDocxBlob(termKey) {
        const Core = window.OoxmlCore;
        if (!Core || !Core.SimpleZipBuilder) {
            throw new Error('Thiếu OoxmlCore.SimpleZipBuilder để sinh tệp Word mẫu.');
        }
        const term = getTerm(termKey);
        const c14 = term.grades[5].c14;
        const spec = c14.starterDocx;
        const imgBytes = await loadTreeSamplePngBytes();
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

        // Khung Đề Bài ngay đầu tệp Word (nền vàng nhạt; DocxGrader tự bỏ qua mọi đoạn trên dòng "BÀI LÀM CỦA HỌC SINH")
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

    async function buildGrade4StarterPptxBlob(termKey) {
        if (!window.PptxGrader || typeof window.PptxGrader.createPptxBlob !== 'function') {
            throw new Error('Thiếu PptxGrader để sinh tệp PowerPoint mẫu.');
        }
        const term = getTerm(termKey);
        const c14 = term.grades[4].c14;

        // Trang 1: Đề bài (nền vàng kem dịu) | Trang 2: Trang làm bài của học sinh
        const slidesSpec = [
            {
                title: c14.promptTitle || 'ĐỀ BÀI CÂU 14 (Bấm sang Trang 2 để làm)',
                titleStyle: {
                    fontSizePt: 26,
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

    async function buildStarterBlobForGrade(grade, termKey) {
        if (Number(grade) === 4) {
            return await buildGrade4StarterPptxBlob(termKey);
        }
        return await buildGrade5StarterDocxBlob(termKey);
    }

    EXAM_CONFIG.getTerm = getTerm;
    EXAM_CONFIG.listTerms = listTerms;
    EXAM_CONFIG.buildStarterBlobForGrade = buildStarterBlobForGrade;

    window.EXAM_CONFIG = EXAM_CONFIG;
})(typeof window !== 'undefined' ? window : globalThis);
