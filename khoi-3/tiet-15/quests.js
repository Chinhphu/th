/**
 * Ngân hàng dữ liệu Tiết 15 Khối 3: Bài 7 – Sắp xếp để dễ tìm (Gọn 1 tiết – 35 phút)
 * Chuẩn SGK Tin học 3 Kết nối tri thức (trang 34–37), PTNLS 1.3.CB1b & Ôn tập cuối học kì I.
 * Nguồn dữ liệu duy nhất (DRY) — không nhúng cứng mảng câu hỏi trong HTML.
 */
window.QUESTS_DATA = {
  lessonMeta: {
    grade: 3,
    tiet: '15',
    code: '315',
    key: 'K3_T15',
    title: 'Bài 7: Sắp xếp để dễ tìm',
    subtitle: 'Phân loại theo đặc điểm chung • Ôn tập cuối học kì I'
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
    ]
  },

  /* =========================================================================
   * SLIDE 3: BỐN CON VẬT MỖI TỔ — PHÂN LOẠI THEO NƠI SỐNG
   * ========================================================================= */
  animals: {
    step1Buckets: [
      { id: 'water', title: 'Sống dưới nước', icon: '🌊', color: '#0284c7', bg: '#e0f2fe', border: '#38bdf8' },
      { id: 'land', title: 'Sống trên cạn', icon: '🌿', color: '#15803d', bg: '#dcfce7', border: '#4ade80' }
    ],
    cards: [
      { id: 'a-camap', name: 'Cá mập', icon: '🦈', step1: 'water', hint: 'Cá mập bơi dưới biển nên thuộc nhóm Sống dưới nước nha.' },
      { id: 'a-voi', name: 'Con voi', icon: '🐘', step1: 'land', hint: 'Con voi đi trên mặt đất nên thuộc nhóm Sống trên cạn nha.' },
      { id: 'a-meo', name: 'Con mèo', icon: '🐱', step1: 'land', hint: 'Con mèo sống trên cạn nha.' },
      { id: 'a-tom', name: 'Con tôm', icon: '🦐', step1: 'water', hint: 'Con tôm sống dưới nước nha.' },
      { id: 'a-sutu', name: 'Sư tử', icon: '🦁', step1: 'land', hint: 'Sư tử sống trên cạn nha.' },
      { id: 'a-cho', name: 'Con chó', icon: '🐶', step1: 'land', hint: 'Con chó sống trên cạn nha.' },
      { id: 'a-cahe', name: 'Cá hề', icon: '🐠', step1: 'water', hint: 'Cá hề bơi ở rạn san hô dưới nước nha.' },
      { id: 'a-ngua', name: 'Con ngựa', icon: '🐎', step1: 'land', hint: 'Con ngựa sống trên cạn nha.' },
      { id: 'a-caheo', name: 'Cá heo', icon: '🐬', step1: 'water', hint: 'Cá heo bơi dưới biển nên thuộc nhóm Sống dưới nước nha.' },
      { id: 'a-bo', name: 'Con bò', icon: '🐄', step1: 'land', hint: 'Con bò sống trên cạn nha.' },
      { id: 'a-ca-voi', name: 'Cá voi', icon: '🐋', step1: 'water', hint: 'Cá voi sống và bơi dưới nước nha.' },
      { id: 'a-tho', name: 'Con thỏ', icon: '🐇', step1: 'land', hint: 'Con thỏ sống trên cạn nha.' },
      { id: 'a-cua', name: 'Con cua', icon: '🦀', step1: 'water', hint: 'Con cua biển sống dưới nước nha.' },
      { id: 'a-khi', name: 'Con khỉ', icon: '🐒', step1: 'land', hint: 'Con khỉ sống trên cạn nha.' },
      { id: 'a-bachtuoc', name: 'Bạch tuộc', icon: '🐙', step1: 'water', hint: 'Bạch tuộc sống dưới biển nha.' },
      { id: 'a-ho', name: 'Con hổ', icon: '🐅', step1: 'land', hint: 'Con hổ sống trên cạn nha.' },
      { id: 'a-suatu', name: 'Sứa biển', icon: '🪼', step1: 'water', hint: 'Sứa biển trôi nổi dưới nước nha.' },
      { id: 'a-huou', name: 'Hươu cao cổ', icon: '🦒', step1: 'land', hint: 'Hươu cao cổ sống trên cạn nha.' },
      { id: 'a-cangu', name: 'Cá ngựa', icon: '🐟', step1: 'water', hint: 'Cá ngựa sống dưới nước nha.' },
      { id: 'a-gau', name: 'Con gấu', icon: '🐻', step1: 'land', hint: 'Con gấu sống trên cạn nha.' },
      { id: 'a-muc', name: 'Con mực', icon: '🦑', step1: 'water', hint: 'Con mực bơi dưới biển nên thuộc nhóm Sống dưới nước nha.' },
      { id: 'a-nai', name: 'Con nai', icon: '🦌', step1: 'land', hint: 'Con nai sống trên cạn nha.' },
      { id: 'a-hai-cau', name: 'Hải cẩu', icon: '🦭', step1: 'water', hint: 'Hải cẩu sống và bơi dưới nước nha.' },
      { id: 'a-ga', name: 'Con gà', icon: '🐓', step1: 'land', hint: 'Con gà sống trên cạn nha.' },
      { id: 'a-ca-duoi', name: 'Cá đuối', icon: '🐟', step1: 'water', hint: 'Cá đuối bơi dưới biển nha.' },
      { id: 'a-tho-rung', name: 'Con cáo', icon: '🦊', step1: 'land', hint: 'Con cáo sống trên cạn nha.' }
    ]
  },

  /* =========================================================================
   * SLIDE 4: ÔN TẬP CUỐI HỌC KÌ I — KHO 24 CÂU TRẮC NGHIỆM BÁM ĐỀ CƯƠNG
   * (Phủ đủ Bài 1 -> Bài 8, tùy biến từ Đề cương ôn tập HKI sang trắc nghiệm 4 lựa chọn A-B-C-D)
   * ========================================================================= */
  examReview: {
    points: 100,
    questions: [
      /* ----- BÀI 1: THÔNG TIN VÀ QUYẾT ĐỊNH ----- */
      {
        id: 'b1-1',
        topic: 'bai-1',
        tag: 'Bài 1: Thông tin và quyết định',
        question: 'Tiếng trống trường và bức ảnh con mèo lần lượt là thông tin dạng nào?',
        options: [
          'Dạng âm thanh và dạng hình ảnh',
          'Dạng hình ảnh và dạng âm thanh',
          'Dạng chữ và dạng âm thanh',
          'Cả hai đều là dạng chữ'
        ],
        correctIdx: 0,
        explain: 'Tiếng trống trường là thông tin dạng âm thanh; bức ảnh con mèo là thông tin dạng hình ảnh.'
      },
      {
        id: 'b1-2',
        topic: 'bai-1',
        tag: 'Bài 1: Thông tin và quyết định',
        question: 'Thấy trời mưa, Lan quyết định mang áo mưa. Trong tình huống này, đâu là quyết định của Lan?',
        options: [
          'Trời mưa',
          'Lan nhìn ra sân',
          'Mang áo mưa',
          'Tiếng mưa rơi trên mái nhà'
        ],
        correctIdx: 2,
        explain: 'Trời mưa là thông tin Lan thu nhận được, còn việc “mang áo mưa” là quyết định của Lan.'
      },
      {
        id: 'b1-3',
        topic: 'bai-1',
        tag: 'Bài 1: Thông tin và quyết định',
        question: 'Nghe chuông báo thức reo, Nam thức dậy. Đâu là quyết định của Nam?',
        options: [
          'Tiếng chuông báo thức',
          'Thức dậy',
          'Chiếc đồng hồ báo thức',
          'Đôi tai nghe thấy âm thanh'
        ],
        correctIdx: 1,
        explain: 'Tiếng chuông báo thức là thông tin dạng âm thanh, còn việc “thức dậy” là quyết định của Nam.'
      },

      /* ----- BÀI 2: XỬ LÍ THÔNG TIN ----- */
      {
        id: 'b2-1',
        topic: 'bai-2',
        tag: 'Bài 2: Xử lí thông tin',
        question: 'Bộ phận xử lí thông tin của con người và của máy tính (hoặc ti vi) lần lượt là gì?',
        options: [
          'Bàn tay và màn hình',
          'Bộ não và bộ xử lí',
          'Đôi mắt và bàn phím',
          'Bàn tay và bộ nhớ'
        ],
        correctIdx: 1,
        explain: 'Con người xử lí thông tin bằng bộ não; còn máy tính và ti vi xử lí thông tin nhờ bộ xử lí bên trong.'
      },
      {
        id: 'b2-2',
        topic: 'bai-2',
        tag: 'Bài 2: Xử lí thông tin',
        question: 'An nhìn thấy mây đen kéo đến và quyết định cất quần áo đang phơi. Thông tin An thu nhận và kết quả xử lí thông tin lần lượt là gì?',
        options: [
          'Quần áo đang phơi — Trời kéo mây đen',
          'Quyết định cất quần áo — Mây đen kéo đến',
          'Cơn gió thổi — An nhìn lên bầu trời',
          'Mây đen kéo đến — Quyết định cất quần áo đang phơi'
        ],
        correctIdx: 3,
        explain: 'An thu nhận được thông tin “mây đen kéo đến” và kết quả xử lí thông tin là “quyết định cất quần áo đang phơi”.'
      },
      {
        id: 'b2-3',
        topic: 'bai-2',
        tag: 'Bài 2: Xử lí thông tin',
        question: 'Thấy đèn giao thông chuyển sang màu đỏ, Nam dừng lại. Thông tin Nam thu nhận và kết quả xử lí thông tin lần lượt là gì?',
        options: [
          'Nam dừng lại — Đèn giao thông chuyển màu đỏ',
          'Đèn giao thông màu xanh — Nam đi tiếp',
          'Đèn giao thông chuyển sang màu đỏ — Quyết định dừng lại',
          'Con đường phía trước — Đèn giao thông màu đỏ'
        ],
        correctIdx: 2,
        explain: 'Nam thu nhận thông tin “đèn giao thông chuyển sang màu đỏ” và kết quả xử lí là “quyết định dừng lại”.'
      },

      /* ----- BÀI 3: MÁY TÍNH VÀ EM ----- */
      {
        id: 'b3-1',
        topic: 'bai-3',
        tag: 'Bài 3: Máy tính và em',
        question: 'Quan sát hình máy tính để bàn dưới đây. Bộ phận số 1 và bộ phận số 4 lần lượt là gì?',
        visualType: 'desktop-parts',
        options: [
          'Màn hình và chuột',
          'Thân máy và bàn phím',
          'Bàn phím và chuột',
          'Màn hình và thân máy'
        ],
        correctIdx: 0,
        explain: 'Trên hình máy tính để bàn: số 1 là Màn hình, số 2 là Thân máy, số 3 là Bàn phím và số 4 là Chuột.'
      },
      {
        id: 'b3-2',
        topic: 'bai-3',
        tag: 'Bài 3: Máy tính và em',
        question: 'Trong các bộ phận của máy tính để bàn, bộ phận nào dùng để gõ chữ?',
        options: [
          'Thân máy',
          'Màn hình',
          'Bàn phím',
          'Chuột máy tính'
        ],
        correctIdx: 2,
        explain: 'Bàn phím là bộ phận dùng để gõ chữ, số và nhập lệnh vào máy tính.'
      },
      {
        id: 'b3-3',
        topic: 'bai-3',
        tag: 'Bài 3: Máy tính và em',
        question: 'Bộ phận nào của máy tính dùng để hiển thị kết quả làm việc cho người dùng xem?',
        options: [
          'Bàn phím',
          'Chuột máy tính',
          'Thân máy',
          'Màn hình'
        ],
        correctIdx: 3,
        explain: 'Màn hình là bộ phận hiển thị kết quả làm việc (chữ, hình ảnh, video) của máy tính.'
      },

      /* ----- BÀI 4: LÀM VIỆC VỚI MÁY TÍNH ----- */
      {
        id: 'b4-1',
        topic: 'bai-4',
        tag: 'Bài 4: Làm việc với máy tính',
        question: 'Khi ngồi sử dụng máy tính, tư thế nào dưới đây là ĐÚNG?',
        options: [
          'Cúi sát màn hình, gác hai chân lên ghế',
          'Ngồi thẳng lưng, hai chân đặt trên mặt sàn',
          'Nằm trên bàn, để hai chân lên bàn',
          'Ngồi lệch người sang một bên và co chân lên ghế'
        ],
        correctIdx: 1,
        explain: 'Khi dùng máy tính, em cần ngồi thẳng lưng, hai chân đặt thoải mái trên mặt sàn.'
      },
      {
        id: 'b4-2',
        topic: 'bai-4',
        tag: 'Bài 4: Làm việc với máy tính',
        question: 'Quan sát các biểu tượng trên màn hình nền. Để mở phần mềm Microsoft Word và thư mục Toán, em lần lượt nháy đúp chuột vào biểu tượng nào?',
        visualType: 'desktop-icons',
        options: [
          'Hình 1 và Hình 2',
          'Hình 2 và Hình 3',
          'Hình 3 và Hình 2',
          'Hình 1 và Hình 4'
        ],
        correctIdx: 2,
        explain: 'Microsoft Word có biểu tượng chữ W màu xanh (Hình 3); thư mục Toán có biểu tượng thư mục màu vàng (Hình 2).'
      },
      {
        id: 'b4-3',
        topic: 'bai-4',
        tag: 'Bài 4: Làm việc với máy tính',
        question: 'Phát biểu nào dưới đây là ĐÚNG khi làm việc với máy tính?',
        options: [
          'Kéo thả chuột là giữ nút trái, di chuyển chuột rồi thả tay',
          'Khi dùng máy tính, em nên đưa mắt thật sát màn hình để nhìn rõ hơn',
          'Kéo thả chuột là nhấn nút phải chuột một lần rồi thả ngay',
          'Khi sử dụng máy tính, em nên đặt hai chân lên bàn'
        ],
        correctIdx: 0,
        explain: 'Kéo thả chuột là giữ nút trái chuột, di chuyển chuột đến vị trí mới rồi thả tay; không được đưa mắt sát màn hình.'
      },
      {
        id: 'b4-4',
        topic: 'bai-4',
        tag: 'Bài 4: Làm việc với máy tính',
        question: 'Bạn Bình ngồi cúi lưng, lệch người và để mắt rất gần màn hình máy tính. Tư thế này gây tác hại gì và cần sửa thế nào?',
        options: [
          'Giúp gõ phím nhanh hơn; chỉ cần kê thêm gối dưới tay',
          'Không gây hại gì cho sức khỏe; có thể giữ nguyên tư thế đó',
          'Chỉ làm mỏi tay; cần ngồi gần màn hình hơn nữa',
          'Gây mỏi mắt, cận thị, đau hoặc cong vẹo cột sống; cần ngồi thẳng lưng, cách màn hình 50–80 cm'
        ],
        correctIdx: 3,
        explain: 'Ngồi gần và cúi lưng/lệch người dễ gây mỏi mắt, cận thị, đau hoặc cong vẹo cột sống; cần ngồi thẳng lưng, mắt cách màn hình khoảng 50–80 cm.'
      },

      /* ----- BÀI 5: SỬ DỤNG BÀN PHÍM ----- */
      {
        id: 'b5-1',
        topic: 'bai-5',
        tag: 'Bài 5: Sử dụng bàn phím',
        question: 'Quan sát hình bàn phím dưới đây. Hai phím F và J (được khoanh tròn) nằm ở hàng phím nào?',
        visualType: 'keyboard-fj',
        options: [
          'Hàng phím trên',
          'Hàng phím cơ sở',
          'Hàng phím dưới',
          'Hàng phím số'
        ],
        correctIdx: 1,
        explain: 'Hai phím có gai F và J nằm ở hàng phím cơ sở (hàng chứa các phím A, S, D, F, G, H, J, K, L, ;).'
      },
      {
        id: 'b5-2',
        topic: 'bai-5',
        tag: 'Bài 5: Sử dụng bàn phím',
        question: 'Khi đặt tay ở vị trí xuất phát trên bàn phím, hai ngón tay trỏ của em đặt trên hai phím nào?',
        options: [
          'Phím F và phím J',
          'Phím Q và phím P',
          'Phím Z và phím M',
          'Phím A và phím L'
        ],
        correctIdx: 0,
        explain: 'Ở vị trí xuất phát, hai ngón tay trỏ đặt trên hai phím có gai là F và J.'
      },

      /* ----- BÀI 6: KHÁM PHÁ THÔNG TIN TRÊN INTERNET ----- */
      {
        id: 'b6-1',
        topic: 'bai-6',
        tag: 'Bài 6: Thông tin trên Internet',
        question: 'Nhận xét nào dưới đây là ĐÚNG về việc tìm và xem thông tin trên Internet?',
        options: [
          'Video có cảnh đánh nhau đáng sợ là nội dung phù hợp để học sinh xem giải trí',
          'Học sinh nên xem mọi video xuất hiện trên Internet, kể cả video không phù hợp lứa tuổi',
          'Em có thể tìm bài hát thiếu nhi và video hướng dẫn vẽ tranh thiếu nhi trên Internet',
          'Không thể tìm các nội dung học tập và thiếu nhi trên Internet'
        ],
        correctIdx: 2,
        explain: 'Bài hát thiếu nhi và video hướng dẫn vẽ tranh là nội dung lành mạnh, phù hợp lứa tuổi; không xem video đánh nhau hay nội dung không phù hợp.'
      },
      {
        id: 'b6-2',
        topic: 'bai-6',
        tag: 'Bài 6: Thông tin trên Internet',
        question: 'Khi đang tìm video học tập trên Internet, em thấy một video có hình ảnh đáng sợ và bạn bên cạnh rủ em mở xem tiếp. Em nên làm hai việc nào?',
        options: [
          'Mở xem tiếp cùng bạn cho đỡ sợ rồi lưu về máy',
          'Bấm chia sẻ video đó cho nhiều bạn khác trong lớp cùng xem',
          'Để nguyên màn hình đó rồi tự tìm thêm các video tương tự',
          'Không mở xem tiếp, đóng hoặc rời khỏi nội dung đó; báo ngay cho thầy cô hoặc người lớn đáng tin cậy'
        ],
        correctIdx: 3,
        explain: 'Khi gặp video có hình ảnh đáng sợ, cần không mở xem tiếp, đóng/rời khỏi nội dung và báo ngay cho thầy cô hoặc người lớn.'
      },
      {
        id: 'b6-3',
        topic: 'bai-6',
        tag: 'Bài 6: Thông tin trên Internet',
        question: 'Một người trên mạng gửi cho em thông tin lạ và bảo em chia sẻ ngay cho các bạn, nhưng em chưa biết thông tin đó có đúng không. Em nên làm gì?',
        options: [
          'Chia sẻ ngay cho cả lớp kẻo bị trễ',
          'Không chia sẻ vội; hỏi người lớn hoặc kiểm tra lại nguồn thông tin',
          'Gửi lại địa chỉ nhà và số điện thoại cho người đó để hỏi thêm',
          'Gửi tiếp thông tin đó cho người thân mà không cần kiểm tra'
        ],
        correctIdx: 1,
        explain: 'Với thông tin lạ chưa rõ đúng sai, tuyệt đối không chia sẻ vội mà cần hỏi người lớn hoặc kiểm tra nguồn tin.'
      },
      {
        id: 'b6-4',
        topic: 'bai-6',
        tag: 'Bài 6: Thông tin trên Internet',
        question: 'Một trang web hiện hình ảnh đáng sợ khi em đang tìm bài học và bạn muốn em gửi hình đó cho bạn. Em nên xử lí thế nào?',
        options: [
          'Không gửi hình, đóng trang web đó lại và báo cho người lớn hoặc giáo viên',
          'Chụp lại hình ảnh đó rồi gửi ngay cho bạn xem',
          'Bấm vào hình ảnh đáng sợ để xem trang web mở ra gì nữa',
          'Tải hình ảnh đó về lưu vào thư mục học tập'
        ],
        correctIdx: 0,
        explain: 'Không gửi hay phát tán hình ảnh đáng sợ; cần đóng trang web ngay và báo cho người lớn hoặc giáo viên.'
      },

      /* ----- BÀI 7: SẮP XẾP ĐỂ DỄ TÌM ----- */
      {
        id: 'b7-1',
        topic: 'bai-7',
        tag: 'Bài 7: Sắp xếp để dễ tìm',
        question: 'Cách sắp xếp nào giúp em dễ tìm đồ dùng học tập nhất?',
        options: [
          'Để tất cả đồ dùng lẫn lộn vào chung một chỗ',
          'Để mỗi đồ dùng ở một nơi bất kì',
          'Xếp đồ dùng theo từng nhóm và để đúng vị trí',
          'Để rải rác đồ dùng khắp mặt bàn và dưới ghế'
        ],
        correctIdx: 2,
        explain: 'Xếp đồ dùng theo từng nhóm có đặc điểm chung và để đúng vị trí giúp em tìm nhanh và dễ dàng hơn.'
      },
      {
        id: 'b7-2',
        topic: 'bai-7',
        tag: 'Bài 7: Sắp xếp để dễ tìm',
        question: 'Để dễ tìm sách khi cần đọc, em nên làm gì?',
        options: [
          'Xếp sách theo từng loại',
          'Để sách lộn xộn trên giá',
          'Giấu sách dưới bàn',
          'Xếp lẫn sách với đồ chơi trong cùng một thùng'
        ],
        correctIdx: 0,
        explain: 'Xếp sách theo từng loại (sách giáo khoa, truyện, sách tham khảo...) giúp tìm đúng quyển sách rất nhanh.'
      },

      /* ----- BÀI 8: SƠ ĐỒ HÌNH CÂY. TỔ CHỨC THÔNG TIN TRONG MÁY TÍNH ----- */
      {
        id: 'b8-1',
        topic: 'bai-8',
        tag: 'Bài 8: Sơ đồ hình cây',
        question: 'Lan lập sơ đồ hình cây cho góc học tập gồm: bút chì, bút mực, vở Toán, vở Tiếng Việt. Từ nút “Đồ dùng học tập” nên chia thành 2 nhánh nào và nhánh “Vở” gồm các nhánh con nào?',
        options: [
          'Hai nhánh “Bút chì” và “Vở Toán”; nhánh “Vở” gồm “Bút chì, bút mực”',
          'Hai nhánh “Bút” và “Vở”; nhánh “Vở” gồm “Vở Toán, vở Tiếng Việt”',
          'Hai nhánh “Vở” và “Bàn”; nhánh “Vở” gồm “Bút mực, vở Toán”',
          'Hai nhánh “Bút” và “Vở”; nhánh “Vở” gồm “Bút chì, bút mực”'
        ],
        correctIdx: 1,
        explain: 'Từ nút “Đồ dùng học tập” chia thành hai nhánh “Bút” và “Vở”; trong đó nhánh “Vở” gồm hai nhánh con là “Vở Toán” và “Vở Tiếng Việt”.'
      },
      {
        id: 'b8-2',
        topic: 'bai-8',
        tag: 'Bài 8: Sơ đồ hình cây',
        question: 'Minh lập sơ đồ hình cây cho đồ chơi gồm: ô tô, tàu hỏa, gấu bông, thỏ bông. Từ nút “Đồ chơi”, Minh nên chia thành hai nhánh nào?',
        options: [
          'Ô tô và gấu bông',
          'Tàu hỏa và thỏ bông',
          'Ô tô và thỏ bông',
          'Đồ chơi xe và thú bông'
        ],
        correctIdx: 3,
        explain: 'Ô tô, tàu hỏa thuộc nhóm “Đồ chơi xe”; gấu bông, thỏ bông thuộc nhóm “Thú bông” nên chia thành 2 nhánh “Đồ chơi xe” và “Thú bông” là hợp lí nhất.'
      },
      {
        id: 'b8-3',
        topic: 'bai-8',
        tag: 'Bài 8: Sơ đồ hình cây',
        question: 'Trong sơ đồ hình cây đồ chơi của Minh (gồm ô tô, tàu hỏa, gấu bông, thỏ bông), nhánh “Thú bông” nên có những nhánh con nào?',
        options: [
          'Ô tô, tàu hỏa',
          'Ô tô, gấu bông',
          'Gấu bông, thỏ bông',
          'Tàu hỏa, thỏ bông'
        ],
        correctIdx: 2,
        explain: 'Gấu bông và thỏ bông đều là thú bông nên là hai nhánh con của nhánh “Thú bông”.'
      }
    ]
  },

  /* =========================================================================
   * SLIDE 5: BA THẺ GHI NHỚ & TÌNH HUỐNG THƯ MỤC X2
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
      badge: 'Ý 3 • TRÊN MÁY TÍNH',
      title: 'Xếp tệp vào đúng thư mục',
      desc: 'Trên máy tính, xếp các tệp cùng loại vào đúng <strong>thư mục (Folder)</strong> giúp tìm lại bài học nhanh và gọn gàng hơn.',
      color: '#d97706',
      bg: '#fffbeb'
    }
  ],

  consolidationQuiz: [
    {
      id: 'folder-x2',
      tag: 'PTNLS 1.3.CB1b • Sắp xếp tệp',
      question: 'Tệp “Bai7_SapXep.docx” nên được lưu vào thư mục nào?',
      options: ['Anh_Lop_3', 'Nhac_Thieu_Nhi', 'Bai_Tap_Tin_Hoc', 'Để ngoài màn hình nền'],
      correctIdx: 2,
      points: 200,
      explain: 'Tệp bài tập Tin học được xếp vào thư mục Bai_Tap_Tin_Hoc để dễ tìm lại.'
    }
  ]
};
