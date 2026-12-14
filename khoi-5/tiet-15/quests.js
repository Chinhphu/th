/**
 * =========================================================================
 * TIN HỌC KHỐI 5 – TIẾT 15: ÔN TẬP KIỂM TRA CUỐI HỌC KÌ I
 * =========================================================================
 * - Kho 108 câu Trắc nghiệm chuẩn Ma trận Đề kiểm tra cuối Học kì I Lớp 5
 *   gồm 7 bài (Bài 1 → Bài 7) × 9 bộ = 108 câu độc lập (mỗi bộ 12 câu: 10 Mức 1 + 2 Mức 2):
 *     + Phòng máy Live (hoc-sinh.html): 1 → 10 em/máy (30 → 60 câu/lượt),
 *       bốc phân tầng đủ 12 slot Ma trận, xáo đáp án A/B/C/D riêng từng máy,
 *       ưu tiên câu mới khi làm lại và quy đổi công bằng thang 0..1000 Xu.
 *     + Ôn trên TV (index.html): 9 bộ 12 câu + Trộn ngẫu nhiên, thi đua song song.
 * - Slide 4: Thực hành từng phần đủ cho 2–6 tổ + Đánh giá chéo Đạt / Chưa đạt (+100 Xu đồng đều):
 *     + Thực hành 1: Cây thư mục OnTap_Lop5 — máy tự quét cây thư mục thật.
 *     + Thực hành 2: Văn bản Word "Ngày Tết" — sinh .docx + ảnh PNG offline, tự chấm XML.
 *
 * Nguồn dữ liệu duy nhất (Single Source of Truth) — 100% offline, không CDN.
 * =========================================================================
 */
