/**
 * =========================================================================
 * QUESTS.JS - NGÂN HÀNG DỮ LIỆU TIẾT 15 KHỐI 5 (SINGLE SOURCE OF TRUTH)
 * =========================================================================
 * Bài 8A: Làm quen với phần mềm đồ họa (Tiết 1)
 * Dùng chung projectKey 'K5_PAINT_1516' để Tiết 16 tự động mở lại bản nháp!
 * =========================================================================
 */
window.QUESTS_DATA = {
    projectKey: 'K5_PAINT_1516',
    lessonKey: 'K5_T15',
    points: {
        quickQuiz: 50,
        draftLab: 100,
        tvPractice: 100
    },

    warmup: {
        storyPrompt: '🎂 Tình huống: Bạn Minh vừa thiết kế tấm thiệp chúc mừng sinh nhật (Hình 41) ngay trên máy tính bằng phần mềm đồ họa Paint.',
        sgkQuestion: {
            badge: '📖 Hình 41 - Trang 39 (SGK)',
            question: 'Câu hỏi Hình 41: Tấm thiệp sinh nhật này gồm những thông tin dạng nào?',
            options: [
                'A. Dạng chữ và dạng hình ảnh',
                'B. Dạng chữ và dạng âm thanh',
                'C. Dạng hình ảnh và dạng âm thanh',
                'D. Dạng chữ, dạng hình ảnh và dạng âm thanh'
            ],
            correctIdx: 0,
            explain: 'Chính xác! Tấm thiệp có chữ chúc mừng (dạng chữ) kết hợp bánh kem, nến, bóng bay, ngôi sao (dạng hình ảnh) — được tạo dễ dàng bằng phần mềm đồ họa!'
        }
    },

    paintZones: [
        { id: 'tools', icon: '🧰', name: '1. Hộp công cụ', color: '#2563eb', bg: '#eff6ff', desc: 'Chứa các công cụ chọn, vẽ hình mẫu, bút/cọ vẽ, viết chữ, tô màu, tẩy…' },
        { id: 'colors', icon: '🎨', name: '2. Hộp màu', color: '#db2777', bg: '#fdf2f8', desc: 'Chứa bảng màu sẵn và nút Edit Colors để pha thêm nhiều sắc màu rực rỡ.' },
        { id: 'canvas', icon: '🖼️', name: '3. Trang vẽ', color: '#0f766e', bg: '#f0fdfa', desc: 'Tờ giấy trắng lớn ở giữa để em thỏa sức phác thảo và tô màu bức tranh.' }
    ],

    paintTools: [
        { id: 'select', icon: '⬚', title: 'Công cụ Chọn (Select)', color: '#7c3aed', bg: '#f5f3ff', desc: 'Khoanh chọn một vùng hình vẽ để di chuyển, sao chép hoặc xóa gọn.' },
        { id: 'draw', icon: '✏️', title: 'Công cụ Vẽ hình & Cọ', color: '#2563eb', bg: '#eff6ff', desc: 'Gồm hình mẫu (Hình tròn, Chữ nhật, Đường thẳng, Ngôi sao…) và Bút chì / Cọ vẽ.' },
        { id: 'text', icon: '🅰️', title: 'Công cụ Viết chữ (Text)', color: '#d97706', bg: '#fffbeb', desc: 'Gõ tên tranh, lời chúc mừng hoặc chữ ký họa sĩ trực tiếp lên tranh.' },
        { id: 'fill', icon: '🪣', title: 'Công cụ Tô màu (Fill)', color: '#059669', bg: '#ecfdf5', desc: 'Đổ màu nhanh vào bên trong một vùng hình vẽ khép kín.' }
    ],

    // 6 câu hỏi thi đua nhanh (bám sát SGK Luyện tập + thao tác Paint, đủ cho 2–6 tổ công bằng)
    quickQuizzes: [
        {
            id: 'q1',
            no: 1,
            icon: '🎨',
            sgkTag: '📖 Luyện tập 1 (SGK)',
            question: 'Phần mềm đồ họa cho phép em làm gì?',
            options: [
                'A. Xem ảnh và xem video',
                'B. Soạn thảo văn bản và tạo bài trình chiếu',
                'C. Vẽ hình, tô màu và chỉnh sửa hình',
                'D. Chỉ dùng để chơi trò chơi'
            ],
            correctIdx: 2,
            points: 50,
            explain: 'Phần mềm đồ họa cung cấp công cụ vẽ hình, tô màu và chỉnh sửa hình ảnh để tạo sản phẩm đồ họa.'
        },
        {
            id: 'q2',
            no: 2,
            icon: '💻',
            sgkTag: '📖 Luyện tập 2 (SGK)',
            question: 'Nhóm nào sau đây gồm các phần mềm đồ họa giúp vẽ tranh, thiết kế hình?',
            options: [
                'A. Microsoft Paint, Paint 3D, Canva, Tux Paint',
                'B. Microsoft Word, Notepad, Calculator',
                'C. Google Chrome, Microsoft Edge, Cốc Cốc',
                'D. Windows Media Player, Zalo, Unikey'
            ],
            correctIdx: 0,
            points: 50,
            explain: 'Paint, Paint 3D, Canva, Tux Paint, Tinkercad đều là những phần mềm đồ họa thân thiện với học sinh tiểu học!'
        },
        {
            id: 'q3',
            no: 3,
            icon: '🪣',
            sgkTag: '🧰 Công cụ Paint',
            question: 'Muốn đổ màu nhanh kín bên trong một hình tròn hoặc mái nhà trong Paint, em chọn công cụ nào?',
            options: [
                'A. Cục gôm (Eraser)',
                'B. Kính lúp (Magnifier)',
                'C. Thùng sơn (Fill with color)',
                'D. Biểu tượng chữ A (Text)'
            ],
            correctIdx: 2,
            points: 50,
            explain: 'Thùng sơn (Fill with color) đổ màu đầy vào vùng kín. Nhớ vẽ đường viền thật kín để màu không bị tràn ra ngoài nha!'
        },
        {
            id: 'q4',
            no: 4,
            icon: '📂',
            sgkTag: '⌨️ Mở tệp chuẩn',
            question: 'Sau khi tải khung tranh trắng (.png) vào Downloads, cách nào mở đúng vào Microsoft Paint không bị nhầm sang Photos?',
            options: [
                'A. Nháy đúp liên tục vào ảnh trong Downloads',
                'B. Mở Paint trước → bấm Ctrl + O → chọn tệp trong Downloads',
                'C. Mở Microsoft Word rồi gõ tên bức tranh',
                'D. Tắt máy tính khởi động lại'
            ],
            correctIdx: 1,
            points: 50,
            explain: 'Mở Paint trước rồi bấm Ctrl + O chọn tệp ở Downloads luôn mở chuẩn 100% trên cả Windows 10 và Windows 11!'
        },
        {
            id: 'q5',
            no: 5,
            icon: '🅰️',
            sgkTag: '🧰 Công cụ Paint',
            question: 'Để viết lời chúc hoặc ký tên nhóm lên góc bức tranh trong Paint, em chọn biểu tượng nào?',
            options: [
                'A. Biểu tượng chữ A (Text)',
                'B. Đường thẳng (Line)',
                'C. Thùng sơn (Fill)',
                'D. Bút hút màu (Color picker)'
            ],
            correctIdx: 0,
            points: 50,
            explain: 'Công cụ chữ A (Text) tạo khung gõ chữ ngay trên trang vẽ và cho phép đổi phông chữ, cỡ chữ, màu sắc.'
        },
        {
            id: 'q6',
            no: 6,
            icon: '💾',
            sgkTag: '⌨️ Lưu bản nháp',
            question: 'Trước khi kéo thả tệp tranh nộp bản nháp lên Mây để tuần sau vẽ tiếp, em PHẢI làm thao tác gì trong Paint?',
            options: [
                'A. Bấm dấu X đóng Paint ngay không cần lưu',
                'B. Bấm phím Delete xóa trang vẽ',
                'C. Bấm tổ hợp phím Ctrl + S để lưu lại nét vẽ mới nhất',
                'D. Tải lại khung tranh trắng mới'
            ],
            correctIdx: 2,
            points: 50,
            explain: 'Luôn nhớ bấm Ctrl + S trong Paint trước khi nộp tệp, nếu không tệp ở Downloads sẽ vẫn là tờ giấy trắng cũ!'
        }
    ],

    themeIdeas: [
        {
            id: 'party',
            icon: '🎉',
            title: 'Thiệp chúc mừng / Lễ hội',
            hint: 'Bánh kem, chùm bóng bay nhiều màu, ngôi sao, dòng chữ chúc mừng.'
        },
        {
            id: 'scene',
            icon: '🏡',
            title: 'Ngôi nhà, thiên nhiên & Đường phố',
            hint: 'Ngôi nhà, cây xanh, mặt trời, mây, con đường, cột đèn giao thông.'
        },
        {
            id: 'free',
            icon: '✨',
            title: 'Sáng tạo tự do theo ý thích',
            hint: 'Nhân vật hoạt hình, vũ trụ, đại dương, thú cưng hoặc thế giới ước mơ!'
        }
    ],

    // 4 nhiệm vụ dùng riêng khi dạy Mode 1 Laptop + 1 TV (không mở phòng máy)
    tvMissions: [
        { id: 'tv1', icon: '🎈', title: 'Nhiệm vụ 1: Phác thảo Bóng bay & Ngôi sao', desc: 'Dùng công cụ Oval, Star, Line và Thùng sơn (Fill) vẽ tối thiểu 2 trái bóng bay có màu sắc rực rỡ.' },
        { id: 'tv2', icon: '🏡', title: 'Nhiệm vụ 2: Phác thảo Ngôi nhà mơ ước', desc: 'Dùng hình Chữ nhật, Tam giác và Thùng sơn vẽ ngôi nhà có mái ngói, cửa ra vào và ông mặt trời.' },
        { id: 'tv3', icon: '🚦', title: 'Nhiệm vụ 3: Phác thảo Góc đường phố xanh', desc: 'Dùng hình khối cơ bản vẽ cột đèn giao thông 3 màu (đỏ – vàng – xanh) cùng cây xanh bên đường.' },
        { id: 'tv4', icon: '🎂', title: 'Nhiệm vụ 4: Phác thảo Tấm thiệp sinh nhật', desc: 'Vẽ chiếc bánh kem nhiều tầng bằng hình Chữ nhật, tô màu và dùng chữ A (Text) viết lời chúc ngắn.' }
    ],

    summaryCards: [
        {
            badge: 'GHI NHỚ 1',
            title: '🎨 Công dụng phần mềm đồ họa',
            desc: 'Phần mềm đồ họa (như <b>Microsoft Paint</b>) giúp em <b>vẽ hình, tô màu, viết chữ và chỉnh sửa hình ảnh</b> để tạo ra các sản phẩm số sinh động.',
            color: '#0f766e',
            bg: '#ccfbf1'
        },
        {
            badge: 'GHI NHỚ 2',
            title: '🧰 4 Nhóm công cụ cốt lõi',
            desc: 'Ghi nhớ 3 vùng <i>Hộp công cụ – Hộp màu – Trang vẽ</i> cùng 4 nhóm lệnh: <b>⬚ Chọn</b>, <b>✏️ Vẽ hình</b>, <b>🅰️ Viết chữ</b> và <b>🪣 Tô màu</b>.',
            color: '#2563eb',
            bg: '#dbeafe'
        },
        {
            badge: 'GHI NHỚ 3',
            title: '☁️ Quy trình lưu & vẽ tiếp tuần sau',
            desc: 'Mở Paint → <b>Ctrl + O</b> mở tệp ở <i>Downloads</i> → vẽ bản nháp → <b>Ctrl + S</b> lưu lại → nộp lên Mây để <b>Tiết 16 mở vẽ tiếp & bình chọn cả lớp</b>!',
            color: '#d97706',
            bg: '#fef3c7'
        }
    ]
};
