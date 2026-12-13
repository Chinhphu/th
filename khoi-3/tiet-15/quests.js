/**
 * Ngân hàng dữ liệu Tiết 15 Khối 3: Bài 7 – Sắp xếp để dễ tìm (Gọn 1 tiết – 35 phút)
 * Chuẩn SGK Tin học 3 Kết nối tri thức (trang 34–37), PTNLS 1.3.CB1b & Tích hợp AI 3.D1.1.a.
 * Nguồn dữ liệu duy nhất (DRY) — không nhúng cứng mảng câu hỏi trong HTML.
 */
window.QUESTS_DATA = {
  lessonMeta: {
    grade: 3,
    tiet: '15',
    code: '315',
    key: 'K3_T15',
    title: 'Bài 7: Sắp xếp để dễ tìm',
    subtitle: 'Phân loại theo đặc điểm chung • Tích hợp AI (3.D1.1.a) & Năng lực số (1.3.CB1b)'
  },

  /* =========================================================================
   * SLIDE 1: KHỞI ĐỘNG (5 PHÚT) — 2 KHUNG HÌNH ĐỐI LẬP (LỘN XỘN VS XẾP GỌN)
   * ========================================================================= */
  warmup: {
    groups: [
      { id: 'school', label: 'Đồ dùng học tập', icon: '🎒', color: '#2563eb', bg: '#eff6ff', border: '#93c5fd' },
      { id: 'fruit', label: 'Trái cây', icon: '🍎', color: '#dc2626', bg: '#fef2f2', border: '#fca5a5' },
      { id: 'animal', label: 'Con vật', icon: '🐾', color: '#16a34a', bg: '#f0fdf4', border: '#86efac' },
      { id: 'number', label: 'Con số', icon: '🔢', color: '#d97706', bg: '#fffbeb', border: '#fcd34d' }
    ],
    items: [
      { id: 'w-but', label: 'Bút chì', icon: '✏️', group: 'school', messyPos: { x: 14, y: 18, rot: -16 } },
      { id: 'w-keo', label: 'Cây kéo', icon: '✂️', group: 'school', messyPos: { x: 64, y: 62, rot: 22 } },
      { id: 'w-thuoc', label: 'Thước kẻ', icon: '📏', group: 'school', messyPos: { x: 40, y: 80, rot: -12 } },
      { id: 'w-gom', label: 'Cục gôm', icon: '🩹', group: 'school', messyPos: { x: 84, y: 20, rot: 14 } },

      { id: 'w-duahau', label: 'Dưa hấu', icon: '🍉', group: 'fruit', messyPos: { x: 24, y: 56, rot: 15 } },
      { id: 'w-tao', label: 'Trái táo', icon: '🍎', group: 'fruit', messyPos: { x: 76, y: 40, rot: -18 } },
      { id: 'w-nho', label: 'Chùm nho', icon: '🍇', group: 'fruit', messyPos: { x: 48, y: 22, rot: 12 } },
      { id: 'w-chuoi', label: 'Trái chuối', icon: '🍌', group: 'fruit', messyPos: { x: 12, y: 82, rot: -20 } },

      { id: 'w-voi', label: 'Con voi', icon: '🐘', group: 'animal', messyPos: { x: 86, y: 78, rot: -10 } },
      { id: 'w-meo', label: 'Con mèo', icon: '🐱', group: 'animal', messyPos: { x: 34, y: 36, rot: 18 } },
      { id: 'w-camap', label: 'Cá mập', icon: '🦈', group: 'animal', messyPos: { x: 58, y: 14, rot: -14 } },
      { id: 'w-cho', label: 'Con chó', icon: '🐶', group: 'animal', messyPos: { x: 16, y: 38, rot: 10 } },

      { id: 'w-n7', label: 'Số 7', icon: '7', isNum: true, group: 'number', messyPos: { x: 52, y: 48, rot: -15 } },
      { id: 'w-n12', label: 'Số 12', icon: '12', isNum: true, group: 'number', messyPos: { x: 88, y: 54, rot: 16 } },
      { id: 'w-n15', label: 'Số 15', icon: '15', isNum: true, group: 'number', messyPos: { x: 68, y: 84, rot: -22 } },
      { id: 'w-n20', label: 'Số 20', icon: '20', isNum: true, group: 'number', messyPos: { x: 32, y: 14, rot: 14 } }
    ],
    challenges: [
      { id: 'c1', targetId: 'w-keo', prompt: 'Tìm nhanh: Cây kéo ✂️' },
      { id: 'c2', targetId: 'w-n15', prompt: 'Tìm nhanh: Số 15' },
      { id: 'c3', targetId: 'w-duahau', prompt: 'Tìm nhanh: Dưa hấu 🍉' }
    ]
  },

  /* =========================================================================
   * SLIDE 3A: KHÁM PHÁ — 8 CON VẬT SGK HÌNH 44, 45 (TRANG 36)
   * ========================================================================= */
  animals: {
    step1Buckets: [
      { id: 'water', title: 'Sống dưới nước', icon: '🌊', color: '#0284c7', bg: '#e0f2fe', border: '#38bdf8' },
      { id: 'land', title: 'Sống trên cạn', icon: '🌿', color: '#15803d', bg: '#dcfce7', border: '#4ade80' }
    ],
    step2Buckets: [
      { id: 'forest', title: 'Sống trong rừng', icon: '🌲', color: '#b45309', bg: '#fef3c7', border: '#f59e0b' },
      { id: 'home', title: 'Nuôi trong nhà', icon: '🏠', color: '#7c3aed', bg: '#f3e8ff', border: '#c084fc' }
    ],
    cards: [
      { id: 'a-camap', name: 'Cá mập', icon: '🦈', step1: 'water', step2: null, hint: 'Cá mập bơi dưới biển nên thuộc nhóm Sống dưới nước nha.' },
      { id: 'a-voi', name: 'Con voi', icon: '🐘', step1: 'land', step2: 'forest', isTarget: true, hint: 'Con voi đi trên mặt đất và sống trong rừng nha.' },
      { id: 'a-meo', name: 'Con mèo', icon: '🐱', step1: 'land', step2: 'home', hint: 'Con mèo sống trên cạn và được nuôi thân quen trong nhà nha.' },
      { id: 'a-tom', name: 'Con tôm', icon: '🦐', step1: 'water', step2: null, hint: 'Con tôm sống dưới nước nha.' },
      { id: 'a-sutu', name: 'Sư tử', icon: '🦁', step1: 'land', step2: 'forest', hint: 'Sư tử sống trên cạn và là loài sống trong rừng nha.' },
      { id: 'a-cho', name: 'Con chó', icon: '🐶', step1: 'land', step2: 'home', hint: 'Con chó sống trên cạn và được nuôi giữ nhà nha.' },
      { id: 'a-cahe', name: 'Cá hề', icon: '🐠', step1: 'water', step2: null, hint: 'Cá hề bơi ở rạn san hô dưới nước nha.' },
      { id: 'a-ngua', name: 'Con ngựa', icon: '🐎', step1: 'land', step2: 'forest', hint: 'Theo Hình 45 SGK, con ngựa nằm trong nhóm sống trong rừng (hoang dã) nha.' }
    ]
  },

  /* =========================================================================
   * SLIDE 3B: TÍCH HỢP AI (3.D1.1.a) — HUẤN LUYỆN AI NHẬN BIẾT KHẨU TRANG
   * ========================================================================= */
  aiTraining: {
    samples: [
      { id: 'ai-1', name: 'Bạn An', hasMask: true, hair: '#1e293b', shirt: '#3b82f6' },
      { id: 'ai-2', name: 'Bạn Bình', hasMask: true, hair: '#451a03', shirt: '#10b981' },
      { id: 'ai-3', name: 'Bạn Chi', hasMask: true, hair: '#312e81', shirt: '#ec4899' },
      { id: 'ai-4', name: 'Bạn Duy', hasMask: false, hair: '#1e293b', shirt: '#f59e0b' },
      { id: 'ai-5', name: 'Bạn Hà', hasMask: false, hair: '#7c2d12', shirt: '#8b5cf6' },
      { id: 'ai-6', name: 'Bạn Khoa', hasMask: false, hair: '#0f172a', shirt: '#0ea5e9' }
    ],
    testSample: {
      name: 'Bạn Minh (Ảnh mới)',
      hasMask: true,
      hair: '#1e293b',
      shirt: '#2563eb'
    }
  },

  /* =========================================================================
   * SLIDE 4 — NHIỆM VỤ 1 (BÀI 1 SGK TRANG 37): PHÂN LOẠI 10 RAU QUẢ VÀO 3 GIỎ
   * ========================================================================= */
  produceTask: {
    baskets: [
      { id: 'cu', title: 'GIỎ CỦ', icon: '🥕', color: '#c2410c', bg: '#fff7ed', border: '#fb923c', expectedCount: 3 },
      { id: 'qua', title: 'GIỎ QUẢ', icon: '🍉', color: '#be123c', bg: '#fff1f2', border: '#fb7185', expectedCount: 5 },
      { id: 'rau', title: 'GIỎ RAU', icon: '🥬', color: '#15803d', bg: '#f0fdf4', border: '#4ade80', expectedCount: 2 }
    ],
    items: [
      { id: 'p-carot', name: 'Cà rốt', art: 'carot', basket: 'cu', hint: 'Cà rốt mọc dưới đất, là loại Củ nha.' },
      { id: 'p-nhan', name: 'Nhãn', art: 'nhan', basket: 'qua', hint: 'Nhãn mọc thành chùm trên cây, là loại Quả nha.' },
      { id: 'p-mongtoi', name: 'Mồng tơi', art: 'mongtoi', basket: 'rau', hint: 'Mồng tơi dùng lá nấu canh, là loại Rau nha.' },
      { id: 'p-duahau', name: 'Dưa hấu', art: 'duahau', basket: 'qua', hint: 'Dưa hấu là loại Quả (trái cây) nha.' },
      { id: 'p-khoaitay', name: 'Khoai tây', art: 'khoaitay', basket: 'cu', hint: 'Khoai tây nằm dưới mặt đất, là loại Củ nha.' },
      { id: 'p-mit', name: 'Mít', art: 'mit', basket: 'qua', hint: 'Mít có múi ngọt, mọc trên thân cây, là loại Quả nha.' },
      { id: 'p-bapcai', name: 'Bắp cải', art: 'bapcai', basket: 'rau', hint: 'Bắp cải gồm nhiều lá cuộn tròn, là loại Rau nha.' },
      { id: 'p-nho', name: 'Nho', art: 'nho', basket: 'qua', hint: 'Nho mọc thành chùm, là loại Quả nha.' },
      { id: 'p-suhao', name: 'Su hào', art: 'suhao', basket: 'cu', hint: 'Su hào có phần thân phình tròn như củ, SGK xếp vào nhóm Củ nha.' },
      { id: 'p-catim', name: 'Cà tím', art: 'catim', basket: 'qua', hint: 'Cà tím là quả mọc trên cây cà, SGK xếp vào nhóm Quả nha.' }
    ]
  },

  /* =========================================================================
   * SLIDE 4 — NHIỆM VỤ 2 (BÀI 2 SGK TRANG 37): CHIA SỐ 1 ĐẾN 20 THÀNH 2 NHÓM
   * ========================================================================= */
  numberTask: {
    modes: {
      evenodd: {
        id: 'evenodd',
        label: 'Cách 1: Số chẵn – Số lẻ',
        groupA: { id: 'A', title: 'Nhóm Số chẵn', sub: 'Chia hết cho 2 (10 số)', color: '#2563eb', bg: '#eff6ff', border: '#60a5fa' },
        groupB: { id: 'B', title: 'Nhóm Số lẻ', sub: 'Không chia hết cho 2 (10 số)', color: '#d97706', bg: '#fffbeb', border: '#fbbf24' },
        findTarget: 14,
        findGroup: 'A',
        findAnswer: 'Số 14 là số chẵn → mở ngay nhóm Số chẵn là thấy liền!'
      },
      range10: {
        id: 'range10',
        label: 'Cách 2: Từ 1 đến 10 – Từ 11 đến 20',
        groupA: { id: 'A', title: 'Nhóm Từ 1 đến 10', sub: 'Các số nhỏ hơn hoặc bằng 10', color: '#059669', bg: '#ecfdf5', border: '#34d399' },
        groupB: { id: 'B', title: 'Nhóm Từ 11 đến 20', sub: 'Các số lớn hơn 10', color: '#7c3aed', bg: '#f5f3ff', border: '#a78bfa' },
        findTarget: 17,
        findGroup: 'B',
        findAnswer: 'Số 17 lớn hơn 10 → mở ngay nhóm Từ 11 đến 20 là tìm ra ngay!'
      }
    },
    /* Thứ tự trộn sẵn 20 số để học sinh thực sự quan sát và phân loại */
    scrambledNumbers: [7, 14, 3, 20, 11, 2, 19, 8, 15, 6, 1, 18, 9, 12, 5, 16, 13, 4, 17, 10]
  },

  /* =========================================================================
   * SLIDE 5: CHỐT KIẾN THỨC (ACTIVE RECALL) & CỦNG CỐ VẬN DỤNG (6 CÂU CHO 2–6 TỔ)
   * ========================================================================= */
  summaryCards: [
    {
      badge: 'Ý 1 • LỢI ÍCH',
      title: 'Tìm kiếm nhanh hơn',
      desc: 'Sắp xếp đồ vật, dữ liệu một cách hợp lí giúp chúng ta <strong>tìm kiếm nhanh hơn</strong> và dễ dàng hơn khi cần.',
      color: '#2563eb',
      bg: '#eff6ff'
    },
    {
      badge: 'Ý 2 • CÁCH LÀM',
      title: 'Phân loại theo đặc điểm chung',
      desc: '<strong>Sắp xếp</strong> là phân loại đồ vật, dữ liệu vào các nhóm có <strong>đặc điểm chung</strong>. Chia nhóm càng rõ, tìm càng nhanh.',
      color: '#16a34a',
      bg: '#f0fdf4'
    },
    {
      badge: 'Ý 3 • AI & MÁY TÍNH',
      title: 'Dữ liệu chuẩn & Thư mục gọn',
      desc: 'Dạy <strong>AI</strong> cần gom ảnh mẫu đúng nhóm để AI không học sai; trên máy tính cần xếp tệp vào đúng <strong>thư mục (Folder)</strong>.',
      color: '#d97706',
      bg: '#fffbeb'
    }
  ],

  consolidationQuiz: [
    {
      id: 'q1',
      tag: 'Vận dụng ở nhà',
      question: 'Ở nhà, em nên xếp sách vở trên giá sách như thế nào để khi cần lấy đi học sẽ tìm nhanh nhất?',
      options: [
        '1. Xếp lẫn lộn hết tất cả sách, vở và truyện tranh vào một chồng.',
        '2. Phân loại theo từng môn học (Toán, Tiếng Việt, Tin học...) hoặc tách riêng sách và vở.',
        '3. Bỏ hết vào một chiếc thùng lớn không cần phân loại.',
        '4. Để mỗi chỗ trong phòng một quyển.'
      ],
      correctIdx: 1,
      points: 100,
      explain: 'Chính xác! Xếp sách vở theo môn học hoặc tách riêng sách với vở giúp em tìm đúng quyển cần lấy chỉ trong vài giây.'
    },
    {
      id: 'q2',
      tag: 'PTNLS 1.3.CB1b • Máy tính',
      question: 'Trên máy tính, em nên sắp xếp các tệp bài học, hình ảnh và nhạc vào đâu để dễ tìm kiếm?',
      options: [
        '1. Để rải rác toàn bộ ra màn hình nền (Desktop).',
        '2. Xóa bớt tệp cũ đi cho đỡ nhiều.',
        '3. Phân loại và cất vào từng thư mục (Folder) riêng, đặt tên rõ ràng, dễ hiểu.',
        '4. Bỏ hết tất cả vào Thùng rác (Recycle Bin).'
      ],
      correctIdx: 2,
      points: 100,
      explain: 'Chuẩn luôn! Trên máy tính, tạo các thư mục (Folder) đặt tên rõ ràng để phân loại tệp giúp tìm kiếm cực kỳ nhanh chóng.'
    },
    {
      id: 'q3',
      tag: 'Tích hợp AI • 3.D1.1.a',
      question: 'Để huấn luyện AI phân biệt học sinh đeo khẩu trang và không đeo khẩu trang, việc nào dưới đây là ĐÚNG?',
      options: [
        '1. Gom chung tất cả ảnh vào một nhóm rồi cho AI tự đoán.',
        '2. Thu thập ảnh mẫu, phân loại rõ vào 2 nhóm rồi mới cho AI học.',
        '3. Cố tình xếp lẫn vài ảnh sang nhóm kia cho AI thông minh hơn.',
        '4. Chỉ cần đưa duy nhất 1 bức ảnh là đủ.'
      ],
      correctIdx: 1,
      points: 100,
      explain: 'Đúng rồi! Huấn luyện AI cần thu thập nhiều ví dụ, sắp xếp đúng nhóm thì AI mới học chính xác.'
    },
    {
      id: 'q4',
      tag: 'PTNLS 1.3.CB1b • Lưu tệp',
      question: 'Trong máy tính có 3 thư mục: Anh_Lop_3, Bai_Tap_Tin_Hoc và Nhac_Thieu_Nhi. Tệp "Bai7_SapXep.docx" nên xếp vào thư mục nào?',
      options: [
        '1. Thư mục Anh_Lop_3.',
        '2. Thư mục Nhac_Thieu_Nhi.',
        '3. Thư mục Bai_Tap_Tin_Hoc.',
        '4. Không cần cho vào thư mục nào cả.'
      ],
      correctIdx: 2,
      points: 100,
      explain: 'Chính xác! Tệp bài tập Tin học có đặc điểm chung với nhóm bài học nên cất vào thư mục Bai_Tap_Tin_Hoc là hợp lí nhất.'
    },
    {
      id: 'q5',
      tag: 'Tư duy phân loại',
      question: 'Khi đã chia 8 thẻ con vật thành "Dưới nước" và "Trên cạn", rồi tiếp tục chia "Trên cạn" thành "Trong rừng" và "Nuôi trong nhà", vì sao tìm thẻ Con voi lại nhanh hơn?',
      options: [
        '1. Vì số lượng thẻ trong nhóm cần tìm đã ít hơn nhiều.',
        '2. Vì thẻ Con voi tự đổi sang màu đỏ.',
        '3. Vì các thẻ con vật khác đã biến mất.',
        '4. Vì không cần nhìn chữ trên thẻ nữa.'
      ],
      correctIdx: 0,
      points: 100,
      explain: 'Đúng rồi! Chia nhóm chi tiết hơn giúp thu hẹp phạm vi tìm từ 8 thẻ xuống còn 5 thẻ rồi chỉ còn 3 thẻ trong rừng.'
    },
    {
      id: 'q6',
      tag: 'Tích hợp AI • Xử lí lỗi',
      question: 'Nếu trong lúc chuẩn bị ảnh dạy AI phân biệt Củ và Quả, ta xếp nhầm ảnh Dưa hấu vào nhóm "Củ" thì điều gì có thể xảy ra?',
      options: [
        '1. AI vẫn nhận diện chính xác 100%, không ảnh hưởng gì.',
        '2. AI có thể học sai và nhận nhầm dưa hấu là loại củ.',
        '3. Máy tính sẽ tự động tắt nguồn ngay lập tức.',
        '4. Ảnh dưa hấu sẽ tự biến thành củ cà rốt.'
      ],
      correctIdx: 1,
      points: 100,
      explain: 'Chính xác! AI học từ dữ liệu mẫu ta cung cấp, nên xếp sai nhóm sẽ làm AI học sai và nhận diện nhầm.'
    }
  ]
};
