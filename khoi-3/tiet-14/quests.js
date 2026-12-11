/**
 * Ngân hàng dữ liệu Tiết 14 Khối 3: Bài 6 - Khám phá thông tin trên Internet (Tiết 2)
 * Hành Trình Internet — Phần 2: Chiến Dịch Lễ Kết Nạp Đội Viên
 * Cấu trúc đồng đều 4 Tập × 5 Chặng × 3 Lựa chọn (max +100 Xu/tập, công bằng tuyệt đối).
 * Mọi chặng đều liền mạch theo cốt truyện, gọi tên nhân vật chính [Tên HS], đủ ngữ cảnh tự thân,
 * phủ trọn SGK Tin học 3 KNTT (tr.30–33), NLS 1.2.CB1a (nguồn tin cậy) & AI 3.A3.1.a (AI có thể sai).
 */
window.QUESTS_DATA = {
  gateQuizzes: [
    {
      id: "kd1",
      icon: "📺",
      question: "Trong gia đình bạn Khoa, ba đọc báo, mẹ tìm cách nấu ăn, còn Khoa xem phim hoạt hình. Như vậy, khi truy cập Internet, em có thể xem được những nội dung nào dưới đây?",
      options: [
        "1. Chỉ xem được duy nhất lịch thi đấu bóng đá.",
        "2. Chỉ xem được các bộ phim hoạt hình thiếu nhi.",
        "3. Tin tức, chương trình thể thao, phim hoạt hình và video học tập.",
        "4. Chỉ xem được những bức tranh em tự vẽ lưu sẵn trong máy tính."
      ],
      correctIdx: 2,
      explain: "Chính xác! Internet có rất nhiều nội dung phong phú như tin tức, thể thao, phim hoạt hình và video học tập."
    },
    {
      id: "kd2",
      icon: "🛡️",
      question: "Cuối tuần ở nhà, bạn Nam muốn mở máy tính truy cập Internet để xem video học tiếng Anh. Điều đầu tiên Nam cần làm là gì?",
      options: [
        "1. Tự ý mở trình duyệt và bấm vào mọi quảng cáo hiện ra.",
        "2. Xin phép và thực hiện dưới sự hướng dẫn của ba mẹ hoặc người lớn.",
        "3. Đóng kín cửa phòng để người lớn không biết mình đang dùng máy.",
        "4. Nhập số điện thoại của ba mẹ vào trang web lạ để nhận quà."
      ],
      correctIdx: 1,
      explain: "Chuẩn rồi! Học sinh lớp 3 luôn cần xin phép và có ba mẹ hoặc thầy cô hướng dẫn khi truy cập Internet."
    },
    {
      id: "kd3",
      icon: "🌦️",
      question: "Sáng nay, lớp bạn An muốn biết ngày Thứ Hai tuần tới trời nắng hay mưa để chuẩn bị hoạt động ngoài sân trường. Vì sao các bạn cần tra cứu trên Internet thay vì chỉ tìm trên máy tính chưa nối mạng?",
      options: [
        "1. Vì dự báo thời tiết thay đổi hằng ngày và được cập nhật thường xuyên trên Internet.",
        "2. Vì mọi thông tin trên Internet lúc nào cũng đúng 100%.",
        "3. Vì máy tính chưa nối mạng thì không thể bật màn hình lên được.",
        "4. Vì máy tính chưa nối mạng không có bàn phím để gõ chữ."
      ],
      correctIdx: 0,
      explain: "Đúng rồi! Dự báo thời tiết thay đổi liên tục nên được cập nhật thường xuyên trên Internet, không có sẵn trong máy tính chưa nối mạng."
    },
    {
      id: "kd4",
      icon: "💻",
      question: "Khi máy tính của lớp chưa kết nối Internet, thông tin nào dưới đây KHÔNG có sẵn trong máy mà các bạn phải lên Internet mới tra cứu được?",
      options: [
        "1. Bức ảnh chụp cả lớp vừa lưu trong ổ đĩa D:.",
        "2. Dự báo thời tiết tuần tới tại địa phương.",
        "3. Danh sách tên học sinh của lớp đã gõ và lưu sẵn trên màn hình nền.",
        "4. Thư mục bài tập Tin học của riêng em."
      ],
      correctIdx: 1,
      explain: "Chính xác! Ảnh, danh sách hay thư mục đã lưu thì có sẵn trong máy; còn dự báo thời tiết tuần tới phải tra cứu trên Internet."
    },
    {
      id: "kd5",
      icon: "🌐",
      question: "Cô giáo giao bài tập tìm hiểu về các loài động vật quý hiếm ở Việt Nam. Vì sao Internet giúp ích rất nhiều cho em trong việc học tập?",
      options: [
        "1. Vì Internet có kho thông tin khổng lồ với nhiều bài viết, hình ảnh và video bổ ích.",
        "2. Vì Internet tự động cầm bút viết bài vào vở thay cho em.",
        "3. Vì trên Internet chỉ có duy nhất trò chơi điện tử.",
        "4. Vì chỉ cần bật mạng lên là tự thuộc bài mà không cần đọc."
      ],
      correctIdx: 0,
      explain: "Tuyệt vời! Internet là kho thông tin rộng lớn giúp em tìm bài viết, hình ảnh và video phục vụ học tập rất nhanh chóng."
    },
    {
      id: "kd6",
      icon: "🤝",
      question: "Khi đang xem video học tập trên Internet, màn hình bất ngờ hiện ra hình ảnh đáng sợ hoặc lời nhắn đe dọa từ người lạ. Em nên xử lý như thế nào?",
      options: [
        "1. Giấu kín một mình vì sợ bị ba mẹ la.",
        "2. Bấm thử vào các nút nhấp nháy xem có chuyện gì xảy ra.",
        "3. Dừng lại ngay và kể cho ba mẹ hoặc thầy cô tin cậy biết.",
        "4. Tự gõ tin nhắn cãi nhau lại với người lạ đó."
      ],
      correctIdx: 2,
      explain: "Rất an toàn! Khi gặp nội dung đáng sợ hay lời lẽ đe dọa trên Internet, em cần dừng lại ngay và báo cho người lớn tin cậy."
    }
  ],

  vnEpisodes: [
    /* =========================================================================
     * TẬP 1 (5 CHẶNG): CHIẾN DỊCH CHUẨN BỊ LỄ KẾT NẠP CÙNG BẠN AN
     * Mạch liền mạch: Tìm video trên máy không có -> Xin phép & mở trình duyệt
     * -> Tìm nhạc Đội ca -> Soi bảng thời tiết Hình 39 -> Chốt kế hoạch báo cô
     * ========================================================================= */
    {
      id: "ep1",
      episodeNum: 1,
      defaultTeam: 1,
      title: "Bạn An & Kế Hoạch Lễ Kết Nạp Đội Viên",
      topic: "HĐ2 • Thông tin trong máy vs Internet & Dự báo thời tiết",
      theme: {
        accent: "#38bdf8",
        glow: "rgba(14, 165, 233, 0.28)"
      },
      memoTitle: "GHI NHỚ TẬP 1",
      memoText: "Nhiều thông tin không có sẵn trong máy tính (video hướng dẫn nghi thức, bài hát Đội ca, dự báo thời tiết cập nhật hằng ngày) nhưng có thể tìm thấy nhanh chóng trên Internet khi được người lớn cho phép.",
      stages: [
        {
          stageNum: 1,
          title: "Máy Tính Lớp Không Có Sẵn Video",
          situation: "Sáng Thứ Sáu, cô giáo giao cho <span class=\"vn-kw\">[Tên HS]</span> và bạn An chuẩn bị cho <span class=\"vn-kw\">Lễ Kết nạp Đội viên vào Thứ Hai tuần tới</span>. Hai bạn mở máy tính của lớp tìm <span class=\"vn-kw\">video hướng dẫn thắt khăn quàng đỏ</span> nhưng trong máy chỉ có ảnh lớp, danh sách lớp và bài tập Tin học. <span class=\"vn-kw\">[Tên HS]</span> đề xuất làm gì?",
          isTeamVote: false,
          visualWidget: {
            type: "class_pc_search",
            query: "Video thắt khăn quàng đỏ",
            files: [
              { icon: "🖼️", name: "Anh_Ca_Lop.jpg" },
              { icon: "📁", name: "Bai_Tap_Tin_Hoc" },
              { icon: "📄", name: "Danh_Sach_Lop.docx" },
              { icon: "🗑️", name: "Thùng rác" }
            ]
          },
          choices: [
            {
              text: "Xin phép cô giáo truy cập Internet để tìm video hướng dẫn thắt khăn quàng đỏ.",
              moodDelta: 20,
              sourceType: "internet",
              sourceLabel: "Tra cứu Internet",
              propName: "Xin phép lên Internet",
              propIcon: "🌐",
              reaction: "sparkle",
              comment: "Chính xác! Video nghi thức Đội chưa lưu trong máy tính lớp nên [Tên HS] xin phép cô giáo lên Internet tìm là chuẩn nhất!"
            },
            {
              text: "Mở Thùng rác (Recycle Bin) và các thư mục cũ tìm tiếp vì nghĩ máy nào cũng có sẵn mọi video.",
              moodDelta: -15,
              sourceType: "local",
              sourceLabel: "Tìm nhầm trong máy",
              propName: "Thư mục trống rỗng",
              propIcon: "📁",
              reaction: "worried",
              comment: "Chưa đúng rồi [Tên HS] ơi! Máy tính không tự có sẵn mọi video nếu trước đó chưa từng lưu vào ổ đĩa."
            },
            {
              text: "Thôi không cần xem hướng dẫn nữa, cứ tự buộc khăn quàng đỏ theo ý mình cho nhanh.",
              moodDelta: -25,
              sourceType: "guess",
              sourceLabel: "Tự đoán không kiểm tra",
              propName: "Khăn quàng buộc lệch",
              propIcon: "🌀",
              reaction: "crying",
              comment: "Tự buộc đại rất dễ sai nghi thức Đội! [Tên HS] hãy xin phép cô tra cứu trên Internet để xem hướng dẫn chuẩn nha!"
            }
          ]
        },
        {
          stageNum: 2,
          title: "Mở Đúng Cánh Cửa Vào Internet",
          situation: "Cô giáo đồng ý cho <span class=\"vn-kw\">[Tên HS]</span> và bạn An sử dụng máy tính lớp để tìm tài liệu cho buổi lễ. Quan sát 3 biểu tượng trên màn hình máy tính, <span class=\"vn-kw\">[Tên HS]</span> chọn mở biểu tượng nào để truy cập Internet?",
          isTeamVote: false,
          visualWidget: {
            type: "safe_desktop",
            header: "🖥️ MÀN HÌNH MÁY TÍNH LỚP — MỞ PHẦN MỀM NÀO ĐỂ VÀO INTERNET?",
            icons: [
              { emoji: "🌐", label: "Trình duyệt Web", sub: "Mở trang Internet" },
              { emoji: "🎨", label: "Paint", sub: "Phần mềm vẽ tranh" },
              { emoji: "🗑️", label: "Thùng rác", sub: "Recycle Bin" }
            ]
          },
          choices: [
            {
              text: "Nháy đúp vào biểu tượng Trình duyệt Web để truy cập Internet tìm video.",
              moodDelta: 20,
              sourceType: "internet",
              sourceLabel: "Mở Trình duyệt Web",
              propName: "Video Nghi Thức Đội",
              propIcon: "🧣",
              reaction: "sparkle",
              comment: "Chuẩn xác! [Tên HS] mở đúng Trình duyệt Web và tìm ngay được video hướng dẫn thắt khăn quàng đỏ rất rõ ràng!"
            },
            {
              text: "Mở phần mềm vẽ Paint vì thấy biểu tượng bảng màu rất bắt mắt.",
              moodDelta: -15,
              sourceType: "local",
              sourceLabel: "Mở nhầm phần mềm vẽ",
              propName: "Bảng vẽ Paint",
              propIcon: "🎨",
              reaction: "worried",
              comment: "Paint chỉ dùng để vẽ tranh trên máy tính, không thể truy cập Internet tìm video được đâu [Tên HS] nha!"
            },
            {
              text: "Mở biểu tượng Thùng rác (Recycle Bin) để tìm trang web trên mạng.",
              moodDelta: -25,
              sourceType: "local",
              sourceLabel: "Mở nhầm Thùng rác",
              propName: "Thùng rác máy tính",
              propIcon: "🗑️",
              reaction: "crying",
              comment: "Thùng rác chỉ chứa các tệp đã bị xóa trên máy, không mở được Internet đâu [Tên HS] ơi!"
            }
          ]
        },
        {
          stageNum: 3,
          title: "Tìm Bản Nhạc Đội Ca Cho Cả Lớp Tập Hát",
          situation: "Tập thắt khăn quàng đỏ xong, <span class=\"vn-kw\">[Tên HS]</span> và bạn An cần thêm <span class=\"vn-kw\">bản nhạc bài hát Đội ca</span> để cả lớp hát đồng thanh trong buổi lễ. Bản nhạc chưa có sẵn trong máy tính lớp, <span class=\"vn-kw\">[Tên HS]</span> làm như thế nào?",
          isTeamVote: false,
          visualWidget: {
            type: "music_search",
            songTitle: "Cùng nhau ta đi lên (Đội ca)",
            options: [
              { icon: "🎵", label: "Trang âm nhạc thiếu nhi trên Internet" },
              { icon: "📄", label: "Tệp bài văn cũ trong ổ D:" }
            ]
          },
          choices: [
            {
              text: "Nhờ cô giáo mở bản nhạc Đội ca trên trang âm nhạc thiếu nhi uy tín ở Internet.",
              moodDelta: 20,
              sourceType: "internet",
              sourceLabel: "Tìm nhạc trên Internet",
              propName: "Bản Nhạc Đội Ca Chuẩn",
              propIcon: "🎵",
              reaction: "sparkle",
              comment: "Tuyệt vời! Nhờ Internet, [Tên HS] và bạn An bật ngay được giai điệu Đội ca rộn ràng cho cả lớp cùng tập hát!"
            },
            {
              text: "Mở tệp bài văn cũ trong ổ đĩa D: xem máy tính có tự phát ra tiếng hát không.",
              moodDelta: -15,
              sourceType: "local",
              sourceLabel: "Mở nhầm tệp văn bản",
              propName: "Trang văn bản im lặng",
              propIcon: "📄",
              reaction: "worried",
              comment: "Tệp văn bản trong máy không chứa giai điệu bài hát đâu [Tên HS]! Cần lên Internet tìm bản nhạc Đội ca."
            },
            {
              text: "Tắt loa máy tính rồi tự nghĩ đại một giai điệu mới để cả lớp hát theo.",
              moodDelta: -25,
              sourceType: "guess",
              sourceLabel: "Tự bịa sai giai điệu",
              propName: "Chiếc loa tắt tiếng",
              propIcon: "🔇",
              reaction: "crying",
              comment: "Đội ca là bài hát truyền thống phải hát đúng nhạc, không thể tự bịa giai điệu được đâu [Tên HS] nha!"
            }
          ]
        },
        {
          stageNum: 4,
          title: "Soi Dự Báo Thời Tiết Chọn Nơi Làm Lễ",
          situation: "Khăn quàng đỏ và nhạc Đội ca đã sẵn sàng! Giờ <span class=\"vn-kw\">[Tên HS]</span> và bạn An mở bảng <span class=\"vn-kw\">dự báo thời tiết tuần tới</span> trên Internet để quyết định tổ chức buổi lễ vào <span class=\"vn-kw\">ngày Thứ Hai</span> ở đâu. Quan sát kĩ <span class=\"vn-kw\">cột ngày Thứ Hai</span> trên bảng, <span class=\"vn-kw\">[Tên HS]</span> chọn phương án nào?",
          isTeamVote: false,
          visualWidget: {
            type: "weather_table",
            highlightDay: "Thứ Hai",
            data: [
              { day: "Thứ Hai", temp: "22°–26°", cond: "storm", desc: "Có mây, mưa rào và dông" },
              { day: "Thứ Ba",  temp: "26°–30°", cond: "sun",   desc: "Ít mây, trời nắng" },
              { day: "Thứ Tư",  temp: "24°–28°", cond: "storm", desc: "Mưa rào và dông" },
              { day: "Thứ Năm", temp: "23°–27°", cond: "storm", desc: "Mưa rào và dông" },
              { day: "Thứ Sáu", temp: "22°–26°", cond: "storm", desc: "Mưa rào và dông" }
            ]
          },
          choices: [
            {
              text: "Tổ chức lễ ở trong lớp học, vì cột ngày Thứ Hai dự báo có mưa rào và dông.",
              moodDelta: 20,
              sourceType: "internet",
              sourceLabel: "Đọc chuẩn dự báo",
              propName: "Lễ Trong Lớp Ấm Cúng",
              propIcon: "🏫",
              reaction: "sparkle",
              comment: "Xuất sắc! [Tên HS] đọc chuẩn bảng dự báo thời tiết trên Internet nên lớp chủ động làm lễ trong lớp để tránh mưa dông!"
            },
            {
              text: "Tổ chức lễ ngoài sân trường, vì thấy trên bảng dự báo có cột trời nắng đẹp.",
              moodDelta: -15,
              sourceType: "guess",
              sourceLabel: "Nhìn nhầm sang Thứ Ba",
              propName: "Xem nhầm cột Thứ Ba",
              propIcon: "☀️",
              reaction: "worried",
              comment: "Ôi [Tên HS] nhìn nhầm sang cột Thứ Ba rồi! Ngày Thứ Hai làm lễ có biểu tượng mưa rào và dông đó!"
            },
            {
              text: "Không cần tin bảng dự báo thời tiết, cứ ra sân trường rồi mưa mới chạy vào.",
              moodDelta: -25,
              sourceType: "guess",
              sourceLabel: "Bỏ qua dự báo",
              propName: "Sân trường mưa dông",
              propIcon: "⛈️",
              reaction: "crying",
              comment: "Không chuẩn bị theo dự báo thời tiết sẽ làm buổi lễ bị ướt mưa và gián đoạn đó [Tên HS] ơi!"
            }
          ]
        },
        {
          stageNum: 5,
          title: "Chốt Kế Hoạch & Báo Cáo Cô Giáo",
          situation: "Đã biết chắc ngày Thứ Hai trời có mưa rào và dông, <span class=\"vn-kw\">[Tên HS]</span> và bạn An cần hoàn tất bước cuối cùng trước khi tan học để cả lớp chuẩn bị chu đáo cho <span class=\"vn-kw\">Lễ Kết nạp Đội viên</span>. <span class=\"vn-kw\">[Tên HS]</span> làm gì tiếp theo?",
          isTeamVote: false,
          visualWidget: {
            type: "ceremony_plan",
            items: [
              "🧣 Đã có video hướng dẫn thắt khăn quàng đỏ",
              "🎵 Đã chuẩn bị xong bản nhạc Đội ca",
              "⛈️ Dự báo Thứ Hai có mưa dông → Đề xuất làm lễ trong lớp"
            ]
          },
          choices: [
            {
              text: "Báo ngay cô giáo phương án tổ chức trong lớp và nhắc các bạn mang áo mưa sáng Thứ Hai.",
              moodDelta: 20,
              sourceType: "action",
              sourceLabel: "Chủ động báo kế hoạch",
              propName: "Kế Hoạch Hoàn Hảo",
              propIcon: "📋",
              reaction: "sparkle",
              comment: "Quá chu đáo! [Tên HS] đã dùng thông tin từ Internet thật hiệu quả giúp cô giáo và cả lớp chủ động đón ngày lễ an toàn!"
            },
            {
              text: "Giữ bí mật thông tin thời tiết một mình, không báo lại cho cô giáo hay các bạn.",
              moodDelta: -15,
              sourceType: "guess",
              sourceLabel: "Quên chia sẻ thông tin",
              propName: "Tờ ghi chú cất túi",
              propIcon: "🤐",
              reaction: "worried",
              comment: "Tìm được thông tin hữu ích mà [Tên HS] không báo lại thì cả lớp vẫn kê bàn ghế ngoài sân mất rồi!"
            },
            {
              text: "Đóng trang dự báo thời tiết lại và nghĩ rằng tắt trang đi thì Thứ Hai sẽ hết mưa.",
              moodDelta: -25,
              sourceType: "guess",
              sourceLabel: "Hiểu nhầm về dự báo",
              propName: "Cơn mưa bất ngờ",
              propIcon: "🌧️",
              reaction: "crying",
              comment: "Trang web chỉ dự báo thời tiết thôi chứ tắt máy không làm trời ngừng mưa được đâu [Tên HS] nha!"
            }
          ]
        }
      ],
      endings: {
        e1: {
          title: "Chuyên Gia Kế Hoạch Nhí",
          desc: "[Tên HS] cùng bạn An đã xin phép mở đúng trình duyệt, tìm đủ video nghi thức, nhạc Đội ca và đọc chuẩn dự báo thời tiết giúp buổi lễ ấm cúng, an toàn!"
        },
        e2: {
          title: "Người Chuẩn Bị Cẩn Trọng",
          desc: "[Tên HS] đã giúp bạn An hoàn thành kế hoạch buổi lễ, lần sau nhớ kiểm tra kĩ từng bước trên máy tính và bảng tin thời tiết nha!"
        },
        e3: {
          title: "Buổi Lễ Suýt Dầm Mưa",
          desc: "[Tên HS] còn hơi lúng túng khi tìm thông tin và đọc dự báo thời tiết trên Internet. Hãy nhờ thầy cô hướng dẫn thêm để lần sau thật vững vàng nha!"
        }
      }
    },

    /* =========================================================================
     * TẬP 2 (5 CHẶNG): BẠN MINH & BÍ KÍP CHỌN NGUỒN TIN AN TOÀN
     * Mạch liền mạch: Làm áp-phích rễ cây gặp trang khó hiểu -> Soi 2 bài viết
     * trái ngược về rễ lúa -> Chọn kênh video thắt khăn chính thống -> Tránh
     * trang bạo lực trong 3 gợi ý -> Xử lý cửa sổ đe dọa bất ngờ
     * ========================================================================= */
    {
      id: "ep2",
      episodeNum: 2,
      defaultTeam: 2,
      title: "Bạn Minh & Bí Kíp Chọn Nguồn Tin An Toàn",
      topic: "HĐ3 • Thông tin phù hợp lứa tuổi, nguồn tin cậy & an toàn mạng",
      theme: {
        accent: "#22c55e",
        glow: "rgba(34, 197, 94, 0.28)"
      },
      memoTitle: "GHI NHỚ TẬP 2",
      memoText: "Không phải thông tin nào trên Internet cũng đúng và phù hợp với học sinh lớp 3. Em cần nhờ người lớn giúp khi gặp bài khó, chọn nguồn chính thống, tránh xa nội dung bạo lực và báo ngay khi gặp đe dọa.",
      stages: [
        {
          stageNum: 1,
          title: "Gặp Trang Web Toàn Thuật Ngữ Khó Hiểu",
          situation: "Chiều nay, bạn Minh rủ <span class=\"vn-kw\">[Tên HS]</span> lên Internet tìm <span class=\"vn-kw\">cách phân loại thực vật theo đặc điểm của rễ</span> để làm áp-phích góc thiên nhiên và bài tập Tự nhiên – Xã hội. Nhưng trang web đầu tiên mở ra toàn chữ khoa học dài ngoằng, khó hiểu quá! <span class=\"vn-kw\">[Tên HS]</span> khuyên Minh làm gì?",
          isTeamVote: false,
          visualWidget: {
            type: "hard_article",
            siteTitle: "Tạp chí Nghiên cứu Thực vật học Chuyên sâu",
            excerpt: "Cấu trúc giải phẫu mô phân sinh đỉnh rễ gồm tầng nội bì đai Caspary, trụ giữa bó mạch xếp xen kẽ..."
          },
          choices: [
            {
              text: "Nhờ ba mẹ hoặc thầy cô hướng dẫn tìm trang kiến thức ngắn gọn, dễ hiểu dành cho học sinh lớp 3.",
              moodDelta: 20,
              sourceType: "action",
              sourceLabel: "Nhờ người lớn giúp",
              propName: "Bài Học Rễ Cây Dễ Hiểu",
              propIcon: "🌱",
              reaction: "sparkle",
              comment: "Đúng rồi [Tên HS]! Trên Internet có nhiều tài liệu viết cho người lớn rất khó hiểu, em nên nhờ ba mẹ hoặc thầy cô chọn trang phù hợp lứa tuổi."
            },
            {
              text: "Cứ chép nguyên văn cả đoạn tài liệu dài khó hiểu đó lên tờ áp-phích cho xong việc.",
              moodDelta: -15,
              sourceType: "guess",
              sourceLabel: "Chép máy móc",
              propName: "Tờ áp-phích rối rắm",
              propIcon: "📄",
              reaction: "worried",
              comment: "Chép lại những dòng chữ mình không hiểu thì [Tên HS] và Minh không giải thích được cho các bạn trong lớp đâu!"
            },
            {
              text: "Đóng máy tính lại rồi tự bịa đại tên các loại rễ cây mà không cần hỏi ai.",
              moodDelta: -25,
              sourceType: "guess",
              sourceLabel: "Làm bừa không hỏi",
              propName: "Kiến thức bịa sai",
              propIcon: "❓",
              reaction: "crying",
              comment: "Tự bịa sẽ làm sai kiến thức khoa học đó [Tên HS]! Nhờ người lớn chọn trang dễ hiểu sẽ nhanh hơn nhiều."
            }
          ]
        },
        {
          stageNum: 2,
          title: "Hai Bài Viết Trái Ngược Về Cây Lúa",
          situation: "Nhờ cô giáo gợi ý cách tìm trang dễ hiểu hơn, <span class=\"vn-kw\">[Tên HS]</span> và Minh thấy 2 bài viết nói trái ngược nhau về <span class=\"vn-kw\">rễ cây lúa</span> trên màn hình. <span class=\"vn-kw\">[Tên HS]</span> giúp Minh chọn nguồn tin đáng tin cậy hơn nha!",
          isTeamVote: false,
          visualWidget: {
            type: "article_compare",
            articles: [
              {
                num: 1,
                icon: "📘",
                title: "Phân biệt rễ cọc và rễ chùm (Tự nhiên & Xã hội 3)",
                source: "Cổng học liệu Giáo dục Tiểu học ✓",
                quote: "Cây lúa, cây hành có nhiều rễ mọc đều thành chùm (rễ chùm)."
              },
              {
                num: 2,
                icon: "💬",
                title: "Sự thật bất ngờ: Cây lúa có rễ cọc siêu dài?!",
                source: "Bình luận tài khoản ẩn danh #402",
                quote: "Mình đoán cây lúa chỉ có 1 rễ to duy nhất thôi!"
              }
            ]
          },
          choices: [
            {
              text: "Chọn Bài 1 của Cổng học liệu Giáo dục Tiểu học vì là nguồn chính thống và đối chiếu lại sách giáo khoa.",
              moodDelta: 20,
              sourceType: "internet",
              sourceLabel: "Chọn nguồn chính thống",
              propName: "Áp-Phích Rễ Cây Chuẩn",
              propIcon: "📘",
              reaction: "sparkle",
              comment: "Rất tinh ý! [Tên HS] chọn đúng nguồn học liệu chính thống và biết đối chiếu sách giáo khoa, giúp áp-phích cây lúa hoàn toàn chính xác!"
            },
            {
              text: "Chọn Bài 2 của tài khoản ẩn danh #402 vì thấy tiêu đề có chữ 'Sự thật bất ngờ' hấp dẫn hơn.",
              moodDelta: -20,
              sourceType: "guess",
              sourceLabel: "Tin tiêu đề giật gân",
              propName: "Thông tin đoán mò sai",
              propIcon: "💬",
              reaction: "crying",
              comment: "Cẩn thận [Tên HS] ơi! Bình luận ẩn danh chỉ đoán bừa mà không có căn cứ khoa học, làm theo sẽ viết sai kiến thức đó!"
            },
            {
              text: "Không cần xem ai viết, cứ nhắm mắt chọn đại một bài rồi ghi lên áp-phích.",
              moodDelta: -15,
              sourceType: "guess",
              sourceLabel: "Chọn vội không soi nguồn",
              propName: "Chọn đại thiếu kiểm tra",
              propIcon: "🎲",
              reaction: "worried",
              comment: "Khi đọc thông tin trên Internet, [Tên HS] nhớ luôn kiểm tra xem nguồn đăng tải có uy tín không nha!"
            }
          ]
        },
        {
          stageNum: 3,
          title: "Chọn Kênh Video Tập Thắt Khăn Quàng Đỏ",
          situation: "Làm xong áp-phích thiên nhiên, Minh rủ <span class=\"vn-kw\">[Tên HS]</span> tìm thêm <span class=\"vn-kw\">video hướng dẫn thắt khăn quàng đỏ</span> để hai bạn tập lại cho thật đều tay. Màn hình hiện ra <span class=\"vn-kw\">2 kết quả video</span>. <span class=\"vn-kw\">[Tên HS]</span> quan sát tên video và kênh đăng tải rồi chọn giúp Minh nha!",
          isTeamVote: false,
          visualWidget: {
            type: "source_inspector",
            videos: [
              {
                kind: "official",
                title: "Hướng dẫn thắt khăn quàng đỏ đúng nghi thức Đội",
                channel: "Hội đồng Đội Trung ương ✓",
                desc: "Hướng dẫn rõ ràng 4 bước cho thiếu nhi."
              },
              {
                kind: "random",
                title: "Thắt khăn quàng kiểu siêu nhân siêu ngầu cực độc",
                channel: "KenVlog_9981",
                desc: "Chế kiểu thắt mới lạ cho vui mắt."
              }
            ]
          },
          choices: [
            {
              text: "Chọn Video 1 của kênh Hội đồng Đội Trung ương vì đây là nguồn chính thống, đáng tin cậy.",
              moodDelta: 20,
              sourceType: "internet",
              sourceLabel: "Kênh chính thống",
              propName: "Video Nghi Thức Chuẩn",
              propIcon: "🔍",
              reaction: "sparkle",
              comment: "Xuất sắc [Tên HS]! Video của Hội đồng Đội Trung ương là nguồn chính thống, giúp hai bạn tập thắt khăn quàng đỏ đúng chuẩn!"
            },
            {
              text: "Chọn Video 2 của kênh KenVlog_9981 vì thấy tiêu đề hấp dẫn và hình siêu nhân vui mắt hơn.",
              moodDelta: -20,
              sourceType: "guess",
              sourceLabel: "Nguồn không rõ uy tín",
              propName: "Video sai nghi thức",
              propIcon: "⚠️",
              reaction: "crying",
              comment: "Ôi không [Tên HS]! Kênh cá nhân tự chế kiểu thắt sai quy định, hai bạn tập theo sẽ sai nghi thức Đội đó!"
            },
            {
              text: "Không cần nhìn xem kênh nào đăng, cứ bấm đại video nằm bên dưới để xem.",
              moodDelta: -15,
              sourceType: "guess",
              sourceLabel: "Không kiểm tra kênh",
              propName: "Chọn vội không xem nguồn",
              propIcon: "📺",
              reaction: "worried",
              comment: "Trước khi làm theo một video trên mạng, [Tên HS] luôn cần nhìn kĩ tên kênh đăng tải có đáng tin không nha!"
            }
          ]
        },
        {
          stageNum: 4,
          title: "Phân Biệt 3 Trang Web Gợi Ý",
          situation: "Tập xong nghi thức, <span class=\"vn-kw\">[Tên HS]</span> và Minh tìm thêm hình ảnh đẹp trang trí bảng tin thì trình duyệt hiện <span class=\"vn-kw\">3 trang web gợi ý</span> như trên màn hình. Trang nào có nội dung <span class=\"vn-kw\">KHÔNG PHÙ HỢP</span> với học sinh tiểu học mà <span class=\"vn-kw\">[Tên HS]</span> phải nhắc Minh tránh xa ngay?",
          isTeamVote: false,
          visualWidget: {
            type: "web_suggestions",
            sites: [
              { num: 1, icon: "🏮", title: "Trò chơi dân gian Việt Nam", desc: "Giới thiệu ô ăn quan, kéo co, nhảy dây..." },
              { num: 2, icon: "🗺️", title: "Lịch sử & Địa lí quê hương", desc: "Tìm hiểu di tích, danh lam thắng cảnh." },
              { num: 3, icon: "💢", title: "Clip đánh nhau & lời đe dọa", desc: "Hình ảnh xô xát bạo lực, lời nói hung dữ." }
            ]
          },
          choices: [
            {
              text: "Trang 3 (Clip đánh nhau, lời lẽ đe dọa) — phải tránh xa ngay và báo cho người lớn.",
              moodDelta: 20,
              sourceType: "action",
              sourceLabel: "Tránh xa nội dung xấu",
              propName: "Lá Chắn An Toàn Mạng",
              propIcon: "🛡️",
              reaction: "sparkle",
              comment: "Chính xác! [Tên HS] đã nhắc Minh tránh xa ngay trang web có cảnh bạo lực, đe dọa không phù hợp với học sinh tiểu học!"
            },
            {
              text: "Trang 1 (Trò chơi dân gian Việt Nam) — không phù hợp với học sinh tiểu học.",
              moodDelta: -20,
              sourceType: "guess",
              sourceLabel: "Nhầm trang lành mạnh",
              propName: "Trò chơi dân gian",
              propIcon: "🏮",
              reaction: "worried",
              comment: "Trang trò chơi dân gian rất vui và bổ ích cho thiếu nhi, không phải trang xấu đâu [Tên HS] nha!"
            },
            {
              text: "Trang 2 (Lịch sử và Địa lí quê hương) — không phù hợp với học sinh tiểu học.",
              moodDelta: -20,
              sourceType: "guess",
              sourceLabel: "Nhầm trang học tập",
              propName: "Kiến thức quê hương",
              propIcon: "📚",
              reaction: "worried",
              comment: "Trang lịch sử, địa lí giúp [Tên HS] và Minh thêm yêu quê hương, hoàn toàn phù hợp với lứa tuổi lớp 3!"
            }
          ]
        },
        {
          stageNum: 5,
          title: "Cửa Sổ Tin Nhắn Đe Dọa Bất Ngờ",
          situation: "Đúng lúc sắp tắt trình duyệt, trên màn hình bất ngờ bật ra một <span class=\"vn-kw\">cửa sổ lạ</span> có hình ảnh đáng sợ và lời đe dọa ép bấm nút nhận quà! Minh hơi hoảng sợ quay sang nhìn <span class=\"vn-kw\">[Tên HS]</span>. Hai bạn xử lý như thế nào cho an toàn nhất?",
          isTeamVote: false,
          visualWidget: {
            type: "popup_alert",
            sender: "Cửa sổ lạ từ Người không quen",
            message: "Nếu không bấm ngay vào nút 'NHẬN QUÀ' và gửi số điện thoại, máy tính sẽ bị hỏng!"
          },
          choices: [
            {
              text: "Không bấm vào nút lạ, dừng lại ngay và gọi ba mẹ hoặc thầy cô tin cậy đến giúp.",
              moodDelta: 20,
              sourceType: "action",
              sourceLabel: "Báo ngay người lớn",
              propName: "Huy Hiệu An Toàn Số",
              propIcon: "🤝",
              reaction: "sparkle",
              comment: "Rất bản lĩnh! [Tên HS] đã giữ bình tĩnh, không bấm bừa và báo ngay cho người lớn tin cậy giúp Minh thoát khỏi bẫy lừa!"
            },
            {
              text: "Giấu kín chuyện này, tự đóng màn hình và không kể cho ba mẹ hay thầy cô vì sợ bị la.",
              moodDelta: -15,
              sourceType: "guess",
              sourceLabel: "Giấu kín một mình",
              propName: "Nỗi lo giữ trong lòng",
              propIcon: "😟",
              reaction: "worried",
              comment: "Đừng giấu kín một mình [Tên HS] nha! Kể ngay với ba mẹ hoặc thầy cô mới giúp kiểm tra và bảo vệ em an toàn."
            },
            {
              text: "Nhắn tin cãi nhau lại với người lạ rồi bấm thử vào nút 'NHẬN QUÀ' xem chuyện gì xảy ra.",
              moodDelta: -25,
              sourceType: "guess",
              sourceLabel: "Bấm vào bẫy lạ",
              propName: "Cảnh báo bẫy mạng",
              propIcon: "🚨",
              reaction: "crying",
              comment: "Nguy hiểm quá [Tên HS]! Tuyệt đối không đáp trả người lạ và không bấm nút trên các cửa sổ hù dọa!"
            }
          ]
        }
      ],
      endings: {
        e1: {
          title: "Thám Tử Soi Nguồn Xuất Sắc",
          desc: "[Tên HS] cùng bạn Minh đã biết nhờ người lớn khi gặp bài khó, chọn nguồn chính thống, tránh xa trang bạo lực và xử lý cực an toàn trước cửa sổ đe dọa!"
        },
        e2: {
          title: "Người Dùng Cẩn Trọng",
          desc: "[Tên HS] đã đồng hành cùng Minh vượt qua thử thách soi nguồn. Nhớ luôn kiểm tra nguồn tin và báo người lớn khi gặp điều lạ nha!"
        },
        e3: {
          title: "Dễ Bị Tin Lạ Đánh Lừa",
          desc: "[Tên HS] và Minh suýt bấm nhầm nguồn tin không an toàn rồi! Hãy luôn có ba mẹ hoặc thầy cô hướng dẫn khi sử dụng Internet nha!"
        }
      }
    },

    /* =========================================================================
     * TẬP 3 (5 CHẶNG): BẠN LAN & ĐẠI CHIẾN BOT AI "BIẾT TUỐT"
     * Mạch liền mạch: AI dịch sai tiếng Anh -> AI bịa ngày thành lập Đội
     * -> AI vẽ tranh lỗi 6 ngón/sai tay -> Vạch trần câu sai về Internet
     * -> Dán Quy tắc vàng dùng AI lên góc máy tính
     * ========================================================================= */
    {
      id: "ep3",
      episodeNum: 3,
      defaultTeam: 3,
      title: "Bạn Lan & Đại Chiến Bot AI 'Biết Tuốt'",
      topic: "Luyện tập • Nhận biết AI có thể sai (3.A3.1.a) & Đặc điểm Internet",
      theme: {
        accent: "#f59e0b",
        glow: "rgba(245, 158, 11, 0.28)"
      },
      memoTitle: "GHI NHỚ TẬP 3",
      memoText: "Chatbot AI trả lời rất nhanh nhưng có thể dịch sai nghĩa, bịa ngày tháng hoặc vẽ hình sai chi tiết — em luôn cần đọc lại, kiểm tra sách học và hỏi thầy cô. Thông tin trên Internet rất đa dạng nhưng KHÔNG phải lúc nào cũng chính xác.",
      stages: [
        {
          stageNum: 1,
          title: "Bot AI Dịch Nhầm Khẩu Hiệu Tiếng Anh",
          situation: "Bạn Lan và <span class=\"vn-kw\">[Tên HS]</span> phụ trách làm băng rôn tiếng Anh chào mừng Lễ Kết nạp Đội viên. Lan hỏi <span class=\"vn-kw\">Bot AI \"Biết Tuốt\"</span> nghĩa câu <span class=\"vn-kw\">\"Welcome to our school\"</span> (vốn có nghĩa là \"Chào mừng đến với trường của chúng em\"). Chỉ sau 0,5 giây, Bot AI đáp chắc nịch là <span class=\"vn-kw\">\"Chúc mừng năm mới\"</span> và giục ghi ngay lên băng rôn! <span class=\"vn-kw\">[Tên HS]</span> khuyên Lan như thế nào?",
          isTeamVote: false,
          visualWidget: {
            type: "ai_chat_bubble",
            bannerText: "Welcome to our school",
            botQuote: "Bíp bíp! Trả lời trong 0,5 giây: câu này nghĩa là 'Chúc mừng năm mới'! Ghi ngay lên băng rôn đi!"
          },
          choices: [
            {
              text: "Không tin ngay vì AI vẫn có thể dịch sai — đọc lại câu tiếng Anh, tra sách học và hỏi cô giáo.",
              moodDelta: 20,
              sourceType: "action",
              sourceLabel: "Kiểm chứng câu dịch",
              propName: "Bắt Lỗi Dịch Sai",
              propIcon: "🔍",
              reaction: "sparkle",
              comment: "Chuẩn xác [Tên HS]! Chatbot AI trả lời rất nhanh nhưng vẫn có thể dịch sai nghĩa, cần kiểm tra lại sách học và hỏi cô giáo!"
            },
            {
              text: "Tin ngay và ghi dòng 'Chúc mừng năm mới' lên băng rôn vì AI thông minh, không bao giờ sai.",
              moodDelta: -25,
              sourceType: "guess",
              sourceLabel: "Tin lời Bot AI",
              propName: "Băng rôn dịch sai",
              propIcon: "💥",
              reaction: "crying",
              comment: "Dính bẫy rồi [Tên HS] ơi! Treo băng rôn 'Chúc mừng năm mới' vào Lễ Kết nạp Đội viên là sai bét nghĩa luôn!"
            },
            {
              text: "Thấy hơi lạ nhưng vì Bot AI trả lời nhanh quá nên cứ viết theo cho kịp giờ làm lễ.",
              moodDelta: -15,
              sourceType: "guess",
              sourceLabel: "Làm vội không kiểm tra",
              propName: "Băng rôn chưa kiểm duyệt",
              propIcon: "⏱️",
              reaction: "worried",
              comment: "Trả lời nhanh không có nghĩa là luôn đúng đâu [Tên HS]! Kiểm tra lại một chút sẽ cứu nguy cho cả tấm băng rôn."
            }
          ]
        },
        {
          stageNum: 2,
          title: "Bot AI Bịa Sai Ngày Thành Lập Đội",
          situation: "Sửa xong dòng tiếng Anh, Lan và <span class=\"vn-kw\">[Tên HS]</span> soạn tiếp câu hỏi đố vui về <span class=\"vn-kw\">ngày thành lập Đội Thiếu niên Tiền phong Hồ Chí Minh</span>. Lan thử hỏi Bot AI thì nó báo ngay: <span class=\"vn-kw\">\"Ngày 30 tháng 2 năm 2020\"</span>! <span class=\"vn-kw\">[Tên HS]</span> giúp Lan tìm thông tin chính xác bằng cách nào?",
          isTeamVote: false,
          visualWidget: {
            type: "ai_chat_bubble",
            bannerText: "Hỏi: Ngày thành lập Đội TNTP Hồ Chí Minh?",
            botQuote: "Quá dễ! Ngày thành lập Đội là 30/02/2020 — tin mình đi, ghi ngay vào bảng đố vui nha!"
          },
          choices: [
            {
              text: "Kiểm tra lại trong sách tài liệu Đội, cổng thông tin của trường hoặc hỏi cô Tổng phụ trách.",
              moodDelta: 20,
              sourceType: "action",
              sourceLabel: "Tra sách & hỏi cô",
              propName: "Ngày Chuẩn 15/5/1941",
              propIcon: "📅",
              reaction: "sparkle",
              comment: "Tuyệt vời [Tên HS]! Tháng 2 còn không có ngày 30 — tra tài liệu Đội biết ngay ngày thành lập Đội là 15/5/1941!"
            },
            {
              text: "Chép nguyên ngày 30/02/2020 của Bot AI vào bảng đố vui vì thấy có đủ ngày tháng năm.",
              moodDelta: -25,
              sourceType: "guess",
              sourceLabel: "Chép tin AI bịa",
              propName: "Tờ đố vui sai lịch sử",
              propIcon: "📝",
              reaction: "crying",
              comment: "Ối [Tên HS] ơi! AI đôi khi tự bịa ra thông tin nghe rất thật nhưng hoàn toàn sai (làm gì có ngày 30 tháng 2)!"
            },
            {
              text: "Hỏi đi hỏi lại chính Bot AI thêm 3 lần rồi lấy câu trả lời dài nhất.",
              moodDelta: -15,
              sourceType: "guess",
              sourceLabel: "Không đối chiếu nguồn chuẩn",
              propName: "Vòng lặp hỏi AI",
              propIcon: "🔁",
              reaction: "worried",
              comment: "Câu trả lời dài hơn chưa chắc đã đúng đâu [Tên HS]! Cần đối chiếu với sách giáo khoa, tài liệu Đội hoặc hỏi thầy cô."
            }
          ]
        },
        {
          stageNum: 3,
          title: "Phát Hiện Lỗi Trong Tranh AI Vẽ",
          situation: "Đến phần trang trí góc bảng, Lan nhờ Bot AI vẽ hình học sinh <span class=\"vn-kw\">giơ tay chào kiểu Đội viên</span>. Tranh AI vẽ màu sắc rất rực rỡ, nhưng <span class=\"vn-kw\">[Tên HS]</span> nhìn kĩ lại thấy bạn trong tranh có tới <span class=\"vn-kw\">6 ngón tay</span> và giơ nhầm <span class=\"vn-kw\">tay trái</span>! <span class=\"vn-kw\">[Tên HS]</span> nói gì với Lan?",
          isTeamVote: false,
          visualWidget: {
            type: "ai_image_glitch",
            caption: "Tranh Bot AI vừa tạo: Màu rất sáng đẹp, nhưng giơ tay trái và bàn tay có 6 ngón!"
          },
          choices: [
            {
              text: "Chỉ ra lỗi sai trong tranh AI, không dùng ngay mà xem ảnh mẫu chuẩn trong sổ tay Đội hoặc hỏi cô.",
              moodDelta: 20,
              sourceType: "action",
              sourceLabel: "Quan sát kiểm chứng",
              propName: "Ảnh Mẫu Chào Đội Chuẩn",
              propIcon: "✋",
              reaction: "sparkle",
              comment: "Tinh mắt quá [Tên HS] ơi! Tranh AI vẽ có thể đẹp mắt nhưng vẫn sai chi tiết (nghi thức Đội giơ tay phải và bàn tay 5 ngón khép kín)!"
            },
            {
              text: "Cứ in ra dán lên phông sân khấu luôn vì màu sắc tranh AI vẽ rất đẹp và lung linh.",
              moodDelta: -25,
              sourceType: "guess",
              sourceLabel: "Chỉ nhìn màu đẹp",
              propName: "Tấm tranh 6 ngón tay",
              propIcon: "🖼️",
              reaction: "crying",
              comment: "Ôi! Dán bức tranh giơ sai tay và có 6 ngón lên sân khấu Lễ Kết nạp Đội viên thì sai nghi thức mất rồi [Tên HS]!"
            },
            {
              text: "Lấy kéo cắt bỏ luôn cánh tay trong tranh đi cho khỏi thấy lỗi, không cần tìm ảnh chuẩn.",
              moodDelta: -15,
              sourceType: "guess",
              sourceLabel: "Xử lý qua loa",
              propName: "Bức tranh cắt dở",
              propIcon: "✂️",
              reaction: "worried",
              comment: "Cắt đi thì còn đâu hình minh họa chào kiểu Đội viên nữa [Tên HS]! Hãy xem ảnh chuẩn trong sổ tay Đội nha."
            }
          ]
        },
        {
          stageNum: 4,
          title: "Vạch Trần Câu Sai Sự Thật Về Internet",
          situation: "Sau 3 pha kiểm chứng cực tinh mắt của <span class=\"vn-kw\">[Tên HS]</span> và Lan, cô giáo đưa ra <span class=\"vn-kw\">3 câu phát biểu</span> về thông tin trên Internet như trên màn hình để đố cả nhóm. <span class=\"vn-kw\">[Tên HS]</span> hãy chỉ ra câu <span class=\"vn-kw\">SAI SỰ THẬT</span> nha!",
          isTeamVote: false,
          visualWidget: {
            type: "internet_claims",
            claims: [
              { tag: "1", text: "Thông tin trên Internet rất đa dạng và phong phú." },
              { tag: "2", text: "Thông tin trên Internet được cập nhật thường xuyên." },
              { tag: "3", text: "Mọi thông tin trên Internet đều đáng tin cậy và luôn chính xác." }
            ]
          },
          choices: [
            {
              text: "Mọi thông tin trên Internet đều đáng tin cậy và luôn chính xác.",
              moodDelta: 20,
              sourceType: "action",
              sourceLabel: "Chỉ đúng câu sai",
              propName: "Huy Hiệu Phản Biện",
              propIcon: "⚡",
              reaction: "sparkle",
              comment: "Chuẩn không cần chỉnh [Tên HS]! Trên Internet có cả thông tin sai lệch (như Bot AI vừa dịch sai và bịa ngày), nên KHÔNG phải tin nào cũng chính xác!"
            },
            {
              text: "Thông tin trên Internet được cập nhật thường xuyên.",
              moodDelta: -20,
              sourceType: "guess",
              sourceLabel: "Nhầm đặc điểm đúng",
              propName: "Tin tức cập nhật",
              propIcon: "📰",
              reaction: "worried",
              comment: "Câu này ĐÚNG sự thật rồi (ví dụ dự báo thời tiết cập nhật mỗi ngày). [Tên HS] tìm câu SAI SỰ THẬT mà!"
            },
            {
              text: "Thông tin trên Internet rất đa dạng và phong phú.",
              moodDelta: -20,
              sourceType: "guess",
              sourceLabel: "Nhầm đặc điểm đúng",
              propName: "Kho thông tin đa dạng",
              propIcon: "🌐",
              reaction: "worried",
              comment: "Thông tin trên Internet đúng là rất đa dạng và phong phú. [Tên HS] tìm câu khẳng định chưa đúng nha!"
            }
          ]
        },
        {
          stageNum: 5,
          title: "Viết Quy Tắc Vàng Khi Dùng Chatbot AI",
          situation: "Trước khi treo tấm băng rôn <span class=\"vn-kw\">\"Welcome to our school\"</span> hoàn chỉnh lên lớp, <span class=\"vn-kw\">[Tên HS]</span> và Lan viết một dòng <span class=\"vn-kw\">Quy tắc vàng</span> dán cạnh góc máy tính để nhắc cả lớp khi dùng AI. <span class=\"vn-kw\">[Tên HS]</span> chọn dòng nào đúng nhất?",
          isTeamVote: false,
          visualWidget: {
            type: "ai_golden_rule",
            banner: "WELCOME TO OUR SCHOOL",
            sub: "Góc máy tính lớp 3 • Quy tắc vàng khi hỏi Chatbot AI"
          },
          choices: [
            {
              text: "AI trả lời rất nhanh nhưng vẫn có thể mắc lỗi — luôn đọc lại, tra sách học và hỏi thầy cô.",
              moodDelta: 20,
              sourceType: "action",
              sourceLabel: "Quy tắc vàng chuẩn",
              propName: "Tấm Bảng Quy Tắc Vàng",
              propIcon: "🏅",
              reaction: "sparkle",
              comment: "Xuất sắc [Tên HS]! Nhờ Quy tắc vàng này, cả lớp sẽ biết cách dùng AI thông minh mà không bao giờ bị AI lừa!"
            },
            {
              text: "AI là máy tính siêu thông minh nên nói gì cũng đúng 100%, cứ chép theo ngay không cần nghĩ.",
              moodDelta: -25,
              sourceType: "guess",
              sourceLabel: "Tin tuyệt đối vào AI",
              propName: "Tấm bảng sai quy tắc",
              propIcon: "🤖",
              reaction: "crying",
              comment: "Nếu viết thế thì các bạn lại bị Bot AI dịch nhầm giống Chặng 1 mất rồi [Tên HS] ơi!"
            },
            {
              text: "Vì AI đôi khi trả lời sai nên tắt luôn máy tính, không học môn Tin học nữa.",
              moodDelta: -15,
              sourceType: "guess",
              sourceLabel: "Hiểu lệch cực đoan",
              propName: "Máy tính đóng bụi",
              propIcon: "💤",
              reaction: "worried",
              comment: "Không cần bỏ máy tính đâu [Tên HS]! Chỉ cần mình biết cách kiểm chứng thông tin là làm chủ được công nghệ ngay!"
            }
          ]
        }
      ],
      endings: {
        e1: {
          title: "Bậc Thầy Kiểm Chứng AI",
          desc: "[Tên HS] cùng bạn Lan đã bắt trọn 3 lỗi của Bot AI, chỉ đúng đặc điểm Internet và viết nên tấm Quy tắc vàng cực chuẩn cho lớp!"
        },
        e2: {
          title: "Người Quan Sát Cẩn Thận",
          desc: "[Tên HS] đã giúp Lan hoàn thành băng rôn và bảng đố vui! Luôn nhớ đọc lại, tra sách và hỏi thầy cô trước khi tin AI nha!"
        },
        e3: {
          title: "Bị Bot AI Đánh Lạc Hướng",
          desc: "[Tên HS] bị tốc độ trả lời nhanh của Bot AI làm rối rồi! Đừng vội tin AI khi chưa tự mình kiểm chứng lại nha!"
        }
      }
    },

    /* =========================================================================
     * TẬP 4 (5 CHẶNG): NGÀY LỄ RỰC RỠ & VỀ ĐÍCH AN TOÀN
     * Mạch liền mạch: Buổi lễ thành công & đố vui ứng dụng Internet -> Khoe
     * khăn quàng đỏ với ông bà qua gọi video -> Thầy thưởng mở đúng trình duyệt
     * xem Kĩ năng sống -> Về nhà chọn chương trình lành mạnh -> Tắt máy đúng giờ
     * ========================================================================= */
    {
      id: "ep4",
      episodeNum: 4,
      defaultTeam: 4,
      title: "Ngày Lễ Rực Rỡ & Về Đích An Toàn",
      topic: "Tổng kết & Vận dụng thực hành an toàn (SGK tr.33)",
      theme: {
        accent: "#a855f7",
        glow: "rgba(168, 85, 247, 0.28)"
      },
      memoTitle: "GHI NHỚ TẬP 4",
      memoText: "Internet giúp em học tập, tra cứu tin tức, giải trí lành mạnh và gọi video thăm người thân ở xa. Ở trường hay ở nhà, em hãy mở đúng trang web được người lớn cho phép và dừng dùng máy đúng giờ.",
      stages: [
        {
          stageNum: 1,
          title: "Đố Vui Ngày Lễ: Việc Nào Dùng Internet?",
          situation: "Sáng Thứ Hai, <span class=\"vn-kw\">Lễ Kết nạp Đội viên</span> trong lớp diễn ra thật ấm cúng và thành công! Cô Tổng phụ trách tổ chức trò chơi giao lưu và mời <span class=\"vn-kw\">[Tên HS]</span> mở màn: <span class=\"vn-kw\">Nhóm việc nào dưới đây đều có thể thực hiện nhờ Internet?</span>",
          isTeamVote: false,
          visualWidget: {
            type: "internet_uses_board",
            items: [
              { icon: "⚽", label: "Xem lại bàn thắng đẹp" },
              { icon: "🧊", label: "Tra kỷ lục xếp Rubik" },
              { icon: "📱", label: "Gọi video thăm ông bà" },
              { icon: "🧹", label: "Quét lớp, xếp bàn ghế" }
            ]
          },
          choices: [
            {
              text: "Xem lại bàn thắng đẹp, tra kỷ lục xếp Rubik thế giới và gọi video hỏi thăm ông bà ở xa.",
              moodDelta: 20,
              sourceType: "internet",
              sourceLabel: "Ứng dụng chuẩn xác",
              propName: "Sổ Tay Kết Nối Số",
              propIcon: "🌍",
              reaction: "sparkle",
              comment: "Chính xác [Tên HS]! Internet giúp xem thể thao, tra cứu kiến thức thế giới và gọi video trò chuyện với người thân ở xa!"
            },
            {
              text: "Xem dự báo thời tiết, quét sạch lớp học và xếp bàn ghế gọn gàng.",
              moodDelta: -15,
              sourceType: "guess",
              sourceLabel: "Trộn việc ngoài đời",
              propName: "Cây chổi trực nhật",
              propIcon: "🧹",
              reaction: "worried",
              comment: "Xem dự báo thời tiết thì dùng Internet, nhưng quét lớp và xếp bàn ghế phải tự làm bằng tay ngoài đời nha [Tên HS]!"
            },
            {
              text: "Tự cầm chổi quét sân trường và lau bảng đen thay cho các bạn trực nhật.",
              moodDelta: -25,
              sourceType: "guess",
              sourceLabel: "Việc ngoài đời thực",
              propName: "Khăn lau bảng",
              propIcon: "🧽",
              reaction: "crying",
              comment: "Internet cung cấp thông tin và kết nối, không thể thay [Tên HS] cầm chổi quét sân hay lau bảng đâu!"
            }
          ]
        },
        {
          stageNum: 2,
          title: "Khoe Khăn Quàng Đỏ Với Ông Bà Ở Quê",
          situation: "Kết thúc phần giao lưu, <span class=\"vn-kw\">[Tên HS]</span> rất tự hào với chiếc <span class=\"vn-kw\">khăn quàng đỏ</span> trên vai và muốn cho <span class=\"vn-kw\">ông bà ở quê</span> nhìn thấy ngay khoảnh khắc vui này khi về nhà. Internet giúp <span class=\"vn-kw\">[Tên HS]</span> bằng cách nào?",
          isTeamVote: false,
          visualWidget: {
            type: "family_connect",
            title: "KHOE CHIẾC KHĂN QUÀNG ĐỎ VỚI ÔNG BÀ Ở QUÊ",
            desc: "Ông bà ở cách xa hàng trăm cây số — chọn cách kết nối ấm áp nhất!"
          },
          choices: [
            {
              text: "Nhờ ba mẹ gọi video qua Internet để ông bà nhìn thấy ngay chiếc khăn quàng đỏ và nụ cười của em.",
              moodDelta: 20,
              sourceType: "internet",
              sourceLabel: "Gọi video trực tuyến",
              propName: "Cuộc Gọi Video Ấm Áp",
              propIcon: "📱",
              reaction: "sparkle",
              comment: "Ấm áp quá [Tên HS] ơi! Nhờ gọi video qua Internet, ông bà ở xa nhìn thấy ngay cháu mình trở thành Đội viên mới!"
            },
            {
              text: "Chụp ảnh lưu vào ổ đĩa trong máy tính rồi tắt máy cất đó, không gửi cho ai.",
              moodDelta: -15,
              sourceType: "local",
              sourceLabel: "Chỉ lưu trong máy",
              propName: "Tệp ảnh cất trong ổ D:",
              propIcon: "💾",
              reaction: "worried",
              comment: "Lưu ảnh trong máy để giữ kỉ niệm cũng hay, nhưng ông bà ở quê chưa kịp nhìn thấy [Tên HS] đâu!"
            },
            {
              text: "Ra ngoài sân hét thật to mong ông bà ở cách hàng trăm cây số nghe thấy.",
              moodDelta: -25,
              sourceType: "guess",
              sourceLabel: "Cách làm không hiệu quả",
              propName: "Chiếc loa giấy",
              propIcon: "📣",
              reaction: "crying",
              comment: "Hét khản cả cổ ông bà ở quê cũng không nghe thấy và không nhìn thấy khăn quàng đỏ của [Tên HS] đâu!"
            }
          ]
        },
        {
          stageNum: 3,
          title: "Mở Đúng Biểu Tượng Xem Kĩ Năng Sống",
          situation: "Trước giờ tan học, cô giáo thưởng cho lớp xem một video <span class=\"vn-kw\">Kĩ năng sống thiếu nhi</span> trên Internet và mời <span class=\"vn-kw\">[Tên HS]</span> lên máy tính điều khiển. Quan sát màn hình phía trên, <span class=\"vn-kw\">[Tên HS]</span> chọn biểu tượng nào?",
          isTeamVote: false,
          visualWidget: {
            type: "safe_desktop",
            header: "🖥️ MÀN HÌNH MÁY TÍNH LỚP HỌC — CHỌN BIỂU TƯỢNG CẦN MỞ",
            icons: [
              { emoji: "🌐", label: "Trình duyệt Web", sub: "Góc Kĩ năng sống" },
              { emoji: "🗑️", label: "Thùng rác", sub: "Recycle Bin" },
              { emoji: "🎁", label: "NhanQuaMienPhi.exe", sub: "Tệp quảng cáo lạ" }
            ]
          },
          choices: [
            {
              text: "Mở Trình duyệt Web để truy cập trang Kĩ năng sống thiếu nhi theo hướng dẫn của cô giáo.",
              moodDelta: 20,
              sourceType: "internet",
              sourceLabel: "Trình duyệt an toàn",
              propName: "Kênh Kĩ Năng Sống",
              propIcon: "🌐",
              reaction: "sparkle",
              comment: "Quá chuẩn [Tên HS]! Mở đúng Trình duyệt Web giúp cả lớp xem video Kĩ năng sống thật vui và an toàn!"
            },
            {
              text: "Mở biểu tượng Thùng rác (Recycle Bin) để tìm video Kĩ năng sống.",
              moodDelta: -15,
              sourceType: "local",
              sourceLabel: "Mở nhầm Thùng rác",
              propName: "Thùng rác trống",
              propIcon: "🗑️",
              reaction: "worried",
              comment: "Thùng rác chỉ chứa tệp đã xóa trên máy, không mở được trang web đâu [Tên HS] nha!"
            },
            {
              text: "Bấm mở tệp NhanQuaMienPhi.exe để xem có nhận được quà miễn phí không.",
              moodDelta: -25,
              sourceType: "guess",
              sourceLabel: "Bấm nhầm tệp lạ",
              propName: "Cảnh báo tệp nguy hiểm",
              propIcon: "⚠️",
              reaction: "crying",
              comment: "Nguy hiểm quá [Tên HS]! Tuyệt đối không bấm vào tệp quảng cáo lạ kẻo máy tính bị nhiễm vi-rút!"
            }
          ]
        },
        {
          stageNum: 4,
          title: "Chọn Chương Trình Phù Hợp Khi Về Nhà",
          situation: "Buổi tối về nhà, học bài xong, <span class=\"vn-kw\">[Tên HS]</span> xin phép ba mẹ vào Internet giải trí một chút. Trên màn hình gợi ý 3 chương trình khác nhau. <span class=\"vn-kw\">[Tên HS]</span> nên chọn chương trình nào cho phù hợp lứa tuổi lớp 3?",
          isTeamVote: false,
          visualWidget: {
            type: "web_suggestions",
            header: "🏠 Ở NHÀ CÙNG BỐ MẸ — CHỌN CHƯƠNG TRÌNH GIẢI TRÍ LÀNH MẠNH",
            sites: [
              { num: 1, icon: "🎬", title: "Hoạt hình & Kĩ năng sống", desc: "Chương trình vui học dành cho thiếu nhi." },
              { num: 2, icon: "👻", title: "Clip kinh dị hù dọa", desc: "Hình ảnh rùng rợn gây sợ hãi." },
              { num: 3, icon: "🎰", title: "Vòng quay nạp tiền trúng thưởng", desc: "Quảng cáo lạ yêu cầu nhập thông tin." }
            ]
          },
          choices: [
            {
              text: "Chọn Chương trình 1 (Hoạt hình & Kĩ năng sống thiếu nhi) với sự đồng ý của ba mẹ.",
              moodDelta: 20,
              sourceType: "action",
              sourceLabel: "Giải trí lành mạnh",
              propName: "Kênh Thiếu Nhi Bổ Ích",
              propIcon: "🎬",
              reaction: "sparkle",
              comment: "Chuẩn rồi [Tên HS]! Chọn chương trình học tập, giải trí phù hợp lứa tuổi cùng ba mẹ vừa vui lại vừa an toàn!"
            },
            {
              text: "Tò mò bấm xem Chương trình 2 (Clip kinh dị, hù dọa) dù biết sẽ rất sợ.",
              moodDelta: -25,
              sourceType: "guess",
              sourceLabel: "Xem nội dung đáng sợ",
              propName: "Ác mộng buổi tối",
              propIcon: "👻",
              reaction: "crying",
              comment: "Những hình ảnh kinh dị hù dọa không phù hợp với học sinh tiểu học, dễ làm [Tên HS] sợ hãi và mất ngủ đó!"
            },
            {
              text: "Bấm vào Chương trình 3 (Vòng quay nạp tiền) để thử vận may nhận thưởng.",
              moodDelta: -20,
              sourceType: "guess",
              sourceLabel: "Bấm quảng cáo lạ",
              propName: "Bẫy quảng cáo trúng thưởng",
              propIcon: "🎰",
              reaction: "worried",
              comment: "Cẩn thận [Tên HS] ơi! Các vòng quay trúng thưởng lạ thường là bẫy quảng cáo lừa đảo, tuyệt đối không bấm vào!"
            }
          ]
        },
        {
          stageNum: 5,
          title: "Dừng Đúng Giờ — Xứng Danh Đội Viên Công Nghệ",
          situation: "Xem hết tập phim hoạt hình hay, đồng hồ báo đã hết <span class=\"vn-kw\">20 phút</span> như lời hứa với ba mẹ, nhưng trang web vẫn gợi ý thêm rất nhiều video hấp dẫn! <span class=\"vn-kw\">[Tên HS]</span> quyết định như thế nào để giữ đôi mắt khỏe và về đích xuất sắc?",
          isTeamVote: false,
          visualWidget: {
            type: "screen_time_clock",
            limitText: "Đã hết 20 phút dùng máy tính",
            note: "Lời hứa với ba mẹ: Dùng máy đúng giờ để bảo vệ đôi mắt!"
          },
          choices: [
            {
              text: "Tắt máy tính đúng giờ đã hứa với ba mẹ, cho đôi mắt nghỉ ngơi và đi ngủ sớm.",
              moodDelta: 20,
              sourceType: "action",
              sourceLabel: "Giữ lời hứa & bảo vệ mắt",
              propName: "Huy Hiệu Đội Viên Công Nghệ",
              propIcon: "🎖️",
              reaction: "sparkle",
              comment: "Tuyệt đỉnh gương mẫu! [Tên HS] vừa biết dùng Internet thông minh, an toàn lại vừa giữ đúng giờ bảo vệ đôi mắt khỏe đẹp!"
            },
            {
              text: "Cứ ngồi xem lén thêm 2 tiếng nữa dù mắt đã mỏi và đã quá giờ đi ngủ.",
              moodDelta: -25,
              sourceType: "guess",
              sourceLabel: "Xem quá giờ hại mắt",
              propName: "Đôi mắt mỏi mệt",
              propIcon: "😵",
              reaction: "crying",
              comment: "Xem màn hình quá lâu sẽ làm mỏi mắt, cận thị và mệt mỏi sáng mai đi học đó [Tên HS] ơi!"
            },
            {
              text: "Đóng màn hình nhưng cứ để máy tính bật chạy suốt đêm cho sáng mai xem tiếp.",
              moodDelta: -15,
              sourceType: "guess",
              sourceLabel: "Quên tắt máy an toàn",
              propName: "Máy tính chạy suốt đêm",
              propIcon: "🔋",
              reaction: "worried",
              comment: "Dùng xong máy tính, [Tên HS] nhớ tắt máy đúng cách để tiết kiệm điện và giữ máy bền lâu nha!"
            }
          ]
        }
      ],
      endings: {
        e1: {
          title: "Đội Viên Công Nghệ Xuất Sắc",
          desc: "[Tên HS] đã tỏa sáng trong ngày Lễ Kết nạp Đội viên, gọi video khoe ông bà, mở đúng trình duyệt an toàn và tắt máy đúng giờ bảo vệ đôi mắt!"
        },
        e2: {
          title: "Người Dùng Internet Cẩn Trọng",
          desc: "[Tên HS] đã về đích an toàn! Hãy tiếp tục giữ thói quen chọn trang lành mạnh và xin phép ba mẹ khi dùng Internet ở nhà nha!"
        },
        e3: {
          title: "Nhắc Nhở An Toàn Internet",
          desc: "[Tên HS] suýt quên vài quy tắc an toàn ở chặng cuối rồi! Về nhà nhớ luôn có ba mẹ đồng hành và dừng máy đúng giờ nha!"
        }
      }
    },
    /* =========================================================================
     * TẬP 5: RIÊNG CHO TỔ 5
     * ========================================================================= */
    {
      id: "ep5",
      episodeNum: 5,
      defaultTeam: 5,
      title: "Dự Án Góc Học Tập Số Của Bạn An",
      topic: "Nội dung Internet cho học tập & trách nhiệm của người dùng",
      theme: { accent: "#0ea5e9", glow: "rgba(14, 165, 233, 0.28)" },
      memoTitle: "GHI NHỚ TẬP 5",
      memoText: "Internet có thể hỗ trợ học tập, nhưng em phải chọn thông tin phù hợp, xin phép người lớn và kiểm tra lại kết quả trước khi tin.",
      stages: [
        {
          stageNum: 1,
          title: "Trang Tìm Kiếm Mở Ra Quá Nhiều Tin",
          situation: "Bạn An và <span class=\"vn-kw\">[Tên HS]</span> cùng chuẩn bị góc học tập số. Khi gõ từ khóa <span class=\"vn-kw\">cách học thuộc bài nhanh</span>, màn hình xuất hiện hàng loạt quảng cáo và bài viết. <span class=\"vn-kw\">[Tên HS]</span> nên làm gì?",
          isTeamVote: false,
          visualWidget: { type: "search_results", query: "Cách học thuộc bài nhanh", items: ["Quảng cáo bán khóa học", "Bài hướng dẫn của trường học", "Lời hứa thuộc bài trong 1 phút"] },
          choices: [
            { text: "Chọn bài hướng dẫn của trường hoặc nguồn có thầy cô tin cậy.", moodDelta: 20, sourceType: "internet", sourceLabel: "Nguồn học đường đáng tin", propName: "Thẻ Kế Hoạch Học Tập", propIcon: "📚", reaction: "sparkle", comment: "Chuẩn! [Tên HS] đã chọn nguồn tin phù hợp để hỗ trợ việc học." },
            { text: "Bấm vào quảng cáo đầu tiên chỉ vì nó hiện rực rỡ.", moodDelta: -15, sourceType: "guess", sourceLabel: "Tin theo quảng cáo", propName: "Cửa sổ quảng cáo", propIcon: "📢", reaction: "worried", comment: "Quảng cáo có thể không cung cấp thông tin đúng. [Tên HS] hãy kiểm tra nguồn trước!" },
            { text: "Tin ngay bài hứa thuộc bài trong một phút mà không kiểm tra.", moodDelta: -25, sourceType: "guess", sourceLabel: "Tin lời hứa quá nhanh", propName: "Thẻ hứa hẹn", propIcon: "⏱️", reaction: "crying", comment: "Muốn học tốt [Tên HS] cần luyện tập đều, không nên tin lời hứa quá nhanh!" }
          ]
        },
        {
          stageNum: 2,
          title: "Bài Viết Có Sai Thông Tin",
          situation: "<span class=\"vn-kw\">[Tên HS]</span> phát hiện một bài viết nói <span class=\"vn-kw\">mỗi cây xanh đều bắt buộc có rễ thật dài</span>. Em nhớ lại bài học về rễ cây. <span class=\"vn-kw\">[Tên HS]</span> xử lý thế nào?",
          isTeamVote: false,
          visualWidget: { type: "article_compare", title: "KIỂM TRA BÀI VIẾT", leftLabel: "Bài mạng", rightLabel: "Kiến thức SGK" },
          choices: [
            { text: "So sánh với SGK và hỏi thầy cô hoặc ba mẹ trước khi ghi vào bài.", moodDelta: 20, sourceType: "action", sourceLabel: "Kiểm tra chéo", propName: "Sách giáo khoa", propIcon: "📖", reaction: "sparkle", comment: "Rất tốt! [Tên HS] đã không tin mọi thông tin trên mạng." },
            { text: "Chép nguyên câu đó vào bài vì đã đọc trên Internet.", moodDelta: -15, sourceType: "guess", sourceLabel: "Tin máy móc", propName: "Trang viết sai", propIcon: "📰", reaction: "worried", comment: "Internet có thể sai. [Tên HS] cần kiểm tra với nguồn tin đáng tin!" },
            { text: "Thêm tin đó vào mục tin bịa vui cho cả lớp.", moodDelta: -25, sourceType: "guess", sourceLabel: "Lan truyền tin sai", propName: "Tin lan truyền", propIcon: "⚠️", reaction: "crying", comment: "Lan truyền tin sai có thể làm bạn hiểu nhầm bài học!" }
          ]
        },
        {
          stageNum: 3,
          title: "Xin Phép Trước Khi Tìm Thêm",
          situation: "Muốn xem video thí nghiệm, <span class=\"vn-kw\">[Tên HS]</span> nhớ mình đang ở máy tính lớp. Em nên làm gì?",
          isTeamVote: false,
          visualWidget: { type: "safe_desktop", header: "🖥️ QUY TẮC TRƯỚC KHI TRUY CẬP", icons: [{ emoji: "🙋", label: "Xin phép", sub: "Hỏi thầy cô" }, { emoji: "🌐", label: "Trình duyệt", sub: "Mở có hướng dẫn" }] },
          choices: [
            { text: "Xin phép thầy cô, dùng trình duyệt và tìm trang phù hợp.", moodDelta: 20, sourceType: "internet", sourceLabel: "Xin phép & truy cập có hướng dẫn", propName: "Quyền Truy Cập An Toàn", propIcon: "🛡️", reaction: "sparkle", comment: "Chuẩn! [Tên HS] biết xin phép và làm theo hướng dẫn." },
            { text: "Tự vào trang video ẩn chứa quảng cáo.", moodDelta: -15, sourceType: "guess", sourceLabel: "Tự ý truy cập", propName: "Quảng cáo lạ", propIcon: "🚫", reaction: "worried", comment: "[Tên HS] cần tránh trang chưa được thầy cô kiểm duyệt." },
            { text: "Bấm mọi liên kết đỏ vì tò mò.", moodDelta: -25, sourceType: "guess", sourceLabel: "Bấm liên kết không kiểm tra", propName: "Liên kết lạ", propIcon: "🔗", reaction: "crying", comment: "Liên kết lạ có thể dẫn tới nội dung không phù hợp!" }
          ]
        },
        {
          stageNum: 4,
          title: "Bảo Vệ Thông Tin Cá Nhân",
          situation: "Trong lúc xem video, trang web yêu cầu <span class=\"vn-kw\">[Tên HS]</span> nhập họ tên, địa chỉ và số điện thoại để nhận quà. Em nên làm thế nào?",
          isTeamVote: false,
          visualWidget: { type: "privacy_form", title: "NHẬN QUÀ MIỄN PHÍ", fields: ["Họ tên", "Địa chỉ nhà", "Số điện thoại"] },
          choices: [
            { text: "Không nhập thông tin cá nhân và báo cho thầy cô hoặc ba mẹ.", moodDelta: 20, sourceType: "action", sourceLabel: "Bảo vệ thông tin", propName: "Khiên An Toàn", propIcon: "🛡️", reaction: "sparkle", comment: "Rất an toàn! [Tên HS] không để lộ thông tin cá nhân." },
            { text: "Nhập số điện thoại ba mẹ mà không hỏi ý kiến.", moodDelta: -15, sourceType: "guess", sourceLabel: "Tiết lộ thông tin", propName: "Phiếu nhận quà", propIcon: "🎁", reaction: "worried", comment: "Không được nhập thông tin gia đình khi chưa xin phép người lớn!" },
            { text: "Gửi địa chỉ nhà để trang web giao quà.", moodDelta: -25, sourceType: "guess", sourceLabel: "Cung cấp địa chỉ", propName: "Gói quà lạ", propIcon: "📦", reaction: "crying", comment: "Địa chỉ nhà là thông tin riêng cần bảo vệ!" }
          ]
        },
        {
          stageNum: 5,
          title: "Chia Sẻ Bài Tìm Được",
          situation: "Sau khi kiểm tra, <span class=\"vn-kw\">[Tên HS]</span> chọn được một video học tập hay. Em muốn chia sẻ với cả lớp. Cách nào đúng?",
          isTeamVote: false,
          visualWidget: { type: "share_board", title: "CHIA SẺ TÀI NGUYÊN HỌC TẬP", items: ["Video đã kiểm tra", "Nguồn tên trang", "Ghi rõ không bắt buộc"] },
          choices: [
            { text: "Giới thiệu video cùng nguồn gốc và nhờ thầy cô xem lại trước.", moodDelta: 20, sourceType: "action", sourceLabel: "Chia sẻ có kiểm soát", propName: "Tài Nguyên Học Tập", propIcon: "✅", reaction: "sparkle", comment: "Chia sẻ có kiểm tra là cách [Tên HS] dùng Internet có trách nhiệm!" },
            { text: "Gửi link cho mọi người nhưng không nêu nguồn.", moodDelta: -15, sourceType: "guess", sourceLabel: "Chia sẻ không ghi nguồn", propName: "Liên kết chưa rõ", propIcon: "🔗", reaction: "worried", comment: "Ghi rõ nguồn giúp cả lớp biết tài liệu đến từ đâu!" },
            { text: "Tải mọi video rồi đăng lên mạng xã hội công khai.", moodDelta: -25, sourceType: "guess", sourceLabel: "Chia sẻ không xin phép", propName: "Album công khai", propIcon: "📢", reaction: "crying", comment: "Không chia sẻ tùy ý tài liệu hoặc thông tin cá nhân!" }
          ]
        }
      ],
      endings: {
        e1: { title: "Nhà Sưu Tầm Tin Cậy", desc: "[Tên HS] đã biết tìm nguồn phù hợp, kiểm tra thông tin, xin phép và bảo vệ thông tin cá nhân!" },
        e2: { title: "Người Dùng Internet Thận Trọng", desc: "[Tên HS] đã hoàn thành Tập 5. Hãy tiếp tục kiểm tra nguồn và hỏi người lớn khi chưa chắc!" },
        e3: { title: "Dấu Hiệu Cần Kiểm Tra Thêm", desc: "[Tên HS] còn chọn thiếu thận trọng một số chặng. Hãy nhớ: không tin mọi thứ trên mạng và luôn báo người lớn!" }
      }
    },
    /* =========================================================================
     * TẬP 6: RIÊNG CHO TỔ 6
     * ========================================================================= */
    {
      id: "ep6",
      episodeNum: 6,
      defaultTeam: 6,
      title: "Thử Thách An Toàn Cuối Buổi",
      topic: "Tổng hợp kỹ năng dùng Internet an toàn",
      theme: { accent: "#f97316", glow: "rgba(249, 115, 22, 0.28)" },
      memoTitle: "GHI NHỚ TẬP 6",
      memoText: "Internet giúp học và giải trí, nhưng em cần xin phép, chọn nội dung lành mạnh, kiểm tra nguồn và dừng lại khi gặp nguy hiểm.",
      stages: [
        {
          stageNum: 1,
          title: "Chọn Nội Dung Phù Hợp",
          situation: "Cuối buổi học, <span class=\"vn-kw\">[Tên HS]</span> muốn nghỉ giải lao bằng Internet. Ba lựa chọn xuất hiện trên màn hình. Em nên chọn gì?",
          isTeamVote: false,
          visualWidget: { type: "content_choices", items: ["Video lành mạnh", "Nội dung bạo lực", "Cửa sổ người lạ"] },
          choices: [
            { text: "Chọn video lành mạnh đã được thầy cô hoặc ba mẹ cho phép.", moodDelta: 20, sourceType: "internet", sourceLabel: "Giải trí lành mạnh", propName: "Thẻ Giải Lao Tích Cực", propIcon: "🎬", reaction: "sparkle", comment: "Đúng! [Tên HS] biết chọn nội dung phù hợp lứa tuổi." },
            { text: "Mở video bạo lực để xem thử.", moodDelta: -15, sourceType: "guess", sourceLabel: "Nội dung không phù hợp", propName: "Cảnh báo đỏ", propIcon: "🚫", reaction: "worried", comment: "Nội dung bạo lực không phù hợp với học sinh lớp 3!" },
            { text: "Trò chuyện với cửa sổ người lạ.", moodDelta: -25, sourceType: "guess", sourceLabel: "Liên hệ người lạ", propName: "Tài khoản lạ", propIcon: "👤", reaction: "crying", comment: "Không chia sẻ thông tin hay trò chuyện với người lạ!" }
          ]
        },
        {
          stageNum: 2,
          title: "Gặp Nội Dung Bắt Nạt Trực Tuyến",
          situation: "Trong một trò chơi, ai đó gửi lời mỉa mai cho <span class=\"vn-kw\">[Tên HS]</span>. Em cần làm gì?",
          isTeamVote: false,
          visualWidget: { type: "cyber_bullying", title: "TIN NHẮN TỪ NGƯỜI LẠ", text: "Lời mỉa mai xuất hiện trong hộp chat." },
          choices: [
            { text: "Không trả lời, lưu lại nếu cần và báo thầy cô hoặc ba mẹ.", moodDelta: 20, sourceType: "action", sourceLabel: "Báo người lớn tin cậy", propName: "Nút Dừng & Báo", propIcon: "🛑", reaction: "sparkle", comment: "Rất an toàn! [Tên HS] biết dừng lại và nhờ người lớn hỗ trợ." },
            { text: "Cãi lại thật to để người kia sợ.", moodDelta: -15, sourceType: "guess", sourceLabel: "Cãi nhau trực tuyến", propName: "Cửa Chat Căng Thẳng", propIcon: "💬", reaction: "worried", comment: "Cãi lại có thể làm tình huống căng thẳng hơn!" },
            { text: "Chia sẻ số điện thoại để hẹn nói chuyện riêng.", moodDelta: -25, sourceType: "guess", sourceLabel: "Chia sẻ thông tin", propName: "Thông tin cá nhân", propIcon: "☎️", reaction: "crying", comment: "Không chia sẻ số điện thoại với người lạ!" }
          ]
        },
        {
          stageNum: 3,
          title: "Bấm Nút Tải Tệp Lạ",
          situation: "Trang web hiện nút <span class=\"vn-kw\">Tải phần thưởng</span>. <span class=\"vn-kw\">[Tên HS]</span> chưa biết tệp đó là gì. Em làm sao?",
          isTeamVote: false,
          visualWidget: { type: "download_warning", title: "TẢI TỆP KHÔNG RÕ NGUỒN", items: ["Tệp.exe", "Trang quảng cáo", "Không có thầy cô xác nhận"] },
          choices: [
            { text: "Không tải và hỏi thầy cô hoặc ba mẹ.", moodDelta: 20, sourceType: "action", sourceLabel: "Tránh tệp lạ", propName: "Nút Tải Đã Khóa", propIcon: "🔒", reaction: "sparkle", comment: "Đúng! [Tên HS] không mở tệp không rõ nguồn." },
            { text: "Tải xuống vì trong nút có chữ phần thưởng.", moodDelta: -15, sourceType: "guess", sourceLabel: "Tin phần thưởng", propName: "Tệp không rõ", propIcon: "🎁", reaction: "worried", comment: "Phần thưởng có thể chỉ là chiêu dụ!" },
            { text: "Mở ngay tệp để xem có quà gì.", moodDelta: -25, sourceType: "guess", sourceLabel: "Mở tệp lạ", propName: "Tệp ẩn độc", propIcon: "⚠️", reaction: "crying", comment: "Tệp lạ có thể gây hỏng máy hoặc tốn dữ liệu!" }
          ]
        },
        {
          stageNum: 4,
          title: "Kiểm Tra Tin AI Trả Lời",
          situation: "Chatbot AI vừa trả lời rằng <span class=\"vn-kw\">rễ cây không cần nước</span>. <span class=\"vn-kw\">[Tên HS]</span> biết rõ điều này sai. Em nên làm gì?",
          isTeamVote: false,
          visualWidget: { type: "ai_check", title: "AI CÓ THỂ MẮC LỖI", items: ["Câu trả lời nhanh", "Cần đối chiếu SGK", "Cần hỏi thầy cô"] },
          choices: [
            { text: "Không tin ngay, đối chiếu SGK và hỏi thầy cô.", moodDelta: 20, sourceType: "action", sourceLabel: "Kiểm chứng AI", propName: "Cặp Sách & SGK", propIcon: "✅", reaction: "sparkle", comment: "Rất đúng! [Tên HS] biết AI có thể trả lời sai." },
            { text: "Tin luôn câu trả lời vì AI rất nhanh.", moodDelta: -15, sourceType: "guess", sourceLabel: "Tin AI tuyệt đối", propName: "Câu Trả Lời AI", propIcon: "🤖", reaction: "worried", comment: "AI nhanh không có nghĩa là luôn đúng!" },
            { text: "Dán câu trả lời đó lên bài mà không đọc lại.", moodDelta: -25, sourceType: "guess", sourceLabel: "Sao chép không kiểm tra", propName: "Bài Nộp Sai", propIcon: "📄", reaction: "crying", comment: "Cần đọc lại và kiểm chứng thông tin trước khi nộp bài!" }
          ]
        },
        {
          stageNum: 5,
          title: "Dừng Máy Đúng Giờ",
          situation: "Đã hết giờ dùng máy, <span class=\"vn-kw\">[Tên HS]</span> còn xem video yêu thích. Em nên làm thế nào?",
          isTeamVote: false,
          visualWidget: { type: "time_stop", title: "HẾT GIỜ GIẢI TRÍ", desc: "Hướng tới thói quen nghỉ mắt và tắt máy đúng cách." },
          choices: [
            { text: "Lưu nơi đang xem, tắt máy đúng cách và nghỉ mắt.", moodDelta: 20, sourceType: "action", sourceLabel: "Ngừng đúng giờ", propName: "Lịch Nghỉ Giải Lao", propIcon: "⏰", reaction: "sparkle", comment: "Tuyệt vời [Tên HS]! Dừng đúng giờ là thói quen bảo vệ sức khỏe." },
            { text: "Đóng màn hình nhưng để máy chạy suốt đêm.", moodDelta: -15, sourceType: "guess", sourceLabel: "Không tắt máy", propName: "Máy Chạy Suốt Đêm", propIcon: "💤", reaction: "worried", comment: "Không nên để máy chạy suốt đêm!" },
            { text: "Rút dây điện ngay lập tức.", moodDelta: -25, sourceType: "guess", sourceLabel: "Tắt không đúng cách", propName: "Dây Nguồn", propIcon: "🔌", reaction: "crying", comment: "Cần tắt máy theo quy trình thay vì rút dây ngay!" }
          ]
        }
      ],
      endings: {
        e1: { title: "Chiến Binh An Toàn Số", desc: "[Tên HS] đã chọn lọc, bảo vệ thông tin, kiểm tra AI và dừng máy đúng giờ!" },
        e2: { title: "Người Dùng Internet Cẩn Thận", desc: "[Tên HS] đã hoàn thành Tập 6. Hãy tiếp tục dùng mạng an toàn, có hướng dẫn và có trách nhiệm!" },
        e3: { title: "Nhắc Nhở Lần Cuối", desc: "[Tên HS] còn vài lựa chọn thiếu an toàn. Hãy nhớ xin phép, tránh tệp lạ, kiểm tra AI và dừng máy đúng giờ!" }
      }
    }
  ],

  summaryCards: [
    {
      badge: "Ý 1 • CHỌN LỌC NGUỒN TIN",
      color: "#2563eb",
      bg: "#eff6ff",
      title: "Kiểm tra nguồn đáng tin cậy",
      desc: "Thông tin trên Internet rất phong phú nhưng <b>không phải nguồn nào cũng đúng và phù hợp</b>. Hãy chọn nguồn chính thống (như trang của nhà trường, tổ chức Đội)."
    },
    {
      badge: "Ý 2 • AN TOÀN KHI DÙNG",
      color: "#16a34a",
      bg: "#f0fdf4",
      title: "Xin phép & báo người lớn",
      desc: "Phải được <b>ba mẹ, thầy cô cho phép</b>; nếu gặp nội dung khó hiểu, bạo lực hoặc đe dọa, hãy <b>dừng lại và báo ngay cho người lớn tin cậy</b>."
    },
    {
      badge: "Ý 3 • HIỂU ĐÚNG VỀ AI",
      color: "#d97706",
      bg: "#fffbeb",
      title: "AI có thể mắc lỗi",
      desc: "Chatbot AI trả lời rất nhanh nhưng <b>có thể dịch sai nghĩa, bịa thông tin hoặc vẽ sai chi tiết</b>; em cần đọc lại, kiểm tra sách học và hỏi thầy cô."
    }
  ],

  // Củng cố 5 phút cuối: đủ 6 câu cho lớp 2–6 tổ (25 Xu/câu — ngang mức 1 chặng truyện)
  consolidationQuiz: [
    {
      id: "c1",
      question: "Tình huống 1: Em muốn tìm hiểu về lịch sử ngôi trường của mình trên Internet. Em nên tin tưởng thông tin từ nguồn nào dưới đây?",
      options: [
        "A. Bài viết trên Cổng thông tin điện tử chính thức của nhà trường",
        "B. Bình luận của một tài khoản lạ không rõ danh tính",
        "C. Một trang quảng cáo bán đồ chơi",
        "D. Tin đồn truyền miệng chưa rõ ai viết"
      ],
      correctIdx: 0,
      points: 25
    },
    {
      id: "c2",
      question: "Tình huống 2: Em hỏi Chatbot AI về ngày thành lập Đội Thiếu niên Tiền phong Hồ Chí Minh và AI trả lời rất nhanh một ngày tháng. Em nên làm gì tiếp theo?",
      options: [
        "A. Tin ngay lập tức vì AI không bao giờ nhầm lẫn",
        "B. Kiểm tra lại trong sách giáo khoa, tài liệu Đội hoặc hỏi thầy cô",
        "C. Gửi ngay cho cả lớp chép theo mà không cần kiểm tra",
        "D. Tắt máy tính và không bao giờ dùng Internet nữa"
      ],
      correctIdx: 1,
      points: 25
    },
    {
      id: "c3",
      question: "Tình huống 3: Đang xem video học tập trên Internet thì một người lạ nhắn tin đe dọa làm em sợ hãi. Cách xử lý nào an toàn nhất?",
      options: [
        "A. Giấu kín một mình, không kể cho ai biết",
        "B. Nhắn tin đe dọa lại người lạ đó",
        "C. Dừng lại và kể ngay cho ba mẹ hoặc thầy cô tin cậy",
        "D. Bấm vào đường link người lạ gửi để xem đó là ai"
      ],
      correctIdx: 2,
      points: 25
    },
    {
      id: "c4",
      question: "Tình huống 4: Trước khi đi mua một chiếc cặp sách mới, chị gái bạn Khoa thường lên Internet để tìm hiểu thông tin. Việc làm đó giúp ích gì cho chị?",
      options: [
        "A. Biết trước mẫu mã, công dụng, giá cả để chọn được chiếc cặp phù hợp",
        "B. Nhờ máy tính tự đi ra cửa hàng mua cặp giúp chị",
        "C. Làm đầy bộ nhớ của máy tính nhanh hơn",
        "D. Thay thế hoàn toàn việc kiểm tra cặp ở cửa hàng"
      ],
      correctIdx: 0,
      points: 25
    },
    {
      id: "c5",
      question: "Tình huống 5: Bạn Hùng muốn mở một chương trình hoạt hình hoặc kĩ năng sống trên Internet khi ở nhà. Hùng cần làm gì để sử dụng Internet an toàn?",
      options: [
        "A. Tự ý bấm vào mọi bảng quảng cáo hiện trên màn hình",
        "B. Xin phép và nhờ ba mẹ mở những trang phù hợp với lứa tuổi",
        "C. Xem thật khuya khi ba mẹ đã đi ngủ",
        "D. Tải thật nhiều tệp quảng cáo miễn phí về máy"
      ],
      correctIdx: 1,
      points: 25
    },
    {
      id: "c6",
      question: "Tình huống 6: Khi tìm tài liệu học tập trên Internet, bạn Hà gặp một bài viết quá dài và nhiều từ khoa học khó hiểu. Hà nên làm gì?",
      options: [
        "A. Nhờ ba mẹ hoặc thầy cô giúp tìm bài viết phù hợp với học sinh lớp 3",
        "B. Chép nguyên văn bài viết khó hiểu đó vào vở bài tập",
        "C. Tự đoán bừa ý nghĩa các từ khó rồi nộp bài",
        "D. Bấm vào các bảng quảng cáo xung quanh để tìm lời giải"
      ],
      correctIdx: 0,
      points: 25
    }
  ]
};
