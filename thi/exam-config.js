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

    /* ================= CHUẨN HÓA TÊN NGẮN HỌC SINH CHO THƯ MỤC (ƯU TIÊN TRƯỜNG `ten` CỦA DANH SÁCH LỚP) ================= */
    function formatStudentFolderToken(shortName, fullName) {
        const src = String(shortName || '').trim();
        const normalize = (s) => String(s || '')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/đ/g, 'd')
            .replace(/Đ/g, 'D')
            .replace(/[^a-zA-Z0-9\s]/g, ' ')
            .trim();

        if (src) {
            const parts = normalize(src).split(/\s+/).filter(Boolean);
            const joined = parts.map(p => p.charAt(0).toUpperCase() + p.slice(1).toLowerCase()).join('');
            if (joined) return joined.slice(0, 18);
        }
        const fbParts = normalize(fullName).split(/\s+/).filter(Boolean);
        const last = fbParts[fbParts.length - 1] || 'HoTen';
        return last.charAt(0).toUpperCase() + last.slice(1).toLowerCase();
    }

    function applyToken(str, rootName) {
        return String(str || '').replace(/\{\{ROOT\}\}/g, rootName);
    }

    /* ================= HÀM DỰNG NHANH MÃ ĐỀ TƯƠNG ĐƯƠNG (BÁM SÁT ĐỀ CƯƠNG HK1) ================= */
    function makeGrade4Variant({ code, rootPrefix, dir1, dir2, fileName, slideTitle, lines }) {
        const q1Id = `k4_${code}_q1`;
        const q2Id = `k4_${code}_q2`;

        function buildLiveTree(answersByQId, ctx) {
            const hoTen = formatStudentFolderToken(ctx && ctx.studentShortName, ctx && ctx.studentName);
            const rootName = `${rootPrefix}_${hoTen}`;
            const a1 = answersByQId && answersByQId[q1Id] ? answersByQId[q1Id].effect : '';
            const a2 = answersByQId && answersByQId[q2Id] ? answersByQId[q2Id].effect : '';
            const lastQid = ctx && ctx.lastQid ? ctx.lastQid : '';

            const out = [{ text: '💾 Ổ đĩa D:', highlight: false, muted: false }];

            if (a1 === 'close') {
                out.push({
                    text: ' (Cửa sổ thư mục đang đóng)',
                    highlight: lastQid === q1Id,
                    muted: true
                });
                if (a2 === 'copy_paste') {
                    out.push({ text: ` ├─ 📁 ${rootName} → 📁 ${dir1} → 📄 ${fileName}`, highlight: lastQid === q2Id, muted: false });
                    out.push({ text: ` └─ 📄 ${fileName}`, highlight: false, muted: false });
                } else if (a2 === 'cut_paste') {
                    out.push({ text: ` ├─ 📁 ${rootName} → 📁 ${dir1} → 📄 ${fileName}`, highlight: lastQid === q2Id, muted: false });
                    out.push({ text: ` └─ 📄 ${fileName} (đã di chuyển đi)`, highlight: lastQid === q2Id, muted: true });
                } else if (a2 === 'delete_file') {
                    out.push({ text: ` └─ 📄 ${fileName} (đã xóa)`, highlight: lastQid === q2Id, muted: true });
                } else if (a2 === 'rename_file') {
                    out.push({ text: ` └─ 📄 ${fileName.replace(/\.txt$/i, '')}_Moi.txt`, highlight: lastQid === q2Id, muted: false });
                } else {
                    out.push({ text: ` └─ 📄 ${fileName}`, highlight: false, muted: false });
                }
                return { lines: out };
            }

            // Nhánh thư mục chính (rootName)
            const rootMuted = a1 === 'delete';
            const rootLabel = a1 === 'rename'
                ? `📁 ${rootName}_Moi`
                : (a1 === 'delete' ? `🗑️ ${rootName} (đã xóa)` : `📁 ${rootName}`);
            out.push({
                text: ` ├─ ${rootLabel}`,
                highlight: lastQid === q1Id && (a1 === 'rename' || a1 === 'delete'),
                muted: rootMuted
            });

            // Thư mục con có sẵn: dir1 (và tệp bên trong nếu Q2 sao chép/di chuyển vào)
            const hasDir2 = a1 === 'new_folder';
            const dir1Branch = hasDir2 ? ' │  ├─ ' : ' │  └─ ';
            const dir1SubPrefix = hasDir2 ? ' │  │  └─ ' : ' │     └─ ';

            out.push({
                text: `${dir1Branch}📁 ${dir1}`,
                highlight: false,
                muted: rootMuted
            });

            if (a2 === 'copy_paste' || a2 === 'cut_paste') {
                out.push({
                    text: `${dir1SubPrefix}📄 ${fileName}`,
                    highlight: lastQid === q2Id,
                    muted: rootMuted
                });
            }

            if (hasDir2) {
                out.push({
                    text: ` │  └─ 📁 ${dir2}`,
                    highlight: lastQid === q1Id,
                    muted: false
                });
            }

            // Tệp gốc GioiThieu.txt nằm ngoài ổ D:
            if (a2 === 'cut_paste') {
                out.push({
                    text: ` └─ 📄 ${fileName} (đã di chuyển đi)`,
                    highlight: lastQid === q2Id,
                    muted: true
                });
            } else if (a2 === 'delete_file') {
                out.push({
                    text: ` └─ 🗑️ ${fileName} (đã xóa)`,
                    highlight: lastQid === q2Id,
                    muted: true
                });
            } else if (a2 === 'rename_file') {
                out.push({
                    text: ` └─ 📄 ${fileName.replace(/\.txt$/i, '')}_Moi.txt`,
                    highlight: lastQid === q2Id,
                    muted: false
                });
            } else {
                out.push({
                    text: ` └─ 📄 ${fileName}`,
                    highlight: false,
                    muted: false
                });
            }

            return { lines: out };
        }

        return {
            code,
            c13: {
                title: 'Câu 13: Thao tác với tệp và thư mục (2,0 điểm)',
                pointsPerQuestion: 1.0,
                contextTitle: 'Cây thư mục ổ D: (chọn thử đáp án rồi nhìn cây thay đổi)',
                rootPrefix,
                renderLiveTree: buildLiveTree,
                visualDiagram: [
                    '💾 Ổ đĩa D:',
                    ` ├─ 📁 ${rootPrefix}_HoTen`,
                    ` │  └─ 📁 ${dir1}`,
                    ` └─ 📄 ${fileName}`
                ].join('\n'),
                questions: [
                    {
                        id: q1Id,
                        text: `Để tạo thư mục mới "${dir2}" bên trong "${'{{ROOT}}'}", em chọn lệnh nào?`,
                        options: [
                            {
                                key: 'A',
                                text: 'New folder',
                                effect: 'new_folder',
                                actionLog: `Tạo thư mục ${dir2} trong {{ROOT}}`,
                                correct: true
                            },
                            {
                                key: 'B',
                                text: 'Rename',
                                effect: 'rename',
                                actionLog: `Đổi tên {{ROOT}} (chưa tạo ${dir2})`,
                                correct: false
                            },
                            {
                                key: 'C',
                                text: 'Delete',
                                effect: 'delete',
                                actionLog: `Xóa {{ROOT}} (chưa tạo ${dir2})`,
                                correct: false
                            },
                            {
                                key: 'D',
                                text: 'Close',
                                effect: 'close',
                                actionLog: `Đóng cửa sổ (chưa tạo ${dir2})`,
                                correct: false
                            }
                        ]
                    },
                    {
                        id: q2Id,
                        text: `Để sao chép tệp "${fileName}" vào thư mục "${dir1}" (để cả hai nơi đều có tệp), em chọn lệnh nào?`,
                        options: [
                            {
                                key: 'A',
                                text: 'Copy → Paste',
                                effect: 'copy_paste',
                                actionLog: `Sao chép ${fileName} vào ${dir1} (cả hai nơi đều có tệp)`,
                                correct: true
                            },
                            {
                                key: 'B',
                                text: 'Cut → Paste',
                                effect: 'cut_paste',
                                actionLog: `Di chuyển (Cut) ${fileName} vào ${dir1} (mất tệp gốc)`,
                                correct: false
                            },
                            {
                                key: 'C',
                                text: 'Rename',
                                effect: 'rename_file',
                                actionLog: `Đổi tên ${fileName} ngoài ổ D: (chưa đưa vào ${dir1})`,
                                correct: false
                            },
                            {
                                key: 'D',
                                text: 'Delete',
                                effect: 'delete_file',
                                actionLog: `Xóa ${fileName} (không sao chép vào ${dir1})`,
                                correct: false
                            }
                        ]
                    }
                ]
            },
            c14: {
                title: 'Câu 14: Thực hành PowerPoint (2,0 điểm)',
                totalPoints: 2.0,
                workSlideIndex: 0,
                resultPreviewFile: 'thi-hk1-k4-ket-qua.png',
                promptTitle: 'ĐỀ BÀI CÂU 14 (KHÔNG SỬA KHUNG NÀY)',
                promptLines: [
                    `1. Tiêu đề "${slideTitle}" (bên phải): In đậm và đổi màu chữ nổi bật (Mẹo: nháy chuột vào chữ → bấm Ctrl + A để chọn hết → thả tay khỏi bàn phím → thẻ Home → bấm chữ B để in đậm và chữ A có gạch màu để đổi màu).`,
                    '2. Nội dung 3 dòng (bên phải): Tạo danh sách dấu đầu dòng — Bullets (Mẹo: nháy chuột vào chữ → bấm Ctrl + A để chọn hết → thẻ Home → bấm nút chấm tròn Bullets).',
                    '3. Lưu bài (Ctrl + S) rồi giơ tay gọi Thầy tới thu bài!'
                ],
                workSlide: {
                    title: slideTitle,
                    titleStyle: {
                        fontSizePt: 30,
                        bold: false,
                        color: '000000',
                        fontName: 'Arial',
                        align: 'ctr'
                    },
                    lines: lines,
                    bodyStyle: {
                        fontSizePt: 22,
                        bold: false,
                        color: '000000',
                        fontName: 'Arial',
                        align: 'l',
                        bullet: false
                    },
                    bgHex: 'FFFFFF',
                    hasImage: false
                },
                // 3 quy tắc chấm chi tiết trên Trang 1 (0,5 + 0,5 + 1,0 = 2,0 điểm) — nới nhẹ: biết format là có điểm
                rules: [
                    {
                        id: `k4_${code}_title_bold`,
                        name: 'Tiêu đề In đậm (B)',
                        points: 0.5,
                        type: 'slide_para_format',
                        slideIndex: 0,
                        fallbackToLastSlide: false,
                        target: 'title',
                        requireBold: true,
                        allowPartialFormat: true
                    },
                    {
                        id: `k4_${code}_title_color`,
                        name: 'Tiêu đề đổi màu nổi bật',
                        points: 0.5,
                        type: 'slide_para_format',
                        slideIndex: 0,
                        fallbackToLastSlide: false,
                        target: 'title',
                        requireNonBlackColor: true
                    },
                    {
                        id: `k4_${code}_body_bullets`,
                        name: 'Nội dung có Gạch đầu dòng (Bullets)',
                        points: 1.0,
                        type: 'slide_para_format',
                        slideIndex: 0,
                        fallbackToLastSlide: false,
                        target: 'body',
                        requireBullet: true,
                        minMatchedParas: 2,
                        partialMinMatchedParas: 1
                    }
                ]
            }
        };
    }

    function makeGrade5Variant({ code, rootPrefix, branchMain, branchSibling, branchChild, docTitle, titleMatch, colorCode, colorLabel, paragraphs, sourceNote, imageTheme }) {
        const q1Id = `k5_${code}_q1`;
        const q2Id = `k5_${code}_q2`;

        function buildStaticTree(_answersByQId, ctx) {
            const hoTen = formatStudentFolderToken(ctx && ctx.studentShortName, ctx && ctx.studentName);
            const rootName = `${rootPrefix}_${hoTen}`;
            return {
                lines: [
                    { text: '💾 Ổ đĩa D:', highlight: false, muted: false },
                    { text: ` └─ 📁 ${rootName}`, highlight: false, muted: false },
                    { text: `    ├─ 📁 ${branchSibling}`, highlight: false, muted: false },
                    { text: `    └─ 📁 ${branchMain}`, highlight: false, muted: false },
                    { text: `       └─ 📁 ${branchChild}`, highlight: false, muted: false }
                ]
            };
        }

        return {
            code,
            c13: {
                title: 'Câu 13: Cây thư mục (2,0 điểm)',
                pointsPerQuestion: 1.0,
                contextTitle: 'Sơ đồ cây thư mục ổ D: (nhánh thụt vào là nằm bên trong thư mục ngay phía trên):',
                rootPrefix,
                renderLiveTree: buildStaticTree,
                visualDiagram: [
                    '💾 Ổ đĩa D:',
                    ` └─ 📁 ${rootPrefix}_HoTen`,
                    `    ├─ 📁 ${branchSibling}`,
                    `    └─ 📁 ${branchMain}`,
                    `       └─ 📁 ${branchChild}`
                ].join('\n'),
                questions: [
                    {
                        id: q1Id,
                        text: `Mở thư mục nào ra thì em thấy ngay thư mục "${branchChild}" ở bên trong?`,
                        options: [
                            {
                                key: 'A',
                                text: branchMain,
                                actionLog: `Chọn thư mục mẹ của ${branchChild}: ${branchMain}`,
                                correct: true
                            },
                            {
                                key: 'B',
                                text: '{{ROOT}}',
                                actionLog: `Chọn nhầm thư mục mẹ của ${branchChild}: {{ROOT}}`,
                                correct: false
                            },
                            {
                                key: 'C',
                                text: branchSibling,
                                actionLog: `Chọn nhầm thư mục mẹ của ${branchChild}: ${branchSibling}`,
                                correct: false
                            },
                            {
                                key: 'D',
                                text: 'Ổ đĩa D:',
                                actionLog: `Chọn nhầm thư mục mẹ của ${branchChild}: Ổ đĩa D:`,
                                correct: false
                            }
                        ]
                    },
                    {
                        id: q2Id,
                        text: 'Khi mở thư mục "{{ROOT}}", em nhìn thấy ngay những thư mục con nào ở bên trong?',
                        options: [
                            {
                                key: 'A',
                                text: `${branchMain} và ${branchSibling}`,
                                actionLog: `Chọn đúng thư mục con trực tiếp của {{ROOT}}: ${branchMain} và ${branchSibling}`,
                                correct: true
                            },
                            {
                                key: 'B',
                                text: `${branchMain} và ${branchChild}`,
                                actionLog: `Chọn nhầm ${branchChild} (là thư mục cháu, nằm trong ${branchMain})`,
                                correct: false
                            },
                            {
                                key: 'C',
                                text: `${branchSibling} và ${branchChild}`,
                                actionLog: `Chọn nhầm ${branchSibling} và ${branchChild}`,
                                correct: false
                            },
                            {
                                key: 'D',
                                text: `Chỉ có ${branchChild}`,
                                actionLog: `Chọn nhầm chỉ có ${branchChild}`,
                                correct: false
                            }
                        ]
                    }
                ]
            },
            c14: {
                title: 'Câu 14: Thực hành soạn thảo văn bản Word (2,0 điểm)',
                totalPoints: 2.0,
                imageTheme: imageTheme || 'icecream',
                resultPreviewFile: 'thi-hk1-k5-ket-qua.png',
                promptHeading: 'CÂU 14 — THỰC HÀNH WORD (2,0 ĐIỂM) — KHÔNG XÓA KHUNG NÀY',
                promptLines: [
                    `1. Tiêu đề "${docTitle}": In đậm và đổi sang ${String(colorLabel || 'màu xanh dương').toLowerCase()} (Mẹo: nháy 1 cái ở lề trắng bên trái dòng tiêu đề hoặc nháy 3 lần vào chữ để chọn cả dòng → thả tay khỏi bàn phím → thẻ Home → bấm chữ B để in đậm và chữ A có gạch màu để chọn ${String(colorLabel || 'màu xanh dương').toLowerCase()}).`,
                    '2. Hình ảnh que kem: Cho chữ chạy quanh hình que kem — kiểu Square (Mẹo: nháy chuột vào hình que kem → mở thẻ Format / Picture Format trên cùng → bấm Wrap Text → chọn Square).',
                    '3. Lưu bài (Ctrl + S) rồi giơ tay gọi Thầy tới thu bài!'
                ],
                starterDocx: {
                    title: docTitle,
                    paragraphs: paragraphs,
                    sourceNote: sourceNote || 'Nguồn: SGK Tin học 5, trang 30'
                },
                // 3 quy tắc chấm chi tiết (0,5 + 0,5 + 1,0 = 2,0 điểm) — nới nhẹ: biết format là có điểm
                rules: [
                    {
                        id: `k5_${code}_title_bold`,
                        name: 'Tiêu đề In đậm (B)',
                        points: 0.5,
                        type: 'paragraph_format',
                        match: titleMatch,
                        bold: true
                    },
                    {
                        id: `k5_${code}_title_color`,
                        name: `Tiêu đề đổi ${colorLabel}`,
                        points: 0.5,
                        type: 'paragraph_format',
                        match: titleMatch,
                        color: colorCode,
                        acceptAnyNonBlackColor: true
                    },
                    {
                        id: `k5_${code}_img_square`,
                        name: 'Bố trí hình ảnh kiểu Square',
                        points: 1.0,
                        type: 'image_wrap',
                        expectedWrap: 'square',
                        lenientWrap: true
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

        // Mốc nhắc dịu nhẹ (giây) ở bước Câu 14 (0 = tắt; mặc định 180 = 3 phút, KHÔNG hiện đồng hồ đếm ngược)
        softNudgeSeconds: 180,

        weekFilters: [
            { id: 'all', label: 'Tất cả' },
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
                                rootPrefix: 'L4',
                                dir1: 'HocTap',
                                dir2: 'GiaiTri',
                                fileName: 'GioiThieu.txt',
                                slideTitle: 'BẢO VỆ MÔI TRƯỜNG',
                                lines: [
                                    'Bỏ rác đúng nơi quy định ở trường và ở nhà',
                                    'Tắt điện, khóa vòi nước khi không sử dụng',
                                    'Trồng và chăm sóc thêm nhiều cây xanh quanh em'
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
                                rootPrefix: 'L5',
                                branchMain: 'HocTap',
                                branchSibling: 'GiaiTri',
                                branchChild: 'TinHoc',
                                docTitle: 'MÓN KEM EM YÊU THÍCH',
                                titleMatch: 'MON KEM EM YEU THICH',
                                colorCode: 'BLUE',
                                colorLabel: 'Màu xanh dương',
                                imageTheme: 'icecream',
                                sourceNote: 'Nguồn: SGK Tin học 5, trang 30',
                                paragraphs: [
                                    'Vào những ngày hè nắng nóng, em rất thích thưởng thức một que kem mát lạnh.',
                                    'Món kem có vị ngọt dịu, thơm mùi trái cây tươi nên ăn vào cảm thấy rất sảng khoái.'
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
                                        '4. Nội dung 3 dòng: Chỉnh cỡ chữ từ 22 trở lên → Bấm Ctrl + S lưu bài rồi giơ tay gọi Thầy!'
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
                                    imageTheme: 'tree',
                                    promptHeading: 'ĐỀ BÀI HK2 — CÂU 14 THỰC HÀNH WORD (2,0 ĐIỂM) — KHÔNG CẦN XÓA KHUNG NÀY',
                                    promptLines: [
                                        '1. Tiêu đề "KỈ NIỆM LỚP 5": bấm In đậm (B) và Căn giữa (Center).',
                                        '2. Tiêu đề "KỈ NIỆM LỚP 5": chọn cỡ chữ từ 16 trở lên và đổi sang Màu đỏ.',
                                        '3. Đoạn văn "Năm năm học dưới mái trường...": chọn cỡ chữ từ 14 trở lên.',
                                        '4. Nháy vào hình ảnh → bấm Layout Options → chọn kiểu Square → Bấm Ctrl + S lưu bài rồi giơ tay gọi Thầy!'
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
     * Lấy đề cho học sinh theo STT (nếu chỉ có 1 đề thì mọi học sinh dùng chung 1 đề ngang bằng nhau;
     * vẫn cá nhân hóa tên thư mục gốc L4_<Tên> / L5_<Tên> và trộn thứ tự đáp án A/B/C/D ở Câu 13).
     */
    function getVariantForStudent(termKey, gradeNum, stt) {
        const term = getTerm(termKey);
        const gNum = Number(gradeNum) === 4 ? 4 : 5;
        const gObj = term.grades[gNum] || term.grades[5];
        const list = Array.isArray(gObj.variants) && gObj.variants.length > 0 ? gObj.variants : null;
        if (!list) {
            return Object.assign({}, gObj, {
                variantCode: 'A',
                variantLabel: 'Đề chung',
                variantCount: 1
            });
        }
        const safeStt = Math.max(1, Number(stt) || 1);
        const picked = list[(safeStt - 1) % list.length];
        const code = picked.code || String.fromCharCode(65 + ((safeStt - 1) % list.length));
        return Object.assign({}, gObj, {
            variantCode: code,
            variantLabel: list.length > 1 ? ('Đề ' + code) : 'Đề chung',
            variantCount: list.length,
            c13: picked.c13,
            c14: picked.c14
        });
    }

    /* ================= SINH / NẠP ẢNH MINH HỌA THEO CHỦ ĐỀ (ICECREAM / TREE) ================= */
    const _cachedSamplePngs = {};

    async function loadSamplePngBytes(theme = 'icecream') {
        const key = String(theme || 'icecream');
        if (_cachedSamplePngs[key]) return _cachedSamplePngs[key];

        // Ưu tiên nạp ảnh que-kem.png chuẩn SGK từ DocxGrader (đã kèm fallback Base64 offline)
        if (key === 'icecream' && window.DocxGrader && typeof window.DocxGrader.loadIceCreamBytes === 'function') {
            try {
                const iceBytes = await window.DocxGrader.loadIceCreamBytes();
                if (iceBytes && iceBytes.length > 100) {
                    _cachedSamplePngs[key] = iceBytes;
                    return iceBytes;
                }
            } catch (_) {}
        }

        try {
            const canvas = document.createElement('canvas');
            canvas.width = key === 'icecream' ? 180 : 280;
            canvas.height = key === 'icecream' ? 360 : 220;
            const ctx = canvas.getContext('2d');
            if (ctx) {
                if (key === 'icecream') {
                    // Fallback que kem dưa hấu vẽ Canvas nếu DocxGrader chưa sẵn sàng
                    ctx.fillStyle = '#fffbeb';
                    ctx.fillRect(0, 0, 180, 360);
                    ctx.fillStyle = '#d97706';
                    ctx.fillRect(78, 220, 24, 110);
                    ctx.fillStyle = '#ef4444';
                    ctx.beginPath();
                    ctx.roundRect ? ctx.roundRect(38, 36, 104, 150, [48, 48, 12, 12]) : ctx.fillRect(38, 36, 104, 150);
                    ctx.fill();
                    ctx.fillStyle = '#f8fafc';
                    ctx.fillRect(38, 182, 104, 16);
                    ctx.fillStyle = '#16a34a';
                    ctx.fillRect(38, 198, 104, 28);
                    ctx.fillStyle = '#1e293b';
                    [[66, 90], [112, 84], [90, 125], [68, 152], [114, 146]].forEach(([x, y]) => {
                        ctx.beginPath(); ctx.ellipse(x, y, 5, 8, 0.3, 0, Math.PI * 2); ctx.fill();
                    });
                } else {
                    // Cây xanh quanh em (dùng cho khung mẫu HK2)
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
                ctx.strokeRect(2, 2, canvas.width - 4, canvas.height - 4);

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

    function readImageDimensions(bytes) {
        if (!bytes || bytes.length < 24) return { ext: 'png', width: 0, height: 0 };
        // PNG magic: 89 50 4E 47 -> IHDR width (16..19), height (20..23)
        if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4E && bytes[3] === 0x47) {
            const w = ((bytes[16] << 24) | (bytes[17] << 16) | (bytes[18] << 8) | bytes[19]) >>> 0;
            const h = ((bytes[20] << 24) | (bytes[21] << 16) | (bytes[22] << 8) | bytes[23]) >>> 0;
            return { ext: 'png', width: w, height: h };
        }
        // JPEG magic: FF D8 -> scan SOF0/SOF2
        if (bytes[0] === 0xFF && bytes[1] === 0xD8) {
            let i = 2;
            while (i + 9 < bytes.length) {
                if (bytes[i] !== 0xFF) break;
                const marker = bytes[i + 1];
                const segLen = (bytes[i + 2] << 8) | bytes[i + 3];
                if (marker === 0xC0 || marker === 0xC2) {
                    const h = (bytes[i + 5] << 8) | bytes[i + 6];
                    const w = (bytes[i + 7] << 8) | bytes[i + 8];
                    return { ext: 'jpg', width: w, height: h };
                }
                if (segLen < 2) break;
                i += 2 + segLen;
            }
            return { ext: 'jpg', width: 0, height: 0 };
        }
        return { ext: '', width: 0, height: 0 };
    }

    const _cachedResultPreviews = {};

    async function loadResultPreviewImage(fileName) {
        const cleanName = String(fileName || '').trim();
        if (!cleanName) return null;
        if (_cachedResultPreviews[cleanName]) {
            return _cachedResultPreviews[cleanName];
        }
        if (typeof fetch !== 'function') return null;

        const candidates = [
            ['..', 'assets', 'images', 'minh-hoa', cleanName].join('/'),
            ['..', '..', 'assets', 'images', 'minh-hoa', cleanName].join('/')
        ];
        for (const url of candidates) {
            try {
                const res = await fetch(url, { cache: 'no-store' });
                if (!res || !res.ok) continue;
                const buf = await res.arrayBuffer();
                const bytes = new Uint8Array(buf);
                const meta = readImageDimensions(bytes);
                if (!meta.ext) continue;
                const result = { bytes, ext: meta.ext, width: meta.width, height: meta.height };
                _cachedResultPreviews[cleanName] = result;
                return result;
            } catch (_) {}
        }
        return null;
    }

    async function buildGrade5StarterDocxBlob(termKey, stt) {
        const Core = window.OoxmlCore;
        if (!Core || !Core.SimpleZipBuilder) {
            throw new Error('Thiếu OoxmlCore.SimpleZipBuilder để sinh tệp Word mẫu.');
        }
        const exam = getVariantForStudent(termKey, 5, stt);
        const c14 = exam.c14;
        const spec = c14.starterDocx;
        const imgTheme = c14.imageTheme || 'icecream';
        const imgBytes = await loadSamplePngBytes(imgTheme);
        const previewImg = await loadResultPreviewImage(c14.resultPreviewFile);
        // Tỉ lệ khung ảnh: que-kem.png dạng dọc (~1:2.1), các ảnh cảnh ngang (~1.27:1)
        const imgCx = imgTheme === 'icecream' ? 960000 : 1828800;
        const imgCy = imgTheme === 'icecream' ? 2011000 : 1436914;
        const zip = new Core.SimpleZipBuilder();

        zip.addFile('[Content_Types].xml',
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Default Extension="png" ContentType="image/png"/>
  <Default Extension="jpg" ContentType="image/jpeg"/>
  <Default Extension="jpeg" ContentType="image/jpeg"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`);

        zip.addFile('_rels/.rels',
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`);

        const previewMediaFile = previewImg ? `exam_preview.${previewImg.ext}` : '';
        const previewRelXml = previewImg
            ? `\n  <Relationship Id="rIdExamPreview" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/${previewMediaFile}"/>`
            : '';

        zip.addFile('word/_rels/document.xml.rels',
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rIdImg1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/image1.png"/>${previewRelXml}
</Relationships>`);

        zip.addFile('word/media/image1.png', imgBytes);
        if (previewImg) {
            zip.addFile(`word/media/${previewMediaFile}`, previewImg.bytes);
        }

        const buildPromptLineParas = (inTable) => (c14.promptLines || []).map(line => {
            const rawLine = String(line || '');
            const tipMatch = rawLine.match(/^(.*?)(\s*\(Mẹo:[^)]*\))(.*)$/i);
            const mainSz = inTable ? '21' : '22';
            const tipSz = inTable ? '17' : '18';
            let runsXml = '';
            if (tipMatch) {
                const before = tipMatch[1] || '';
                const tipPart = tipMatch[2] || '';
                const after = tipMatch[3] || '';
                if (before) {
                    runsXml += `      <w:r><w:rPr><w:sz w:val="${mainSz}"/><w:szCs w:val="${mainSz}"/><w:color w:val="1E293B"/></w:rPr><w:t xml:space="preserve">${xmlEsc(before)}</w:t></w:r>\n`;
                }
                if (tipPart) {
                    runsXml += `      <w:r><w:rPr><w:i/><w:sz w:val="${tipSz}"/><w:szCs w:val="${tipSz}"/><w:color w:val="64748B"/></w:rPr><w:t xml:space="preserve">${xmlEsc(tipPart)}</w:t></w:r>\n`;
                }
                if (after) {
                    runsXml += `      <w:r><w:rPr><w:sz w:val="${mainSz}"/><w:szCs w:val="${mainSz}"/><w:color w:val="1E293B"/></w:rPr><w:t xml:space="preserve">${xmlEsc(after)}</w:t></w:r>\n`;
                }
            } else {
                runsXml = `      <w:r><w:rPr><w:sz w:val="${mainSz}"/><w:szCs w:val="${mainSz}"/><w:color w:val="1E293B"/></w:rPr><w:t xml:space="preserve">${xmlEsc(rawLine)}</w:t></w:r>\n`;
            }
            const shdXml = inTable ? '' : '\n        <w:shd w:val="clear" w:color="auto" w:fill="FEF9C3"/>';
            return `    <w:p>
      <w:pPr>${shdXml}
        <w:spacing w:before="40" w:after="110"/>
      </w:pPr>
${runsXml}    </w:p>`;
        }).join('\n');

        let promptBlockXml = '';
        if (previewImg) {
            // Bố cục bảng 2 cột gọn gàng: Trái = 3 yêu cầu Câu 14, Phải = Ảnh minh họa kết quả mẫu
            const maxCx = 2160000; // ~2.36 inch (~3400 twips)
            const maxCy = 1850000; // ~2.02 inch
            const ratio = (previewImg.width > 0 && previewImg.height > 0) ? (previewImg.width / previewImg.height) : (4 / 3);
            let pCx = maxCx;
            let pCy = Math.round(pCx / ratio);
            if (pCy > maxCy) {
                pCy = maxCy;
                pCx = Math.round(pCy * ratio);
            }
            const promptLinesInCell = buildPromptLineParas(true);
            promptBlockXml =
`    <w:tbl>
      <w:tblPr>
        <w:tblW w:w="9546" w:type="dxa"/>
        <w:tblLayout w:type="fixed"/>
        <w:tblBorders>
          <w:top w:val="single" w:sz="8" w:space="0" w:color="F59E0B"/>
          <w:left w:val="single" w:sz="8" w:space="0" w:color="F59E0B"/>
          <w:bottom w:val="single" w:sz="8" w:space="0" w:color="F59E0B"/>
          <w:right w:val="single" w:sz="8" w:space="0" w:color="F59E0B"/>
          <w:insideH w:val="single" w:sz="4" w:space="0" w:color="FCD34D"/>
          <w:insideV w:val="single" w:sz="4" w:space="0" w:color="FDE68A"/>
        </w:tblBorders>
        <w:tblCellMar>
          <w:top w:w="80" w:type="dxa"/>
          <w:left w:w="120" w:type="dxa"/>
          <w:bottom w:w="80" w:type="dxa"/>
          <w:right w:w="120" w:type="dxa"/>
        </w:tblCellMar>
      </w:tblPr>
      <w:tblGrid>
        <w:gridCol w:w="5746"/>
        <w:gridCol w:w="3800"/>
      </w:tblGrid>
      <w:tr>
        <w:tc>
          <w:tcPr>
            <w:tcW w:w="9546" w:type="dxa"/>
            <w:gridSpan w:val="2"/>
            <w:shd w:val="clear" w:color="auto" w:fill="FDE68A"/>
          </w:tcPr>
          <w:p>
            <w:pPr><w:spacing w:before="20" w:after="20"/></w:pPr>
            <w:r>
              <w:rPr><w:b/><w:sz w:val="22"/><w:szCs w:val="22"/><w:color w:val="1E3A8A"/></w:rPr>
              <w:t>${xmlEsc(c14.promptHeading || 'ĐỀ BÀI CÂU 14 — THỰC HÀNH WORD')}</w:t>
            </w:r>
          </w:p>
        </w:tc>
      </w:tr>
      <w:tr>
        <w:tc>
          <w:tcPr>
            <w:tcW w:w="5746" w:type="dxa"/>
            <w:shd w:val="clear" w:color="auto" w:fill="FEF9C3"/>
            <w:vAlign w:val="center"/>
          </w:tcPr>
${promptLinesInCell}
        </w:tc>
        <w:tc>
          <w:tcPr>
            <w:tcW w:w="3800" w:type="dxa"/>
            <w:shd w:val="clear" w:color="auto" w:fill="FFFBEB"/>
            <w:vAlign w:val="center"/>
          </w:tcPr>
          <w:p>
            <w:pPr><w:jc w:val="center"/><w:spacing w:before="0" w:after="40"/></w:pPr>
            <w:r>
              <w:rPr><w:b/><w:sz w:val="17"/><w:szCs w:val="17"/><w:color w:val="92400E"/></w:rPr>
              <w:t>Kết quả mẫu (chỉ xem):</w:t>
            </w:r>
          </w:p>
          <w:p>
            <w:pPr><w:jc w:val="center"/><w:spacing w:before="0" w:after="0"/></w:pPr>
            <w:r>
              <w:drawing>
                <wp:inline distT="0" distB="0" distL="0" distR="0">
                  <wp:extent cx="${pCx}" cy="${pCy}"/>
                  <wp:docPr id="99" name="ExamPreviewImage"/>
                  <wp:cNvGraphicFramePr>
                    <a:graphicFrameLocks xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" noChangeAspect="1"/>
                  </wp:cNvGraphicFramePr>
                  <a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">
                    <a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">
                      <pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">
                        <pic:nvPicPr>
                          <pic:cNvPr id="99" name="${xmlEsc(previewMediaFile)}"/>
                          <pic:cNvPicPr/>
                        </pic:nvPicPr>
                        <pic:blipFill>
                          <a:blip r:embed="rIdExamPreview"/>
                          <a:stretch><a:fillRect/></a:stretch>
                        </pic:blipFill>
                        <pic:spPr>
                          <a:xfrm><a:off x="0" y="0"/><a:ext cx="${pCx}" cy="${pCy}"/></a:xfrm>
                          <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
                          <a:ln w="9525"><a:solidFill><a:srgbClr val="CBD5E1"/></a:solidFill></a:ln>
                        </pic:spPr>
                      </pic:pic>
                    </a:graphicData>
                  </a:graphic>
                </wp:inline>
              </w:drawing>
            </w:r>
          </w:p>
        </w:tc>
      </w:tr>
    </w:tbl>
    <w:p>
      <w:pPr>
        <w:jc w:val="center"/>
        <w:spacing w:before="100" w:after="120"/>
      </w:pPr>
      <w:r>
        <w:rPr><w:b/><w:sz w:val="20"/><w:szCs w:val="20"/><w:color w:val="0F766E"/></w:rPr>
        <w:t>========== BÀI LÀM CỦA HỌC SINH (Em làm ở phần bên dưới dòng này) ==========</w:t>
      </w:r>
    </w:p>`;
        } else {
            const promptLinesPlain = buildPromptLineParas(false);
            promptBlockXml =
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
${promptLinesPlain}
    <w:p>
      <w:pPr>
        <w:jc w:val="center"/>
        <w:spacing w:before="120" w:after="140"/>
      </w:pPr>
      <w:r>
        <w:rPr><w:b/><w:sz w:val="20"/><w:szCs w:val="20"/><w:color w:val="0F766E"/></w:rPr>
        <w:t>========== BÀI LÀM CỦA HỌC SINH (Em làm ở phần bên dưới dòng này) ==========</w:t>
      </w:r>
    </w:p>`;
        }

        const lockedPromptBlockXml =
`    <w:sdt>
      <w:sdtPr>
        <w:alias w:val="Khung đề bài Câu 14"/>
        <w:tag w:val="ExamPromptLocked"/>
        <w:id w:val="14001"/>
        <w:lock w:val="sdtContentLocked"/>
      </w:sdtPr>
      <w:sdtContent>
${promptBlockXml}
      </w:sdtContent>
    </w:sdt>`;

        const bodyParasXml = spec.paragraphs.map((text, idx) => {
            const imgDrawing = idx === 0 ? `
      <w:r>
        <w:drawing>
          <wp:inline distT="0" distB="0" distL="0" distR="0">
            <wp:extent cx="${imgCx}" cy="${imgCy}"/>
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
                    <a:xfrm><a:off x="0" y="0"/><a:ext cx="${imgCx}" cy="${imgCy}"/></a:xfrm>
                    <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
                  </pic:spPr>
                </pic:pic>
              </a:graphicData>
            </a:graphic>
          </wp:inline>
        </w:drawing>
      </w:r>` : '';

            return `    <w:p>
      <w:pPr><w:jc w:val="left"/><w:spacing w:after="80"/></w:pPr>${imgDrawing}
      <w:r>
        <w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/><w:sz w:val="26"/><w:szCs w:val="26"/><w:color w:val="000000"/></w:rPr>
        <w:t xml:space="preserve">${xmlEsc(text)}</w:t>
      </w:r>
    </w:p>`;
        }).join('\n');

        const sourceNoteXml = spec.sourceNote ? `
    <w:p>
      <w:pPr><w:jc w:val="right"/><w:spacing w:before="80" w:after="40"/></w:pPr>
      <w:r>
        <w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/><w:i/><w:sz w:val="22"/><w:szCs w:val="22"/><w:color w:val="475569"/></w:rPr>
        <w:t>${xmlEsc(spec.sourceNote)}</w:t>
      </w:r>
    </w:p>` : '';

        zip.addFile('word/document.xml',
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"
            xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
            xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"
            xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
            xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">
  <w:body>
${lockedPromptBlockXml}
    <w:p>
      <w:pPr><w:jc w:val="left"/><w:spacing w:before="60" w:after="100"/></w:pPr>
      <w:r>
        <w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/><w:sz w:val="32"/><w:szCs w:val="32"/><w:color w:val="000000"/></w:rPr>
        <w:t>${xmlEsc(spec.title)}</w:t>
      </w:r>
    </w:p>
${bodyParasXml}${sourceNoteXml}
    <w:sectPr>
      <w:pgSz w:w="11906" w:h="16838"/>
      <w:pgMar w:top="${previewImg ? 720 : 1080}" w:right="1180" w:bottom="${previewImg ? 720 : 1080}" w:left="1180"/>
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

        if (Number(c14.workSlideIndex) === 0) {
            // 1 trang duy nhất: Nửa trái là khung Đề bài màu vàng (+ ảnh kết quả mẫu bên dưới nếu có), nửa phải là vùng làm bài
            const previewImg = await loadResultPreviewImage(c14.resultPreviewFile);
            const singleSlide = Object.assign({}, c14.workSlide, {
                sidePrompt: {
                    title: c14.promptTitle || 'ĐỀ BÀI CÂU 14 (KHÔNG SỬA KHUNG NÀY)',
                    lines: c14.promptLines || [],
                    previewImageBytes: previewImg ? previewImg.bytes : null,
                    previewExt: previewImg ? previewImg.ext : 'png',
                    previewWidthPx: previewImg ? previewImg.width : 0,
                    previewHeightPx: previewImg ? previewImg.height : 0
                }
            });
            return await window.PptxGrader.createPptxBlob([singleSlide], {});
        }

        const promptSlide = {
            title: c14.promptTitle || 'ĐỀ BÀI CÂU 14',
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
        };
        return await window.PptxGrader.createPptxBlob([promptSlide, c14.workSlide], {});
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
    EXAM_CONFIG.formatStudentFolderToken = formatStudentFolderToken;
    EXAM_CONFIG.applyToken = applyToken;

    window.EXAM_CONFIG = EXAM_CONFIG;
})(typeof window !== 'undefined' ? window : globalThis);
