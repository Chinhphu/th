/**
 * Ngân hàng dữ liệu Tiết 16 Khối 3:
 * Bài 8 (Sơ lược đủ thi – 10 phút đầu): Sơ đồ hình cây. Tổ chức thông tin trong máy tính
 * + Ôn tập chuyên sâu cuối Học kì I (3 dạng phi-trắc-nghiệm bám sát Đề cương 2026–2027).
 * 100% Offline, Single Source of Truth (DRY).
 */
window.QUESTS_DATA = {
  lessonMeta: {
    grade: 3,
    tiet: '16',
    code: '316',
    key: 'K3_T16',
    title: 'Bài 8: Sơ đồ hình cây & Ôn tập cuối học kì I',
    subtitle: 'Bài 8 siêu gọn (10p) • Ôn chuyên sâu Điền từ – Đúng/Sai – Tự luận ngắn (20p)'
  },

  /* =========================================================================
   * SLIDE 1: KHỞI ĐỘNG (2 PHÚT) — TỪ HỘP ĐỒ LẪN LỘN ĐẾN SƠ ĐỒ HÌNH CÂY
   * ========================================================================= */
  warmup: {
    rootTitle: '🎒 Đồ dùng học tập',
    rawItems: [
      { id: 'w1', icon: '✏️', label: 'Bút chì' },
      { id: 'w2', icon: '📘', label: 'Vở Toán' },
      { id: 'w3', icon: '🖊️', label: 'Bút mực' },
      { id: 'w4', icon: '📗', label: 'Vở Tiếng Việt' }
    ],
    branches: [
      {
        title: '✏️ Nhánh 1: Bút',
        color: '#2563eb',
        bg: '#eff6ff',
        border: '#93c5fd',
        leaves: ['✏️ Bút chì', '🖊️ Bút mực']
      },
      {
        title: '📘 Nhánh 2: Vở',
        color: '#16a34a',
        bg: '#f0fdf4',
        border: '#86efac',
        leaves: ['📘 Vở Toán', '📗 Vở Tiếng Việt']
      }
    ],
    takeaway: 'Sơ đồ hình cây chỉ là cách chia đồ từ <strong>Nhóm to</strong> → <strong>Nhóm nhỏ</strong> → <strong>Từng món</strong> giống cành cây phân nhánh để nhìn là thấy ngay!'
  },

  /* =========================================================================
   * SLIDE 3: BÀI 8 SIÊU GỌN (10 PHÚT ĐẦU) — TẤT CẢ CÁC TỔ CÙNG VOTE A-B-C
   * Diễn đạt đời thường siêu dễ hiểu, công bằng tuyệt đối cho 2–6 tổ
   * ========================================================================= */
  bai8QuickCards: [
    {
      badge: '🌳 SƠ ĐỒ HÌNH CÂY',
      title: 'Chia từ Nhóm to → Nhóm nhỏ → Từng món',
      desc: 'Ví dụ: <strong>Đồ dùng học tập</strong> chia 2 nhánh <strong>Bút</strong> (bút chì, bút mực) và <strong>Vở</strong> (vở Toán, vở Tiếng Việt).',
      color: '#16a34a',
      bg: '#f0fdf4',
      border: '#86efac'
    },
    {
      badge: '💻 TRONG MÁY TÍNH',
      title: 'Ổ đĩa (tủ to) → Thư mục (ngăn vàng) → Tệp (từng bài)',
      desc: '<strong>Ổ đĩa (C:, D:)</strong> chứa <strong>Thư mục</strong> (hình kẹp giấy màu vàng); bên trong thư mục chứa các <strong>Tệp</strong> (Word chữ W, PowerPoint chữ P, ảnh…).',
      color: '#2563eb',
      bg: '#eff6ff',
      border: '#93c5fd'
    }
  ],

  bai8QuickQuiz: [
    {
      id: 'b8-q1',
      tag: 'Đề cương Câu 23a',
      question: 'Lan có: bút chì, bút mực, vở Toán, vở Tiếng Việt. Từ ô “Đồ dùng học tập”, nên chia thành 2 nhánh lớn nào cho gọn?',
      options: [
        'Bút và Vở',
        'Bút chì và Vở Toán',
        'Vở và Cái bàn'
      ],
      correctIdx: 0,
      treePreview: {
        root: '🎒 Đồ dùng học tập',
        branches: [
          { title: '✏️ Bút', leaves: ['Bút chì', 'Bút mực'] },
          { title: '📘 Vở', leaves: ['Vở Toán', 'Vở Tiếng Việt'] }
        ]
      },
      explain: 'Bút chì & bút mực gom vào nhánh “Bút”; vở Toán & vở Tiếng Việt gom vào nhánh “Vở” là gọn nhất!'
    },
    {
      id: 'b8-q2',
      tag: 'Đề cương Câu 23b',
      question: 'Vẫn ở góc học tập của Lan (bút chì, bút mực, vở Toán, vở Tiếng Việt). Trong nhánh “Vở” nên có những món nào?',
      options: [
        'Bút chì, bút mực',
        'Vở Toán, vở Tiếng Việt',
        'Bút mực, vở Toán'
      ],
      correctIdx: 1,
      explain: 'Nhánh “Vở” thì chỉ xếp các quyển vở vào thôi: Vở Toán và Vở Tiếng Việt!'
    },
    {
      id: 'b8-q3',
      tag: 'Đề cương Câu 24a',
      question: 'Minh có: ô tô, tàu hỏa, gấu bông, thỏ bông. Từ ô “Đồ chơi”, Minh nên chia thành 2 nhánh lớn nào cho dễ tìm?',
      options: [
        'Ô tô và Gấu bông',
        'Đồ chơi xe và Thú bông',
        'Tàu hỏa và Thỏ bông'
      ],
      correctIdx: 1,
      treePreview: {
        root: '🧸 Đồ chơi',
        branches: [
          { title: '🚗 Đồ chơi xe', leaves: ['Ô tô', 'Tàu hỏa'] },
          { title: '🧸 Thú bông', leaves: ['Gấu bông', 'Thỏ bông'] }
        ]
      },
      explain: 'Ô tô, tàu hỏa là “Đồ chơi xe”; gấu bông, thỏ bông là “Thú bông” → chia đúng 2 nhánh lớn này!'
    },
    {
      id: 'b8-q4',
      tag: 'Đề cương Câu 24b',
      question: 'Trong sơ đồ đồ chơi của Minh (ô tô, tàu hỏa, gấu bông, thỏ bông), nhánh “Thú bông” gồm những món nào?',
      options: [
        'Ô tô, tàu hỏa',
        'Ô tô, gấu bông',
        'Gấu bông, thỏ bông'
      ],
      correctIdx: 2,
      explain: 'Gấu bông và thỏ bông đều là thú bông nên xếp chung vào nhánh “Thú bông”!'
    },
    {
      id: 'b8-q5',
      tag: 'Nối Đề cương Câu 11b',
      question: 'Trên màn hình máy tính, muốn mở THƯ MỤC Toán thì em nháy đúp chuột vào hình nào dưới đây?',
      visualType: 'three-icons',
      options: [
        'Hình A (chữ W màu xanh)',
        'Hình B (kẹp giấy màu vàng có chữ Toán)',
        'Hình C (chữ P màu cam)'
      ],
      correctIdx: 1,
      explain: 'Thư mục luôn có hình kẹp giấy màu vàng (Hình B). Chữ W màu xanh là Word, chữ P màu cam là PowerPoint!'
    },
    {
      id: 'b8-q6',
      tag: 'Hiểu nhanh cây máy tính',
      question: 'Trong máy tính, thứ tự sắp xếp nào sau đây ĐÚNG từ “to nhất” đến “nhỏ nhất”?',
      options: [
        'Ổ đĩa (to nhất) → chứa Thư mục → chứa Tệp bài làm',
        'Tệp bài làm (to nhất) → chứa Ổ đĩa → chứa Thư mục',
        'Thư mục to hơn Ổ đĩa'
      ],
      correctIdx: 0,
      explain: 'Dễ nhớ lắm: Ổ đĩa giống tủ to nhất → Thư mục giống từng ngăn nhỏ → Tệp giống từng quyển vở/bài làm đặt bên trong!'
    }
  ],

  /* =========================================================================
   * SLIDE 4 — CHẶNG 1: ĐIỀN TỪ CHO SẴN VÀO CHỖ CHẤM (SONG SONG TẤT CẢ CÁC TỔ)
   * ========================================================================= */
  stage1FillBlank: [
    {
      id: 'fb-1',
      tag: 'Đề cương Câu 3 • Bài 2',
      prompt: 'Chọn từ thích hợp trong khung để điền vào chỗ chấm:',
      wordBank: ['bộ não', 'bàn tay', 'bộ xử lí trong ti vi'],
      blanks: [
        { key: 'a', before: 'a) Bộ phận xử lí thông tin của con người là ', after: '.', correctIdx: 0 },
        { key: 'b', before: 'b) Bộ phận xử lí thông tin của ti vi là ', after: '.', correctIdx: 2 }
      ],
      trapIdx: 1,
      trapNote: '⚠️ Cẩn thận bẫy “bàn tay”! Bàn tay chỉ cầm điều khiển bấm nút, KHÔNG phải bộ phận xử lí thông tin.',
      explain: 'Con người xử lí thông tin bằng bộ não; ti vi xử lí thông tin bằng bộ xử lí trong ti vi.'
    },
    {
      id: 'fb-2',
      tag: 'Đề cương Câu 4 • Bài 2',
      prompt: 'Chọn từ thích hợp trong khung để điền vào chỗ chấm:',
      wordBank: ['bàn tay', 'bộ não', 'bộ xử lí'],
      blanks: [
        { key: 'a', before: 'a) Bộ phận xử lí thông tin của con người là ', after: '.', correctIdx: 1 },
        { key: 'b', before: 'b) Bộ phận xử lí thông tin của máy tính là ', after: '.', correctIdx: 2 }
      ],
      trapIdx: 0,
      trapNote: '⚠️ Lại có bẫy “bàn tay”! Nhớ: Người → bộ não; Máy tính → bộ xử lí.',
      explain: 'Bộ phận xử lí thông tin của con người là bộ não; của máy tính là bộ xử lí.'
    },
    {
      id: 'fb-3',
      tag: 'Luyện thêm • Bài 3 (Bộ phận máy tính)',
      prompt: 'Chọn từ thích hợp trong khung để điền vào chỗ chấm:',
      wordBank: ['màn hình', 'bàn phím', 'chuột'],
      blanks: [
        { key: 'a', before: 'a) Bộ phận dùng để gõ chữ vào máy tính là ', after: '.', correctIdx: 1 },
        { key: 'b', before: 'b) Bộ phận hiển thị kết quả làm việc của máy tính là ', after: '.', correctIdx: 0 }
      ],
      trapIdx: 2,
      trapNote: '💡 Chuột dùng để điều khiển con trỏ; gõ chữ là bàn phím, hiển thị kết quả là màn hình.',
      explain: 'Bàn phím dùng để gõ chữ; màn hình hiển thị kết quả làm việc của máy tính.'
    },
    {
      id: 'fb-4',
      tag: 'Luyện thêm • Bài 8 (Cây thư mục)',
      prompt: 'Chọn từ thích hợp trong khung để điền vào chỗ chấm:',
      wordBank: ['ổ đĩa', 'thư mục', 'tệp'],
      blanks: [
        { key: 'a', before: 'a) Các tệp được sắp xếp trong các ', after: ' (biểu tượng kẹp giấy màu vàng) để dễ tìm.', correctIdx: 1 },
        { key: 'b', before: 'b) Các thư mục và tệp được lưu trữ trong ', after: ' (đặt tên là C, D, E...).', correctIdx: 0 }
      ],
      trapIdx: 2,
      trapNote: '💡 Nhớ thứ tự cây máy tính: Ổ đĩa (gốc) → Thư mục (nhánh) → Tệp (lá).',
      explain: 'Thư mục dùng để sắp xếp các tệp; ổ đĩa (C, D, E...) là thư mục gốc chứa các thư mục và tệp.'
    }
  ],

  /* =========================================================================
   * SLIDE 4 — CHẶNG 2: ĐIỀN Đ (ĐÚNG) / S (SAI) VÀO Ô TRỐNG ☐ (1 CLICK / TỔ!)
   * ========================================================================= */
  stage2TrueFalse: [
    {
      id: 'tf-1',
      tag: 'Đề cương Câu 10 • Bài 4',
      prompt: 'Điền chữ Đ vào ô trống trước phát biểu đúng, chữ S vào ô trống trước phát biểu sai:',
      statements: [
        { key: 'a', text: 'Khi dùng máy tính, em nên đưa mắt sát màn hình.', ans: 'S' },
        { key: 'b', text: 'Kéo thả chuột là giữ nút trái, di chuyển chuột rồi thả tay.', ans: 'Đ' }
      ],
      explain: 'a) S (Đưa mắt sát màn hình gây mỏi mắt, cận thị — phải cách 50–80 cm). b) Đ (Định nghĩa chuẩn thao tác kéo thả chuột). ⚠️ Thi giấy nhớ viết chữ Đ hoặc S, không đánh dấu ✓/✗!'
    },
    {
      id: 'tf-2',
      tag: 'Đề cương Câu 16 • Bài 6',
      prompt: 'Điền chữ Đ vào ô trống trước phát biểu đúng, chữ S vào ô trống trước phát biểu sai:',
      statements: [
        { key: 'a', text: 'Mai muốn nghe bài hát thiếu nhi, em có thể tìm trên Internet.', ans: 'Đ' },
        { key: 'b', text: 'Một video có cảnh đánh nhau đáng sợ là nội dung phù hợp để Mai xem giải trí.', ans: 'S' }
      ],
      explain: 'a) Đ (Bài hát thiếu nhi lành mạnh, có thể tìm trên Internet). b) S (Video đánh nhau đáng sợ KHÔNG phù hợp với trẻ em).'
    },
    {
      id: 'tf-3',
      tag: 'Đề cương Câu 17 • Bài 6',
      prompt: 'Điền chữ Đ vào ô trống trước phát biểu đúng, chữ S vào ô trống trước phát biểu sai:',
      statements: [
        { key: 'a', text: 'Nam có thể tìm video hướng dẫn vẽ tranh thiếu nhi trên Internet.', ans: 'Đ' },
        { key: 'b', text: 'Nam nên xem mọi video xuất hiện trên Internet, kể cả video không phù hợp lứa tuổi.', ans: 'S' }
      ],
      explain: 'a) Đ (Video hướng dẫn vẽ tranh rất bổ ích). b) S (Chỉ xem nội dung lành mạnh, phù hợp lứa tuổi — tuyệt đối không xem mọi video).'
    },
    {
      id: 'tf-4',
      tag: 'Luyện thêm • Bài 4 (Tư thế ngồi)',
      prompt: 'Điền chữ Đ vào ô trống trước phát biểu đúng, chữ S vào ô trống trước phát biểu sai:',
      statements: [
        { key: 'a', text: 'Khi ngồi sử dụng máy tính, em cần ngồi thẳng lưng và đặt hai chân trên mặt sàn.', ans: 'Đ' },
        { key: 'b', text: 'Để mở phần mềm Word trên màn hình nền, em nháy đúp chuột vào biểu tượng chữ P màu cam.', ans: 'S' }
      ],
      explain: 'a) Đ (Tư thế ngồi chuẩn bảo vệ cột sống). b) S (Word có biểu tượng chữ W màu xanh; chữ P màu cam là PowerPoint).'
    },
    {
      id: 'tf-5',
      tag: 'Luyện thêm • Bài 5 & Bài 7',
      prompt: 'Điền chữ Đ vào ô trống trước phát biểu đúng, chữ S vào ô trống trước phát biểu sai:',
      statements: [
        { key: 'a', text: 'Hai phím có gai F và J nằm ở hàng phím cơ sở.', ans: 'Đ' },
        { key: 'b', text: 'Để tất cả đồ dùng học tập lẫn lộn chung một chỗ sẽ giúp em tìm nhanh hơn.', ans: 'S' }
      ],
      explain: 'a) Đ (Hai ngón trỏ đặt trên F và J thuộc hàng phím cơ sở). b) S (Phải xếp theo từng nhóm và để đúng vị trí mới dễ tìm).'
    },
    {
      id: 'tf-6',
      tag: 'Luyện thêm • Bài 8 (Cây thư mục)',
      prompt: 'Điền chữ Đ vào ô trống trước phát biểu đúng, chữ S vào ô trống trước phát biểu sai:',
      statements: [
        { key: 'a', text: 'Một ổ đĩa có thể chứa nhiều thư mục.', ans: 'Đ' },
        { key: 'b', text: 'Một thư mục có thể chứa nhiều thư mục con trùng tên nhau.', ans: 'S' }
      ],
      explain: 'a) Đ (Ổ đĩa chứa nhiều thư mục và tệp). b) S (Các thư mục con nằm trong CÙNG một thư mục không được trùng tên).'
    }
  ],

  /* =========================================================================
   * SLIDE 4 — CHẶNG 3: TỰ LUẬN NGẮN (CHẠM GHÉP THẺ TỪ KHÓA VÀO 2 DÒNG TRỐNG)
   * - orderMatters: true  => bắt buộc đúng vị trí dòng a và dòng b (báo lỗi nếu ghép ngược!)
   * - orderMatters: false => Câu 18, 19, 20 ("Nêu HAI việc nên làm") — chọn đủ 2 việc đúng, không phân biệt dòng 1 hay 2!
   * ========================================================================= */
  stage3ShortEssay: [
    {
      id: 'se-1',
      group: 'Bài 2 • Xử lí thông tin',
      tag: 'Đề cương Câu 5',
      story: 'An nhìn thấy mây đen kéo đến và quyết định cất quần áo đang phơi.',
      orderMatters: true,
      slots: [
        { key: 'a', label: 'a) An đã thu nhận được thông tin gì?', scoreLabel: '0,5đ', correctCardIdx: 0 },
        { key: 'b', label: 'b) Kết quả xử lí thông tin của An là gì?', scoreLabel: '0,5đ', correctCardIdx: 2 }
      ],
      cards: [
        'Mây đen kéo đến',
        'Quần áo đang phơi ngoài sân',
        'Quyết định cất quần áo đang phơi',
        'An bước ra sân chơi'
      ],
      tip: '💡 Mẹo: Thấy/Nghe gì → Thông tin (dòng a). Làm gì → Kết quả xử lí / Quyết định (dòng b). Tuyệt đối không viết ngược!'
    },
    {
      id: 'se-2',
      group: 'Bài 2 • Xử lí thông tin',
      tag: 'Đề cương Câu 6',
      story: 'Thấy đèn giao thông chuyển sang màu đỏ, Nam dừng lại.',
      orderMatters: true,
      slots: [
        { key: 'a', label: 'a) Nam đã thu nhận được thông tin gì?', scoreLabel: '0,5đ', correctCardIdx: 1 },
        { key: 'b', label: 'b) Kết quả xử lí thông tin của Nam là gì?', scoreLabel: '0,5đ', correctCardIdx: 3 }
      ],
      cards: [
        'Nam đang đi trên đường',
        'Đèn giao thông chuyển sang màu đỏ (Đèn đỏ)',
        'Đèn giao thông màu xanh',
        'Quyết định dừng lại'
      ],
      tip: '💡 Mẹo: Mắt thấy “Đèn đỏ” = Thông tin (a); Não quyết định “Dừng lại” = Kết quả xử lí (b).'
    },
    {
      id: 'se-3',
      group: 'Bài 4 • Tư thế ngồi máy tính',
      tag: 'Đề cương Câu 12',
      story: 'Bình ngồi rất gần màn hình và cúi lưng khi sử dụng máy tính.',
      orderMatters: true,
      slots: [
        { key: 'a', label: 'a) Tư thế của Bình có thể gây ra tác hại gì?', scoreLabel: '0,5đ', correctCardIdx: 0 },
        { key: 'b', label: 'b) Em hãy hướng dẫn Bình cách ngồi đúng tư thế.', scoreLabel: '0,5đ', correctCardIdx: 2 }
      ],
      cards: [
        'Mỏi mắt, cận thị, đau hoặc cong vẹo cột sống',
        'Giúp nhìn rõ chữ và gõ phím nhanh hơn',
        'Ngồi thẳng lưng, mắt cách màn hình 50–80 cm',
        'Cúi thấp lưng hơn và đặt hai chân lên ghế'
      ],
      tip: '💡 Mẹo: Nhớ cặp từ khóa vàng: Tác hại = “mỏi mắt / cận thị / đau lưng”; Sửa = “ngồi thẳng lưng, cách màn hình 50–80 cm”!'
    },
    {
      id: 'se-4',
      group: 'Bài 4 • Tư thế ngồi máy tính',
      tag: 'Đề cương Câu 13',
      story: 'Khi sử dụng máy tính, bạn Mai ngồi lệch người và để mắt quá gần màn hình.',
      orderMatters: true,
      slots: [
        { key: 'a', label: 'a) Tư thế của Mai gây tác hại gì đối với sức khỏe?', scoreLabel: '0,5đ', correctCardIdx: 2 },
        { key: 'b', label: 'b) Em hãy hướng dẫn Mai cách ngồi đúng tư thế.', scoreLabel: '0,5đ', correctCardIdx: 1 }
      ],
      cards: [
        'Không gây hại gì cho mắt và lưng',
        'Ngồi thẳng lưng, giữ mắt cách màn hình 50–80 cm',
        'Mỏi mắt, cận thị hoặc đau lưng',
        'Ngồi sát màn hình và nằm tì lên bàn'
      ],
      tip: '💡 Mẹo: Câu 12 và Câu 13 dùng chung công thức! Chỉ cần viết đúng 1 tác hại (0,5đ) + 1 cách sửa chuẩn (0,5đ) là trọn 1 điểm.'
    },
    {
      id: 'se-5',
      group: 'Bài 6 • An toàn Internet (2 việc)',
      tag: 'Đề cương Câu 18',
      story: 'Khi đang tìm video học tập trên Internet, em thấy một video có hình ảnh đáng sợ. Bạn bên cạnh rủ em mở xem tiếp. Em hãy nêu HAI việc nên làm.',
      orderMatters: false,
      correctCardIdxs: [0, 3],
      slots: [
        { key: 'a', label: 'Việc nên làm 1:', scoreLabel: '0,5đ' },
        { key: 'b', label: 'Việc nên làm 2:', scoreLabel: '0,5đ' }
      ],
      cards: [
        'Không mở/xem tiếp, đóng hoặc rời khỏi nội dung',
        'Mở xem tiếp cùng bạn xem có gì bên trong',
        'Lưu video đó vào máy tính để tối xem lại',
        'Báo hoặc tham khảo thầy cô, người lớn đáng tin cậy'
      ],
      tip: '💡 Thần chú 2 bước (viết việc nào trước cũng được): 1. KHÔNG xem + ĐÓNG ngay (0,5đ) • 2. BÁO thầy cô / người lớn (0,5đ).'
    },
    {
      id: 'se-6',
      group: 'Bài 6 • An toàn Internet (2 việc)',
      tag: 'Đề cương Câu 19',
      story: 'Một người trên mạng gửi cho em thông tin lạ và bảo em chia sẻ ngay cho các bạn. Em chưa biết thông tin đó có đúng không. Em hãy nêu HAI việc nên làm.',
      orderMatters: false,
      correctCardIdxs: [1, 2],
      slots: [
        { key: 'a', label: 'Việc nên làm 1:', scoreLabel: '0,5đ' },
        { key: 'b', label: 'Việc nên làm 2:', scoreLabel: '0,5đ' }
      ],
      cards: [
        'Chia sẻ ngay cho cả lớp kẻo bị trễ',
        'Không chia sẻ vội cho các bạn',
        'Hỏi người lớn hoặc kiểm tra lại nguồn thông tin',
        'Gửi lại họ tên, địa chỉ nhà cho người lạ đó'
      ],
      tip: '💡 Thần chú 2 bước: 1. KHÔNG chia sẻ vội (0,5đ) • 2. HỎI người lớn hoặc kiểm tra nguồn (0,5đ).'
    },
    {
      id: 'se-7',
      group: 'Bài 6 • An toàn Internet (2 việc)',
      tag: 'Đề cương Câu 20',
      story: 'Một trang web hiện hình ảnh đáng sợ khi em tìm bài học. Bạn muốn em gửi hình đó cho bạn. Em hãy nêu HAI việc nên làm.',
      orderMatters: false,
      correctCardIdxs: [0, 2],
      slots: [
        { key: 'a', label: 'Việc nên làm 1:', scoreLabel: '0,5đ' },
        { key: 'b', label: 'Việc nên làm 2:', scoreLabel: '0,5đ' }
      ],
      cards: [
        'Không gửi hình và đóng ngay nội dung đó',
        'Chụp lại hình ảnh đáng sợ rồi gửi cho bạn',
        'Báo ngay cho người lớn hoặc giáo viên',
        'Bấm vào hình ảnh đó để mở thêm trang mới'
      ],
      tip: '💡 Thần chú 2 bước: 1. KHÔNG gửi + ĐÓNG nội dung (0,5đ) • 2. BÁO người lớn / giáo viên (0,5đ).'
    },
    {
      id: 'se-8',
      group: 'Luyện thêm • Bài 2',
      tag: 'Tình huống tương đương',
      story: 'Nghe tiếng trống vào lớp, Hà nhanh chóng xếp hàng đi vào phòng học.',
      orderMatters: true,
      slots: [
        { key: 'a', label: 'a) Hà đã thu nhận được thông tin gì?', scoreLabel: '0,5đ', correctCardIdx: 1 },
        { key: 'b', label: 'b) Kết quả xử lí thông tin của Hà là gì?', scoreLabel: '0,5đ', correctCardIdx: 0 }
      ],
      cards: [
        'Quyết định xếp hàng đi vào phòng học',
        'Tiếng trống vào lớp',
        'Sân trường giờ ra chơi',
        'Cái trống đặt trước phòng bảo vệ'
      ],
      tip: '💡 Cẩn thận thứ tự thẻ! Thẻ ② (Tiếng trống vào lớp) là Thông tin (a); Thẻ ① (Quyết định xếp hàng vào lớp) là Kết quả xử lí (b).'
    }
  ],

  /* =========================================================================
   * SLIDE 5: 5 PHÚT CUỐI — 3 CÔNG THỨC VÀNG ĐI THI & CÂU CHỐT x2
   * ========================================================================= */
  summaryCards: [
    {
      badge: '🌳 BÀI 8 & ĐIỀN TỪ',
      title: 'Cây Có Gốc – Nhánh – Lá • Xử Lí Là Bộ Não / Bộ Xử Lí',
      desc: 'Sơ đồ hình cây chia <strong>nhóm lớn → nhánh con</strong> (Đồ dùng → Bút / Vở; Đồ chơi → Xe / Thú bông). Điền từ: Người dùng <strong>bộ não</strong>, Máy tính / Ti vi dùng <strong>bộ xử lí</strong> — không chọn <em>bàn tay</em>!',
      color: '#2563eb',
      bg: '#eff6ff'
    },
    {
      badge: '📐 THÔNG TIN & TƯ THẾ',
      title: 'Thấy/Nghe = Thông Tin • Ngồi Thẳng, Cách 50–80 cm',
      desc: 'Tách rõ: <strong>Thấy/Nghe gì</strong> là Thông tin (a); <strong>Làm gì</strong> là Kết quả xử lí (b). Ngồi gần, cúi lưng gây <strong>mỏi mắt, cận thị, đau lưng</strong> → sửa: <strong>ngồi thẳng lưng, cách màn hình 50–80 cm</strong>.',
      color: '#16a34a',
      bg: '#f0fdf4'
    },
    {
      badge: '🛡️ AN TOÀN INTERNET (2 Ý)',
      title: 'Thần Chú 2 Bước: 1. KHÔNG + ĐÓNG → 2. BÁO / HỎI',
      desc: 'Gặp hình ảnh đáng sợ hay tin lạ bảo chia sẻ: luôn ghi đủ <strong>2 việc</strong> để ăn trọn 1,0đ: <strong>(1) Không xem / Không chia sẻ / Không gửi, đóng ngay</strong> + <strong>(2) Báo hoặc hỏi người lớn, thầy cô</strong>.',
      color: '#ea580c',
      bg: '#fff7ed'
    }
  ],

  consolidationQuiz: [
    {
      id: 'cq-final',
      tag: '⚡ Tình huống chốt tổng hợp • Đúng +200 Xu (x2)',
      question: 'Trong bài thi giấy, gặp câu “Nêu HAI việc nên làm khi thấy hình ảnh đáng sợ trên mạng và bạn rủ gửi đi”, cách làm nào đạt trọn 1,0 điểm?',
      options: [
        'A. Chỉ viết 1 dòng ngắn: “Em không xem đâu” rồi bỏ trống dòng thứ hai',
        'B. Viết đủ 2 ý: (1) Không gửi, đóng ngay nội dung đó lại; (2) Báo ngay cho thầy cô hoặc người lớn',
        'C. Viết dấu ✓ và ✗ vào phần trả lời tự luận cho nhanh',
        'D. Gửi thử cho bạn một lần rồi mới hỏi ý kiến bố mẹ'
      ],
      correctIdx: 1,
      points: 200,
      explain: 'Tuyệt vời! Câu hỏi yêu cầu “nêu HAI việc” luôn chia điểm 0,5đ + 0,5đ — nhớ viết đủ cả hai bước: (1) Không + Đóng ngay và (2) Báo / Hỏi người lớn!'
    }
  ]
};
