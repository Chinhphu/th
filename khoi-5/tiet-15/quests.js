/**
 * Tiết 15 Khối 5 – ÔN TẬP KIỂM TRA CUỐI HỌC KÌ I (Bài 1 → Bài 7)
 * Cơ chế: THI ĐUA SONG SONG CÔNG BẰNG 100% (Mọi tổ cùng chốt đáp án MỌI câu — không bốc ô may rủi, không cướp lượt)
 *
 * Bám sát 100% Ma trận & Bản đặc tả Đề kiểm tra cuối Học kì I – Môn Tin học lớp 5 (2026–2027):
 *   - Chặng 1 (12 câu TNKQ · Bài 1 → Bài 7):
 *       + 10 câu Mức 1 (+100 Xu cho mỗi tổ đúng) + 2 câu Mức 2 tình huống Bài 3 & Bài 5 (+200 Xu cho mỗi tổ đúng).
 *       + Mọi tổ (2–6 tổ) đều làm đủ 12/12 câu trên cùng một đề → công bằng tuyệt đối.
 *   - Chặng 2 (Vòng Boss Thực Hành · Ban Giám Khảo Soi Lỗi Song Song):
 *       + Boss 1 (Câu 13 · Bài 4 · Mức 2): Thực hành Cây thư mục OnTap_Lop5 + Soi lỗi song song & câu bẫy cấp thư mục.
 *       + Boss 2 (Câu 14 · Bài 7 · Mức 3): Hoàn thiện văn bản Word "Ngày Tết" + Sàn Ban Giám Khảo soi lỗi song song + tự chấm XML.
 *
 * Nguồn dữ liệu duy nhất (Single Source of Truth) — 100% offline, không CDN.
 * Kế thừa OoxmlCore.SimpleZipBuilder (shared/js/ooxml-core.js) & DocxGrader.loadDocument (shared/js/docx-grader.js).
 */
