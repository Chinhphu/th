/**
 * =========================================================================
 * QUESTS.JS - NGÂN HÀNG DỮ LIỆU TIẾT 16 KHỐI 5 (SINGLE SOURCE OF TRUTH)
 * =========================================================================
 * Bài 8A: Làm quen với phần mềm đồ họa (Tiết 2)
 * Dùng chung projectKey 'K5_PAINT_1516' để tải trực tiếp tranh dang dở từ Tiết 15!
 * =========================================================================
 */
window.QUESTS_DATA = {
    projectKey: 'K5_PAINT_1516',
    lessonKey: 'K5_T16',
    points: {
        submitFinal: 100,
        castVote: 50,
        fanTop1: 150,
        fanTop2: 100,
        fanTop3: 60,
        teacherPick: 100,
        reviewQuiz: 50,
        tvPractice: 100
    },

    // 3 kỹ thuật nâng cấp tranh bám sát Hình 45–54 SGK Bài 8A (Tiết 2)
    upgradeTips: [
        {
            id: 'tip1',
            icon: '🎈',
            badge: '📖 Hình 45–47 (SGK)',
            title: 'Vẽ hình khối & Tô màu kín',
            color: '#2563eb',
            bg: '#eff6ff',
            steps: [
                'Chọn hình mẫu (Oval, Rectangle, Star…) vẽ khung hình thật kín.',
                'Dùng công cụ Line (Đường thẳng) hoặc Curve vẽ dây bóng bay, tia nắng, hàng rào.',
                'Chọn Thùng sơn (Fill with color) → chọn màu → nhấp vào trong hình để tô nhanh.'
            ],
            shortLine: 'Oval / Shapes + Line + Thùng sơn (Fill) để vẽ & tô màu gọn sắc nét.'
        },
        {
            id: 'tip2',
            icon: '✂️',
            badge: '📖 Hình 48–53 (SGK)',
            title: 'Nhân bản, Đổi cỡ & Lật hình',
            color: '#7c3aed',
            bg: '#f5f3ff',
            steps: [
                'Chọn công cụ Select → khoanh vùng hình vừa vẽ → bấm Copy rồi Paste.',
                'Kéo nút vuông ở góc khung nét đứt để thu nhỏ / phóng to (Resize).',
                'Vào Rotate → chọn Flip horizontal (Lật ngang) rồi dùng Fill đổi sang màu mới!'
            ],
            shortLine: 'Select → Copy/Paste → kéo góc Resize → Rotate (Flip horizontal) → đổi màu Fill.'
        },
        {
            id: 'tip3',
            icon: '🚦',
            badge: '📖 Hình 54 & Sáng tạo',
            title: 'Thêm chi tiết, Nền & Chữ ký',
            color: '#059669',
            bg: '#ecfdf5',
            steps: [
                'Bổ sung chi tiết làm tranh sống động (chùm bóng bay, cột đèn giao thông, mây, cây cối…).',
                'Tô thêm màu nền bầu trời / mặt đất cho hài hòa, không để nền trống trải.',
                'Dùng công cụ chữ A (Text) viết tiêu đề đẹp hoặc ký tên họa sĩ ở góc tranh!'
            ],
            shortLine: 'Bổ sung chi tiết (chùm bóng bay / cột đèn giao thông), tô nền hài hòa và thêm chữ A.'
        }
    ],

    // 6 câu hỏi ôn tập nhanh (bám sát Luyện tập SGK tr.42 + kỹ thuật Bài 8A Tiết 2, đủ cho 2–6 tổ)
    reviewQuizzes: [
        {
            id: 'r1',
            no: 1,
            icon: '✂️',
            sgkTag: '📖 Thực hành Hình 48–49',
            question: 'Để tạo nhanh nhiều trái bóng bay giống nhau từ 1 trái đã vẽ trong Paint, em thực hiện chuỗi thao tác nào?',
            options: [
                'A. Xóa trái bóng cũ rồi vẽ lại từ đầu từng trái',
                'B. Dùng Select khoanh chọn → Copy → Paste',
                'C. Bấm phím Delete rồi bấm Ctrl + S',
                'D. Chỉ cần chọn công cụ Thùng sơn (Fill)'
            ],
            correctIdx: 1,
            points: 50,
            explain: 'Dùng công cụ Select khoanh chọn hình mẫu rồi Copy → Paste giúp nhân bản siêu nhanh và đều đẹp!'
        },
        {
            id: 'r2',
            no: 2,
            icon: '🔄',
            sgkTag: '📖 Thực hành Hình 51',
            question: 'Trong Paint, lệnh Rotate → Flip horizontal dùng để làm gì với hình đang được chọn?',
            options: [
                'A. Xóa sạch toàn bộ trang vẽ',
                'B. Đổi màu nền của bức tranh',
                'C. Lật ngược hình theo chiều ngang (trái ↔ phải)',
                'D. Phóng to trang vẽ gấp đôi'
            ],
            correctIdx: 2,
            points: 50,
            explain: 'Flip horizontal lật đối xứng theo chiều ngang — rất tiện khi vẽ chùm bóng bay nghiêng 2 phía hoặc đôi cánh đối xứng!'
        },
        {
            id: 'r3',
            no: 3,
            icon: '📐',
            sgkTag: '📖 Thực hành Hình 50',
            question: 'Sau khi Paste ra trái bóng bay thứ hai, muốn làm trái bóng đó nhỏ hơn trái bóng thứ nhất, em làm như thế nào?',
            options: [
                'A. Kéo thả ô vuông nhỏ ở góc khung nét đứt (Resize)',
                'B. Dùng cục gôm xóa bớt xung quanh trái bóng',
                'C. Chọn công cụ chữ A (Text) gõ số nhỏ lại',
                'D. Bấm nút Save để hình tự nhỏ đi'
            ],
            correctIdx: 0,
            points: 50,
            explain: 'Khi khung chọn nét đứt đang hiện quanh hình, chỉ cần kéo ô vuông nhỏ ở góc để thu nhỏ hoặc phóng to mượt mà!'
        },
        {
            id: 'r4',
            no: 4,
            icon: '🪣',
            sgkTag: '📖 Luyện tập SGK tr.42',
            question: 'Khi dùng Thùng sơn (Fill) tô màu một hình tròn nhưng màu bị tràn ra kín cả nền trắng, nguyên nhân thường gặp nhất là gì?',
            options: [
                'A. Do màn hình máy tính bị bẩn',
                'B. Do đường viền của hình vẽ bị hở một khe nhỏ',
                'C. Do chưa đặt tên cho tệp tranh',
                'D. Do chọn nhầm phông chữ Times New Roman'
            ],
            correctIdx: 1,
            points: 50,
            explain: 'Màu thùng sơn sẽ chảy qua khe hở! Khi gặp lỗi này, bấm Ctrl + Z để hoàn tác, nối kín đường viền rồi tô lại nha.'
        },
        {
            id: 'r5',
            no: 5,
            icon: '🚦',
            sgkTag: '📖 Vận dụng Hình 54',
            question: 'Để vẽ nhanh Cột đèn giao thông (Hình 54) đẹp và cân đối trong Paint, em nên kết hợp bộ công cụ nào?',
            options: [
                'A. Chỉ dùng mỗi Cục gôm (Eraser)',
                'B. Hình chữ nhật (Rectangle) + Hình tròn (Oval) + Thùng sơn (Fill)',
                'C. Công cụ Kính lúp + Chọn màu',
                'D. Chỉ dùng công cụ Viết chữ A (Text)'
            ],
            correctIdx: 1,
            points: 50,
            explain: 'Hình chữ nhật dựng thân & cột đèn, 3 hình tròn (Oval) làm đèn Đỏ – Vàng – Xanh và Fill để tô màu nổi bật!'
        },
        {
            id: 'r6',
            no: 6,
            icon: '🗳️',
            sgkTag: '🌟 Văn hóa Triển lãm Số',
            question: 'Khi tham gia bình chọn tranh của cả lớp trên hệ thống ẩn danh, em nên chọn tranh dựa trên tiêu chí nào để công bằng nhất?',
            options: [
                'A. Đoán xem tranh nào của bạn thân rồi chọn',
                'B. Bấm đại cho thật nhanh không cần xem tranh',
                'C. Quan sát bố cục đẹp, màu sắc hài hòa, sáng tạo và vẽ chỉn chu',
                'D. Chỉ chọn những bức tranh nằm ngay đầu tiên'
            ],
            correctIdx: 2,
            points: 50,
            explain: 'Giám khảo văn minh luôn phóng to ngắm kỹ bố cục, màu sắc và ý tưởng sáng tạo của từng tác phẩm!'
        }
    ],

    // 4 thử thách cho Mode 1 Laptop + 1 TV (fallback khi không mở phòng máy)
    tvMissions: [
        { id: 'tv16_1', icon: '🎈', title: 'Thử thách 1: Chùm bóng bay nhiều màu (Hình 45–53)', desc: 'Vẽ 1 trái bóng (Oval + Line + Fill), sau đó dùng Select → Copy/Paste → Resize → Flip horizontal tạo thành chùm 3 trái 3 màu.' },
        { id: 'tv16_2', icon: '🚦', title: 'Thử thách 2: Cột đèn giao thông sáng tạo (Hình 54)', desc: 'Dùng Rectangle, Oval và Fill vẽ cột đèn giao thông 3 màu Đỏ – Vàng – Xanh và trang trí sáng tạo theo ý thích.' },
        { id: 'tv16_3', icon: '🎂', title: 'Thử thách 3: Nâng cấp thiệp chúc mừng', desc: 'Vẽ khung thiệp sinh nhật có bánh kem, bóng bay nhân bản bằng Copy/Paste và viết lời chúc bằng công cụ chữ A.' },
        { id: 'tv16_4', icon: '🏡', title: 'Thử thách 4: Hoàn thiện tranh tự do & Ký tên', desc: 'Vẽ cảnh thiên nhiên/ngôi nhà hài hòa có tô màu nền và ký tên tác giả ở góc tranh bằng công cụ chữ A.' }
    ],

    summaryCards: [
        {
            badge: 'GHI NHỚ 1',
            title: '✂️ Bộ 3 lệnh nhân bản thần tốc',
            desc: '<b>Select → Copy → Paste</b> kết hợp kéo góc <b>Resize</b> và <b>Rotate (Flip horizontal)</b> giúp vẽ nhanh nhiều chi tiết đẹp đều như chùm bóng bay, mây, cây cối.',
            color: '#7c3aed',
            bg: '#f5f3ff'
        },
        {
            badge: 'GHI NHỚ 2',
            title: '🎨 Hoàn thiện sản phẩm số đẹp mắt',
            desc: 'Kiểm tra viền kín trước khi tô màu bằng <b>Fill</b> (lỡ tràn bấm <b>Ctrl + Z</b>), kết hợp hình khối – màu nền hài hòa – chữ <b>A (Text)</b> để tác phẩm nổi bật.',
            color: '#0f766e',
            bg: '#ccfbf1'
        },
        {
            badge: 'GHI NHỚ 3',
            title: '🏆 Trân trọng & Bình chọn văn minh',
            desc: 'Tôn trọng bản quyền tác phẩm tự vẽ trên Paint, mở tệp bằng <b>Ctrl + O</b>, lưu <b>Ctrl + S</b> và bình chọn công tâm theo vẻ đẹp & sự sáng tạo của bạn.',
            color: '#d97706',
            bg: '#fef3c7'
        }
    ]
};
