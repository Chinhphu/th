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
   * SLIDE 4: ÔN TẬP CUỐI HỌC KÌ I — KHO 48 CÂU TRẮC NGHIỆM BÁM ĐỀ CƯƠNG
   * (Chia 4 đề x 12 câu đủ Bài 1 -> Bài 8; 24 câu bám trực tiếp đề cương + 24 câu mở rộng tương đương)
   * ========================================================================= */
  examReview: {
    points: 100,
    setSize: 12,
    totalSets: 4,
    questions: [
      /* ==================== ĐỀ 1 (12 CÂU • ĐỦ BÀI 1 -> BÀI 8) ==================== */
      {
        id: 'b1-1',
        set: 1,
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
        set: 1,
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
        id: 'b2-1',
        set: 1,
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
        id: 'b3-1',
        set: 1,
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
        set: 1,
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
        id: 'b4-1',
        set: 1,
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
        set: 1,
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
        id: 'b5-1',
        set: 1,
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
        id: 'b6-1',
        set: 1,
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
        set: 1,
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
        id: 'b7-1',
        set: 1,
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
        id: 'b8-1',
        set: 1,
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

      /* ==================== ĐỀ 2 (12 CÂU • ĐỦ BÀI 1 -> BÀI 8) ==================== */
      {
        id: 'b1-3',
        set: 2,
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
      {
        id: 'b2-2',
        set: 2,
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
        set: 2,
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
      {
        id: 'b3-3',
        set: 2,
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
      {
        id: 'b4-3',
        set: 2,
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
        set: 2,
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
      {
        id: 'b5-2',
        set: 2,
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
      {
        id: 'b6-3',
        set: 2,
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
        set: 2,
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
      {
        id: 'b7-2',
        set: 2,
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
      {
        id: 'b8-2',
        set: 2,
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
        set: 2,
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
      },

      /* ==================== ĐỀ 3 (12 CÂU MỞ RỘNG • ĐỦ BÀI 1 -> BÀI 8) ==================== */
      {
        id: 'b1-4',
        set: 3,
        topic: 'bai-1',
        tag: 'Bài 1: Thông tin và quyết định',
        question: 'Tiếng còi xe cứu hỏa và dòng chữ “Cấm vào” trên bảng thông báo lần lượt là thông tin dạng nào?',
        options: [
          'Dạng hình ảnh và dạng âm thanh',
          'Dạng âm thanh và dạng chữ',
          'Dạng chữ và dạng hình ảnh',
          'Cả hai đều là dạng hình ảnh'
        ],
        correctIdx: 1,
        explain: 'Tiếng còi xe là thông tin dạng âm thanh; dòng chữ “Cấm vào” trên bảng là thông tin dạng chữ.'
      },
      {
        id: 'b1-5',
        set: 3,
        topic: 'bai-1',
        tag: 'Bài 1: Thông tin và quyết định',
        question: 'Nhìn thấy biển báo “Trường học” vẽ hình hai bạn nhỏ đi bộ, bác tài xế cho xe chạy chậm lại. Đâu là quyết định của bác tài xế?',
        options: [
          'Biển báo “Trường học”',
          'Hình hai bạn nhỏ trên biển báo',
          'Chiếc xe đang chạy trên đường',
          'Cho xe chạy chậm lại'
        ],
        correctIdx: 3,
        explain: 'Biển báo là thông tin bác tài xế thu nhận được, còn việc “cho xe chạy chậm lại” là quyết định.'
      },
      {
        id: 'b2-4',
        set: 3,
        topic: 'bai-2',
        tag: 'Bài 2: Xử lí thông tin',
        question: 'Khi em bấm nút tăng âm lượng trên điều khiển ti vi và tiếng ti vi to lên, bộ phận nào đã xử lí thông tin đó?',
        options: [
          'Bàn tay của em',
          'Bộ xử lí trong ti vi',
          'Đôi tai của em',
          'Pin trong chiếc điều khiển'
        ],
        correctIdx: 1,
        explain: 'Tín hiệu từ điều khiển gửi tới được bộ xử lí trong ti vi xử lí để điều chỉnh âm lượng to lên.'
      },
      {
        id: 'b3-4',
        set: 3,
        topic: 'bai-3',
        tag: 'Bài 3: Máy tính và em',
        question: 'Quan sát hình máy tính để bàn dưới đây. Bộ phận số 2 và bộ phận số 3 lần lượt là gì?',
        visualType: 'desktop-parts',
        options: [
          'Màn hình và chuột',
          'Thân máy và bàn phím',
          'Bàn phím và thân máy',
          'Chuột và màn hình'
        ],
        correctIdx: 1,
        explain: 'Trên hình máy tính để bàn: số 2 là Thân máy (chứa bộ xử lí) và số 3 là Bàn phím.'
      },
      {
        id: 'b3-5',
        set: 3,
        topic: 'bai-3',
        tag: 'Bài 3: Máy tính và em',
        question: 'Trong bốn bộ phận cơ bản của máy tính để bàn, bộ phận nào giúp em điều khiển con trỏ trên màn hình để chọn, mở biểu tượng?',
        options: [
          'Màn hình',
          'Thân máy',
          'Chuột máy tính',
          'Loa ngoài'
        ],
        correctIdx: 2,
        explain: 'Chuột máy tính giúp điều khiển con trỏ trên màn hình để di chuyển, chọn và mở biểu tượng.'
      },
      {
        id: 'b4-5',
        set: 3,
        topic: 'bai-4',
        tag: 'Bài 4: Làm việc với máy tính',
        question: 'Quan sát các biểu tượng trên màn hình nền. Để mở phần mềm trình chiếu Microsoft PowerPoint, em nháy đúp chuột vào biểu tượng nào?',
        visualType: 'desktop-icons',
        options: [
          'Hình 1 (biểu tượng chữ P màu cam)',
          'Hình 2 (biểu tượng thư mục màu vàng)',
          'Hình 3 (biểu tượng chữ W màu xanh)',
          'Hình 4 (biểu tượng bảng vẽ màu xanh lá)'
        ],
        correctIdx: 0,
        explain: 'Biểu tượng chữ P màu cam (Hình 1) là phần mềm trình chiếu Microsoft PowerPoint.'
      },
      {
        id: 'b4-6',
        set: 3,
        topic: 'bai-4',
        tag: 'Bài 4: Làm việc với máy tính',
        question: 'Bạn Mai ngồi lệch người và để mắt quá gần màn hình khi học Tin học. Em nên khuyên Mai sửa tư thế như thế nào cho đúng?',
        options: [
          'Cúi thấp đầu xuống sát bàn phím hơn nữa',
          'Ngồi thẳng lưng, không lệch người và để mắt cách màn hình khoảng 50–80 cm',
          'Co hai chân lên ghế và nghiêng người về phía màn hình',
          'Nằm tì ngực lên cạnh bàn để đỡ mỏi lưng'
        ],
        correctIdx: 1,
        explain: 'Ngồi thẳng lưng, đặt hai chân trên mặt sàn và giữ mắt cách màn hình khoảng 50–80 cm giúp bảo vệ mắt và cột sống.'
      },
      {
        id: 'b5-3',
        set: 3,
        topic: 'bai-5',
        tag: 'Bài 5: Sử dụng bàn phím',
        question: 'Quan sát hình bàn phím dưới đây. Hàng phím chứa các phím Q, W, E, R, T, Y, U, I, O, P nằm ngay phía trên hàng phím cơ sở gọi là hàng phím nào?',
        visualType: 'keyboard-fj',
        options: [
          'Hàng phím dưới',
          'Hàng phím cơ sở',
          'Hàng phím trên',
          'Hàng phím số'
        ],
        correctIdx: 2,
        explain: 'Hàng phím chứa Q, W, E, R, T, Y, U, I, O, P nằm ngay phía trên hàng phím cơ sở gọi là hàng phím trên.'
      },
      {
        id: 'b6-5',
        set: 3,
        topic: 'bai-6',
        tag: 'Bài 6: Thông tin trên Internet',
        question: 'Phát biểu nào dưới đây là SAI khi học sinh lớp 3 tìm hiểu thông tin trên Internet?',
        options: [
          'Mai có thể tìm bài hát thiếu nhi trên Internet để nghe giải trí',
          'Nam có thể tìm video hướng dẫn vẽ tranh thiếu nhi trên Internet',
          'Học sinh nên xem mọi video xuất hiện trên Internet, kể cả video không phù hợp lứa tuổi',
          'Khi gặp nội dung đáng sợ trên Internet, em cần đóng lại và báo người lớn'
        ],
        correctIdx: 2,
        explain: 'Trên Internet có nhiều nội dung không phù hợp với trẻ em; học sinh chỉ nên xem nội dung lành mạnh, phù hợp lứa tuổi.'
      },
      {
        id: 'b6-6',
        set: 3,
        topic: 'bai-6',
        tag: 'Bài 6: Thông tin trên Internet',
        question: 'Khi đang tìm tư liệu học tập trên Internet, màn hình bật ra cửa sổ quảng cáo có hình ảnh bạo lực, đáng sợ. Em nên làm gì?',
        options: [
          'Bấm vào cửa sổ quảng cáo đó xem thử là trò chơi gì',
          'Đóng ngay cửa sổ đó lại và báo cho bố mẹ hoặc thầy cô giáo',
          'Gọi các bạn xung quanh lại cùng xem',
          'Nhập họ tên và địa chỉ nhà để tắt quảng cáo'
        ],
        correctIdx: 1,
        explain: 'Khi xuất hiện hình ảnh bạo lực hay quảng cáo lạ, cần đóng ngay và báo cho người lớn đáng tin cậy.'
      },
      {
        id: 'b7-3',
        set: 3,
        topic: 'bai-7',
        tag: 'Bài 7: Sắp xếp để dễ tìm',
        question: 'Vì sao khi sắp xếp quần áo trong tủ hoặc đồ dùng học tập trên bàn, chúng ta nên phân loại theo từng nhóm có đặc điểm chung?',
        options: [
          'Để tủ quần áo chứa được ít đồ hơn',
          'Để tìm kiếm đồ vật nhanh hơn và dễ dàng hơn khi cần',
          'Để giấu đồ dùng đi không ai thấy',
          'Để không cần dọn dẹp bàn học nữa'
        ],
        correctIdx: 1,
        explain: 'Phân loại theo đặc điểm chung giúp sắp xếp khoa học, từ đó tìm kiếm đồ vật nhanh chóng và dễ dàng hơn.'
      },
      {
        id: 'b8-4',
        set: 3,
        topic: 'bai-8',
        tag: 'Bài 8: Sơ đồ hình cây',
        question: 'Trong sơ đồ hình cây góc học tập của Lan (gồm bút chì, bút mực, vở Toán, vở Tiếng Việt), nhánh “Bút” nên có những nhánh con nào?',
        options: [
          'Bút chì, bút mực',
          'Vở Toán, vở Tiếng Việt',
          'Bút chì, vở Toán',
          'Bút mực, vở Tiếng Việt'
        ],
        correctIdx: 0,
        explain: 'Nhánh “Bút” chứa các loại bút nên gồm hai nhánh con là “Bút chì” và “Bút mực”.'
      },

      /* ==================== ĐỀ 4 (12 CÂU MỞ RỘNG • ĐỦ BÀI 1 -> BÀI 8) ==================== */
      {
        id: 'b1-6',
        set: 4,
        topic: 'bai-1',
        tag: 'Bài 1: Thông tin và quyết định',
        question: 'Nghe mẹ gọi “Con ơi, vào ăn cơm thôi!”, bé Minh cất đồ chơi rồi rửa tay vào bàn ăn. Thông tin Minh thu nhận là gì và thuộc dạng nào?',
        options: [
          'Lời gọi của mẹ — dạng âm thanh',
          'Việc Minh cất đồ chơi — dạng hình ảnh',
          'Mâm cơm trên bàn — dạng chữ',
          'Việc Minh rửa tay — dạng âm thanh'
        ],
        correctIdx: 0,
        explain: 'Lời gọi của mẹ là thông tin dạng âm thanh; còn việc cất đồ chơi và rửa tay vào bàn ăn là quyết định của Minh.'
      },
      {
        id: 'b2-5',
        set: 4,
        topic: 'bai-2',
        tag: 'Bài 2: Xử lí thông tin',
        question: 'Nghe tiếng trống vào lớp, Hà nhanh chóng xếp hàng đi vào phòng học. Thông tin Hà thu nhận và kết quả xử lí thông tin lần lượt là gì?',
        options: [
          'Tiếng trống vào lớp — Quyết định xếp hàng vào phòng học',
          'Hà xếp hàng vào lớp — Tiếng trống vào lớp',
          'Phòng học lớp 3 — Quyết định ra sân chơi',
          'Bộ đồng phục — Tiếng trống trường'
        ],
        correctIdx: 0,
        explain: 'Hà thu nhận thông tin “tiếng trống vào lớp” và kết quả xử lí của bộ não là “quyết định xếp hàng vào phòng học”.'
      },
      {
        id: 'b2-6',
        set: 4,
        topic: 'bai-2',
        tag: 'Bài 2: Xử lí thông tin',
        question: 'Thấy trời tối sầm và gió thổi mạnh, bố đóng các cửa sổ trong nhà lại. Thông tin bố thu nhận và kết quả xử lí thông tin lần lượt là gì?',
        options: [
          'Các cửa sổ trong nhà — Trời tối sầm',
          'Bố đóng cửa sổ — Gió thổi mạnh',
          'Trời tối sầm, gió thổi mạnh — Quyết định đóng các cửa sổ',
          'Cơn gió ngoài sân — Bố đứng trong nhà'
        ],
        correctIdx: 2,
        explain: 'Thông tin bố thu nhận là “trời tối sầm, gió thổi mạnh” và kết quả xử lí thông tin là “quyết định đóng các cửa sổ”.'
      },
      {
        id: 'b3-6',
        set: 4,
        topic: 'bai-3',
        tag: 'Bài 3: Máy tính và em',
        question: 'Bộ phận nào của máy tính để bàn chứa bộ xử lí và điều khiển hoạt động của toàn bộ máy tính?',
        options: [
          'Thân máy',
          'Bàn phím',
          'Màn hình',
          'Chuột máy tính'
        ],
        correctIdx: 0,
        explain: 'Thân máy chứa bộ xử lí — là bộ phận xử lí thông tin và điều khiển hoạt động của máy tính.'
      },
      {
        id: 'b4-7',
        set: 4,
        topic: 'bai-4',
        tag: 'Bài 4: Làm việc với máy tính',
        question: 'Phát biểu nào dưới đây là SAI khi nói về tư thế và thao tác làm việc với máy tính?',
        options: [
          'Khi ngồi dùng máy tính, em nên đặt hai chân thoải mái trên mặt sàn',
          'Nháy đúp chuột là nhấn nhanh 2 lần liên tiếp nút trái chuột để mở biểu tượng',
          'Kéo thả chuột là giữ nút trái, di chuyển chuột đến vị trí mới rồi thả tay',
          'Khi dùng máy tính, em nên đưa mắt thật sát màn hình để nhìn rõ chữ hơn'
        ],
        correctIdx: 3,
        explain: 'Đưa mắt sát màn hình là SAI vì dễ gây mỏi mắt và cận thị; mắt cần cách màn hình khoảng 50–80 cm.'
      },
      {
        id: 'b4-8',
        set: 4,
        topic: 'bai-4',
        tag: 'Bài 4: Làm việc với máy tính',
        question: 'Khi muốn mở một thư mục hoặc phần mềm trên màn hình nền máy tính, thao tác chuột nào là ĐÚNG?',
        options: [
          'Nháy nút phải chuột một lần vào khoảng trống',
          'Kéo chuột ra khỏi màn hình',
          'Di chuyển con trỏ vào biểu tượng rồi nháy đúp nút trái chuột',
          'Gõ liên tiếp vào phím cách (Space)'
        ],
        correctIdx: 2,
        explain: 'Để mở thư mục hoặc phần mềm trên màn hình nền, em đưa con trỏ chuột tới biểu tượng đó rồi nháy đúp nút trái chuột.'
      },
      {
        id: 'b5-4',
        set: 4,
        topic: 'bai-5',
        tag: 'Bài 5: Sử dụng bàn phím',
        question: 'Khi đặt tay đúng chuẩn ở vị trí xuất phát trên hàng phím cơ sở, bốn ngón tay trái (trừ ngón cái) đặt lên các phím nào và hai ngón cái đặt lên phím nào?',
        options: [
          'Phím Q, W, E, R và phím Enter',
          'Phím Z, X, C, V và phím Shift',
          'Phím 1, 2, 3, 4 và phím Backspace',
          'Phím A, S, D, F và phím cách (Space)'
        ],
        correctIdx: 3,
        explain: 'Bốn ngón tay trái đặt trên A, S, D, F (ngón trỏ ở F); bốn ngón tay phải đặt trên J, K, L, ; (ngón trỏ ở J); hai ngón cái đặt lên phím cách (Space).'
      },
      {
        id: 'b6-7',
        set: 4,
        topic: 'bai-6',
        tag: 'Bài 6: Thông tin trên Internet',
        question: 'Một tin nhắn từ người lạ trên mạng gửi đường link kèm lời nhắn: “Gửi ngay cho 10 bạn để nhận quà miễn phí!”. Em nên xử lí thế nào?',
        options: [
          'Không bấm vào đường link, không gửi tiếp và hỏi ý kiến người lớn',
          'Gửi ngay cho 10 bạn trong lớp để nhận quà',
          'Bấm vào đường link rồi điền số điện thoại của bố mẹ',
          'Lưu đường link đó lại để hôm sau mở xem'
        ],
        correctIdx: 0,
        explain: 'Không bấm link lạ và không chia sẻ tin nhắn chưa kiểm chứng từ người lạ; hãy hỏi ý kiến bố mẹ hoặc thầy cô.'
      },
      {
        id: 'b6-8',
        set: 4,
        topic: 'bai-6',
        tag: 'Bài 6: Thông tin trên Internet',
        question: 'Nội dung nào dưới đây trên Internet là PHÙ HỢP và AN TOÀN cho học sinh lớp 3?',
        options: [
          'Video có cảnh đánh nhau, hù dọa đáng sợ',
          'Tin nhắn lạ yêu cầu gửi ảnh gia đình và địa chỉ nhà',
          'Trang web bắt nhập mật khẩu tài khoản của bố mẹ',
          'Trang web học tiếng Anh thiếu nhi và video hướng dẫn gấp giấy thủ công'
        ],
        correctIdx: 3,
        explain: 'Nội dung học tập, thiếu nhi, thủ công là lành mạnh, an toàn và phù hợp với lứa tuổi học sinh lớp 3.'
      },
      {
        id: 'b7-4',
        set: 4,
        topic: 'bai-7',
        tag: 'Bài 7: Sắp xếp để dễ tìm',
        question: 'Trong cửa hàng siêu thị, cách sắp xếp hàng hóa nào sau đây giúp người mua tìm đồ nhanh nhất?',
        options: [
          'Bày lẫn lộn rau củ, sữa, xà phòng và bánh kẹo chung một kệ',
          'Xếp tất cả hàng hóa vào một thùng lớn duy nhất',
          'Để mỗi món đồ ở một góc ngẫu nhiên trong cửa hàng',
          'Phân chia theo từng khu vực riêng: bánh kẹo, đồ uống, rau củ, đồ dùng gia đình'
        ],
        correctIdx: 3,
        explain: 'Chia khu vực theo từng nhóm mặt hàng cùng loại là cách sắp xếp hợp lí giúp người mua tìm kiếm rất nhanh.'
      },
      {
        id: 'b8-5',
        set: 4,
        topic: 'bai-8',
        tag: 'Bài 8: Sơ đồ hình cây',
        question: 'Trong sơ đồ hình cây đồ chơi của Minh (gồm ô tô, tàu hỏa, gấu bông, thỏ bông), nhánh “Đồ chơi xe” nên có những nhánh con nào?',
        options: [
          'Gấu bông, thỏ bông',
          'Ô tô, tàu hỏa',
          'Ô tô, gấu bông',
          'Tàu hỏa, thỏ bông'
        ],
        correctIdx: 1,
        explain: 'Ô tô và tàu hỏa đều thuộc nhóm xe nên là hai nhánh con của nhánh “Đồ chơi xe”.'
      },
      {
        id: 'b8-6',
        set: 4,
        topic: 'bai-8',
        tag: 'Bài 8: Sơ đồ hình cây',
        question: 'Trên máy tính, để tổ chức gọn gàng các bài tập của các môn học theo sơ đồ hình cây, trong thư mục Hoc_Tap em nên tạo các thư mục con nào?',
        options: [
          'Lưu tất cả lẫn lộn ngoài màn hình nền',
          'Bỏ toàn bộ bài tập vào thư mục Tro_Choi',
          'Tạo các thư mục con theo từng môn: Toan, Tieng_Viet, Tin_Hoc',
          'Chỉ tạo một thư mục trống rồi không lưu gì vào đó'
        ],
        correctIdx: 2,
        explain: 'Tổ chức thư mục con theo từng môn học trong thư mục Hoc_Tap giống sơ đồ hình cây giúp tìm lại bài học nhanh và gọn gàng.'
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