(function (window) {
  'use strict';

  // =========================================================================
  // 1. SLIDE 1 — TÌNH HUỐNG KHỞI ĐỘNG (HOOK · CHỈ GHI LOG TT27, KHÔNG CỘNG XU TỔ)
  // =========================================================================
  const WARMUP_HOOK = {
    badge: '🛡️ KHỞI ĐỘNG • ~2 PHÚT • CHỈ GHI NHẬN PHÁT BIỂU CÁ NHÂN',
    title: '🚀 Tổng Duyệt Kiểm Tra Cuối Học Kì I',
    story: 'Tuần sau lớp mình bước vào bài kiểm tra cuối Học kì I. Hôm nay cả lớp sẽ cùng tổng duyệt trọn vẹn <b>12 câu Trắc nghiệm (Bài 1 → Bài 7)</b> và <b>2 bài Thực hành Cây thư mục &amp; Word</b>. Luật thi đua hôm nay <b>công bằng 100%</b>: mọi câu hỏi, <b>tất cả các tổ đều cùng chốt đáp án song song</b> — tổ nào chắc kiến thức là ăn điểm!',
    question: 'Cấu trúc đề kiểm tra cuối Học kì I môn Tin học lớp 5 gồm 2 phần chính nào?',
    options: [
      'A. Chỉ làm trắc nghiệm trên giấy, không làm thực hành máy tính',
      'B. Phần Trắc nghiệm 12 câu (Bài 1 → Bài 7) và Phần Thực hành 2 câu (Cây thư mục + Soạn thảo Word)',
      'C. Chỉ vẽ tranh trên phần mềm đồ họa',
      'D. Chỉ luyện gõ bàn phím 10 ngón'
    ],
    correctIdx: 1,
    explain: 'Đề kiểm tra cuối Học kì I gồm 12 câu Trắc nghiệm (6 điểm) và 2 câu Thực hành Cây thư mục & Word (4 điểm). Nắm chắc cả 2 phần này là tự tin đạt điểm cao tuần sau!'
  };

  // =========================================================================
  // 2. CHẶNG 1 — 12 CÂU TNKQ SONG SONG (KHỚP 1-1 MA TRẬN & BẢN ĐẶC TẢ)
  //    Đi tuần tự Bài 1 → Bài 7 (10 câu Mức 1: +100 Xu | 2 câu Mức 2: +200 Xu)
  // =========================================================================
  const QUIZ_QUESTIONS = [
    {
      id: 'q01',
      no: 1,
      lesson: 'Bài 1',
      lessonName: 'Em có thể làm gì với máy tính?',
      level: 1,
      points: 100,
      question: 'Việc nào dưới đây cho thấy máy tính hỗ trợ em hợp tác và trao đổi thông tin trong học tập?',
      options: [
        'A. Gửi và chia sẻ tệp bài nhóm qua mạng để các bạn cùng góp ý chỉnh sửa',
        'B. Rút dây chuột máy tính khi hết giờ học',
        'C. Lau sạch màn hình máy tính bằng khăn mềm',
        'D. Tắt nguồn máy tính và xếp ghế gọn gàng'
      ],
      correctIdx: 0,
      explain: 'Máy tính giúp trao đổi thông tin và hợp tác học tập hiệu quả qua việc gửi, chia sẻ và cùng chỉnh sửa bài với các bạn.'
    },
    {
      id: 'q02',
      no: 2,
      lesson: 'Bài 1',
      lessonName: 'Em có thể làm gì với máy tính?',
      level: 1,
      points: 100,
      question: 'Sản phẩm nào dưới đây là sản phẩm số được tạo ra bằng máy tính?',
      options: [
        'A. Bức tranh tô màu sáp trên giấy vẽ A4',
        'B. Tấm thiệp chúc Tết cắt dán từ giấy thủ công',
        'C. Tệp bài trình chiếu hoặc văn bản giới thiệu ngày Tết tạo trên máy tính',
        'D. Chiếc hộp bút làm từ vỏ chai nhựa tái chế'
      ],
      correctIdx: 2,
      explain: 'Bài trình chiếu, văn bản Word, tranh vẽ máy tính, video… là các sản phẩm số được tạo ra nhờ phần mềm trên máy tính.'
    },
    {
      id: 'q03',
      no: 3,
      lesson: 'Bài 2',
      lessonName: 'Tìm kiếm thông tin trên website',
      level: 1,
      points: 100,
      question: 'Khi đang mở một website có rất nhiều bài viết, cách nào giúp em tìm nhanh thông tin mình cần?',
      options: [
        'A. Đóng trình duyệt rồi mở lại nhiều lần',
        'B. Chọn đúng mục chủ đề hoặc gõ từ khóa vào ô tìm kiếm (🔍) của website',
        'C. Nhấn phím Delete liên tục trên bàn phím',
        'D. Phóng to chữ trên màn hình lên hết cỡ'
      ],
      correctIdx: 1,
      explain: 'Trên website, em có thể tìm thông tin theo danh mục chủ đề hoặc dùng công cụ tìm kiếm (ô có biểu tượng kính lúp 🔍) của trang web.'
    },
    {
      id: 'q04',
      no: 4,
      lesson: 'Bài 3',
      lessonName: 'Tìm kiếm thông tin trong giải quyết vấn đề',
      level: 1,
      points: 100,
      question: 'Vì sao trước khi giải quyết một vấn đề (ví dụ chuẩn bị chuyến tham quan), ta cần tìm kiếm và thu thập thông tin?',
      options: [
        'A. Để có đủ dữ liệu chính xác, giúp đưa ra lựa chọn và quyết định hợp lí',
        'B. Để tốn nhiều thời gian chuẩn bị hơn',
        'C. Để máy tính tự động làm thay mọi việc',
        'D. Chỉ để trang trí bài làm cho dài hơn'
      ],
      correctIdx: 0,
      explain: 'Thu thập và tìm kiếm thông tin đầy đủ giúp ta hiểu rõ vấn đề và đưa ra quyết định chính xác, phù hợp nhất.'
    },
    {
      id: 'q05',
      no: 5,
      lesson: 'Bài 4',
      lessonName: 'Cây thư mục',
      level: 1,
      points: 100,
      question: 'Cách tổ chức tệp và thư mục nào dưới đây giúp em tìm lại bài học nhanh và khoa học nhất trên máy tính?',
      options: [
        'A. Lưu hết mọi tệp ra màn hình nền Desktop và đặt tên 1, 2, 3',
        'B. Tạo cây thư mục phân loại theo chủ đề rõ ràng, đặt tên gợi nhớ nội dung',
        'C. Xóa toàn bộ thư mục con để gom chung tất cả vào một chỗ',
        'D. Đặt tên tệp ngẫu nhiên bằng các chữ cái không có nghĩa'
      ],
      correctIdx: 1,
      explain: 'Phân loại thư mục theo cây chủ đề và đặt tên gợi nhớ giúp quản lí gọn gàng và tìm lại tệp cực nhanh (hoặc dùng ô Search trong File Explorer).'
    },
    {
      id: 'q06',
      no: 6,
      lesson: 'Bài 5',
      lessonName: 'Bản quyền nội dung thông tin',
      level: 1,
      points: 100,
      question: 'Ai là người có quyền cho phép hoặc không cho phép người khác sao chép, sử dụng bức ảnh hay bài viết do chính họ sáng tạo ra?',
      options: [
        'A. Bất kỳ ai tải được bức ảnh đó từ trên mạng xuống',
        'B. Tác giả (chủ sở hữu bản quyền) của nội dung thông tin đó',
        'C. Người đầu tiên bấm nút Chia sẻ trên mạng xã hội',
        'D. Cửa hàng bán máy tính'
      ],
      correctIdx: 1,
      explain: 'Tác giả có quyền bản quyền đối với nội dung thông tin mình tạo ra; người khác muốn dùng cần xin phép hoặc tuân thủ quy định ghi nguồn.'
    },
    {
      id: 'q07',
      no: 7,
      lesson: 'Bài 6',
      lessonName: 'Định dạng kí tự và bố trí hình ảnh',
      level: 1,
      points: 100,
      question: 'Trong phần mềm Word, ba nút lệnh B, I, U nằm trong nhóm Font (thẻ Home) lần lượt có tác dụng gì?',
      options: [
        'A. Chèn bảng, Chèn ảnh, Chèn hình khối',
        'B. Lưu tệp, In trang, Đóng văn bản',
        'C. In đậm (B), In nghiêng (I), Gạch chân (U)',
        'D. Phóng to trang, Thu nhỏ trang, Căn giữa trang'
      ],
      correctIdx: 2,
      explain: 'Trong nhóm Font (thẻ Home): B là in đậm (Bold), I là in nghiêng (Italic), U là gạch chân (Underline). Nhớ bôi đen chữ trước khi bấm nha!'
    },
    {
      id: 'q08',
      no: 8,
      lesson: 'Bài 6',
      lessonName: 'Định dạng kí tự và bố trí hình ảnh',
      level: 1,
      points: 100,
      question: 'Sau khi chèn hình ảnh vào Word, muốn chữ bao quanh gọn gàng bên cạnh ảnh và kéo ảnh di chuyển dễ dàng, em chọn kiểu bố trí (Wrap Text) nào?',
      options: [
        'A. Square (hoặc Tight)',
        'B. Font Color (chữ A gạch đỏ)',
        'C. Font Size (cỡ chữ)',
        'D. Copy (Ctrl + C)'
      ],
      correctIdx: 0,
      explain: 'Chọn Layout Options / Wrap Text → Square (hoặc Tight) giúp ảnh không làm vỡ dòng chữ và kéo đặt vị trí rất gọn gàng.'
    },
    {
      id: 'q09',
      no: 9,
      lesson: 'Bài 7',
      lessonName: 'Thực hành soạn thảo văn bản',
      level: 1,
      points: 100,
      question: 'Muốn di chuyển một dòng chữ từ trên xuống cuối trang trong Word mà không phải gõ lại, sau khi bôi đen dòng chữ đó em nhấn tổ hợp phím nào?',
      options: [
        'A. Ctrl + C rồi Ctrl + V',
        'B. Ctrl + X → đặt con trỏ ở vị trí mới → Ctrl + V',
        'C. Ctrl + S rồi nhấn phím Enter',
        'D. Ctrl + A rồi nhấn phím Delete'
      ],
      correctIdx: 1,
      explain: 'Ctrl + X (Cut) để cắt di chuyển, còn Ctrl + C (Copy) là sao chép giữ nguyên bản cũ. Sau đó đặt con trỏ vào chỗ mới rồi nhấn Ctrl + V.'
    },
    {
      id: 'q10',
      no: 10,
      lesson: 'Bài 7',
      lessonName: 'Thực hành soạn thảo văn bản',
      level: 1,
      points: 100,
      question: 'Để chèn một hình ảnh đã lưu sẵn trên máy tính vào văn bản Word, em thực hiện thao tác nào?',
      options: [
        'A. Chọn thẻ Home → nhóm Font → đổi màu chữ',
        'B. Chọn thẻ Insert → Pictures → chọn hình ảnh cần chèn → Insert',
        'C. Nhấn tổ hợp phím Ctrl + X rồi Ctrl + S',
        'D. Nhấn phím Backspace trên bàn phím'
      ],
      correctIdx: 1,
      explain: 'Muốn chèn hình ảnh vào Word, em vào thẻ Insert → Pictures (→ This Device) rồi chọn đúng tệp ảnh trên máy tính.'
    },
    {
      id: 'q11',
      no: 11,
      lesson: 'Bài 3',
      lessonName: 'Tìm kiếm thông tin trong giải quyết vấn đề',
      level: 2,
      points: 200,
      question: '⭐ [CÂU MỨC 2 · ×2 XU] Tổ em đang làm bài giới thiệu về bánh chưng ngày Tết. Thông tin nào dưới đây phù hợp nhất để chọn đưa vào bài?',
      options: [
        'A. Lịch thi đấu bóng đá cuối tuần trên truyền hình',
        'B. Nguyên liệu gói bánh, ý nghĩa bánh chưng ngày Tết và ảnh minh họa rõ nét',
        'C. Hướng dẫn cách cài đặt trò chơi điện tử trên điện thoại',
        'D. Giá vé vào cổng khu vui chơi vào mùa hè'
      ],
      correctIdx: 1,
      explain: 'Thông tin về nguyên liệu, ý nghĩa và hình ảnh bánh chưng đi thẳng vào chủ đề bài giới thiệu; các thông tin còn lại bị lạc đề.'
    },
    {
      id: 'q12',
      no: 12,
      lesson: 'Bài 5',
      lessonName: 'Bản quyền nội dung thông tin',
      level: 2,
      points: 200,
      question: '⭐ [CÂU MỨC 2 · ×2 XU] Bạn Minh tìm thấy ảnh hoa mai đẹp của tác giả khác trên mạng để làm báo tường, đồng thời có ảnh riêng tư của bạn cùng lớp. Cách làm nào đúng quy định về bản quyền và tôn trọng riêng tư?',
      options: [
        'A. Xóa tên tác giả ảnh hoa mai đi rồi ghi tên mình vào',
        'B. Tự ý đăng ảnh riêng tư của bạn lên mạng xã hội để trêu đùa',
        'C. Xin phép hoặc ghi rõ nguồn/tác giả bức ảnh hoa mai, và chỉ dùng ảnh của bạn khi bạn đồng ý',
        'D. Tải hết mọi ảnh trên mạng về dùng mà không cần quan tâm ai là tác giả'
      ],
      correctIdx: 2,
      explain: 'Sử dụng thông tin có bản quyền cần xin phép hoặc ghi rõ nguồn/tác giả, và luôn tôn trọng quyền riêng tư hình ảnh của người khác.'
    }
  ];

  // =========================================================================
  // 3. CHẶNG 2 — BOSS 1: CÂY THƯ MỤC (CÂU 13 · BÀI 4 · MỨC 2)
  //    Gồm: Đề dựng trực tiếp trên File Explorer + Sàn soi lỗi song song + Câu bẫy cấp thư mục
  // =========================================================================
  const BOSS1_DATA = {
    treeText: '📁 OnTap_Lop5\n ├── 📁 VanBan\n └── 📁 HinhAnh',
    checklist: [
      'Tạo đúng thư mục gốc <b>OnTap_Lop5</b> tại vị trí Thầy chỉ định.',
      'Nháy đúp <b>mở vào trong OnTap_Lop5</b> rồi tạo 2 thư mục con <b>VanBan</b> và <b>HinhAnh</b> nằm ngang hàng nhau.',
      'Đặt tên gọn, không sai chính tả, không tạo nhầm <b>HinhAnh</b> chui vào trong <b>VanBan</b>.'
    ],
    trapQuestion: {
      title: '🐛 Tình huống bẫy hay mất điểm ở Câu 13 (Soi lỗi song song · +100 Xu):',
      wrongTree: '📁 OnTap_Lop5\n └── 📁 VanBan\n      └── 📁 HinhAnh   ← ❌ SAI CẤP!',
      question: 'Bạn An muốn tạo VanBan và HinhAnh cùng nằm trong OnTap_Lop5, nhưng lại tạo nhầm HinhAnh chui vào trong VanBan như hình trên. Cách sửa nhanh nhất là gì?',
      options: [
        'A. Xóa luôn thư mục OnTap_Lop5 rồi tắt máy tính',
        'B. Mở VanBan → chọn HinhAnh → nhấn Ctrl + X → quay ra OnTap_Lop5 → nhấn Ctrl + V (hoặc kéo ra ngoài vào OnTap_Lop5)',
        'C. Đổi tên VanBan thành HinhAnh',
        'D. Để nguyên vậy cũng không sao'
      ],
      correctIdx: 1,
      explain: 'Dùng Ctrl + X (Cut) thư mục HinhAnh rồi quay ra thư mục cha OnTap_Lop5 nhấn Ctrl + V (Paste) để đưa HinhAnh về đúng cấp ngang hàng với VanBan!'
    }
  };

  // =========================================================================
  // 4. CHẶNG 2 — BOSS 2: HOÀN THIỆN VĂN BẢN WORD "NGÀY TẾT" (CÂU 14 · BÀI 7 · MỨC 3)
  // =========================================================================
  const TET_DOC = {
    fileName: 'OnTap_NgayTet.docx',
    imageFileName: 'Anh_NgayTet.png',
    suggestedTitle: 'Không khí ngày Tết',
    rawLines: [
      'Mỗi dịp Tết đến xuân về, đường phố lại rực rỡ sắc hoa mai vàng và đèn lồng đỏ.',
      'Cả gia đình em cùng nhau dọn dẹp nhà cửa, gói bánh chưng xanh và chuẩn bị mâm ngũ quả.',
      'Em rất thích khoảnh khắc giao thừa ấm áp bên ông bà, ba mẹ và những lời chúc năm mới bình an.'
    ],
    fourActions: [
      { no: 1, icon: '⌨️', title: 'Bật UniKey (chữ V) & gõ tiêu đề có dấu', detail: 'Kiểm tra biểu tượng <b>UniKey chữ V</b> ở góc phải Taskbar → tạo dòng trống trên cùng → gõ tiêu đề tiếng Việt có dấu (ví dụ: <b>Không khí ngày Tết</b>).' },
      { no: 2, icon: '🖍️', title: 'Bôi đen & định dạng kí tự', detail: '<b>Bôi đen</b> dòng tiêu đề chọn cỡ <b>16–18</b>, in đậm <b>B</b>, <b>màu Đỏ</b> (hoặc màu nổi); bôi đen 1 cụm từ trong đoạn văn bấm <b>I</b> hoặc <b>U</b>.' },
      { no: 3, icon: '🖼️', title: 'Chèn ảnh & chỉnh Wrap Text', detail: 'Vào <b>Insert → Pictures</b> chọn ảnh <b>Anh_NgayTet.png</b> → bấm <b>Layout Options / Wrap Text</b> chọn <b>Square</b> (hoặc <b>Tight</b>) và kéo gọn.' },
      { no: 4, icon: '💾', title: 'Lưu tệp (Ctrl + S) vào đúng thư mục VanBan', detail: 'Nhấn <b>File → Save As</b> (hoặc <b>Ctrl + S</b>) → mở đúng thư mục <b>OnTap_Lop5 → VanBan</b> vừa tạo ở Boss 1 và bấm <b>Save</b>.' }
    ]
  };

  // =========================================================================
  // 5. SLIDE 5 — 3 THẺ CHỐT KIẾN THỨC (3 LỖI MẤT ĐIỂM OAN KHI THI)
  // =========================================================================
  const SUMMARY_CARDS = [
    {
      badge: 'LỖI 1 · GÕ CHỮ',
      title: '⌨️ Quên bật chữ V trên UniKey',
      desc: 'Trước khi gõ tiêu đề hay đoạn văn tiếng Việt có dấu, nhớ liếc góc phải thanh Taskbar kiểm tra biểu tượng <b>UniKey đang hiện chữ V đỏ</b> (không phải chữ E).',
      color: '#dc2626',
      bg: '#fee2e2'
    },
    {
      badge: 'LỖI 2 · ĐỊNH DẠNG',
      title: '🖍️ Quên bôi đen trước khi chỉnh',
      desc: 'Muốn đổi <b>Phông chữ, Cỡ chữ, B / I / U, Màu chữ</b> hoặc nhấn <b>Ctrl + X / Ctrl + C</b>, bắt buộc phải <b>bôi đen (chọn)</b> phần chữ cần sửa trước rồi mới bấm lệnh.',
      color: '#2563eb',
      bg: '#dbeafe'
    },
    {
      badge: 'LỖI 3 · LƯU TỆP',
      title: '💾 Lưu nhầm tệp ra ngoài thư mục',
      desc: 'Làm xong nhớ nhấn <b>Ctrl + S / Save As</b> và nhìn kĩ thanh đường dẫn để lưu <b>vào đúng thư mục yêu cầu</b> (không lưu văng ra ngoài rồi để mất bài).',
      color: '#0f8a73',
      bg: '#d1fae5'
    }
  ];

  // =========================================================================
  // 6. SINH TỆP .DOCX THÔ "NGÀY TẾT" & ẢNH MINH HỌA CANVAS PNG (100% OFFLINE)
  // =========================================================================
  function xmlEsc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  function createTetStarterDocxBlob() {
    if (!window.OoxmlCore || !window.OoxmlCore.SimpleZipBuilder) {
      throw new Error('Cần shared/js/ooxml-core.js để sinh tệp .docx.');
    }
    const zip = new window.OoxmlCore.SimpleZipBuilder();
    zip.addFile('[Content_Types].xml',
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
      '<Default Extension="xml" ContentType="application/xml"/>' +
      '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>' +
      '<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>' +
      '</Types>');
    zip.addFile('_rels/.rels',
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>' +
      '</Relationships>');
    zip.addFile('word/_rels/document.xml.rels',
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>' +
      '</Relationships>');
    zip.addFile('word/styles.xml',
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">' +
      '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/>' +
      '<w:pPr><w:spacing w:before="0" w:after="100"/></w:pPr>' +
      '<w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/><w:color w:val="000000"/><w:sz w:val="24"/><w:szCs w:val="24"/></w:rPr>' +
      '</w:style></w:styles>');

    const parasXml = TET_DOC.rawLines.map(line =>
      '<w:p><w:pPr><w:spacing w:before="0" w:after="100"/></w:pPr><w:r><w:rPr>' +
      '<w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/>' +
      '<w:color w:val="000000"/><w:sz w:val="24"/><w:szCs w:val="24"/>' +
      `</w:rPr><w:t xml:space="preserve">${xmlEsc(line)}</w:t></w:r></w:p>`
    ).join('');

    zip.addFile('word/document.xml',
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>' +
      parasXml +
      '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1418" w:header="709" w:footer="709" w:gutter="0"/></w:sectPr>' +
      '</w:body></w:document>');

    return new Blob([zip.buildUint8Array()], {
      type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    });
  }

  function triggerDownload(href, fileName, revoke) {
    const a = document.createElement('a');
    a.href = href;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    if (revoke) setTimeout(() => URL.revokeObjectURL(href), 2500);
  }

  function downloadTetDocx() {
    const blob = createTetStarterDocxBlob();
    triggerDownload(URL.createObjectURL(blob), TET_DOC.fileName, true);
  }

  // Vẽ tranh minh họa Ngày Tết 640×420 bằng Canvas (100% offline, không cần file ảnh rời)
  function downloadTetImagePng() {
    const c = document.createElement('canvas');
    c.width = 640;
    c.height = 420;
    const ctx = c.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, 640, 420);
    grad.addColorStop(0, '#b91c1c');
    grad.addColorStop(0.55, '#dc2626');
    grad.addColorStop(1, '#991b1b');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 640, 420);

    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 8;
    ctx.strokeRect(16, 16, 608, 388);
    ctx.lineWidth = 2;
    ctx.strokeRect(26, 26, 588, 368);

    ctx.fillStyle = 'rgba(254, 240, 138, 0.22)';
    ctx.beginPath();
    ctx.arc(320, 185, 115, 0, Math.PI * 2);
    ctx.fill();

    const drawLantern = (x, y) => {
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x, 26);
      ctx.lineTo(x, y - 34);
      ctx.stroke();

      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(x - 16, y - 38, 32, 10);
      ctx.fillRect(x - 14, y + 28, 28, 8);

      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.ellipse(x, y, 36, 30, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 2.5;
      [-7, 0, 7].forEach(dx => {
        ctx.beginPath();
        ctx.moveTo(x + dx, y + 36);
        ctx.lineTo(x + dx, y + 66);
        ctx.stroke();
      });
    };
    drawLantern(105, 110);
    drawLantern(535, 110);

    ctx.strokeStyle = '#5c2d16';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(28, 360);
    ctx.quadraticCurveTo(130, 290, 215, 220);
    ctx.stroke();
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(115, 300);
    ctx.quadraticCurveTo(160, 310, 200, 290);
    ctx.stroke();

    const drawMaiFlower = (cx, cy, r) => {
      ctx.fillStyle = '#fde047';
      for (let i = 0; i < 5; i++) {
        const a = (i * Math.PI * 2) / 5 - Math.PI / 2;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, r * 0.72, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#ea580c';
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.45, 0, Math.PI * 2);
      ctx.fill();
    };
    [[78, 326, 13], [136, 280, 15], [188, 240, 14], [218, 216, 11], [178, 296, 12], [450, 250, 12], [500, 282, 15], [552, 315, 13]].forEach(([x, y, r]) => drawMaiFlower(x, y, r));

    ctx.fillStyle = '#15803d';
    ctx.strokeStyle = '#bbf7d0';
    ctx.lineWidth = 3;
    ctx.fillRect(262, 236, 116, 116);
    ctx.strokeRect(262, 236, 116, 116);
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(300, 236); ctx.lineTo(300, 352);
    ctx.moveTo(340, 236); ctx.lineTo(340, 352);
    ctx.moveTo(262, 274); ctx.lineTo(378, 274);
    ctx.moveTo(262, 314); ctx.lineTo(378, 314);
    ctx.stroke();

    ctx.fillStyle = '#fef08a';
    ctx.font = '900 44px "Be Vietnam Pro", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('CHÚC MỪNG NĂM MỚI', 320, 140);
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 22px "Be Vietnam Pro", Arial, sans-serif';
    ctx.fillText('Không khí ngày Tết · Tin học lớp 5', 320, 185);

    c.toBlob(blob => {
      if (blob) triggerDownload(URL.createObjectURL(blob), TET_DOC.imageFileName, true);
    }, 'image/png');
  }

  // =========================================================================
  // 7. BỘ CHẤM TỰ ĐỘNG XML CHO BOSS 2 (KẾ THỪA DOCX-GRADER.JS)
  // =========================================================================
  function normPlain(str) {
    return String(str || '')
      .replace(/[\u200B-\u200D\uFEFF\u00AD]/g, '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase()
      .replace(/[.,;:!?()—–\-_/"“”‘’\[\]…]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function hasVietnameseDiacritics(str) {
    return /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđÀÁẠẢÃÂẦẤẬẨẪĂẰẮẶẲẴÈÉẸẺẼÊỀẾỆỂỄÌÍỊỈĨÒÓỌỎÕÔỒỐỘỔỖƠỜỚỢỞỠÙÚỤỦŨƯỪỨỰỬỮỲÝỴỶỸĐ]/.test(String(str || ''));
  }

  function isNonBlackColor(hex, theme) {
    const raw = String(hex || '').trim().replace(/^#/, '').toUpperCase();
    if (/^[0-9A-F]{6}$/.test(raw) && raw !== '000000' && raw !== 'AUTO') {
      const r = parseInt(raw.slice(0, 2), 16);
      const g = parseInt(raw.slice(2, 4), 16);
      const b = parseInt(raw.slice(4, 6), 16);
      if (r > 35 || g > 35 || b > 35) return true;
    }
    const t = String(theme || '').toLowerCase();
    return !!(t && t !== 'dark1' && t !== 'text1');
  }

  async function gradeBoss2File(file) {
    if (!window.DocxGrader || typeof window.DocxGrader.loadDocument !== 'function') {
      return { ok: false, error: 'Thiếu thư viện docx-grader.js.' };
    }
    try {
      const doc = await window.DocxGrader.loadDocument(file);
      const nonEmptyParas = (doc.paragraphs || []).filter(p => p && String(p.text || '').trim().length > 0);
      const starterKeys = TET_DOC.rawLines.map(normPlain);

      const addedParas = nonEmptyParas.filter(p => {
        const np = normPlain(p.text);
        if (!np) return false;
        return !starterKeys.some(k => np === k || (np.length > 20 && (k.includes(np) || np.includes(k))));
      });

      const hasAddedLine = addedParas.length > 0;
      const hasAddedVn = addedParas.some(p => hasVietnameseDiacritics(p.text));

      let hasBold = false;
      let hasItalicOrU = false;
      let hasColor = false;
      let hasBigSize = false;
      let hasChangedFont = false;

      nonEmptyParas.forEach(p => {
        const runs = (p.runs && p.runs.length) ? p.runs : [p];
        runs.forEach(r => {
          const txt = String(r.text || p.text || '').trim();
          if (!txt) return;
          if (r.bold || p.bold) hasBold = true;
          if (r.italic || p.italic || r.underline || p.underline) hasItalicOrU = true;
          if (isNonBlackColor(r.colorHex || p.colorHex, r.colorTheme || p.colorTheme)) hasColor = true;
          const sz = typeof r.fontSize === 'number' ? r.fontSize : p.fontSize;
          if (typeof sz === 'number' && sz >= 14) hasBigSize = true;
          const f = String(r.fontFamily || p.fontFamily || '').toLowerCase();
          if (f && !f.includes('times new roman')) hasChangedFont = true;
        });
      });

      const formatFeatures = [hasBold, hasItalicOrU, hasColor, hasBigSize, hasChangedFont].filter(Boolean).length;
      const formatPass = formatFeatures >= 2;

      const hasImg = !!(doc.hasImages || /<w:drawing\b|<wp:inline\b|<wp:anchor\b|<w:pict\b|<a:blip\b/i.test(String(doc.rawXml || '')));
      const hasWrap = !!(doc.hasSquareWrap || doc.hasTightWrap);
      const looksUneditedStarter = !hasAddedLine && formatFeatures === 0 && !hasImg;

      const details = [
        {
          id: 'r_title_vn',
          name: 'Gõ tiêu đề tiếng Việt có dấu (UniKey V)',
          passed: hasAddedVn,
          message: hasAddedVn
            ? `Đã gõ tiêu đề có dấu: “${addedParas.find(p => hasVietnameseDiacritics(p.text)).text.trim()}”.`
            : (hasAddedLine
              ? 'Đã gõ dòng tiêu đề nhưng CHƯA có dấu tiếng Việt → kiểm tra chữ V trên UniKey nha!'
              : 'Chưa thấy dòng tiêu đề gõ thêm ở đầu bài.')
        },
        {
          id: 'r_format',
          name: 'Định dạng kí tự (Font / Cỡ / B-I-U / Màu)',
          passed: formatPass,
          message: formatPass
            ? 'Đã bôi đen và định dạng kí tự nổi bật (cỡ chữ, kiểu B/I/U, màu hoặc phông chữ).'
            : 'Chưa thấy đủ định dạng kí tự (nhớ bôi đen chữ trước khi chỉnh Cỡ chữ, B/I/U, Màu chữ nha!).'
        },
        {
          id: 'r_image',
          name: 'Chèn hình ảnh minh họa (Insert → Pictures)',
          passed: hasImg,
          message: hasImg ? 'Đã chèn hình ảnh vào văn bản.' : 'Chưa thấy hình ảnh minh họa (Insert → Pictures).'
        },
        {
          id: 'r_wrap',
          name: 'Bố trí ảnh Wrap Text (Square / Tight)',
          passed: hasImg && hasWrap,
          message: (hasImg && hasWrap)
            ? 'Đã chỉnh Wrap Text (Square / Tight) gọn gàng.'
            : (hasImg ? 'Đã có ảnh nhưng chưa chọn Layout Options / Wrap Text → Square hoặc Tight.' : 'Cần chèn ảnh trước rồi chỉnh Wrap Text.')
        }
      ];

      const passedCount = details.filter(d => d.passed).length;
      return {
        ok: true,
        fileName: file.name,
        looksUneditedStarter,
        result: {
          pass: passedCount === details.length,
          passedCount,
          totalCount: details.length,
          details
        }
      };
    } catch (err) {
      return { ok: false, error: 'Không đọc được tệp .docx — nhớ nhấn Ctrl + S trong Word rồi chọn lại nha!' };
    }
  }

  // =========================================================================
  // 8. XUẤT DỮ LIỆU CHUNG
  // =========================================================================
  window.QUESTS_DATA = {
    warmup: WARMUP_HOOK,
    questions: QUIZ_QUESTIONS,
    boss1: BOSS1_DATA,
    tetDoc: TET_DOC,
    summaryCards: SUMMARY_CARDS,
    points: {
      quizLevel1: 100,
      quizLevel2: 200,
      boss1Judge: 100,
      boss1Trap: 100,
      boss2Judge: 150
    }
  };

  window.OnTapHk1Grader = {
    createTetStarterDocxBlob,
    downloadTetDocx,
    downloadTetImagePng,
    gradeBoss2File
  };
})(typeof window !== 'undefined' ? window : globalThis);
