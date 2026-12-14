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
   * SLIDE 4: ÔN BÀI THI CUỐI HỌC KÌ I — KHO 24 CÂU TRẮC NGHIỆM BÁM MA TRẬN
   * (3 câu x 8 bài: Bài 1 -> Bài 8, đủ Mức 1, Mức 2, Mức 3 theo Bản đặc tả)
   * ========================================================================= */
  examReview: {
    points: 100,
    questions: [
      /* ----- BÀI 1: THÔNG TIN VÀ QUYẾT ĐỊNH (MỨC 1) ----- */
      {
        id: 'b1-1',
        topic: 'bai-1',
        tag: 'Bài 1: Thông tin và quyết định • Mức 1',
        question: 'Nghe tiếng trống trường báo giờ ra chơi, em gấp sách vở ra sân chơi. Đâu là thông tin em thu nhận và thuộc dạng nào?',
        options: [
          'A. Tiếng trống trường — dạng âm thanh',
          'B. Tiếng trống trường — dạng hình ảnh',
          'C. Việc em ra sân chơi — dạng chữ',
          'D. Quyển sách vở — dạng âm thanh'
        ],
        correctIdx: 0,
        explain: 'Tiếng trống trường là thông tin dạng âm thanh; việc em gấp sách ra sân chơi là quyết định.'
      },
      {
        id: 'b1-2',
        topic: 'bai-1',
        tag: 'Bài 1: Thông tin và quyết định • Mức 1',
        question: 'Thấy bầu trời nhiều mây đen kéo đến, mẹ mang theo áo mưa khi đi làm. Trong tình huống này, đâu là quyết định của mẹ?',
        options: [
          'A. Bầu trời nhiều mây đen',
          'B. Mang theo áo mưa',
          'C. Tiếng sấm trên trời',
          'D. Cơn mưa sắp rơi'
        ],
        correctIdx: 1,
        explain: 'Mây đen là thông tin dạng hình ảnh, còn việc mang theo áo mưa là quyết định của mẹ.'
      },
      {
        id: 'b1-3',
        topic: 'bai-1',
        tag: 'Bài 1: Thông tin và quyết định • Mức 1',
        question: 'Biển báo giao thông vẽ hình người đi bộ sang đường thuộc dạng thông tin nào?',
        options: [
          'A. Dạng âm thanh',
          'B. Dạng chữ',
          'C. Dạng hình ảnh',
          'D. Chỉ có dạng âm thanh'
        ],
        correctIdx: 2,
        explain: 'Biển báo vẽ hình người đi bộ cung cấp thông tin ở dạng hình ảnh.'
      },

      /* ----- BÀI 2: XỬ LÍ THÔNG TIN (MỨC 1 & MỨC 2) ----- */
      {
        id: 'b2-1',
        topic: 'bai-2',
        tag: 'Bài 2: Xử lí thông tin • Mức 1',
        question: 'Khi thấy đèn giao thông chuyển màu đỏ, bộ phận nào của con người xử lí thông tin để quyết định dừng xe lại?',
        options: [
          'A. Đôi mắt',
          'B. Đôi tai',
          'C. Bộ não',
          'D. Đôi tay'
        ],
        correctIdx: 2,
        explain: 'Đôi mắt thu nhận thông tin đèn đỏ, còn bộ não xử lí thông tin và đưa ra quyết định dừng lại.'
      },
      {
        id: 'b2-2',
        topic: 'bai-2',
        tag: 'Bài 2: Xử lí thông tin • Mức 2',
        question: 'Khi em bấm nút bật trên điều khiển ti vi và màn hình ti vi sáng lên, kết quả xử lí thông tin của ti vi là gì?',
        options: [
          'A. Ngón tay em bấm nút',
          'B. Màn hình ti vi sáng lên và chiếu chương trình',
          'C. Chiếc điều khiển ti vi',
          'D. Tín hiệu từ điều khiển gửi tới ti vi'
        ],
        correctIdx: 1,
        explain: 'Tín hiệu điều khiển là thông tin đầu vào; màn hình ti vi sáng lên là kết quả xử lí thông tin.'
      },
      {
        id: 'b2-3',
        topic: 'bai-2',
        tag: 'Bài 2: Xử lí thông tin • Mức 2',
        question: 'Trên chiếc máy tính cầm tay, khi em bấm phép tính 5 + 3 =, máy hiện số 8. Thông tin máy thu nhận là gì?',
        options: [
          'A. Phép tính 5 + 3 = em vừa bấm',
          'B. Số 8 hiện trên màn hình',
          'C. Pin bên trong máy tính',
          'D. Vỏ nhựa của máy tính'
        ],
        correctIdx: 0,
        explain: 'Phép tính 5 + 3 = là thông tin thu nhận; số 8 hiện trên màn hình là kết quả xử lí.'
      },

      /* ----- BÀI 3: MÁY TÍNH VÀ EM (MỨC 1) ----- */
      {
        id: 'b3-1',
        topic: 'bai-3',
        tag: 'Bài 3: Máy tính và em • Mức 1',
        question: 'Bốn bộ phận cơ bản của máy tính để bàn gồm những bộ phận nào?',
        options: [
          'A. Màn hình, loa, máy in, bàn phím',
          'B. Thân máy, màn hình, bàn phím, chuột',
          'C. Màn hình, tai nghe, chuột, loa',
          'D. Thân máy, máy chiếu, bàn phím, máy in'
        ],
        correctIdx: 1,
        explain: 'Bốn bộ phận cơ bản của máy tính để bàn là thân máy, màn hình, bàn phím và chuột.'
      },
      {
        id: 'b3-2',
        topic: 'bai-3',
        tag: 'Bài 3: Máy tính và em • Mức 1',
        question: 'Bộ phận nào của máy tính có chức năng hiển thị kết quả làm việc (chữ, hình ảnh, video) cho người dùng xem?',
        options: [
          'A. Bàn phím',
          'B. Chuột máy tính',
          'C. Màn hình',
          'D. Thân máy'
        ],
        correctIdx: 2,
        explain: 'Màn hình là bộ phận hiển thị kết quả làm việc của máy tính.'
      },
      {
        id: 'b3-3',
        topic: 'bai-3',
        tag: 'Bài 3: Máy tính và em • Mức 1',
        question: 'Bộ phận nào của máy tính chứa bộ xử lí và điều khiển hoạt động của toàn bộ máy tính?',
        options: [
          'A. Thân máy',
          'B. Chuột máy tính',
          'C. Màn hình',
          'D. Bàn phím'
        ],
        correctIdx: 0,
        explain: 'Thân máy chứa bộ xử lí — được ví như “bộ não” của máy tính.'
      },

      /* ----- BÀI 4: LÀM VIỆC VỚI MÁY TÍNH (MỨC 1 & MỨC 2) ----- */
      {
        id: 'b4-1',
        topic: 'bai-4',
        tag: 'Bài 4: Làm việc với máy tính • Mức 1',
        question: 'Tư thế ngồi nào dưới đây là ĐÚNG khi làm việc với máy tính?',
        options: [
          'A. Ngồi cúi sát màn hình để nhìn rõ chữ',
          'B. Ngồi thẳng lưng, vai thả lỏng, mắt ngang tầm màn hình',
          'C. Ngồi nghiêng người, gác chân lên bàn',
          'D. Ngồi thật xa màn hình, vươn cổ nhìn tới trước'
        ],
        correctIdx: 1,
        explain: 'Ngồi thẳng lưng, mắt ngang tầm và cách màn hình 50–80 cm giúp bảo vệ mắt và cột sống.'
      },
      {
        id: 'b4-2',
        topic: 'bai-4',
        tag: 'Bài 4: Làm việc với máy tính • Mức 1',
        question: 'Thao tác nhấn nhanh 2 lần liên tiếp vào nút trái chuột rồi thả ngón tay ra được gọi là gì?',
        options: [
          'A. Nháy chuột',
          'B. Nháy nút phải chuột',
          'C. Nháy đúp chuột',
          'D. Kéo thả chuột'
        ],
        correctIdx: 2,
        explain: 'Nhấn nhanh 2 lần liên tiếp nút trái chuột gọi là nháy đúp chuột (thường dùng để mở phần mềm hoặc tệp).'
      },
      {
        id: 'b4-3',
        topic: 'bai-4',
        tag: 'Bài 4: Làm việc với máy tính • Mức 2',
        question: 'Nếu tay đang bị ướt hoặc thấy dây điện máy tính bị hở vỏ nhựa, em nên làm gì để đảm bảo an toàn?',
        options: [
          'A. Lau khô tay sơ qua rồi tự quấn dây điện lại',
          'B. Không chạm vào dây điện hay máy tính và báo ngay cho người lớn',
          'C. Dùng khăn ướt lau chỗ dây bị hở',
          'D. Vẫn bật máy tính dùng bình thường'
        ],
        correctIdx: 1,
        explain: 'Tuyệt đối không chạm vào thiết bị điện khi tay ướt hoặc dây bị hở; phải báo ngay cho thầy cô hoặc bố mẹ.'
      },

      /* ----- BÀI 5: SỬ DỤNG BÀN PHÍM (MỨC 1) ----- */
      {
        id: 'b5-1',
        topic: 'bai-5',
        tag: 'Bài 5: Sử dụng bàn phím • Mức 1',
        question: 'Trên hàng phím cơ sở, hai phím có gai giúp em đặt đúng hai ngón tay trỏ là hai phím nào?',
        options: [
          'A. Phím A và S',
          'B. Phím F và J',
          'C. Phím G và H',
          'D. Phím K và L'
        ],
        correctIdx: 1,
        explain: 'Hai phím F và J nằm trên hàng phím cơ sở và có gai nổi để đặt hai ngón tay trỏ.'
      },
      {
        id: 'b5-2',
        topic: 'bai-5',
        tag: 'Bài 5: Sử dụng bàn phím • Mức 1',
        question: 'Hàng phím chứa các phím A, S, D, F, G, H, J, K, L, ; được gọi là hàng phím nào?',
        options: [
          'A. Hàng phím số',
          'B. Hàng phím trên',
          'C. Hàng phím cơ sở',
          'D. Hàng phím dưới'
        ],
        correctIdx: 2,
        explain: 'Hàng phím chứa A, S, D, F, G, H, J, K, L, ; là hàng phím cơ sở (vị trí xuất phát của các ngón tay).'
      },
      {
        id: 'b5-3',
        topic: 'bai-5',
        tag: 'Bài 5: Sử dụng bàn phím • Mức 1',
        question: 'Khi đặt tay đúng chuẩn trên hàng phím cơ sở, hai ngón tay cái của em đặt lên phím nào?',
        options: [
          'A. Phím Enter',
          'B. Phím Shift',
          'C. Phím cách (Space)',
          'D. Phím Backspace'
        ],
        correctIdx: 2,
        explain: 'Hai ngón tay cái luôn đặt nhẹ lên phím cách (Space) ở hàng phím dưới cùng.'
      },

      /* ----- BÀI 6: KHÁM PHÁ THÔNG TIN TRÊN INTERNET (MỨC 2 & MỨC 3) ----- */
      {
        id: 'b6-1',
        topic: 'bai-6',
        tag: 'Bài 6: Thông tin trên Internet • Mức 2',
        question: 'Nội dung nào dưới đây trên Internet là PHÙ HỢP với học sinh lớp 3?',
        options: [
          'A. Video hướng dẫn gấp giấy thủ công và bài học tiếng Anh thiếu nhi',
          'B. Trang web có hình ảnh bạo lực, rùng rợn',
          'C. Lời mời nhập mật khẩu tài khoản ngân hàng của bố mẹ để nhận quà',
          'D. Tin nhắn người lạ rủ gặp mặt riêng ngoài cổng trường'
        ],
        correctIdx: 0,
        explain: 'Nội dung học tập, thủ công, thiếu nhi là lành mạnh và phù hợp với lứa tuổi học sinh lớp 3.'
      },
      {
        id: 'b6-2',
        topic: 'bai-6',
        tag: 'Bài 6: Thông tin trên Internet • Mức 3',
        question: 'Khi đang xem bài học trên Internet, bỗng hiện ra trang web có hình ảnh lạ, không phù hợp lứa tuổi, em nên làm gì?',
        options: [
          'A. Bấm vào xem thử cho biết',
          'B. Chia sẻ cho bạn cùng xem',
          'C. Nhập tên và số điện thoại của mình vào',
          'D. Đóng ngay trang web và báo cho bố mẹ hoặc thầy cô'
        ],
        correctIdx: 3,
        explain: 'Khi gặp nội dung không phù hợp hoặc đáng ngờ trên Internet, cần đóng ngay và báo cho người lớn.'
      },
      {
        id: 'b6-3',
        topic: 'bai-6',
        tag: 'Bài 6: Thông tin trên Internet • Mức 3',
        question: 'Màn hình hiện tin nhắn lạ báo “Em trúng thưởng xe đạp, hãy bấm vào link và gửi địa chỉ nhà ngay!”. Em nên xử lí thế nào?',
        options: [
          'A. Bấm vào link và điền địa chỉ nhà để nhận quà',
          'B. Gửi ảnh thẻ học sinh cho người gửi tin nhắn',
          'C. Không bấm vào link, không cung cấp thông tin cá nhân và báo người lớn',
          'D. Chuyển tiếp link đó cho cả lớp cùng bấm'
        ],
        correctIdx: 2,
        explain: 'Tin nhắn trúng thưởng đòi thông tin cá nhân là dấu hiệu lừa đảo; không bấm link và báo ngay cho người lớn.'
      },

      /* ----- BÀI 7: SẮP XẾP ĐỂ DỄ TÌM (MỨC 1) ----- */
      {
        id: 'b7-1',
        topic: 'bai-7',
        tag: 'Bài 7: Sắp xếp để dễ tìm • Mức 1',
        question: 'Vì sao chúng ta nên sắp xếp sách vở, đồ dùng học tập theo từng nhóm gọn gàng?',
        options: [
          'A. Để chiếc cặp nặng hơn',
          'B. Để tìm kiếm nhanh hơn và dễ dàng hơn khi cần',
          'C. Để không cần dùng đến sách vở nữa',
          'D. Để giấu đồ dùng đi cho khó thấy'
        ],
        correctIdx: 1,
        explain: 'Sắp xếp hợp lí theo nhóm giúp tìm kiếm đồ vật, thông tin nhanh chóng và dễ dàng hơn.'
      },
      {
        id: 'b7-2',
        topic: 'bai-7',
        tag: 'Bài 7: Sắp xếp để dễ tìm • Mức 1',
        question: 'Muốn sắp xếp sách trong thư viện lớp học cho dễ tìm, cách phân loại nào dưới đây là hợp lí nhất?',
        options: [
          'A. Xếp lẫn lộn tất cả vào chung một thùng lớn',
          'B. Chia theo từng nhóm: Sách giáo khoa, Truyện tranh, Sách tham khảo',
          'C. Để rải rác khắp các góc lớp',
          'D. Chỉ xếp theo màu giấy bên trong trang sách'
        ],
        correctIdx: 1,
        explain: 'Phân loại theo đặc điểm chung (loại sách) giúp dễ dàng tìm đúng quyển sách cần đọc.'
      },
      {
        id: 'b7-3',
        topic: 'bai-7',
        tag: 'Bài 7: Sắp xếp để dễ tìm • Mức 1',
        question: 'Trong tủ lạnh nhà em, cách sắp xếp nào hợp lí để mẹ tìm thực phẩm nhanh nhất?',
        options: [
          'A. Bỏ lẫn thịt cá sống, rau củ và trái cây vào chung một túi',
          'B. Chia riêng từng ngăn: thịt cá, rau củ, trái cây, đồ uống',
          'C. Xếp chồng hết lên nhau ở một ngăn duy nhất',
          'D. Bỏ tất cả đồ ăn ra ngoài bàn'
        ],
        correctIdx: 1,
        explain: 'Chia từng ngăn theo nhóm thực phẩm cùng loại vừa sạch sẽ vừa giúp tìm kiếm rất nhanh.'
      },

      /* ----- BÀI 8: SƠ ĐỒ HÌNH CÂY. TỔ CHỨC THÔNG TIN TRONG MÁY TÍNH (MỨC 3) ----- */
      {
        id: 'b8-1',
        topic: 'bai-8',
        tag: 'Bài 8: Sơ đồ hình cây • Mức 3',
        question: 'Để tổ chức gọn gàng các tệp học tập trên máy tính theo sơ đồ hình cây, trong thư mục Hoc_Tap em nên tạo các thư mục con nào?',
        options: [
          'A. Lưu tất cả lẫn lộn ngoài màn hình nền',
          'B. Tạo các thư mục con theo từng môn: Toan, Tieng_Viet, Tin_Hoc',
          'C. Tạo 10 thư mục trống có tên giống hệt nhau',
          'D. Đặt tất cả bài tập vào thư mục Tro_Choi'
        ],
        correctIdx: 1,
        explain: 'Chia thư mục Hoc_Tap thành các nhánh con theo từng môn giống sơ đồ hình cây giúp tìm bài cực nhanh.'
      },
      {
        id: 'b8-2',
        topic: 'bai-8',
        tag: 'Bài 8: Sơ đồ hình cây • Mức 3',
        question: 'Sơ đồ hình cây phân loại “Con vật” có 2 nhánh: “Sống trên cạn” và “Sống dưới nước”. Nhánh “Sống dưới nước” nên chứa nhóm nào?',
        options: [
          'A. Con voi, con mèo, con gà',
          'B. Cá heo, con tôm, bạch tuộc',
          'C. Con chó, cá mập, con ngựa',
          'D. Sư tử, con thỏ, con cua'
        ],
        correctIdx: 1,
        explain: 'Cá heo, con tôm và bạch tuộc đều sống dưới nước nên bố trí vào cùng nhánh “Sống dưới nước” là hợp lí.'
      },
      {
        id: 'b8-3',
        topic: 'bai-8',
        tag: 'Bài 8: Sơ đồ hình cây • Mức 3',
        question: 'Trong sơ đồ hình cây “Đồ dùng học tập” gồm 2 nhánh “Sách vở” và “Dụng cụ viết – vẽ”. Món nào xếp vào nhánh “Dụng cụ viết – vẽ” là ĐÚNG?',
        options: [
          'A. Sách Tin học 3',
          'B. Vở ô li',
          'C. Bút chì và bút màu',
          'D. Truyện cổ tích'
        ],
        correctIdx: 2,
        explain: 'Bút chì và bút màu thuộc nhóm “Dụng cụ viết – vẽ”, còn sách và vở thuộc nhánh “Sách vở”.'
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