(function (window) {
  'use strict';

  // =========================================================================
  // 1. SLIDE 1 — KHỞI ĐỘNG
  // =========================================================================
  const WARMUP_HOOK = {
    badge: '🛡️ KHỞI ĐỘNG',
    title: '🚀 Tổng Duyệt Kiểm Tra Cuối Học Kì I',
    story: 'Tuần sau lớp mình bước vào bài kiểm tra cuối Học kì I. Hôm nay cả lớp cùng ôn trọn bộ <b>Trắc nghiệm 7 bài (Kho 108 câu trên máy / 12 câu trên TV)</b> và <b>2 phần Thực hành Cây thư mục &amp; Word</b>. Mọi phần thi đều chấm công bằng cho tất cả các tổ!',
    question: 'Cấu trúc đề kiểm tra cuối Học kì I môn Tin học lớp 5 gồm 2 phần chính nào?',
    options: [
      'A. Chỉ làm trắc nghiệm trên giấy, không làm thực hành máy tính',
      'B. Phần Trắc nghiệm 12 câu và Phần Thực hành 2 câu (Cây thư mục + Soạn thảo Word)',
      'C. Chỉ vẽ tranh trên phần mềm đồ họa',
      'D. Chỉ luyện gõ bàn phím 10 ngón'
    ],
    correctIdx: 1,
    explain: 'Đề kiểm tra cuối Học kì I gồm 12 câu Trắc nghiệm (6 điểm) và 2 câu Thực hành Cây thư mục & Word (4 điểm).'
  };

  // =========================================================================
  // 2. KHO 108 CÂU TRẮC NGHIỆM CHUẨN MA TRẬN HKI LỚP 5 (9 BỘ × 12 SLOT)
  //    10 Mức 1 (b1a, b1b, b2, b3_m1, b4, b5_m1, b6a, b6b, b7a, b7b)
  //    + 2 Mức 2 (b3_m2, b5_m2)
  // =========================================================================
  const QUESTION_COUNT_TABLE = {
    1: 30,
    2: 36,
    3: 39,
    4: 44,
    5: 45,
    6: 48,
    7: 52,
    8: 56,
    9: 58,
    10: 60
  };

  const SLOT_ORDER = [
    'b1a', 'b1b', 'b2', 'b3_m1', 'b4', 'b5_m1',
    'b6a', 'b6b', 'b7a', 'b7b', 'b3_m2', 'b5_m2'
  ];

  const QUESTION_BANK = [
    // ==================== SLOT b1a: BÀI 1 - MÁY TÍNH HỖ TRỢ HỌC TẬP, HỢP TÁC, ĐỜI SỐNG (9 câu Mức 1) ====================
    {
      id: 'b1a_1', set: 1, slot: 'b1a', lesson: 1, level: 1, points: 100,
      question: 'Việc nào dưới đây cho thấy máy tính hỗ trợ em hợp tác và trao đổi thông tin trong học tập?',
      options: [
        'Gửi và chia sẻ tệp bài nhóm qua mạng để các bạn cùng góp ý chỉnh sửa',
        'Rút dây chuột máy tính khi hết giờ học',
        'Lau sạch màn hình máy tính bằng khăn mềm',
        'Tắt nguồn máy tính và xếp ghế gọn gàng'
      ],
      correctIdx: 0,
      explain: 'Máy tính giúp trao đổi thông tin và hợp tác học tập hiệu quả qua việc gửi, chia sẻ và cùng chỉnh sửa bài với các bạn.'
    },
    {
      id: 'b1a_2', set: 2, slot: 'b1a', lesson: 1, level: 1, points: 100,
      question: 'Hoạt động nào sau đây thể hiện việc dùng máy tính để phục vụ học tập hiệu quả?',
      options: [
        'Tra cứu từ điển tiếng Anh và luyện làm bài tập trực tuyến',
        'Chơi trò chơi điện tử suốt buổi tối đến khuya',
        'Bật máy tính để đó rồi đi ra ngoài chơi',
        'Thay đổi hình nền liên tục trong giờ học'
      ],
      correctIdx: 0,
      explain: 'Máy tính hỗ trợ học tập rất tốt như tra cứu từ điển, đọc tài liệu, luyện tập và làm bài thuyết trình.'
    },
    {
      id: 'b1a_3', set: 3, slot: 'b1a', lesson: 1, level: 1, points: 100,
      question: 'Máy tính có thể giúp em giải trí lành mạnh bằng cách nào dưới đây?',
      options: [
        'Nghe nhạc thiếu nhi, xem phim khoa học phù hợp lứa tuổi trong thời gian hợp lí',
        'Xem video liên tục 5 giờ không nghỉ ngơi',
        'Tự ý truy cập vào các đường link quảng cáo lạ',
        'Mở âm lượng thật to làm ảnh hưởng mọi người xung quanh'
      ],
      correctIdx: 0,
      explain: 'Giải trí lành mạnh với máy tính là nghe nhạc, xem chương trình bổ ích phù hợp lứa tuổi và đúng thời gian quy định.'
    },
    {
      id: 'b1a_4', set: 4, slot: 'b1a', lesson: 1, level: 1, points: 100,
      question: 'Khi cần làm bài thuyết trình nhóm mà các bạn ở xa nhau, máy tính có kết nối Internet giúp nhóm em làm gì?',
      options: [
        'Gọi video trao đổi ý tưởng và chia sẻ tệp bài trình chiếu để cùng hoàn thiện',
        'Tự động viết hộ toàn bộ bài mà không cần ai suy nghĩ',
        'Biến bàn phím thành bảng viết phấn',
        'Không giúp ích gì vì làm nhóm chỉ làm được trên giấy'
      ],
      correctIdx: 0,
      explain: 'Máy tính nối mạng giúp các thành viên trao đổi trực tuyến, phân công việc và chia sẻ tệp bài làm thuận tiện.'
    },
    {
      id: 'b1a_5', set: 5, slot: 'b1a', lesson: 1, level: 1, points: 100,
      question: 'Em có thể dùng máy tính hỗ trợ công việc sáng tạo nào dưới đây?',
      options: [
        'Vẽ tranh trên phần mềm đồ họa, tạo thiệp chúc mừng và biên tập bài giới thiệu',
        'Gấp thuyền giấy bằng tay không cần phần mềm',
        'Trồng cây hoa ngoài sân trường',
        'Quét dọn lớp học sau giờ tan trường'
      ],
      correctIdx: 0,
      explain: 'Nhờ các phần mềm đồ họa, soạn thảo, trình chiếu, em có thể sáng tạo tranh vẽ, thiệp chúc mừng, truyện tranh số…'
    },
    {
      id: 'b1a_6', set: 6, slot: 'b1a', lesson: 1, level: 1, points: 100,
      question: 'Trong cuộc sống hằng ngày, máy tính giúp con người quản lí thông tin thuận tiện hơn nhờ khả năng nào?',
      options: [
        'Lưu trữ lượng lớn tài liệu, ảnh, danh bạ và tìm lại rất nhanh chóng',
        'Tự dọn dẹp sách vở thật trên bàn học',
        'Thay thế hoàn toàn việc tập thể dục buổi sáng',
        'Tự nấu bữa cơm trưa cho cả gia đình'
      ],
      correctIdx: 0,
      explain: 'Máy tính lưu trữ được rất nhiều tài liệu, hình ảnh, video gọn gàng và hỗ trợ tìm kiếm lại cực nhanh.'
    },
    {
      id: 'b1a_7', set: 7, slot: 'b1a', lesson: 1, level: 1, points: 100,
      question: 'Phần mềm nào giúp em trình bày một bài giới thiệu có chữ, hình ảnh và hiệu ứng sinh động trước lớp?',
      options: [
        'Phần mềm trình chiếu (ví dụ PowerPoint)',
        'Phần mềm gõ tiếng Việt UniKey',
        'Cửa sổ thùng rác Recycle Bin',
        'Công cụ chỉnh âm lượng loa'
      ],
      correctIdx: 0,
      explain: 'Phần mềm trình chiếu (PowerPoint) giúp thiết kế các trang chiếu gồm chữ, ảnh, hiệu ứng để thuyết trình trước lớp.'
    },
    {
      id: 'b1a_8', set: 8, slot: 'b1a', lesson: 1, level: 1, points: 100,
      question: 'Điểm nổi bật khi sử dụng máy tính để tính toán và xử lí dữ liệu so với làm thủ công là gì?',
      options: [
        'Tính toán nhanh chóng, chính xác và dễ chỉnh sửa khi cần thay đổi',
        'Luôn phải viết lại toàn bộ từ đầu mỗi khi sai một chữ',
        'Không thể lưu lại kết quả sau khi tắt máy',
        'Chậm hơn rất nhiều so với viết tay bằng bút chì'
      ],
      correctIdx: 0,
      explain: 'Máy tính xử lí, tính toán nhanh, chính xác và cho phép sửa chữa, lưu trữ, sao chép cực kỳ linh hoạt.'
    },
    {
      id: 'b1a_9', set: 9, slot: 'b1a', lesson: 1, level: 1, points: 100,
      question: 'Ứng dụng nào sau đây thể hiện vai trò máy tính giúp em tự học và mở rộng hiểu biết?',
      options: [
        'Tìm đọc kiến thức khoa học, lịch sử trên các trang giáo dục uy tín',
        'Ngồi nhìn màn hình chờ mà không mở chương trình nào',
        'Tắt màn hình nhưng để thân máy chạy cả ngày',
        'Tháo các phím chữ trên bàn phím ra lau chùi'
      ],
      correctIdx: 0,
      explain: 'Máy tính là công cụ tự học tuyệt vời giúp em tiếp cận nguồn tri thức phong phú về khoa học, lịch sử, ngoại ngữ…'
    },

    // ==================== SLOT b1b: BÀI 1 - SẢN PHẨM SỐ TẠO RA BẰNG MÁY TÍNH (9 câu Mức 1) ====================
    {
      id: 'b1b_1', set: 1, slot: 'b1b', lesson: 1, level: 1, points: 100,
      question: 'Sản phẩm nào dưới đây là sản phẩm số được tạo ra bằng máy tính?',
      options: [
        'Tệp bài trình chiếu hoặc văn bản giới thiệu ngày Tết tạo trên máy tính',
        'Bức tranh tô màu sáp trên giấy vẽ A4',
        'Tấm thiệp chúc Tết cắt dán từ giấy thủ công',
        'Chiếc hộp bút làm từ vỏ chai nhựa tái chế'
      ],
      correctIdx: 0,
      explain: 'Bài trình chiếu, văn bản Word, tranh vẽ máy tính, video… là các sản phẩm số được tạo ra nhờ phần mềm trên máy tính.'
    },
    {
      id: 'b1b_2', set: 2, slot: 'b1b', lesson: 1, level: 1, points: 100,
      question: 'Mục nào sau đây KHÔNG phải là sản phẩm số được tạo ra bằng máy tính?',
      options: [
        'Mô hình ngôi nhà làm từ que kem và keo dán',
        'Tệp văn bản nội quy lớp học soạn bằng Word',
        'Bức tranh phong cảnh vẽ bằng phần mềm Paint',
        'Đoạn video giới thiệu trường em dựng trên máy tính'
      ],
      correctIdx: 0,
      explain: 'Mô hình que kem là sản phẩm thủ công vật lí; văn bản Word, tranh Paint và video là các sản phẩm số.'
    },
    {
      id: 'b1b_3', set: 3, slot: 'b1b', lesson: 1, level: 1, points: 100,
      question: 'Nhóm nào dưới đây gồm TOÀN các sản phẩm số?',
      options: [
        'Tệp văn bản Word, tệp trình chiếu PowerPoint, bức ảnh vẽ bằng Paint',
        'Quyển vở ghi chép, tệp PowerPoint, chiếc thước kẻ',
        'Bức tranh màu nước trên giấy, tấm thiệp giấy, bút màu',
        'Chiếc cặp sách, bàn phím máy tính, con chuột quang'
      ],
      correctIdx: 0,
      explain: 'Tệp văn bản, tệp bài trình chiếu và tranh vẽ trên phần mềm đều được lưu dưới dạng tệp số trong máy tính.'
    },
    {
      id: 'b1b_4', set: 4, slot: 'b1b', lesson: 1, level: 1, points: 100,
      question: 'Tấm thiệp chúc mừng ngày 20/11 mà em tự thiết kế trên PowerPoint và lưu thành tệp hình ảnh được gọi là gì?',
      options: [
        'Sản phẩm số',
        'Thiết bị phần cứng',
        'Sản phẩm thủ công bằng giấy',
        'Hệ điều hành máy tính'
      ],
      correctIdx: 0,
      explain: 'Thiệp điện tử thiết kế bằng phần mềm và lưu thành tệp trên máy tính là một sản phẩm số.'
    },
    {
      id: 'b1b_5', set: 5, slot: 'b1b', lesson: 1, level: 1, points: 100,
      question: 'Ưu điểm lớn của sản phẩm số (như tệp văn bản, bài trình chiếu) so với bản viết tay trên giấy là gì?',
      options: [
        'Dễ dàng chỉnh sửa, sao chép, lưu trữ gọn gàng và chia sẻ nhanh qua mạng',
        'Chỉ xem được một lần duy nhất rồi tự biến mất',
        'Không thể in ra giấy khi cần thiết',
        'Không thể chèn thêm hình ảnh minh họa'
      ],
      correctIdx: 0,
      explain: 'Sản phẩm số rất tiện lợi: dễ chỉnh sửa lỗi sai, chèn ảnh, sao chép nhiều bản, lưu trữ lâu dài và gửi qua mạng nhanh chóng.'
    },
    {
      id: 'b1b_6', set: 6, slot: 'b1b', lesson: 1, level: 1, points: 100,
      question: 'Em dùng phần mềm Word để viết một bài văn có chèn ảnh minh họa và lưu thành tệp BaiVan.docx. Tệp đó là gì?',
      options: [
        'Một sản phẩm số dạng văn bản',
        'Một thiết bị lưu trữ ngoài',
        'Một phần cứng trong thân máy',
        'Một loại dây kết nối mạng'
      ],
      correctIdx: 0,
      explain: 'Tệp BaiVan.docx tạo bằng phần mềm soạn thảo Word là sản phẩm số dạng văn bản.'
    },
    {
      id: 'b1b_7', set: 7, slot: 'b1b', lesson: 1, level: 1, points: 100,
      question: 'Sản phẩm nào sau đây em có thể tạo ra bằng phần mềm đồ họa trên máy tính?',
      options: [
        'Tệp hình ảnh tấm áp phích tuyên truyền bảo vệ môi trường',
        'Chậu cây xanh đặt trên bệ cửa sổ',
        'Chiếc bánh chưng gói bằng lá dong',
        'Quyển sổ tay khâu từ giấy trắng'
      ],
      correctIdx: 0,
      explain: 'Phần mềm đồ họa giúp em vẽ và thiết kế các tệp hình ảnh, áp phích, biểu trưng (logo), thiệp chúc mừng…'
    },
    {
      id: 'b1b_8', set: 8, slot: 'b1b', lesson: 1, level: 1, points: 100,
      question: 'Một đoạn nhạc do em ghi âm và biên tập thành tệp âm thanh trên máy tính có phải là sản phẩm số không?',
      options: [
        'Có, vì được tạo và lưu trữ dưới dạng tệp số trên máy tính',
        'Không, chỉ có chữ viết mới là sản phẩm số',
        'Không, vì âm thanh không nhìn thấy trên giấy',
        'Không, đó là thiết bị phần cứng loa máy tính'
      ],
      correctIdx: 0,
      explain: 'Sản phẩm số rất đa dạng: văn bản, hình ảnh, bài trình chiếu, âm thanh, video, trò chơi lập trình…'
    },
    {
      id: 'b1b_9', set: 9, slot: 'b1b', lesson: 1, level: 1, points: 100,
      question: 'Để tạo ra sản phẩm số là một chương trình hoạt hình ngắn ở lớp Tiểu học, em có thể dùng phần mềm nào?',
      options: [
        'Phần mềm lập trình trực quan Scratch',
        'Nút nguồn trên màn hình máy tính',
        'Phần mềm gõ chữ UniKey',
        'Thước kẻ và compa trên bàn học'
      ],
      correctIdx: 0,
      explain: 'Scratch giúp học sinh tiểu học sáng tạo các sản phẩm số như câu chuyện hoạt hình và trò chơi tương tác.'
    },

    // ==================== SLOT b2: BÀI 2 - TÌM KIẾM THÔNG TIN TRÊN WEBSITE (9 câu Mức 1) ====================
    {
      id: 'b2_1', set: 1, slot: 'b2', lesson: 2, level: 1, points: 100,
      question: 'Khi đang mở một website có rất nhiều bài viết, cách nào giúp em tìm nhanh thông tin mình cần?',
      options: [
        'Chọn đúng mục chủ đề hoặc gõ từ khóa vào ô tìm kiếm (🔍) của website',
        'Đóng trình duyệt rồi mở lại nhiều lần',
        'Nhấn phím Delete liên tục trên bàn phím',
        'Phóng to chữ trên màn hình lên hết cỡ'
      ],
      correctIdx: 0,
      explain: 'Trên website, em có thể tìm thông tin theo danh mục chủ đề hoặc dùng công cụ tìm kiếm (ô kính lúp 🔍) của trang web.'
    },
    {
      id: 'b2_2', set: 2, slot: 'b2', lesson: 2, level: 1, points: 100,
      question: 'Biểu tượng nào trên một website thường đại diện cho công cụ tìm kiếm nội dung trong trang web đó?',
      options: [
        'Biểu tượng chiếc kính lúp (🔍)',
        'Biểu tượng thùng rác',
        'Biểu tượng nút tắt nguồn',
        'Biểu tượng cái kéo cắt giấy'
      ],
      correctIdx: 0,
      explain: 'Chiếc kính lúp (🔍) là biểu tượng quen thuộc của ô/nút tìm kiếm trên hầu hết các website.'
    },
    {
      id: 'b2_3', set: 3, slot: 'b2', lesson: 2, level: 1, points: 100,
      question: 'Thanh bảng chọn (Menu) hiển thị các chuyên mục như Tin tức, Học tập, Khoa học, Lịch sử trên website dùng để làm gì?',
      options: [
        'Giúp người xem chọn đúng chủ đề để tìm bài viết nhanh chóng',
        'Dùng để tắt máy tính từ xa',
        'Dùng để cài đặt lại bàn phím',
        'Chỉ để trang trí màu sắc, không bấm vào được'
      ],
      correctIdx: 0,
      explain: 'Thanh danh mục (Menu) phân loại bài viết theo chủ đề giúp người dùng định hướng và tìm thông tin rất nhanh.'
    },
    {
      id: 'b2_4', set: 4, slot: 'b2', lesson: 2, level: 1, points: 100,
      question: 'Sau khi gõ từ khóa vào ô tìm kiếm trên một website, em cần làm gì để website hiển thị danh sách kết quả?',
      options: [
        'Nhấn phím Enter hoặc nháy chuột vào nút Tìm kiếm (🔍)',
        'Nhấn phím Backspace để xóa sạch từ khóa',
        'Nháy nút dấu nhân (X) đóng trình duyệt',
        'Rút dây mạng ra khỏi máy tính'
      ],
      correctIdx: 0,
      explain: 'Sau khi nhập từ khóa xong, nhấn phím Enter hoặc nháy vào biểu tượng kính lúp 🔍 để thực hiện tìm kiếm.'
    },
    {
      id: 'b2_5', set: 5, slot: 'b2', lesson: 2, level: 1, points: 100,
      question: 'Để tìm nhanh bài viết về "Lịch sử Đền Hùng" trên một trang web thư viện thiếu nhi, từ khóa nào dưới đây gọn và đúng trọng tâm nhất?',
      options: [
        'Lịch sử Đền Hùng',
        'Chào trang web hôm nay em muốn xem bài viết hay nhất',
        'Em thích đi du lịch mùa hè cùng gia đình',
        '123456789'
      ],
      correctIdx: 0,
      explain: 'Từ khóa ngắn gọn, chứa đúng cụm từ trọng tâm (Lịch sử Đền Hùng) sẽ trả về kết quả chính xác nhất.'
    },
    {
      id: 'b2_6', set: 6, slot: 'b2', lesson: 2, level: 1, points: 100,
      question: 'Khi tìm kiếm trên website, nếu danh sách kết quả trả về nhiều bài viết, em nên làm gì trước khi mở đọc chi tiết?',
      options: [
        'Đọc lướt tiêu đề và đoạn tóm tắt để chọn bài đúng nội dung mình cần',
        'Bấm mở tất cả 50 bài viết cùng một lúc',
        'Chọn ngẫu nhiên bài cuối cùng mà không cần đọc tiêu đề',
        'Đóng trang web ngay lập tức'
      ],
      correctIdx: 0,
      explain: 'Đọc tiêu đề và mô tả ngắn giúp em chọn đúng bài viết sát nhu cầu mà không tốn thời gian.'
    },
    {
      id: 'b2_7', set: 7, slot: 'b2', lesson: 2, level: 1, points: 100,
      question: 'Muốn quay lại trang chủ của một website sau khi đã đi sâu qua nhiều chuyên mục con, em thường nháy vào đâu?',
      options: [
        'Nháy vào Logo trang web hoặc mục "Trang chủ"',
        'Nhấn phím Caps Lock trên bàn phím',
        'Tắt nguồn màn hình rồi bật lại',
        'Mở phần mềm vẽ Paint'
      ],
      correctIdx: 0,
      explain: 'Hầu hết các website đều gắn liên kết quay về Trang chủ ở biểu trưng (Logo) góc trên bên trái hoặc nút "Trang chủ".'
    },
    {
      id: 'b2_8', set: 8, slot: 'b2', lesson: 2, level: 1, points: 100,
      question: 'Nếu gõ từ khóa vào ô tìm kiếm trên website nhưng không thấy kết quả nào, em nên xử lí như thế nào?',
      options: [
        'Kiểm tra lại chính tả từ khóa hoặc thử từ khóa ngắn gọn, đồng nghĩa khác',
        'Gõ thêm thật nhiều dấu chấm than vào cuối từ khóa',
        'Khởi động lại máy tính ngay lập tức',
        'Đập nhẹ vào bàn phím cho máy hiện kết quả'
      ],
      correctIdx: 0,
      explain: 'Sai chính tả hoặc từ khóa quá dài, quá hẹp dễ làm mất kết quả; hãy soát lại chính tả và rút gọn từ khóa.'
    },
    {
      id: 'b2_9', set: 9, slot: 'b2', lesson: 2, level: 1, points: 100,
      question: 'Khi con trỏ chuột di chuyển lên một liên kết (siêu liên kết) dẫn đến bài viết trên website, hình dạng con trỏ thường đổi thành gì?',
      options: [
        'Hình bàn tay có ngón trỏ chỉ lên',
        'Hình chiếc đồng hồ cát xoay tròn',
        'Hình cục tẩy màu hồng',
        'Con trỏ chuột biến mất hoàn toàn'
      ],
      correctIdx: 0,
      explain: 'Khi trỏ vào liên kết (link), con trỏ chuột đổi thành hình bàn tay chỉ cho biết em có thể nháy chuột để mở trang đích.'
    },

    // ==================== SLOT b3_m1: BÀI 3 - TÌM KIẾM THÔNG TIN TRONG GIẢI QUYẾT VẤN ĐỀ (9 câu Mức 1) ====================
    {
      id: 'b3_m1_1', set: 1, slot: 'b3_m1', lesson: 3, level: 1, points: 100,
      question: 'Vì sao trước khi giải quyết một vấn đề (ví dụ chuẩn bị chuyến tham quan), ta cần tìm kiếm và thu thập thông tin?',
      options: [
        'Để có đủ dữ liệu chính xác, giúp đưa ra lựa chọn và quyết định hợp lí',
        'Để tốn nhiều thời gian chuẩn bị hơn',
        'Để máy tính tự động làm thay mọi việc',
        'Chỉ để trang trí bài làm cho dài hơn'
      ],
      correctIdx: 0,
      explain: 'Thu thập và tìm kiếm thông tin đầy đủ giúp ta hiểu rõ vấn đề và đưa ra quyết định chính xác, phù hợp nhất.'
    },
    {
      id: 'b3_m1_2', set: 2, slot: 'b3_m1', lesson: 3, level: 1, points: 100,
      question: 'Bước đầu tiên em cần làm khi tìm kiếm thông tin để giải quyết một nhiệm vụ học tập là gì?',
      options: [
        'Xác định rõ vấn đề cần giải quyết và những thông tin mình cần tìm',
        'Sao chép hết mọi trang web đầu tiên hiện ra trên mạng',
        'In toàn bộ hình ảnh trên Internet ra giấy',
        'Hỏi ý kiến tất cả người lạ trên mạng xã hội'
      ],
      correctIdx: 0,
      explain: 'Xác định rõ mục tiêu và thông tin cần tìm giúp em đặt từ khóa đúng và không bị lan man.'
    },
    {
      id: 'b3_m1_3', set: 3, slot: 'b3_m1', lesson: 3, level: 1, points: 100,
      question: 'Thông tin tìm được trên Internet giúp giải quyết vấn đề tốt nhất khi đảm bảo các tiêu chí nào?',
      options: [
        'Chính xác, đáng tin cậy, cập nhật và đúng chủ đề cần tìm',
        'Càng giật gân, phóng đại càng tốt',
        'Chỉ cần có nhiều hình ảnh đẹp, không cần kiểm tra nội dung',
        'Càng dài nhiều trang càng tốt dù không liên quan chủ đề'
      ],
      correctIdx: 0,
      explain: 'Thông tin có ích phải chính xác, từ nguồn đáng tin cậy, mới cập nhật và phục vụ đúng mục tiêu giải quyết vấn đề.'
    },
    {
      id: 'b3_m1_4', set: 4, slot: 'b3_m1', lesson: 3, level: 1, points: 100,
      question: 'Nguồn thông tin nào dưới đây thường đáng tin cậy hơn khi em tìm hiểu về dự báo thời tiết cho buổi dã ngoại?',
      options: [
        'Trang thông tin của Trung tâm Dự báo khí tượng thủy văn hoặc báo chính thống',
        'Bình luận đùa vui của một tài khoản ẩn danh trên mạng xã hội',
        'Một bài viết từ năm năm trước',
        'Tin đồn chưa được kiểm chứng từ người lạ'
      ],
      correctIdx: 0,
      explain: 'Thông tin thời tiết cần lấy từ cơ quan khí tượng hoặc trang tin chính thống và phải là bản tin mới nhất.'
    },
    {
      id: 'b3_m1_5', set: 5, slot: 'b3_m1', lesson: 3, level: 1, points: 100,
      question: 'Sau khi tìm được nhiều mẩu thông tin từ các trang web khác nhau, em nên làm gì trước khi đưa vào bài làm?',
      options: [
        'Đối chiếu, chọn lọc thông tin chính xác và sắp xếp lại theo ý hợp lí',
        'Dán nguyên xi toàn bộ không cần đọc lại',
        'Giữ cả các thông tin mâu thuẫn nhau trong cùng một đoạn',
        'Xóa hết các số liệu quan trọng để bài ngắn lại'
      ],
      correctIdx: 0,
      explain: 'Chọn lọc, kiểm chứng và tổng hợp thông tin giúp bài trình bày rõ ràng, mạch lạc và đáng tin cậy.'
    },
    {
      id: 'b3_m1_6', set: 6, slot: 'b3_m1', lesson: 3, level: 1, points: 100,
      question: 'Khi tìm thông tin về "cách chăm sóc cây hoa hồng" trên mạng, vì sao em nên xem thêm thời gian đăng bài hoặc nguồn bài viết?',
      options: [
        'Để kiểm tra mức độ tin cậy và xem hướng dẫn có còn phù hợp hay không',
        'Để xem tác giả dùng loại máy tính nào',
        'Để đếm xem trang web có bao nhiêu màu sắc',
        'Không cần xem vì mọi bài viết trên mạng đều luôn đúng 100%'
      ],
      correctIdx: 0,
      explain: 'Không phải thông tin nào trên Internet cũng chính xác; kiểm tra nguồn và thời điểm đăng giúp tránh thông tin sai lệch.'
    },
    {
      id: 'b3_m1_7', set: 7, slot: 'b3_m1', lesson: 3, level: 1, points: 100,
      question: 'Để chọn lọc được thông tin hữu ích khi tìm kiếm, em cần kết hợp thao tác nào?',
      options: [
        'Đặt từ khóa đúng trọng tâm, đọc hiểu nội dung và loại bỏ chi tiết lạc đề',
        'Chỉ nhìn ảnh đại diện rồi lưu về máy',
        'Chỉ đọc dòng đầu tiên của trang web',
        'Nhờ máy tìm kiếm tự chọn hộ đáp án'
      ],
      correctIdx: 0,
      explain: 'Đặt từ khóa chính xác, đọc kỹ và loại bỏ thông tin không liên quan là kỹ năng cốt lõi khi tìm kiếm thông tin.'
    },
    {
      id: 'b3_m1_8', set: 8, slot: 'b3_m1', lesson: 3, level: 1, points: 100,
      question: 'Khi gặp hai trang web đưa ra hai số liệu khác nhau về cùng một sự kiện lịch sử, em nên làm gì?',
      options: [
        'Đối chiếu thêm với sách giáo khoa, thầy cô hoặc trang giáo dục chính thống',
        'Chọn đại con số lớn hơn cho ấn tượng',
        'Bỏ luôn không làm bài nữa',
        'Ghi cả hai con số trái ngược mà không cần kiểm tra'
      ],
      correctIdx: 0,
      explain: 'Kiểm chứng chéo với sách giáo khoa, thầy cô và nguồn uy tín giúp em chắc chắn có số liệu chính xác.'
    },
    {
      id: 'b3_m1_9', set: 9, slot: 'b3_m1', lesson: 3, level: 1, points: 100,
      question: 'Việc lưu lại địa chỉ trang web hoặc ghi chú ngắn các ý chính tìm được mang lại lợi ích gì?',
      options: [
        'Giúp dễ dàng xem lại, tổng hợp thông tin và trích dẫn nguồn khi cần',
        'Làm máy tính chạy chậm lại',
        'Làm mất hết các tệp khác trong máy tính',
        'Không có tác dụng gì trong quá trình học tập'
      ],
      correctIdx: 0,
      explain: 'Ghi chú thông tin kèm nguồn giúp em tổng hợp bài nhanh và thể hiện sự tôn trọng bản quyền khi trích dẫn.'
    },

    // ==================== SLOT b4: BÀI 4 - CÂY THƯ MỤC (9 câu Mức 1) ====================
    {
      id: 'b4_1', set: 1, slot: 'b4', lesson: 4, level: 1, points: 100,
      question: 'Cách tổ chức tệp và thư mục nào dưới đây giúp em tìm lại bài học nhanh và khoa học nhất trên máy tính?',
      options: [
        'Tạo cây thư mục phân loại theo chủ đề rõ ràng, đặt tên gợi nhớ nội dung',
        'Lưu hết mọi tệp ra màn hình nền Desktop và đặt tên 1, 2, 3',
        'Xóa toàn bộ thư mục con để gom chung tất cả vào một chỗ',
        'Đặt tên tệp ngẫu nhiên bằng các chữ cái không có nghĩa'
      ],
      correctIdx: 0,
      explain: 'Phân loại thư mục theo cây chủ đề và đặt tên gợi nhớ giúp quản lí gọn gàng và tìm lại tệp cực nhanh.'
    },
    {
      id: 'b4_2', set: 2, slot: 'b4', lesson: 4, level: 1, points: 100,
      question: 'Trong cấu trúc cây thư mục: OnTap_Lop5 chứa VanBan và HinhAnh; VanBan chứa BaiTap. Thư mục mẹ trực tiếp của BaiTap là thư mục nào?',
      options: [
        'VanBan',
        'HinhAnh',
        'OnTap_Lop5',
        'Desktop'
      ],
      correctIdx: 0,
      explain: 'Vì BaiTap nằm trực tiếp bên trong VanBan nên VanBan là thư mục mẹ trực tiếp của BaiTap.'
    },
    {
      id: 'b4_3', set: 3, slot: 'b4', lesson: 4, level: 1, points: 100,
      question: 'Trong cây thư mục: HocTap chứa Toan và TinHoc. Muốn tạo thư mục TiengViet ngang hàng (cùng cấp) với Toan và TinHoc, em phải mở vào đâu?',
      options: [
        'Mở vào bên trong thư mục HocTap rồi tạo thư mục TiengViet',
        'Mở vào bên trong thư mục Toan rồi tạo thư mục TiengViet',
        'Mở vào bên trong thư mục TinHoc rồi tạo thư mục TiengViet',
        'Xóa thư mục TinHoc đi rồi đổi tên thành TiengViet'
      ],
      correctIdx: 0,
      explain: 'Muốn tạo thư mục con cùng cấp với Toan và TinHoc, em cần đứng ngay bên trong thư mục mẹ HocTap.'
    },
    {
      id: 'b4_4', set: 4, slot: 'b4', lesson: 4, level: 1, points: 100,
      question: 'Để tạo nhanh một thư mục mới tại vị trí đang mở trong File Explorer, em thực hiện cách nào?',
      options: [
        'Nháy chuột phải vào vùng trống → chọn New → Folder → gõ tên → Enter',
        'Nháy chuột phải vào vùng trống → chọn Delete',
        'Nhấn tổ hợp phím Ctrl + P trên bàn phím',
        'Đóng cửa sổ File Explorer rồi mở lại'
      ],
      correctIdx: 0,
      explain: 'Nháy chuột phải vào vùng trống → New → Folder (hoặc bấm nút New folder trên thanh công cụ) để tạo thư mục mới.'
    },
    {
      id: 'b4_5', set: 5, slot: 'b4', lesson: 4, level: 1, points: 100,
      question: 'Trong ô tìm kiếm của File Explorer, khi em muốn tìm nhanh tệp có tên chứa chữ "NgayTet" trong thư mục OnTap_Lop5, em làm thế nào?',
      options: [
        'Mở thư mục OnTap_Lop5 rồi gõ NgayTet vào ô Search góc trên bên phải',
        'Xóa hết các thư mục con để dễ nhìn hơn',
        'Tắt máy tính và bật lại để hiện tệp',
        'Mở phần mềm Paint rồi tìm trong bảng màu'
      ],
      correctIdx: 0,
      explain: 'Mở thư mục chứa bài và gõ từ khóa vào ô Search của File Explorer giúp tìm tệp trong cả các thư mục con rất nhanh.'
    },
    {
      id: 'b4_6', set: 6, slot: 'b4', lesson: 4, level: 1, points: 100,
      question: 'Nhìn vào đường dẫn D:\\Lop5\\TinHoc\\NgayTet.docx, em biết tệp NgayTet.docx đang được lưu trực tiếp trong thư mục nào?',
      options: [
        'Thư mục TinHoc',
        'Thư mục gốc ổ đĩa D:',
        'Thư mục Lop5',
        'Màn hình nền Desktop'
      ],
      correctIdx: 0,
      explain: 'Tên thư mục đứng ngay trước tên tệp trong đường dẫn chính là thư mục đang chứa trực tiếp tệp đó (TinHoc).'
    },
    {
      id: 'b4_7', set: 7, slot: 'b4', lesson: 4, level: 1, points: 100,
      question: 'Trong cùng một thư mục mẹ, em có thể tạo hai thư mục con có tên giống hệt nhau hoàn toàn không?',
      options: [
        'Không thể, các thư mục con nằm cùng một thư mục mẹ phải có tên khác nhau',
        'Có thể tạo bao nhiêu thư mục trùng tên tùy thích',
        'Chỉ tạo được tối đa 3 thư mục trùng tên',
        'Chỉ tạo được nếu viết bằng chữ in hoa'
      ],
      correctIdx: 0,
      explain: 'Trong cùng một thư mục mẹ không được phép có hai thư mục con trùng tên nhau để tránh nhầm lẫn đường dẫn.'
    },
    {
      id: 'b4_8', set: 8, slot: 'b4', lesson: 4, level: 1, points: 100,
      question: 'Nếu em lỡ tạo nhầm thư mục HinhAnh nằm bên trong VanBan thay vì ngang hàng với VanBan, cách sửa nhanh nhất là gì?',
      options: [
        'Cắt (Cut) thư mục HinhAnh rồi dán (Paste) ra ngoài vào thư mục OnTap_Lop5',
        'Xóa cả thư mục OnTap_Lop5 đi làm lại từ đầu',
        'Đổi tên VanBan thành HinhAnh',
        'Khởi động lại máy tính để thư mục tự nhảy ra ngoài'
      ],
      correctIdx: 0,
      explain: 'Dùng Cut (Ctrl + X) rồi Paste (Ctrl + V) hoặc kéo thả HinhAnh ra đúng thư mục mẹ OnTap_Lop5 là nhanh và an toàn nhất.'
    },
    {
      id: 'b4_9', set: 9, slot: 'b4', lesson: 4, level: 1, points: 100,
      question: 'Khi nhìn ngăn bên trái của cửa sổ File Explorer, biểu tượng mũi tên nhỏ (>) bên cạnh một thư mục cho biết điều gì?',
      options: [
        'Thư mục đó có chứa thư mục con bên trong, có thể nháy vào để mở rộng xem',
        'Thư mục đó đã bị lỗi không mở được',
        'Thư mục đó đang chuẩn bị bị xóa',
        'Thư mục đó chỉ chứa duy nhất tệp âm thanh'
      ],
      correctIdx: 0,
      explain: 'Mũi tên (>) báo hiệu thư mục có nhánh con bên trong; nháy vào mũi tên sẽ mở rộng cấu trúc cây thư mục.'
    },

    // ==================== SLOT b5_m1: BÀI 5 - BẢN QUYỀN NỘI DUNG THÔNG TIN (9 câu Mức 1) ====================
    {
      id: 'b5_m1_1', set: 1, slot: 'b5_m1', lesson: 5, level: 1, points: 100,
      question: 'Ai là người có quyền cho phép hoặc không cho phép người khác sao chép, sử dụng bức ảnh hay bài viết do chính họ sáng tạo ra?',
      options: [
        'Tác giả (chủ sở hữu bản quyền) của nội dung thông tin đó',
        'Bất kỳ ai tải được bức ảnh đó từ trên mạng xuống',
        'Người đầu tiên bấm nút Chia sẻ trên mạng xã hội',
        'Cửa hàng bán máy tính'
      ],
      correctIdx: 0,
      explain: 'Tác giả có quyền bản quyền đối với nội dung thông tin mình tạo ra; người khác muốn dùng cần xin phép hoặc ghi rõ nguồn.'
    },
    {
      id: 'b5_m1_2', set: 2, slot: 'b5_m1', lesson: 5, level: 1, points: 100,
      question: 'Hành động nào dưới đây thể hiện sự tôn trọng bản quyền nội dung thông tin?',
      options: [
        'Xin phép tác giả và ghi rõ tên tác giả, nguồn trích dẫn khi sử dụng bài viết hoặc ảnh',
        'Tải bài văn của người khác về rồi sửa tên tác giả thành tên mình',
        'Tự ý sao chép tranh vẽ của bạn mang đi dự thi dưới tên mình',
        'Xóa dòng chữ ký bản quyền ở góc bức ảnh trước khi đăng lại'
      ],
      correctIdx: 0,
      explain: 'Xin phép (khi cần) và ghi rõ tên tác giả, nguồn gốc tài liệu là cách ứng xử văn minh, tôn trọng bản quyền.'
    },
    {
      id: 'b5_m1_3', set: 3, slot: 'b5_m1', lesson: 5, level: 1, points: 100,
      question: 'Nội dung thông tin nào sau đây được bảo hộ quyền tác giả (bản quyền)?',
      options: [
        'Bài thơ, truyện ngắn, bức ảnh chụp, bản nhạc, video do tác giả sáng tạo ra',
        'Chỉ những cuốn sách in bán trong hiệu sách mới có bản quyền',
        'Chỉ có phần mềm máy tính, còn ảnh và bài viết trên mạng không có bản quyền',
        'Mọi nội dung đăng trên Internet đều tự động không có bản quyền'
      ],
      correctIdx: 0,
      explain: 'Các tác phẩm sáng tạo như văn bản, tranh vẽ, ảnh chụp, âm nhạc, video dù trên giấy hay trên mạng đều có bản quyền.'
    },
    {
      id: 'b5_m1_4', set: 4, slot: 'b5_m1', lesson: 5, level: 1, points: 100,
      question: 'Vì sao chúng ta cần tôn trọng bản quyền nội dung thông tin của người khác?',
      options: [
        'Vì đó là thành quả lao động sáng tạo của tác giả và thể hiện tuân thủ pháp luật, trung thực',
        'Vì nếu không ghi nguồn thì máy tính sẽ bị tắt nguồn ngay',
        'Vì chỉ người lớn mới được dùng Internet',
        'Vì bài viết có ghi nguồn sẽ tự động dài thêm nhiều trang'
      ],
      correctIdx: 0,
      explain: 'Tôn trọng bản quyền là ghi nhận công sức sáng tạo của tác giả, rèn tính trung thực và tuân thủ quy định pháp luật.'
    },
    {
      id: 'b5_m1_5', set: 5, slot: 'b5_m1', lesson: 5, level: 1, points: 100,
      question: 'Hành vi nào dưới đây là VI PHẠM quyền riêng tư của người khác?',
      options: [
        'Tự ý chụp và đăng ảnh riêng tư hoặc số điện thoại của bạn lên mạng khi chưa được bạn đồng ý',
        'Hỏi ý kiến bạn trước khi chia sẻ bức ảnh chụp chung của cả lớp',
        'Ghi tên bạn cùng nhóm vào trang bìa bài thuyết trình chung',
        'Giữ bí mật mật khẩu tài khoản học tập của bản thân'
      ],
      correctIdx: 0,
      explain: 'Ảnh cá nhân, địa chỉ, số điện thoại là thông tin riêng tư; không được tự ý đăng tải hay phát tán khi chưa có sự đồng ý.'
    },
    {
      id: 'b5_m1_6', set: 6, slot: 'b5_m1', lesson: 5, level: 1, points: 100,
      question: 'Khi em mượn một đoạn thông tin ngắn từ bài báo khoa học để minh họa cho bài thuyết trình trên lớp, em nên làm gì?',
      options: [
        'Trích dẫn trung thực và ghi rõ tên bài báo, tên tác giả hoặc nguồn trang web',
        'Nhận đoạn viết đó là do mình tự nghĩ ra',
        'Cắt bỏ tên tác giả đi cho trang chiếu gọn hơn',
        'Chép nguyên cả bài báo dài làm bài của riêng mình'
      ],
      correctIdx: 0,
      explain: 'Trích dẫn hợp lí kèm nguồn và tên tác giả vừa tăng độ tin cậy cho bài thuyết trình vừa tôn trọng bản quyền.'
    },
    {
      id: 'b5_m1_7', set: 7, slot: 'b5_m1', lesson: 5, level: 1, points: 100,
      question: 'Phát biểu nào sau đây là ĐÚNG về thông tin được đăng tải công khai trên Internet?',
      options: [
        'Dù xem miễn phí nhưng nội dung vẫn có chủ sở hữu bản quyền, cần dùng đúng quy định',
        'Cứ nhìn thấy trên mạng là có thể tùy ý lấy làm của riêng mình',
        'Tác giả đăng lên mạng nghĩa là đã từ bỏ hoàn toàn quyền tác giả',
        'Chỉ cần đổi màu bức ảnh là nó trở thành của mình'
      ],
      correctIdx: 0,
      explain: 'Đăng công khai lên mạng để mọi người xem không có nghĩa là cho phép người khác tùy ý nhận làm tác phẩm của mình.'
    },
    {
      id: 'b5_m1_8', set: 8, slot: 'b5_m1', lesson: 5, level: 1, points: 100,
      question: 'Nếu một bức ảnh hoặc tài liệu có ghi chú "Miễn phí sử dụng cho mục đích học tập, vui lòng ghi nguồn", em cần làm gì khi sử dụng?',
      options: [
        'Dùng cho bài học của mình và ghi rõ nguồn/tác giả đúng như yêu cầu',
        'Dùng để in bán kiếm tiền mà không cần hỏi ý kiến',
        'Không cần ghi nguồn vì đã miễn phí rồi',
        'Xóa lời ghi chú rồi ghi tên mình vào'
      ],
      correctIdx: 0,
      explain: 'Khi tác giả cho phép dùng miễn phí kèm điều kiện (như ghi nguồn, dùng cho học tập), ta phải tuân thủ đúng điều kiện đó.'
    },
    {
      id: 'b5_m1_9', set: 9, slot: 'b5_m1', lesson: 5, level: 1, points: 100,
      question: 'Hành vi sao chép nguyên văn bài làm của bạn khác rồi nộp với tên mình được gọi là vi phạm điều gì?',
      options: [
        'Vi phạm tính trung thực và quyền tác giả (bản quyền nội dung)',
        'Vi phạm quy tắc bật tắt máy tính',
        'Vi phạm cách đặt tay lên hàng phím cơ sở',
        'Không vi phạm gì vì học sinh cùng lớp với nhau'
      ],
      correctIdx: 0,
      explain: 'Lấy bài làm hoặc sản phẩm sáng tạo của người khác nhận là của mình là hành vi thiếu trung thực và xâm phạm bản quyền.'
    },

    // ==================== SLOT b6a: BÀI 6 - ĐỊNH DẠNG KÍ TỰ TRONG WORD (9 câu Mức 1) ====================
    {
      id: 'b6a_1', set: 1, slot: 'b6a', lesson: 6, level: 1, points: 100,
      question: 'Trong phần mềm Word, ba nút lệnh B, I, U nằm trong nhóm Font (thẻ Home) lần lượt có tác dụng gì?',
      options: [
        'In đậm (B), In nghiêng (I), Gạch chân (U)',
        'Chèn bảng, Chèn ảnh, Chèn hình khối',
        'Lưu tệp, In trang, Đóng văn bản',
        'Phóng to trang, Thu nhỏ trang, Căn giữa trang'
      ],
      correctIdx: 0,
      explain: 'B là in đậm (Bold), I là in nghiêng (Italic), U là gạch chân (Underline). Nhớ bôi đen chữ trước khi bấm nha!'
    },
    {
      id: 'b6a_2', set: 2, slot: 'b6a', lesson: 6, level: 1, points: 100,
      question: 'Trước khi đổi màu chữ, cỡ chữ hoặc bấm nút B cho một tiêu đề đã gõ sẵn trong Word, bước bắt buộc phải làm đầu tiên là gì?',
      options: [
        'Bôi đen (chọn) dòng tiêu đề cần định dạng',
        'Đóng phần mềm Word rồi mở lại',
        'Nhấn phím Delete để xóa dòng tiêu đề',
        'Đặt con trỏ chuột ở cuối trang trắng'
      ],
      correctIdx: 0,
      explain: 'Trong Word, muốn định dạng phần văn bản đã gõ sẵn thì luôn phải chọn (bôi đen) phần chữ đó trước rồi mới bấm lệnh.'
    },
    {
      id: 'b6a_3', set: 3, slot: 'b6a', lesson: 6, level: 1, points: 100,
      question: 'Nhóm lệnh Font dùng để chọn phông chữ, cỡ chữ, kiểu chữ và màu chữ nằm ở thẻ (tab) nào của Word?',
      options: [
        'Thẻ Home',
        'Thẻ Insert',
        'Thẻ View',
        'Thẻ Mailings'
      ],
      correctIdx: 0,
      explain: 'Nhóm lệnh Font (chứa phông chữ, cỡ chữ, B, I, U, màu chữ) nằm ngay trên thẻ Home.'
    },
    {
      id: 'b6a_4', set: 4, slot: 'b6a', lesson: 6, level: 1, points: 100,
      question: 'Nút lệnh có biểu tượng chữ A kèm vạch màu bên dưới (Font Color) trong nhóm Font dùng để làm gì?',
      options: [
        'Thay đổi màu sắc của chữ đang được chọn',
        'Chèn thêm hình ảnh vào trang văn bản',
        'Tăng khoảng cách giữa hai trang giấy',
        'Lưu tệp văn bản vào ổ đĩa'
      ],
      correctIdx: 0,
      explain: 'Nút chữ A có gạch màu phía dưới (Font Color) dùng để đổi màu chữ (ví dụ đổi tiêu đề sang màu đỏ).'
    },
    {
      id: 'b6a_5', set: 5, slot: 'b6a', lesson: 6, level: 1, points: 100,
      question: 'Muốn đổi kích thước chữ của tiêu đề từ cỡ 12 lên cỡ 18 trong Word, em sử dụng ô lệnh nào trong nhóm Font?',
      options: [
        'Ô Font Size (ô số cỡ chữ bên cạnh tên phông chữ)',
        'Nút chữ U (Underline)',
        'Nút chữ I (Italic)',
        'Thẻ Insert → Pictures'
      ],
      correctIdx: 0,
      explain: 'Ô Font Size hiển thị con số cỡ chữ (12, 14, 16, 18…) giúp em tăng hoặc giảm kích thước chữ nhanh chóng.'
    },
    {
      id: 'b6a_6', set: 6, slot: 'b6a', lesson: 6, level: 1, points: 100,
      question: 'Để đổi kiểu nét chữ của đoạn văn sang phông chữ Times New Roman hoặc Arial trong Word, em chọn ở ô nào?',
      options: [
        'Ô chọn Phông chữ (Font) trong nhóm Font của thẻ Home',
        'Nút Save trên thanh tiêu đề',
        'Nút Wrap Text khi chọn hình ảnh',
        'Ô tìm kiếm ở thanh Taskbar Windows'
      ],
      correctIdx: 0,
      explain: 'Ô Font trên thẻ Home cho phép chọn phông chữ mong muốn như Times New Roman, Arial, Calibri…'
    },
    {
      id: 'b6a_7', set: 7, slot: 'b6a', lesson: 6, level: 1, points: 100,
      question: 'Trong Word, tổ hợp phím tắt nhanh để bật hoặc tắt kiểu chữ In đậm (Bold) cho phần chữ đã bôi đen là gì?',
      options: [
        'Ctrl + B',
        'Ctrl + S',
        'Ctrl + P',
        'Ctrl + X'
      ],
      correctIdx: 0,
      explain: 'Ctrl + B là phím tắt bật/tắt In đậm (Bold), Ctrl + I là In nghiêng (Italic), Ctrl + U là Gạch chân (Underline).'
    },
    {
      id: 'b6a_8', set: 8, slot: 'b6a', lesson: 6, level: 1, points: 100,
      question: 'Nếu em đã bấm nút B (in đậm) cho một dòng chữ nhưng muốn bỏ in đậm trở lại chữ thường, em làm thế nào?',
      options: [
        'Bôi đen dòng chữ đó rồi bấm lại nút B một lần nữa',
        'Xóa sạch cả bài văn đi gõ lại từ đầu',
        'Đổi màu chữ sang màu trắng',
        'Tắt phần mềm Word không lưu bài'
      ],
      correctIdx: 0,
      explain: 'Các nút B, I, U hoạt động kiểu bật/tắt: bôi đen chữ rồi bấm lại nút B sẽ tắt in đậm ngay.'
    },
    {
      id: 'b6a_9', set: 9, slot: 'b6a', lesson: 6, level: 1, points: 100,
      question: 'Vì sao trong một bài văn bản, dòng tiêu đề thường được định dạng cỡ chữ lớn hơn, in đậm và màu nổi bật hơn đoạn nội dung?',
      options: [
        'Để làm nổi bật chủ đề chính, giúp văn bản đẹp mắt và dễ đọc hơn',
        'Để máy tính có thể lưu được tệp .docx',
        'Vì Word bắt buộc mọi dòng đều phải màu đỏ',
        'Để không cần gõ dấu tiếng Việt ở dòng tiêu đề'
      ],
      correctIdx: 0,
      explain: 'Định dạng kí tự hợp lí giúp phân cấp rõ tiêu đề và nội dung, tạo ấn tượng đẹp và dễ theo dõi cho người đọc.'
    },

    // ==================== SLOT b6b: BÀI 6 - BỐ TRÍ HÌNH ẢNH TRONG VĂN BẢN WORD (9 câu Mức 1) ====================
    {
      id: 'b6b_1', set: 1, slot: 'b6b', lesson: 6, level: 1, points: 100,
      question: 'Sau khi chèn hình ảnh vào Word, muốn chữ bao quanh gọn gàng bên cạnh ảnh và kéo ảnh di chuyển dễ dàng, em chọn kiểu bố trí (Wrap Text) nào?',
      options: [
        'Square (hoặc Tight)',
        'Font Color (chữ A gạch đỏ)',
        'Font Size (cỡ chữ)',
        'Copy (Ctrl + C)'
      ],
      correctIdx: 0,
      explain: 'Chọn Layout Options / Wrap Text → Square (hoặc Tight) giúp chữ ôm gọn quanh ảnh và kéo đặt vị trí rất dễ.'
    },
    {
      id: 'b6b_2', set: 2, slot: 'b6b', lesson: 6, level: 1, points: 100,
      question: 'Khi nháy chuột chọn một hình ảnh vừa chèn vào Word, nút biểu tượng hình cầu vồng có dòng kẻ hiện ngay góc trên phải của ảnh là gì?',
      options: [
        'Nút Layout Options dùng để chọn kiểu bố trí ảnh với văn bản (Wrap Text)',
        'Nút xóa ngay bức ảnh khỏi máy tính',
        'Nút đổi phông chữ cho toàn bộ tài liệu',
        'Nút tắt máy tính nhanh'
      ],
      correctIdx: 0,
      explain: 'Nút Layout Options xuất hiện ngay cạnh ảnh giúp em chọn nhanh các kiểu bố trí như Square, Tight, Top and Bottom…'
    },
    {
      id: 'b6b_3', set: 3, slot: 'b6b', lesson: 6, level: 1, points: 100,
      question: 'Để thu nhỏ hoặc phóng to hình ảnh trong Word mà KHÔNG làm méo hình (giữ đúng tỉ lệ ngang – dọc), em nên kéo nút tròn ở vị trí nào trên khung ảnh?',
      options: [
        'Kéo một trong bốn nút tròn ở 4 góc của khung ảnh',
        'Chỉ kéo nút ở chính giữa cạnh trên',
        'Chỉ kéo nút ở chính giữa cạnh bên trái',
        'Bấm phím Space nhiều lần'
      ],
      correctIdx: 0,
      explain: 'Kéo nút tròn ở 4 góc ảnh sẽ thay đổi đồng đều cả chiều rộng và chiều cao, giúp ảnh không bị bẹp hay kéo giãn méo.'
    },
    {
      id: 'b6b_4', set: 4, slot: 'b6b', lesson: 6, level: 1, points: 100,
      question: 'Kiểu bố trí ảnh "In Line with Text" (mặc định khi vừa chèn ảnh vào Word) có đặc điểm gì?',
      options: [
        'Ảnh nằm trên cùng một dòng như một kí tự lớn, khó kéo thả tự do bên cạnh đoạn chữ',
        'Ảnh tự động nằm chìm phía sau toàn bộ chữ',
        'Ảnh tự động biến mất khi lưu tệp',
        'Ảnh luôn tự động căn sát góc phải trang giấy'
      ],
      correctIdx: 0,
      explain: 'Với In Line with Text, Word coi ảnh như một kí tự nên khó kéo tự do; đổi sang Square hoặc Tight sẽ dễ bố trí hơn nhiều.'
    },
    {
      id: 'b6b_5', set: 5, slot: 'b6b', lesson: 6, level: 1, points: 100,
      question: 'Ngoài nút Layout Options cạnh ảnh, em có thể tìm lệnh Wrap Text ở đâu sau khi đã nháy chọn hình ảnh trong Word?',
      options: [
        'Trên thẻ Picture Format (hoặc Format) → nhóm Arrange → Wrap Text',
        'Trong nhóm Font của thẻ Home',
        'Trong cửa sổ UniKey ở góc phải Taskbar',
        'Trong mục Print của thẻ File'
      ],
      correctIdx: 0,
      explain: 'Khi chọn hình ảnh, thẻ ngữ cảnh Picture Format xuất hiện trên thanh Ribbon và có ngay nút lệnh Wrap Text.'
    },
    {
      id: 'b6b_6', set: 6, slot: 'b6b', lesson: 6, level: 1, points: 100,
      question: 'Kiểu bố trí ảnh "Top and Bottom" trong Wrap Text của Word sắp xếp chữ và ảnh như thế nào?',
      options: [
        'Văn bản nằm phía trên và phía dưới ảnh, không có chữ ở hai bên trái phải ảnh',
        'Văn bản đè lên chính giữa mặt bức ảnh',
        'Ảnh che khuất toàn bộ dòng chữ ở giữa',
        'Văn bản ôm sát vòng quanh cả 4 cạnh của bức ảnh'
      ],
      correctIdx: 0,
      explain: 'Top and Bottom đặt ảnh chiếm riêng một khoảng ngang, chữ chỉ xuất hiện ở phía trên và phía dưới bức ảnh.'
    },
    {
      id: 'b6b_7', set: 7, slot: 'b6b', lesson: 6, level: 1, points: 100,
      question: 'Sau khi chọn kiểu Wrap Text → Square cho bức ảnh, em di chuyển ảnh sang bên phải đoạn văn bằng cách nào?',
      options: [
        'Đưa chuột vào giữa ảnh (hiện mũi tên 4 chiều) rồi kéo thả sang vị trí mong muốn',
        'Nhấn phím Backspace liên tục cho ảnh chạy sang phải',
        'Bấm nút B (in đậm) nhiều lần',
        'Đổi phông chữ sang Arial'
      ],
      correctIdx: 0,
      explain: 'Khi ảnh đã ở chế độ Square/Tight, em chỉ cần giữ chuột trái vào giữa ảnh và kéo thả đến bất kỳ vị trí nào trên trang.'
    },
    {
      id: 'b6b_8', set: 8, slot: 'b6b', lesson: 6, level: 1, points: 100,
      question: 'Nếu lỡ chọn kiểu "In Front of Text" khiến hình ảnh che mất các dòng chữ phía sau, em nên đổi sang kiểu nào để chữ hiện rõ gọn gàng quanh ảnh?',
      options: [
        'Đổi Wrap Text sang Square hoặc Tight',
        'Xóa hết các dòng chữ bị che đi',
        'Đổi màu chữ sang màu trắng',
        'Phóng to hình ảnh trùm kín cả trang giấy'
      ],
      correctIdx: 0,
      explain: 'In Front of Text đặt ảnh nổi đè lên chữ; đổi sang Square hoặc Tight sẽ đẩy chữ dàn đều gọn đẹp xung quanh ảnh.'
    },
    {
      id: 'b6b_9', set: 9, slot: 'b6b', lesson: 6, level: 1, points: 100,
      question: 'Khi muốn xóa một hình ảnh chèn nhầm khỏi trang văn bản Word, em thực hiện thao tác nào nhanh nhất?',
      options: [
        'Nháy chuột chọn hình ảnh đó rồi nhấn phím Delete (hoặc Backspace)',
        'Nhấn tổ hợp phím Ctrl + B',
        'Đóng Word không cần lưu toàn bộ bài',
        'Chèn thêm một hình ảnh khác đè lên trên'
      ],
      correctIdx: 0,
      explain: 'Nháy chọn hình ảnh để hiện khung viền chọn rồi nhấn phím Delete (hoặc Backspace) sẽ xóa ảnh ngay lập tức.'
    },

    // ==================== SLOT b7a: BÀI 7 - BIÊN TẬP, SAO CHÉP, DI CHUYỂN, GÕ TIẾNG VIỆT TRONG WORD (9 câu Mức 1) ====================
    {
      id: 'b7a_1', set: 1, slot: 'b7a', lesson: 7, level: 1, points: 100,
      question: 'Muốn di chuyển một dòng chữ từ trên xuống cuối trang trong Word mà không phải gõ lại, sau khi bôi đen dòng chữ đó em nhấn tổ hợp phím nào?',
      options: [
        'Ctrl + X → đặt con trỏ ở vị trí mới → Ctrl + V',
        'Ctrl + C rồi Ctrl + V',
        'Ctrl + S rồi nhấn phím Enter',
        'Ctrl + A rồi nhấn phím Delete'
      ],
      correctIdx: 0,
      explain: 'Ctrl + X (Cut) để cắt di chuyển, còn Ctrl + C (Copy) là sao chép giữ nguyên bản cũ. Sau đó đặt con trỏ chỗ mới rồi nhấn Ctrl + V.'
    },
    {
      id: 'b7a_2', set: 2, slot: 'b7a', lesson: 7, level: 1, points: 100,
      question: 'Muốn SAO CHÉP một câu văn (giữ nguyên ở vị trí cũ và nhân thêm một bản ở vị trí mới) trong Word, em dùng cặp tổ hợp phím nào?',
      options: [
        'Ctrl + C (Sao chép) và Ctrl + V (Dán)',
        'Ctrl + X (Cắt) và Ctrl + S (Lưu)',
        'Ctrl + Z (Hoàn tác) và Ctrl + P (In)',
        'Ctrl + B (In đậm) và Ctrl + U (Gạch chân)'
      ],
      correctIdx: 0,
      explain: 'Ctrl + C sao chép giữ nguyên bản gốc ở vị trí cũ, rồi đưa con trỏ tới chỗ mới nhấn Ctrl + V để dán.'
    },
    {
      id: 'b7a_3', set: 3, slot: 'b7a', lesson: 7, level: 1, points: 100,
      question: 'Nếu trong lúc soạn thảo Word em lỡ tay xóa nhầm cả một đoạn văn quan trọng, tổ hợp phím nào giúp khôi phục lại ngay lập tức?',
      options: [
        'Ctrl + Z (Undo – Hoàn tác)',
        'Ctrl + X (Cut – Cắt)',
        'Ctrl + S (Save – Lưu)',
        'Ctrl + N (New – Tạo trang mới)'
      ],
      correctIdx: 0,
      explain: 'Ctrl + Z (hoặc nút mũi tên cong Undo góc trên trái) giúp hoàn tác thao tác vừa làm sai ngay lập tức.'
    },
    {
      id: 'b7a_4', set: 4, slot: 'b7a', lesson: 7, level: 1, points: 100,
      question: 'Trước khi gõ tiêu đề "Ngày Tết" có dấu tiếng Việt trong Word, em cần kiểm tra biểu tượng UniKey ở góc phải thanh Taskbar đang hiện chữ gì?',
      options: [
        'Chữ V màu đỏ (chế độ gõ tiếng Việt)',
        'Chữ E màu xanh (chế độ gõ tiếng Anh)',
        'Biểu tượng chiếc loa đang tắt tiếng',
        'Biểu tượng thùng rác'
      ],
      correctIdx: 0,
      explain: 'Biểu tượng UniKey phải hiện chữ V (Vietnamese) thì mới bỏ được dấu tiếng Việt; chữ E là tiếng Anh sẽ không gõ được dấu.'
    },
    {
      id: 'b7a_5', set: 5, slot: 'b7a', lesson: 7, level: 1, points: 100,
      question: 'Theo kiểu gõ Telex thông dụng (UniKey bật chữ V), để gõ từ "Ngày Tết", em gõ dãy phím nào?',
      options: [
        'Ngayf Teets',
        'Ngay1 Tet2',
        'Ngays Teetf',
        'Ngayj Teetx'
      ],
      correctIdx: 0,
      explain: 'Trong kiểu Telex: f là dấu huyền (Ngày = Ngayf), ee là chữ ê và s là dấu sắc (Tết = Teets).'
    },
    {
      id: 'b7a_6', set: 6, slot: 'b7a', lesson: 7, level: 1, points: 100,
      question: 'Để chọn nhanh TOÀN BỘ văn bản trong tài liệu Word (ví dụ để đổi chung một phông chữ), em nhấn tổ hợp phím nào?',
      options: [
        'Ctrl + A',
        'Ctrl + C',
        'Ctrl + V',
        'Ctrl + I'
      ],
      correctIdx: 0,
      explain: 'Ctrl + A (Select All) chọn toàn bộ nội dung trong tài liệu Word chỉ bằng một thao tác.'
    },
    {
      id: 'b7a_7', set: 7, slot: 'b7a', lesson: 7, level: 1, points: 100,
      question: 'Điểm khác nhau giữa lệnh Copy (Ctrl + C) và Cut (Ctrl + X) khi biên tập văn bản Word là gì?',
      options: [
        'Copy giữ lại bản gốc ở vị trí cũ; Cut lấy hẳn bản gốc để di chuyển sang vị trí mới',
        'Copy dùng để xóa văn bản; Cut dùng để lưu văn bản',
        'Copy chỉ dùng cho hình ảnh; Cut chỉ dùng cho chữ số',
        'Hai lệnh hoàn toàn giống hệt nhau'
      ],
      correctIdx: 0,
      explain: 'Copy tạo thêm bản sao và vẫn giữ bản cũ, còn Cut di chuyển đoạn văn từ chỗ cũ sang chỗ mới.'
    },
    {
      id: 'b7a_8', set: 8, slot: 'b7a', lesson: 7, level: 1, points: 100,
      question: 'Khi đang đứng đầu dòng thứ nhất của văn bản có sẵn, muốn tạo thêm một dòng trống ở phía TRÊN để gõ tiêu đề "Ngày Tết", em làm thế nào?',
      options: [
        'Đặt con trỏ soạn thảo vào trước chữ cái đầu tiên của dòng 1 rồi nhấn Enter, sau đó bấm mũi tên lên',
        'Nhấn phím Backspace nhiều lần',
        'Xóa hết dòng 1 đi rồi gõ tiêu đề thay vào',
        'Bấm phím Space 20 lần ở cuối trang'
      ],
      correctIdx: 0,
      explain: 'Đặt con trỏ trước chữ đầu tiên rồi nhấn Enter sẽ đẩy nội dung xuống dưới và mở ra một dòng trống gọn gàng ở trên cùng.'
    },
    {
      id: 'b7a_9', set: 9, slot: 'b7a', lesson: 7, level: 1, points: 100,
      question: 'Phím Backspace và phím Delete trên bàn phím khác nhau như thế nào khi xóa kí tự trong Word?',
      options: [
        'Backspace xóa kí tự bên trái con trỏ soạn thảo; Delete xóa kí tự bên phải con trỏ',
        'Backspace chỉ xóa chữ in hoa; Delete chỉ xóa chữ in thường',
        'Backspace dùng để xuống dòng; Delete dùng để viết hoa',
        'Hai phím đều dùng để lưu bài'
      ],
      correctIdx: 0,
      explain: 'Backspace xóa lùi về bên trái con trỏ soạn thảo, còn Delete xóa kí tự nằm ngay phía bên phải con trỏ.'
    },

    // ==================== SLOT b7b: BÀI 7 - CHÈN ẢNH & LƯU TỆP WORD ĐÚNG THƯ MỤC (9 câu Mức 1) ====================
    {
      id: 'b7b_1', set: 1, slot: 'b7b', lesson: 7, level: 1, points: 100,
      question: 'Để chèn một hình ảnh đã lưu sẵn trên máy tính vào văn bản Word, em thực hiện thao tác nào?',
      options: [
        'Chọn thẻ Insert → Pictures → chọn hình ảnh cần chèn → Insert',
        'Chọn thẻ Home → nhóm Font → đổi màu chữ',
        'Nhấn tổ hợp phím Ctrl + X rồi Ctrl + S',
        'Nhấn phím Backspace trên bàn phím'
      ],
      correctIdx: 0,
      explain: 'Muốn chèn hình ảnh vào Word, em vào thẻ Insert → Pictures (→ This Device) rồi chọn đúng tệp ảnh trên máy tính.'
    },
    {
      id: 'b7b_2', set: 2, slot: 'b7b', lesson: 7, level: 1, points: 100,
      question: 'Muốn lưu tệp Word đang mở sang một thư mục khác (ví dụ lưu vào Desktop → OnTap_Lop5 → VanBan) hoặc đổi tên tệp mới, em chọn lệnh nào?',
      options: [
        'File → Save As → chọn đúng thư mục đích → bấm Save',
        'File → Print → bấm Print',
        'Insert → Pictures → bấm Insert',
        'Đóng ngay dấu X mà không bấm lưu'
      ],
      correctIdx: 0,
      explain: 'File → Save As cho phép em chọn lại đúng thư mục lưu trữ (như OnTap_Lop5 → VanBan) và đặt lại tên tệp nếu cần.'
    },
    {
      id: 'b7b_3', set: 3, slot: 'b7b', lesson: 7, level: 1, points: 100,
      question: 'Trong quá trình chỉnh sửa bài Word, tổ hợp phím nào giúp em lưu cập nhật nhanh những thay đổi vừa làm?',
      options: [
        'Ctrl + S',
        'Ctrl + X',
        'Ctrl + P',
        'Ctrl + U'
      ],
      correctIdx: 0,
      explain: 'Ctrl + S (Save) lưu nhanh mọi chỉnh sửa vào tệp hiện tại, giúp tránh mất bài nếu máy tắt đột ngột.'
    },
    {
      id: 'b7b_4', set: 4, slot: 'b7b', lesson: 7, level: 1, points: 100,
      question: 'Phần mở rộng (đuôi tệp) mặc định phổ biến của tệp văn bản tạo bằng Microsoft Word hiện nay là gì?',
      options: [
        '.docx',
        '.mp3',
        '.png',
        '.pptx'
      ],
      correctIdx: 0,
      explain: 'Tệp văn bản Word có đuôi .docx, tệp PowerPoint là .pptx, ảnh PNG là .png và âm thanh là .mp3.'
    },
    {
      id: 'b7b_5', set: 5, slot: 'b7b', lesson: 7, level: 1, points: 100,
      question: 'Trước khi chọn thẻ Insert → Pictures để chèn ảnh vào một vị trí trong bài Word, em nên làm gì?',
      options: [
        'Đặt con trỏ soạn thảo gần vị trí cần chèn ảnh',
        'Bôi đen toàn bộ văn bản rồi nhấn Delete',
        'Tắt phần mềm UniKey',
        'Đóng cửa sổ Word lại'
      ],
      correctIdx: 0,
      explain: 'Đặt con trỏ soạn thảo tại vị trí thích hợp giúp ảnh xuất hiện ngay đúng đoạn văn bản em mong muốn.'
    },
    {
      id: 'b7b_6', set: 6, slot: 'b7b', lesson: 7, level: 1, points: 100,
      question: 'Khi mở hộp thoại Save As để lưu bài vào đúng thư mục OnTap_Lop5 → VanBan, em cần kiểm tra kĩ điều gì trước khi bấm Save?',
      options: [
        'Thanh đường dẫn đã mở đúng vào thư mục VanBan và ô File name đã ghi đúng tên tệp',
        'Màu nền của màn hình Desktop',
        'Số lượng bài hát đang có trong máy',
        'Cỡ chữ của dòng tiêu đề trên thanh Taskbar'
      ],
      correctIdx: 0,
      explain: 'Kiểm tra kĩ đường dẫn thư mục đích và tên tệp trong hộp thoại Save As giúp em không lưu nhầm bài ra ngoài.'
    },
    {
      id: 'b7b_7', set: 7, slot: 'b7b', lesson: 7, level: 1, points: 100,
      question: 'Vì sao trước khi nộp tệp .docx cho giáo viên hoặc đóng phần mềm Word, em luôn nên nhấn Ctrl + S thêm một lần nữa?',
      options: [
        'Để chắc chắn mọi chỉnh sửa mới nhất đã được ghi lưu đầy đủ vào tệp',
        'Để tự động xóa bớt các đoạn văn cũ',
        'Để đổi tên tệp thành một dãy số ngẫu nhiên',
        'Để tự động tắt nguồn máy tính'
      ],
      correctIdx: 0,
      explain: 'Nếu quên nhấn Ctrl + S sau khi sửa, tệp nộp lên sẽ chỉ là bản cũ chưa có những thay đổi em vừa làm!'
    },
    {
      id: 'b7b_8', set: 8, slot: 'b7b', lesson: 7, level: 1, points: 100,
      question: 'Muốn mở lại tệp OnTap_NgayTet.docx đã lưu sẵn trong thư mục VanBan từ bên trong phần mềm Word, em chọn lệnh nào?',
      options: [
        'File → Open → tìm tới thư mục VanBan → chọn tệp OnTap_NgayTet.docx',
        'File → New → tạo trang trắng mới',
        'Insert → Pictures → chọn tệp ảnh',
        'Home → Font Color → chọn màu xanh'
      ],
      correctIdx: 0,
      explain: 'Lệnh File → Open (hoặc Ctrl + O) dùng để mở tệp văn bản đã lưu sẵn trên máy tính.'
    },
    {
      id: 'b7b_9', set: 9, slot: 'b7b', lesson: 7, level: 1, points: 100,
      question: 'Khi bấm nút đóng cửa sổ Word (dấu X góc trên phải) mà chưa lưu các thay đổi vừa chỉnh sửa, Word sẽ làm gì?',
      options: [
        'Hiện hộp thoại hỏi có muốn lưu thay đổi không (Save / Don’t Save / Cancel)',
        'Tự động xóa luôn tệp khỏi ổ đĩa',
        'Tự động in ra 10 bản giấy',
        'Tự động khởi động lại Windows'
      ],
      correctIdx: 0,
      explain: 'Word nhắc em lưu bài trước khi thoát; hãy bấm Save để không bị mất công sức vừa làm.'
    },

    // ==================== SLOT b3_m2: BÀI 3 - VẬN DỤNG CHỌN LỌC THÔNG TIN GIẢI QUYẾT VẤN ĐỀ (9 câu Mức 2 ⭐) ====================
    {
      id: 'b3_m2_1', set: 1, slot: 'b3_m2', lesson: 3, level: 2, points: 200,
      question: 'Tổ em đang làm bài giới thiệu về bánh chưng ngày Tết. Thông tin nào dưới đây phù hợp nhất để chọn đưa vào bài?',
      options: [
        'Nguyên liệu gói bánh, ý nghĩa bánh chưng ngày Tết và ảnh minh họa rõ nét',
        'Lịch thi đấu bóng đá cuối tuần trên truyền hình',
        'Hướng dẫn cách cài đặt trò chơi điện tử trên điện thoại',
        'Giá vé vào cổng khu vui chơi vào mùa hè'
      ],
      correctIdx: 0,
      explain: 'Thông tin về nguyên liệu, ý nghĩa và hình ảnh bánh chưng đi thẳng vào chủ đề bài giới thiệu; các thông tin còn lại bị lạc đề.'
    },
    {
      id: 'b3_m2_2', set: 2, slot: 'b3_m2', lesson: 3, level: 2, points: 200,
      question: 'Lớp 5A chuẩn bị đi tham quan Bảo tàng Lịch sử vào Chủ nhật tới. Nhóm thông tin nào sau đây CẦN THIẾT nhất để lập kế hoạch cho chuyến đi?',
      options: [
        'Địa chỉ, giờ mở cửa, giá vé tham quan và dự báo thời tiết ngày Chủ nhật',
        'Danh sách các bộ phim hoạt hình đang chiếu ngoài rạp',
        'Cách làm diều giấy thả trên cánh đồng mùa hè',
        'Bảng giá mua máy tính mới tại cửa hàng điện tử'
      ],
      correctIdx: 0,
      explain: 'Địa chỉ, giờ mở cửa, giá vé và thời tiết giúp lớp sắp xếp thời gian, trang phục và lịch trình tham quan chu đáo.'
    },
    {
      id: 'b3_m2_3', set: 3, slot: 'b3_m2', lesson: 3, level: 2, points: 200,
      question: 'Em được giao thiết kế tờ rơi tuyên truyền "Phân loại rác thải tại trường học". Em nên chọn nhóm thông tin nào sau đây?',
      options: [
        'Cách phân biệt rác hữu cơ, rác tái chế, rác còn lại kèm biểu tượng thùng rác minh họa',
        'Thực đơn bữa trưa của nhà hàng hải sản',
        'Hướng dẫn vẽ nhân vật siêu anh hùng trong truyện tranh',
        'Lịch phát sóng chương trình ca nhạc tối thứ Bảy'
      ],
      correctIdx: 0,
      explain: 'Cách nhận biết từng loại rác và hình minh họa thùng rác bám sát đúng mục tiêu tờ rơi tuyên truyền phân loại rác.'
    },
    {
      id: 'b3_m2_4', set: 4, slot: 'b3_m2', lesson: 3, level: 2, points: 200,
      question: 'Bạn Nam muốn tìm hiểu cách phòng tránh đuối nước vào mùa hè để chia sẻ trước lớp. Cách tìm kiếm và chọn thông tin nào hiệu quả nhất?',
      options: [
        'Gõ từ khóa "kỹ năng phòng tránh đuối nước trẻ em" và chọn bài hướng dẫn từ trang y tế, giáo dục uy tín',
        'Gõ từ khóa "mùa hè vui vẻ" rồi lấy ngẫu nhiên một truyện cười ngắn',
        'Gõ từ khóa "nước" rồi chép bài viết về công thức hóa học của nước',
        'Chỉ tìm hình ảnh bãi biển đẹp mà không cần nội dung hướng dẫn an toàn'
      ],
      correctIdx: 0,
      explain: 'Từ khóa cụ thể kết hợp nguồn y tế/giáo dục chính thống sẽ cung cấp kiến thức an toàn chính xác và thiết thực.'
    },
    {
      id: 'b3_m2_5', set: 5, slot: 'b3_m2', lesson: 3, level: 2, points: 200,
      question: 'Nhóm em làm bài thuyết trình về "An toàn khi đi xe đạp đến trường". Thông tin nào dưới đây BỊ LẠC ĐỀ và nên loại bỏ?',
      options: [
        'Bảng xếp hạng các hãng xe đua công thức 1 đắt nhất thế giới',
        'Quy định đi bên phải theo chiều đi của mình và đội mũ bảo hiểm khi cần',
        'Cách kiểm tra phanh, chuông, lốp xe trước khi lên đường',
        'Không đi dàn hàng ngang, không buông cả hai tay khi lái xe đạp'
      ],
      correctIdx: 0,
      explain: 'Xe đua công thức 1 không liên quan tới việc đi xe đạp an toàn của học sinh nên cần loại bỏ để bài tập trung trọng tâm.'
    },
    {
      id: 'b3_m2_6', set: 6, slot: 'b3_m2', lesson: 3, level: 2, points: 200,
      question: 'Gia đình bạn Lan định đi thăm Vịnh Hạ Long trong dịp nghỉ lễ. Để chuẩn bị hành lí phù hợp, thông tin nào cần tìm trước tiên?',
      options: [
        'Dự báo thời tiết Vịnh Hạ Long những ngày nghỉ lễ và các địa điểm dự định tham quan',
        'Lịch thi đấu cờ vua quốc tế tháng trước',
        'Cách sửa lỗi bàn phím bị kẹt phím Space',
        'Danh sách các loài động vật sống ở sa mạc châu Phi'
      ],
      correctIdx: 0,
      explain: 'Biết thời tiết và lịch trình điểm đến giúp gia đình chuẩn bị đúng quần áo, áo mưa, giày dép và đồ dùng cần thiết.'
    },
    {
      id: 'b3_m2_7', set: 7, slot: 'b3_m2', lesson: 3, level: 2, points: 200,
      question: 'Khi làm bài giới thiệu về "Hoa mai ngày Tết ở miền Nam", bạn An tìm được 4 đoạn thông tin. Em khuyên bạn An giữ lại đoạn nào?',
      options: [
        'Đặc điểm 5 cánh vàng rực rỡ của hoa mai và ý nghĩa mang lại may mắn, sung túc đầu năm',
        'Cách trồng cây thông Noel ở vùng có tuyết rơi quanh năm',
        'Giá bán vé xem bóng rổ ở nước ngoài',
        'Quy tắc chơi trò chơi ô ăn quan trên sân gạch'
      ],
      correctIdx: 0,
      explain: 'Đặc điểm và ý nghĩa của hoa mai trả lời trực tiếp cho chủ đề bài giới thiệu về hoa mai ngày Tết.'
    },
    {
      id: 'b3_m2_8', set: 8, slot: 'b3_m2', lesson: 3, level: 2, points: 200,
      question: 'Tổ em muốn tổ chức góc "Kế hoạch nhỏ – Tái chế vỏ chai nhựa" trong lớp. Nguồn thông tin nào hữu ích nhất cho buổi thảo luận?',
      options: [
        'Các mẫu đồ dùng học tập tái chế an toàn từ chai nhựa kèm hướng dẫn từng bước rõ ràng',
        'Quảng cáo bán điện thoại đời mới giảm giá',
        'Tin tức về thời tiết mùa đông ở Bắc Cực',
        'Hướng dẫn tải trò chơi bắn súng trực tuyến'
      ],
      correctIdx: 0,
      explain: 'Các mẫu đồ dùng tái chế an toàn và hướng dẫn thực hiện giúp cả tổ triển khai ngay phong trào Kế hoạch nhỏ.'
    },
    {
      id: 'b3_m2_9', set: 9, slot: 'b3_m2', lesson: 3, level: 2, points: 200,
      question: 'Bạn Hoa đang viết đoạn văn giới thiệu món phở truyền thống Việt Nam nhưng thấy bài có tới 3 trang thông tin sưu tầm lẫn lộn. Bạn Hoa nên làm gì?',
      options: [
        'Đọc lại, giữ những ý chính về nguồn gốc, nguyên liệu, hương vị phở và bỏ các chi tiết không liên quan',
        'Chép hết cả 3 trang vào bài cho thật dài dù có cả quảng cáo cửa hàng',
        'Xóa toàn bộ chữ, chỉ để lại 1 dòng tiêu đề',
        'Đổi sang viết về môn bóng bàn cho nhanh'
      ],
      correctIdx: 0,
      explain: 'Biết chọn lọc ý cốt lõi và lược bỏ thông tin thừa, quảng cáo là bước quan trọng để sử dụng thông tin hiệu quả.'
    },

    // ==================== SLOT b5_m2: BÀI 5 - VẬN DỤNG BẢN QUYỀN & QUYỀN RIÊNG TƯ (9 câu Mức 2 ⭐) ====================
    {
      id: 'b5_m2_1', set: 1, slot: 'b5_m2', lesson: 5, level: 2, points: 200,
      question: 'Bạn Minh tìm thấy ảnh hoa mai đẹp của tác giả khác trên mạng để làm báo tường, đồng thời có ảnh riêng tư của bạn cùng lớp. Cách làm nào đúng quy định về bản quyền và tôn trọng riêng tư?',
      options: [
        'Xin phép hoặc ghi rõ nguồn/tác giả bức ảnh hoa mai, và chỉ dùng ảnh của bạn khi bạn đồng ý',
        'Xóa tên tác giả ảnh hoa mai đi rồi ghi tên mình vào',
        'Tự ý đăng ảnh riêng tư của bạn lên mạng xã hội để trêu đùa',
        'Tải hết mọi ảnh trên mạng về dùng mà không cần quan tâm ai là tác giả'
      ],
      correctIdx: 0,
      explain: 'Sử dụng thông tin có bản quyền cần xin phép hoặc ghi rõ nguồn/tác giả, và luôn tôn trọng quyền riêng tư của người khác.'
    },
    {
      id: 'b5_m2_2', set: 2, slot: 'b5_m2', lesson: 5, level: 2, points: 200,
      question: 'Bạn Hùng thấy bạn Mai vẽ một bức tranh rất đẹp bằng phần mềm Paint trên máy tính phòng tin học. Bạn Hùng muốn dùng bức tranh đó cho bài thuyết trình của mình thì nên làm gì?',
      options: [
        'Hỏi xin phép bạn Mai; nếu bạn Mai đồng ý thì dùng và ghi rõ "Tranh vẽ của bạn Mai"',
        'Lén sao chép sang USB khi bạn Mai không để ý và nhận là mình vẽ',
        'Sửa chữ ký của bạn Mai thành tên mình rồi nộp cho thầy cô',
        'Đăng bức tranh lên mạng và nói do mình tự sáng tạo'
      ],
      correctIdx: 0,
      explain: 'Bức tranh là sản phẩm sáng tạo của bạn Mai; hỏi ý kiến và ghi đúng tên tác giả là tôn trọng bản quyền và tôn trọng bạn.'
    },
    {
      id: 'b5_m2_3', set: 3, slot: 'b5_m2', lesson: 5, level: 2, points: 200,
      question: 'Nhóm em chụp được một bức ảnh cả lớp đang vui chơi, trong đó có một bạn đang nhắm mắt trông hơi buồn cười. Bạn ấy nói không thích đưa ảnh này lên mạng. Em nên xử lí thế nào?',
      options: [
        'Tôn trọng ý kiến của bạn, không đăng bức ảnh đó lên mạng và chọn ảnh khác bạn đồng ý',
        'Cứ đăng lên cho cả lớp vào bình luận trêu đùa cho vui',
        'Gửi bức ảnh đó vào thật nhiều nhóm chat khác nhau',
        'Nói rằng mình là người bấm máy chụp nên có quyền đăng tùy ý'
      ],
      correctIdx: 0,
      explain: 'Khi bạn không đồng ý công khai hình ảnh của mình, ta phải tôn trọng quyền riêng tư và cảm xúc của bạn.'
    },
    {
      id: 'b5_m2_4', set: 4, slot: 'b5_m2', lesson: 5, level: 2, points: 200,
      question: 'Trong lúc làm bài Word về ngày Tết, bạn Tuấn tải một đoạn thơ chúc Tết của tác giả trên báo thiếu nhi. Cách trình bày nào dưới đây đúng chuẩn tôn trọng bản quyền?',
      options: [
        'Giữ nguyên nội dung bài thơ, đặt trong dấu ngoặc kép hoặc ghi rõ tên tác giả và nguồn trích dẫn ở cuối',
        'Sửa lại một chữ rồi ghi tên mình là tác giả bài thơ',
        'Xóa tên tác giả để trang văn bản trông đẹp hơn',
        'Khẳng định với cả lớp là bài thơ do mình sáng tác tối qua'
      ],
      correctIdx: 0,
      explain: 'Trích dẫn đúng nguyên văn kèm tên tác giả và nguồn bài thơ thể hiện sự trung thực và tôn trọng bản quyền.'
    },
    {
      id: 'b5_m2_5', set: 5, slot: 'b5_m2', lesson: 5, level: 2, points: 200,
      question: 'Bạn Linh mượn máy tính của bạn Khoa và thấy thư mục "NhatKy_CaNhan" cùng ảnh gia đình của bạn Khoa trên Desktop. Cách ứng xử đúng của bạn Linh là gì?',
      options: [
        'Không tự ý mở xem, không sao chép hay chia sẻ các tệp riêng tư của bạn Khoa',
        'Mở ra đọc hết rồi kể lại cho các bạn khác nghe',
        'Chụp màn hình ảnh gia đình bạn Khoa gửi lên nhóm lớp',
        'Xóa bớt tệp trong thư mục đó cho máy gọn hơn'
      ],
      correctIdx: 0,
      explain: 'Nhật ký và ảnh cá nhân thuộc quyền riêng tư của người khác; tuyệt đối không tự ý xem, sao chép hay phát tán.'
    },
    {
      id: 'b5_m2_6', set: 6, slot: 'b5_m2', lesson: 5, level: 2, points: 200,
      question: 'Cả nhóm 4 bạn cùng nhau tìm ảnh, viết lời và thiết kế một bài trình chiếu dự thi. Khi ghi tên tác giả ở trang bìa, cách nào công bằng và đúng quy định nhất?',
      options: [
        'Ghi đầy đủ tên cả 4 thành viên tham gia thực hiện và ghi nguồn ảnh đã tham khảo',
        'Chỉ ghi tên duy nhất bạn bấm nút lưu tệp cuối cùng',
        'Ghi tên một bạn học giỏi nhất lớp dù bạn ấy không ở trong nhóm',
        'Không ghi nguồn bất kỳ hình ảnh nào lấy từ Internet'
      ],
      correctIdx: 0,
      explain: 'Sản phẩm nhóm là công sức chung của cả 4 bạn; ghi đủ tên các thành viên và nguồn tài liệu tham khảo là minh bạch, công bằng.'
    },
    {
      id: 'b5_m2_7', set: 7, slot: 'b5_m2', lesson: 5, level: 2, points: 200,
      question: 'Bạn Bảo tìm thấy một tệp nhạc nền có ghi rõ "Bản quyền thuộc Tác giả X – Cấm sao chép, phân phối lại". Bạn Bảo nên làm gì khi làm video lớp?',
      options: [
        'Không tự ý sử dụng bản nhạc đó; chọn bản nhạc miễn phí được phép dùng cho học tập hoặc xin phép tác giả',
        'Cứ tải lén về ghép vào video rồi đăng công khai lên mạng',
        'Tăng tốc độ bài nhạc nhanh hơn một chút để không ai nhận ra',
        'Đổi tên tệp nhạc thành NhacCuaBao.mp3 rồi dùng bình thường'
      ],
      correctIdx: 0,
      explain: 'Khi tác giả đã ghi rõ không cho phép sao chép, em cần tôn trọng và chọn nguồn âm thanh miễn phí hợp pháp (hoặc xin phép).'
    },
    {
      id: 'b5_m2_8', set: 8, slot: 'b5_m2', lesson: 5, level: 2, points: 200,
      question: 'Một bạn rủ em chụp lại bài văn đạt điểm 10 của bạn khác đang để trên bàn để chép nguyên văn nộp lấy điểm. Em nên phản ứng thế nào?',
      options: [
        'Từ chối và khuyên bạn chỉ nên tham khảo cách hành văn rồi tự viết bằng ý tưởng của mình',
        'Đồng ý chụp giúp rồi cả hai cùng chép giống hệt nhau',
        'Chụp đăng lên nhóm lớp cho mọi người cùng chép',
        'Lấy luôn vở của bạn mang về nhà chép'
      ],
      correctIdx: 0,
      explain: 'Tự làm bài bằng suy nghĩ của mình giúp em tiến bộ thật sự và tôn trọng công sức học tập của bạn bè.'
    },
    {
      id: 'b5_m2_9', set: 9, slot: 'b5_m2', lesson: 5, level: 2, points: 200,
      question: 'Khi chia sẻ một bài viết hay về bảo vệ môi trường trên trang tin của trường, thông tin nào dưới đây em KHÔNG nên tự ý đăng kèm nếu chưa được cho phép?',
      options: [
        'Số điện thoại cá nhân và địa chỉ nhà riêng của bạn cùng lớp',
        'Tên nguồn trang web chính thống của bài viết',
        'Tiêu đề bài viết và lời kêu gọi giữ gìn vệ sinh chung',
        'Hình vẽ cổ động do chính em tự vẽ'
      ],
      correctIdx: 0,
      explain: 'Số điện thoại và địa chỉ nhà riêng là thông tin cá nhân nhạy cảm, tuyệt đối không đăng công khai khi chưa có sự đồng ý.'
    }
  ];

  const TOTAL_TV_SETS = 9;

  function hashSeed(str) {
    const s = String(str || 'k5_t15');
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function createRng(seedStr) {
    let a = hashSeed(seedStr) || 123456789;
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffleWithRng(list, rng) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function getQuestionCountForGroup(memberCount) {
    const n = Math.max(1, Math.min(10, Math.floor(Number(memberCount) || 1)));
    return QUESTION_COUNT_TABLE[n] || 30;
  }

  // Tạo bản câu hỏi đã xáo trộn thứ tự đáp án A/B/C/D theo seed riêng từng máy / lượt
  function prepareQuestion(rawQ, rng, no) {
    const indexed = rawQ.options.map((text, idx) => ({
      text,
      isCorrect: idx === rawQ.correctIdx
    }));
    const shuffled = shuffleWithRng(indexed, rng);
    return {
      id: rawQ.id,
      no: no || 1,
      lesson: rawQ.lesson,
      level: rawQ.level,
      points: rawQ.points || (rawQ.level === 2 ? 200 : 100),
      slot: rawQ.slot,
      question: rawQ.question,
      options: shuffled.map(x => x.text),
      correctIdx: shuffled.findIndex(x => x.isCorrect),
      explain: rawQ.explain
    };
  }

  // Bốc đề phân tầng theo Ma trận từ kho 108 câu: mỗi vòng 12 câu đủ 12 slot Ma trận, ưu tiên câu chưa gặp khi làm lại
  function buildQuizForGroup(memberCount, seedKey, existingIds, opts) {
    const targetCount = getQuestionCountForGroup(memberCount);
    const rng = createRng(seedKey || 'default');
    const alreadyIds = Array.isArray(existingIds) ? existingIds.slice() : [];
    const usedSet = new Set(alreadyIds);
    const deprioritizeSet = new Set(Array.isArray(opts && opts.deprioritizeIds) ? opts.deprioritizeIds : []);

    const needed = Math.max(0, targetCount - alreadyIds.length);
    if (needed === 0) return [];

    const bySlot = {};
    SLOT_ORDER.forEach(sl => {
      const avail = QUESTION_BANK.filter(q => q.slot === sl && !usedSet.has(q.id));
      const fresh = shuffleWithRng(avail.filter(q => !deprioritizeSet.has(q.id)), rng);
      const seen = shuffleWithRng(avail.filter(q => deprioritizeSet.has(q.id)), rng);
      bySlot[sl] = fresh.concat(seen);
    });

    const pickedRaw = [];
    while (pickedRaw.length < needed) {
      let pickedInRound = 0;
      const roundSlots = shuffleWithRng(SLOT_ORDER, rng);
      for (let i = 0; i < roundSlots.length && pickedRaw.length < needed; i++) {
        const pool = bySlot[roundSlots[i]];
        if (pool && pool.length > 0) {
          const q = pool.shift();
          pickedRaw.push(q);
          usedSet.add(q.id);
          pickedInRound++;
        }
      }
      if (pickedInRound === 0) break;
    }

    return pickedRaw.map((raw, idx) => prepareQuestion(raw, rng, alreadyIds.length + idx + 1));
  }

  // Lấy bộ 12 câu theo bộ 1..9 (hoặc ngẫu nhiên) dùng cho chế độ chiếu trên TV
  function getTvQuestionSet(setNo, randomSeed) {
    if (setNo === 'random') {
      const rng = createRng(randomSeed || 'tv_random_1');
      const m1Slots = SLOT_ORDER.filter(sl => !sl.endsWith('_m2'));
      const m2Slots = SLOT_ORDER.filter(sl => sl.endsWith('_m2'));
      const orderedSlots = shuffleWithRng(m1Slots, rng).concat(shuffleWithRng(m2Slots, rng));
      const picked = orderedSlots.map(sl => {
        const pool = shuffleWithRng(QUESTION_BANK.filter(q => q.slot === sl), rng);
        return pool[0];
      }).filter(Boolean);
      return picked.map((raw, idx) => prepareQuestion(raw, rng, idx + 1));
    }
    const n = Math.max(1, Math.min(TOTAL_TV_SETS, Math.floor(Number(setNo) || 1)));
    const rawList = SLOT_ORDER
      .map(sl => QUESTION_BANK.find(q => q.set === n && q.slot === sl))
      .filter(Boolean);
    const rng = createRng(`k5_t15_tv_set_${n}`);
    return rawList.map((raw, idx) => prepareQuestion(raw, rng, idx + 1));
  }

  // Quy đổi điểm công bằng thang 0..1000 Xu bất kể máy làm 30 hay 60 câu
  function computeNormalizedScore(correctCount, totalCount) {
    const total = Math.max(1, Number(totalCount) || 1);
    const correct = Math.max(0, Math.min(total, Number(correctCount) || 0));
    return Math.round((correct / total) * 1000);
  }

  // Giữ tương thích cho mã tham chiếu QDATA.questions (bộ 1 mặc định)
  const QUIZ_QUESTIONS = getTvQuestionSet(1);

  // =========================================================================
  // 3. SLIDE 4 — THỰC HÀNH 1: CÂY THƯ MỤC (ĐỦ BƯỚC CHO 2..6 TỔ + TỰ CHẤM FOLDER)
  //    Đường dẫn chuẩn tính từ bên trong (hoặc bao gồm) thư mục gốc OnTap_Lop5
  // =========================================================================
  function getFolderPlan(teamCount) {
    const n = Math.max(2, Math.min(6, Number(teamCount) || 4));
    if (n === 2) {
      return {
        treeText: '📁 OnTap_Lop5\n ├── 📁 VanBan\n └── 📁 HinhAnh',
        targetPaths: ['OnTap_Lop5/', 'OnTap_Lop5/VanBan/', 'OnTap_Lop5/HinhAnh/'],
        steps: [
          {
            stepNo: 1,
            title: 'Tại Desktop tạo OnTap_Lop5 & nhánh VanBan',
            detail: '<b>Tại Desktop</b> → tạo thư mục gốc <b>OnTap_Lop5</b> → mở vào trong tạo thư mục con <b>VanBan</b>.',
            expectDirs: ['OnTap_Lop5', 'OnTap_Lop5/VanBan']
          },
          {
            stepNo: 2,
            title: 'Tạo thư mục con HinhAnh ngang hàng VanBan',
            detail: 'Đứng bên trong <b>OnTap_Lop5</b> (cùng cấp <b>VanBan</b>) → tạo thư mục con <b>HinhAnh</b>.',
            expectDirs: ['OnTap_Lop5/HinhAnh'],
            forbidDirs: ['OnTap_Lop5/VanBan/HinhAnh']
          }
        ]
      };
    }
    if (n === 3) {
      return {
        treeText: '📁 OnTap_Lop5\n ├── 📁 VanBan\n └── 📁 HinhAnh',
        targetPaths: ['OnTap_Lop5/', 'OnTap_Lop5/VanBan/', 'OnTap_Lop5/HinhAnh/'],
        steps: [
          {
            stepNo: 1,
            title: 'Tại Desktop tạo thư mục gốc OnTap_Lop5',
            detail: '<b>Tại Desktop</b> → nháy chuột phải chọn <b>New → Folder</b> → đặt tên <b>OnTap_Lop5</b>.',
            expectDirs: ['OnTap_Lop5']
          },
          {
            stepNo: 2,
            title: 'Tạo thư mục con VanBan',
            detail: 'Mở vào trong <b>OnTap_Lop5</b> → tạo thư mục con <b>VanBan</b>.',
            expectDirs: ['OnTap_Lop5/VanBan']
          },
          {
            stepNo: 3,
            title: 'Tạo thư mục con HinhAnh ngang hàng VanBan',
            detail: 'Đứng trong <b>OnTap_Lop5</b> (không mở vào VanBan) → tạo thư mục con <b>HinhAnh</b>.',
            expectDirs: ['OnTap_Lop5/HinhAnh'],
            forbidDirs: ['OnTap_Lop5/VanBan/HinhAnh']
          }
        ]
      };
    }
    if (n === 4) {
      return {
        treeText: '📁 OnTap_Lop5\n ├── 📁 VanBan\n │    └── 📁 BaiTap\n └── 📁 HinhAnh',
        targetPaths: ['OnTap_Lop5/', 'OnTap_Lop5/VanBan/', 'OnTap_Lop5/VanBan/BaiTap/', 'OnTap_Lop5/HinhAnh/'],
        steps: [
          {
            stepNo: 1,
            title: 'Tại Desktop tạo thư mục gốc OnTap_Lop5',
            detail: '<b>Tại Desktop</b> → nháy chuột phải chọn <b>New → Folder</b> → đặt tên <b>OnTap_Lop5</b>.',
            expectDirs: ['OnTap_Lop5']
          },
          {
            stepNo: 2,
            title: 'Tạo thư mục con VanBan',
            detail: 'Mở vào trong <b>OnTap_Lop5</b> → tạo thư mục con <b>VanBan</b>.',
            expectDirs: ['OnTap_Lop5/VanBan']
          },
          {
            stepNo: 3,
            title: 'Tạo thư mục con HinhAnh ngang hàng VanBan',
            detail: 'Đứng trong <b>OnTap_Lop5</b> (cùng cấp <b>VanBan</b>) → tạo thư mục con <b>HinhAnh</b>.',
            expectDirs: ['OnTap_Lop5/HinhAnh'],
            forbidDirs: ['OnTap_Lop5/VanBan/HinhAnh']
          },
          {
            stepNo: 4,
            title: 'Tạo thư mục con BaiTap trong VanBan',
            detail: 'Mở vào trong <b>VanBan</b> → tạo thư mục con <b>BaiTap</b>.',
            expectDirs: ['OnTap_Lop5/VanBan/BaiTap'],
            forbidDirs: ['OnTap_Lop5/BaiTap']
          }
        ]
      };
    }
    if (n === 5) {
      return {
        treeText: '📁 OnTap_Lop5\n ├── 📁 VanBan\n │    └── 📁 BaiTap\n └── 📁 HinhAnh\n      └── 📁 NgayTet',
        targetPaths: ['OnTap_Lop5/', 'OnTap_Lop5/VanBan/', 'OnTap_Lop5/VanBan/BaiTap/', 'OnTap_Lop5/HinhAnh/', 'OnTap_Lop5/HinhAnh/NgayTet/'],
        steps: [
          { stepNo: 1, title: 'Tại Desktop tạo thư mục gốc OnTap_Lop5', detail: '<b>Tại Desktop</b> → tạo thư mục gốc <b>OnTap_Lop5</b>.', expectDirs: ['OnTap_Lop5'] },
          { stepNo: 2, title: 'Tạo nhánh con VanBan', detail: 'Mở vào <b>OnTap_Lop5</b> → tạo <b>VanBan</b>.', expectDirs: ['OnTap_Lop5/VanBan'] },
          { stepNo: 3, title: 'Tạo nhánh con HinhAnh', detail: 'Trong <b>OnTap_Lop5</b> (cùng cấp VanBan) → tạo <b>HinhAnh</b>.', expectDirs: ['OnTap_Lop5/HinhAnh'], forbidDirs: ['OnTap_Lop5/VanBan/HinhAnh'] },
          { stepNo: 4, title: 'Tạo BaiTap trong VanBan', detail: 'Mở vào <b>VanBan</b> → tạo <b>BaiTap</b>.', expectDirs: ['OnTap_Lop5/VanBan/BaiTap'], forbidDirs: ['OnTap_Lop5/BaiTap'] },
          { stepNo: 5, title: 'Tạo NgayTet trong HinhAnh', detail: 'Quay ra <b>OnTap_Lop5</b> → mở <b>HinhAnh</b> → tạo <b>NgayTet</b>.', expectDirs: ['OnTap_Lop5/HinhAnh/NgayTet'], forbidDirs: ['OnTap_Lop5/NgayTet'] }
        ]
      };
    }
    return {
      treeText: '📁 OnTap_Lop5\n ├── 📁 VanBan\n │    └── 📁 BaiTap\n ├── 📁 HinhAnh\n │    └── 📁 NgayTet\n └── 📁 GhiChu',
      targetPaths: ['OnTap_Lop5/', 'OnTap_Lop5/VanBan/', 'OnTap_Lop5/VanBan/BaiTap/', 'OnTap_Lop5/HinhAnh/', 'OnTap_Lop5/HinhAnh/NgayTet/', 'OnTap_Lop5/GhiChu/'],
      steps: [
        { stepNo: 1, title: 'Tại Desktop tạo thư mục gốc OnTap_Lop5', detail: '<b>Tại Desktop</b> → tạo thư mục gốc <b>OnTap_Lop5</b>.', expectDirs: ['OnTap_Lop5'] },
        { stepNo: 2, title: 'Tạo nhánh con VanBan', detail: 'Mở vào <b>OnTap_Lop5</b> → tạo <b>VanBan</b>.', expectDirs: ['OnTap_Lop5/VanBan'] },
        { stepNo: 3, title: 'Tạo nhánh con HinhAnh', detail: 'Trong <b>OnTap_Lop5</b> (cùng cấp VanBan) → tạo <b>HinhAnh</b>.', expectDirs: ['OnTap_Lop5/HinhAnh'], forbidDirs: ['OnTap_Lop5/VanBan/HinhAnh'] },
        { stepNo: 4, title: 'Tạo BaiTap trong VanBan', detail: 'Mở vào <b>VanBan</b> → tạo <b>BaiTap</b>.', expectDirs: ['OnTap_Lop5/VanBan/BaiTap'], forbidDirs: ['OnTap_Lop5/BaiTap'] },
        { stepNo: 5, title: 'Tạo NgayTet trong HinhAnh', detail: 'Mở vào <b>HinhAnh</b> → tạo <b>NgayTet</b>.', expectDirs: ['OnTap_Lop5/HinhAnh/NgayTet'], forbidDirs: ['OnTap_Lop5/NgayTet'] },
        { stepNo: 6, title: 'Tạo GhiChu cùng cấp VanBan & HinhAnh', detail: 'Quay ra <b>OnTap_Lop5</b> → tạo <b>GhiChu</b>.', expectDirs: ['OnTap_Lop5/GhiChu'] }
      ]
    };
  }

  // =========================================================================
  // 4. SLIDE 4 — THỰC HÀNH 2: SOẠN THẢO WORD "NGÀY TẾT" (MỖI BƯỚC SIÊU GỌN)
  // =========================================================================
  const TET_DOC = {
    fileName: 'OnTap_NgayTet.docx',
    imageFileName: 'Anh_NgayTet.png',
    rawLines: [
      'Mỗi dịp Tết đến xuân về, đường phố lại rực rỡ sắc hoa mai vàng và đèn lồng đỏ.',
      'Cả gia đình em cùng nhau dọn dẹp nhà cửa, gói bánh chưng xanh và chuẩn bị mâm ngũ quả.',
      'Em rất thích khoảnh khắc giao thừa ấm áp bên ông bà, ba mẹ và những lời chúc năm mới bình an.'
    ]
  };

  function getWordPlan(teamCount) {
    const n = Math.max(2, Math.min(6, Number(teamCount) || 4));
    if (n === 2) {
      return [
        {
          stepNo: 1, icon: '⌨️',
          title: 'Gõ tiêu đề “Ngày Tết” (UniKey V) & in đậm B',
          detail: 'Bật chữ <b>V</b> trên UniKey → gõ dòng trên cùng: <b>Ngày Tết</b> → <b>bôi đen</b> bấm nút <b>B</b> → nhấn <b>Ctrl + S</b>.',
          ruleIds: ['r_title_vn', 'r_bold']
        },
        {
          stepNo: 2, icon: '🖼️',
          title: 'Chèn ảnh, chọn Wrap Text Square & lưu vào VanBan',
          detail: 'Vào <b>Insert → Pictures</b> chọn <b>Anh_NgayTet.png</b> → chỉnh <b>Wrap Text → Square</b> → <b>Save As</b> vào <b>Desktop → OnTap_Lop5 → VanBan</b>.',
          ruleIds: ['r_image', 'r_wrap'],
          checkSavedInVanBan: true
        }
      ];
    }
    if (n === 3) {
      return [
        {
          stepNo: 1, icon: '⌨️',
          title: 'Bật UniKey (V) & gõ tiêu đề “Ngày Tết”',
          detail: 'Kiểm tra chữ <b>V</b> trên UniKey → tạo dòng trên cùng gõ: <b>Ngày Tết</b> → nhấn <b>Ctrl + S</b>.',
          ruleIds: ['r_title_vn']
        },
        {
          stepNo: 2, icon: '🖍️',
          title: 'Bôi đen tiêu đề → In đậm B & Màu đỏ',
          detail: '<b>Bôi đen</b> chữ <b>Ngày Tết</b> → bấm <b>B</b> (in đậm) và đổi sang <b>màu Đỏ</b> → nhấn <b>Ctrl + S</b>.',
          ruleIds: ['r_bold', 'r_color']
        },
        {
          stepNo: 3, icon: '🖼️',
          title: 'Chèn ảnh, Wrap Text Square & lưu vào VanBan',
          detail: 'Vào <b>Insert → Pictures</b> chọn <b>Anh_NgayTet.png</b> → chọn <b>Wrap Text → Square</b> → <b>Save As</b> vào <b>OnTap_Lop5 → VanBan</b>.',
          ruleIds: ['r_image', 'r_wrap'],
          checkSavedInVanBan: true
        }
      ];
    }
    if (n === 4) {
      return [
        {
          stepNo: 1, icon: '⌨️',
          title: 'Bật UniKey (V) & gõ tiêu đề “Ngày Tết”',
          detail: 'Kiểm tra chữ <b>V</b> trên UniKey → tạo dòng trên cùng gõ: <b>Ngày Tết</b> → nhấn <b>Ctrl + S</b>.',
          ruleIds: ['r_title_vn']
        },
        {
          stepNo: 2, icon: '🖍️',
          title: 'Bôi đen tiêu đề → In đậm B & Màu đỏ',
          detail: '<b>Bôi đen</b> chữ <b>Ngày Tết</b> → bấm nút <b>B</b> (in đậm) và chọn <b>màu Đỏ</b> → nhấn <b>Ctrl + S</b>.',
          ruleIds: ['r_bold', 'r_color']
        },
        {
          stepNo: 3, icon: '🖼️',
          title: 'Chèn ảnh & chỉnh Wrap Text (Square)',
          detail: 'Vào <b>Insert → Pictures</b> chọn <b>Anh_NgayTet.png</b> → chọn <b>Layout Options / Wrap Text → Square</b> → nhấn <b>Ctrl + S</b>.',
          ruleIds: ['r_image', 'r_wrap']
        },
        {
          stepNo: 4, icon: '💾',
          title: 'Lưu tệp vào Desktop → OnTap_Lop5 → VanBan',
          detail: 'Chọn <b>File → Save As</b> → mở đúng thư mục <b>Desktop → OnTap_Lop5 → VanBan</b> rồi bấm <b>Save</b>.',
          ruleIds: ['r_title_vn', 'r_bold', 'r_image', 'r_wrap'],
          checkSavedInVanBan: true
        }
      ];
    }
    if (n === 5) {
      return [
        { stepNo: 1, icon: '⌨️', title: 'Bật UniKey (V) & gõ “Ngày Tết”', detail: 'Kiểm tra chữ <b>V</b> → thêm dòng trên cùng gõ <b>Ngày Tết</b> → <b>Ctrl + S</b>.', ruleIds: ['r_title_vn'] },
        { stepNo: 2, icon: '🖍️', title: 'Bôi đen tiêu đề → In đậm B & Màu đỏ', detail: '<b>Bôi đen</b> dòng tiêu đề → bấm <b>B</b> và đổi <b>màu Đỏ</b> → <b>Ctrl + S</b>.', ruleIds: ['r_bold', 'r_color'] },
        { stepNo: 3, icon: '🖼️', title: 'Chèn ảnh Anh_NgayTet.png', detail: 'Vào <b>Insert → Pictures</b> → chọn ảnh <b>Anh_NgayTet.png</b> → <b>Ctrl + S</b>.', ruleIds: ['r_image'] },
        { stepNo: 4, icon: '📐', title: 'Chỉnh ảnh Wrap Text → Square', detail: 'Nháy vào ảnh → chọn <b>Layout Options / Wrap Text → Square</b> → <b>Ctrl + S</b>.', ruleIds: ['r_wrap'] },
        { stepNo: 5, icon: '💾', title: 'Lưu tệp vào OnTap_Lop5 → VanBan', detail: 'Chọn <b>File → Save As</b> lưu vào <b>Desktop → OnTap_Lop5 → VanBan</b>.', ruleIds: ['r_title_vn', 'r_bold', 'r_image', 'r_wrap'], checkSavedInVanBan: true }
      ];
    }
    return [
      { stepNo: 1, icon: '⌨️', title: 'Bật UniKey (V) & gõ “Ngày Tết”', detail: 'Kiểm tra chữ <b>V</b> → thêm dòng trên cùng gõ <b>Ngày Tết</b> → <b>Ctrl + S</b>.', ruleIds: ['r_title_vn'] },
      { stepNo: 2, icon: '🅱️', title: 'Bôi đen tiêu đề → bấm In đậm B', detail: '<b>Bôi đen</b> dòng tiêu đề → bấm nút <b>B</b> → <b>Ctrl + S</b>.', ruleIds: ['r_bold'] },
      { stepNo: 3, icon: '🎨', title: 'Bôi đen tiêu đề → đổi Màu đỏ', detail: '<b>Bôi đen</b> dòng tiêu đề → chọn <b>màu Đỏ</b> (nút chữ A) → <b>Ctrl + S</b>.', ruleIds: ['r_color'] },
      { stepNo: 4, icon: '🖼️', title: 'Chèn ảnh Anh_NgayTet.png', detail: 'Vào <b>Insert → Pictures</b> → chọn ảnh <b>Anh_NgayTet.png</b> → <b>Ctrl + S</b>.', ruleIds: ['r_image'] },
      { stepNo: 5, icon: '📐', title: 'Chỉnh ảnh Wrap Text → Square', detail: 'Nháy vào ảnh → chọn <b>Layout Options / Wrap Text → Square</b> → <b>Ctrl + S</b>.', ruleIds: ['r_wrap'] },
      { stepNo: 6, icon: '💾', title: 'Lưu tệp vào OnTap_Lop5 → VanBan', detail: 'Chọn <b>File → Save As</b> lưu vào <b>Desktop → OnTap_Lop5 → VanBan</b>.', ruleIds: ['r_title_vn', 'r_bold', 'r_image', 'r_wrap'], checkSavedInVanBan: true }
    ];
  }

  // =========================================================================
  // 5. SLIDE 5 — 3 LỖI MẤT ĐIỂM OAN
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
  // 7. BỘ CHẤM TỰ ĐỘNG XML WORD THEO TỪNG PHẦN (STEP-BY-STEP)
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

  function inspectParaStyle(p) {
    const runs = (p.runs && p.runs.length) ? p.runs : [p];
    let bold = false, iu = false, color = false, big = false, fontChanged = false;
    runs.forEach(r => {
      const txt = String(r.text || p.text || '').trim();
      if (!txt) return;
      if (r.bold || p.bold) bold = true;
      if (r.italic || p.italic || r.underline || p.underline) iu = true;
      if (isNonBlackColor(r.colorHex || p.colorHex, r.colorTheme || p.colorTheme)) color = true;
      const sz = typeof r.fontSize === 'number' ? r.fontSize : p.fontSize;
      if (typeof sz === 'number' && sz >= 14) big = true;
      const f = String(r.fontFamily || p.fontFamily || '').toLowerCase();
      if (f && !f.includes('times new roman')) fontChanged = true;
    });
    return { bold, iu, color, big, fontChanged, count: [bold, iu, color, big, fontChanged].filter(Boolean).length };
  }

  async function gradeWordStepFile(file, ruleIds) {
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

      let allBold = false, allIU = false, allColor = false, allBig = false, allFont = false;
      nonEmptyParas.forEach(p => {
        const s = inspectParaStyle(p);
        if (s.bold) allBold = true;
        if (s.iu) allIU = true;
        if (s.color) allColor = true;
        if (s.big) allBig = true;
        if (s.fontChanged) allFont = true;
      });
      const totalFormatFeatures = [allBold, allIU, allColor, allBig, allFont].filter(Boolean).length;

      const hasImg = !!(doc.hasImages || /<w:drawing\b|<wp:inline\b|<wp:anchor\b|<w:pict\b|<a:blip\b/i.test(String(doc.rawXml || '')));
      const hasWrap = !!(doc.hasSquareWrap || doc.hasTightWrap);
      const looksUneditedStarter = !hasAddedLine && totalFormatFeatures === 0 && !hasImg;

      const ruleMap = {
        r_title_vn: {
          id: 'r_title_vn',
          name: 'Gõ tiêu đề tiếng Việt có dấu (UniKey V)',
          passed: hasAddedVn,
          message: hasAddedVn
            ? `Đã gõ: “${addedParas.find(p => hasVietnameseDiacritics(p.text)).text.trim()}”.`
            : (hasAddedLine ? 'Có dòng tiêu đề nhưng chưa có dấu tiếng Việt (quên chữ V trên UniKey!).' : 'Chưa thấy dòng tiêu đề mới ở đầu bài.')
        },
        r_bold: {
          id: 'r_bold',
          name: 'Bôi đen & In đậm (B)',
          passed: allBold,
          message: allBold ? 'Đã in đậm (B) nổi bật.' : 'Chưa thấy chữ in đậm (nhớ bôi đen trước khi bấm B!).'
        },
        r_color: {
          id: 'r_color',
          name: 'Đổi màu chữ',
          passed: allColor,
          message: allColor ? 'Đã đổi màu chữ.' : 'Chưa thấy đổi màu chữ (nhớ bôi đen rồi chọn màu ở nút A!).'
        },
        r_format: {
          id: 'r_format',
          name: 'Định dạng kí tự (B / Màu / Cỡ)',
          passed: totalFormatFeatures >= 1,
          message: totalFormatFeatures >= 1
            ? 'Đã bôi đen và định dạng kí tự.'
            : 'Chưa thấy định dạng kí tự (nhớ bôi đen trước khi bấm lệnh!).'
        },
        r_image: {
          id: 'r_image',
          name: 'Chèn hình ảnh minh họa (Insert → Pictures)',
          passed: hasImg,
          message: hasImg ? 'Đã chèn ảnh vào văn bản.' : 'Chưa thấy hình ảnh (Insert → Pictures).'
        },
        r_wrap: {
          id: 'r_wrap',
          name: 'Bố trí ảnh Wrap Text (Square / Tight)',
          passed: hasImg && hasWrap,
          message: (hasImg && hasWrap)
            ? 'Đã chỉnh Wrap Text (Square / Tight) gọn gàng.'
            : (hasImg ? 'Đã có ảnh nhưng chưa chọn Wrap Text → Square hoặc Tight.' : 'Cần chèn ảnh trước rồi chỉnh Wrap Text.')
        }
      };

      const targetIds = (Array.isArray(ruleIds) && ruleIds.length)
        ? ruleIds
        : ['r_title_vn', 'r_format', 'r_image', 'r_wrap'];
      const details = targetIds.map(id => ruleMap[id]).filter(Boolean);
      const passedCount = details.filter(d => d.passed).length;

      return {
        ok: true,
        fileName: file.name,
        looksUneditedStarter,
        result: {
          pass: details.length > 0 && passedCount === details.length,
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
    lessonKey: 'K5_T15',
    title: 'Ôn tập kiểm tra cuối Học kì I',
    questionCountTable: QUESTION_COUNT_TABLE,
    questionBank: QUESTION_BANK,
    warmup: WARMUP_HOOK,
    questions: QUIZ_QUESTIONS,
    getFolderPlan: getFolderPlan,
    getWordPlan: getWordPlan,
    tetDoc: TET_DOC,
    summaryCards: SUMMARY_CARDS,
    points: {
      quizLevel1: 100,
      quizLevel2: 200,
      practiceEqual: 100
    }
  };

  window.LESSON_QUESTS_META = {
    subjectId: 'tin-hoc',
    key: 'K5_T15',
    grade: 5,
    lesson: '15',
    title: 'Ôn tập kiểm tra cuối Học kì I'
  };

  window.K5T15Quiz = {
    QUESTION_COUNT_TABLE,
    QUESTION_BANK,
    TOTAL_TV_SETS,
    getQuestionCountForGroup,
    buildQuizForGroup,
    getTvQuestionSet,
    computeNormalizedScore
  };

  window.OnTapHk1Grader = {
    createTetStarterDocxBlob,
    downloadTetDocx,
    downloadTetImagePng,
    gradeWordStepFile
  };
})(typeof window !== 'undefined' ? window : globalThis);
