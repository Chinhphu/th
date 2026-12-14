/**
 * Tiết 15 Khối 5 – ÔN TẬP KIỂM TRA CUỐI HỌC KÌ I
 * - Slide 3: 12 câu Trắc nghiệm song song (tất cả các tổ cùng chốt đáp án mỗi câu).
 * - Slide 4: Thực hành từng phần đủ cho 2–6 tổ + Đánh giá chéo Đạt / Chưa đạt (+100 Xu đồng đều):
 *     + Thực hành 1: Cây thư mục OnTap_Lop5 — máy tự quét cây thư mục thật (showDirectoryPicker / webkitdirectory).
 *     + Thực hành 2: Văn bản Word "Ngày Tết" — sinh .docx + ảnh PNG offline, máy tự chấm từng phần theo tiêu chí của bước đó.
 *
 * Nguồn dữ liệu duy nhất (Single Source of Truth) — 100% offline, không CDN.
 */
(function (window) {
  'use strict';

  // =========================================================================
  // 1. SLIDE 1 — KHỞI ĐỘNG
  // =========================================================================
  const WARMUP_HOOK = {
    badge: '🛡️ KHỞI ĐỘNG',
    title: '🚀 Tổng Duyệt Kiểm Tra Cuối Học Kì I',
    story: 'Tuần sau lớp mình bước vào bài kiểm tra cuối Học kì I. Hôm nay cả lớp cùng ôn trọn bộ <b>12 câu Trắc nghiệm</b> và <b>2 phần Thực hành Cây thư mục &amp; Word</b>. Mọi câu hỏi và phần thực hành đều chấm công bằng cho tất cả các tổ!',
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
  // 2. SLIDE 3 — 12 CÂU TRẮC NGHIỆM SONG SONG
  // =========================================================================
  const QUIZ_QUESTIONS = [
    {
      id: 'q01', no: 1, level: 1, points: 100,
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
      id: 'q02', no: 2, level: 1, points: 100,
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
      id: 'q03', no: 3, level: 1, points: 100,
      question: 'Khi đang mở một website có rất nhiều bài viết, cách nào giúp em tìm nhanh thông tin mình cần?',
      options: [
        'A. Đóng trình duyệt rồi mở lại nhiều lần',
        'B. Chọn đúng mục chủ đề hoặc gõ từ khóa vào ô tìm kiếm (🔍) của website',
        'C. Nhấn phím Delete liên tục trên bàn phím',
        'D. Phóng to chữ trên màn hình lên hết cỡ'
      ],
      correctIdx: 1,
      explain: 'Trên website, em có thể tìm thông tin theo danh mục chủ đề hoặc dùng công cụ tìm kiếm (ô kính lúp 🔍) của trang web.'
    },
    {
      id: 'q04', no: 4, level: 1, points: 100,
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
      id: 'q05', no: 5, level: 1, points: 100,
      question: 'Cách tổ chức tệp và thư mục nào dưới đây giúp em tìm lại bài học nhanh và khoa học nhất trên máy tính?',
      options: [
        'A. Lưu hết mọi tệp ra màn hình nền Desktop và đặt tên 1, 2, 3',
        'B. Tạo cây thư mục phân loại theo chủ đề rõ ràng, đặt tên gợi nhớ nội dung',
        'C. Xóa toàn bộ thư mục con để gom chung tất cả vào một chỗ',
        'D. Đặt tên tệp ngẫu nhiên bằng các chữ cái không có nghĩa'
      ],
      correctIdx: 1,
      explain: 'Phân loại thư mục theo cây chủ đề và đặt tên gợi nhớ giúp quản lí gọn gàng và tìm lại tệp cực nhanh.'
    },
    {
      id: 'q06', no: 6, level: 1, points: 100,
      question: 'Ai là người có quyền cho phép hoặc không cho phép người khác sao chép, sử dụng bức ảnh hay bài viết do chính họ sáng tạo ra?',
      options: [
        'A. Bất kỳ ai tải được bức ảnh đó từ trên mạng xuống',
        'B. Tác giả (chủ sở hữu bản quyền) của nội dung thông tin đó',
        'C. Người đầu tiên bấm nút Chia sẻ trên mạng xã hội',
        'D. Cửa hàng bán máy tính'
      ],
      correctIdx: 1,
      explain: 'Tác giả có quyền bản quyền đối với nội dung thông tin mình tạo ra; người khác muốn dùng cần xin phép hoặc ghi rõ nguồn.'
    },
    {
      id: 'q07', no: 7, level: 1, points: 100,
      question: 'Trong phần mềm Word, ba nút lệnh B, I, U nằm trong nhóm Font (thẻ Home) lần lượt có tác dụng gì?',
      options: [
        'A. Chèn bảng, Chèn ảnh, Chèn hình khối',
        'B. Lưu tệp, In trang, Đóng văn bản',
        'C. In đậm (B), In nghiêng (I), Gạch chân (U)',
        'D. Phóng to trang, Thu nhỏ trang, Căn giữa trang'
      ],
      correctIdx: 2,
      explain: 'B là in đậm (Bold), I là in nghiêng (Italic), U là gạch chân (Underline). Nhớ bôi đen chữ trước khi bấm nha!'
    },
    {
      id: 'q08', no: 8, level: 1, points: 100,
      question: 'Sau khi chèn hình ảnh vào Word, muốn chữ bao quanh gọn gàng bên cạnh ảnh và kéo ảnh di chuyển dễ dàng, em chọn kiểu bố trí (Wrap Text) nào?',
      options: [
        'A. Square (hoặc Tight)',
        'B. Font Color (chữ A gạch đỏ)',
        'C. Font Size (cỡ chữ)',
        'D. Copy (Ctrl + C)'
      ],
      correctIdx: 0,
      explain: 'Chọn Layout Options / Wrap Text → Square (hoặc Tight) giúp chữ ôm gọn quanh ảnh và kéo đặt vị trí rất dễ.'
    },
    {
      id: 'q09', no: 9, level: 1, points: 100,
      question: 'Muốn di chuyển một dòng chữ từ trên xuống cuối trang trong Word mà không phải gõ lại, sau khi bôi đen dòng chữ đó em nhấn tổ hợp phím nào?',
      options: [
        'A. Ctrl + C rồi Ctrl + V',
        'B. Ctrl + X → đặt con trỏ ở vị trí mới → Ctrl + V',
        'C. Ctrl + S rồi nhấn phím Enter',
        'D. Ctrl + A rồi nhấn phím Delete'
      ],
      correctIdx: 1,
      explain: 'Ctrl + X (Cut) để cắt di chuyển, còn Ctrl + C (Copy) là sao chép giữ nguyên bản cũ. Sau đó đặt con trỏ chỗ mới rồi nhấn Ctrl + V.'
    },
    {
      id: 'q10', no: 10, level: 1, points: 100,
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
      id: 'q11', no: 11, level: 2, points: 200,
      question: 'Tổ em đang làm bài giới thiệu về bánh chưng ngày Tết. Thông tin nào dưới đây phù hợp nhất để chọn đưa vào bài?',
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
      id: 'q12', no: 12, level: 2, points: 200,
      question: 'Bạn Minh tìm thấy ảnh hoa mai đẹp của tác giả khác trên mạng để làm báo tường, đồng thời có ảnh riêng tư của bạn cùng lớp. Cách làm nào đúng quy định về bản quyền và tôn trọng riêng tư?',
      options: [
        'A. Xóa tên tác giả ảnh hoa mai đi rồi ghi tên mình vào',
        'B. Tự ý đăng ảnh riêng tư của bạn lên mạng xã hội để trêu đùa',
        'C. Xin phép hoặc ghi rõ nguồn/tác giả bức ảnh hoa mai, và chỉ dùng ảnh của bạn khi bạn đồng ý',
        'D. Tải hết mọi ảnh trên mạng về dùng mà không cần quan tâm ai là tác giả'
      ],
      correctIdx: 2,
      explain: 'Sử dụng thông tin có bản quyền cần xin phép hoặc ghi rõ nguồn/tác giả, và luôn tôn trọng quyền riêng tư của người khác.'
    }
  ];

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
      const bodyParas = nonEmptyParas.filter(p => !addedParas.includes(p));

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

      const titlePara = addedParas[0] || nonEmptyParas[0] || null;
      const titleStyle = titlePara ? inspectParaStyle(titlePara) : { count: 0 };
      const bodyFormatted = bodyParas.some(p => {
        const s = inspectParaStyle(p);
        return s.iu || s.color || s.fontChanged || s.bold || s.big;
      });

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

  window.OnTapHk1Grader = {
    createTetStarterDocxBlob,
    downloadTetDocx,
    downloadTetImagePng,
    gradeWordStepFile
  };
})(typeof window !== 'undefined' ? window : globalThis);
