/**
 * =========================================================================
 * DỮ LIỆU BÀI GIẢNG: CÔNG NGHỆ 3 – TIẾT 17
 * ÔN TẬP KIỂM TRA CUỐI HỌC KÌ I (ĐỀ CƯƠNG ĐỀ 1 + ĐỀ 2)
 * =========================================================================
 * Ảnh Câu 6b (Đề 1): `assets/images/minh-hoa/cn3-hk1-tv-6b.png`
 * Kiểu chơi đồng bộ Tiết 15–16: Hô "Chốt!" -> Giơ 1–4 ngón tay (A–D)
 * -> Chấm đồng loạt các tổ (+100 / -100 Xu).
 * =========================================================================
 */

window.LESSON_QUESTS_META = {
  subjectId: "cong-nghe",
  key: "CN_K3_T17",
  grade: 3,
  lesson: "17",
  title: "Ôn tập kiểm tra cuối Học kì I (Đề cương)"
};

window.OPTION_NUM_COLORS = [
  { num: 1, letter: "A", color: "#2563eb", bg: "#eff6ff" },
  { num: 2, letter: "B", color: "#ea580c", bg: "#fff7ed" },
  { num: 3, letter: "C", color: "#0f766e", bg: "#f0fdfa" },
  { num: 4, letter: "D", color: "#7c3aed", bg: "#f5f3ff" }
];

// ================= ĐỀ 1: 12 CÂU TRẮC NGHIỆM (1a – 6b) =================
window.EXAM1_MCQS = [
  {
    id: "d1-1a",
    code: "1a",
    question: "Câu 1a: Đâu là đối tượng tự nhiên trong các đáp án dưới đây?",
    options: ["Mặt trăng.", "Chiếc nón.", "Xe máy.", "Xe đạp."],
    correctNum: 1,
    explain: "Mặt trăng có sẵn trong tự nhiên (không do con người làm ra); chiếc nón, xe máy, xe đạp đều là sản phẩm công nghệ."
  },
  {
    id: "d1-1b",
    code: "1b",
    question: "Câu 1b: Tác dụng của tủ lạnh là gì?",
    options: [
      "Làm mát căn phòng.",
      "Cất giữ và bảo quản thức ăn.",
      "Làm nóng thức ăn.",
      "Chiếu sáng căn phòng."
    ],
    correctNum: 2,
    explain: "Tủ lạnh là sản phẩm công nghệ dùng để cất giữ và bảo quản thực phẩm, thức ăn được tươi lâu hơn."
  },
  {
    id: "d1-2a",
    code: "2a",
    question: "Câu 2a: Người đọc bài phát thanh được gọi là gì?",
    options: ["Phát thanh viên.", "Bác sĩ.", "Công nhân.", "Hiệu trưởng."],
    correctNum: 1,
    explain: "Người đọc bản tin, bài phát thanh trên đài được gọi là phát thanh viên."
  },
  {
    id: "d1-2b",
    code: "2b",
    question: "Câu 2b: Phát thanh viên làm việc ở đâu?",
    options: ["Trường học.", "Bệnh viện.", "Đài phát thanh.", "Công xưởng."],
    correctNum: 3,
    explain: "Phát thanh viên làm việc tại Đài phát thanh để thực hiện và phát sóng các chương trình truyền thanh."
  },
  {
    id: "d1-3a",
    code: "3a",
    question: "Câu 3a: Những sản phẩm công nghệ nào có công dụng làm mát?",
    options: [
      "Đèn học, Ti vi.",
      "Quạt điện, máy điều hòa.",
      "Tủ lạnh, quạt điện.",
      "Tủ lạnh, lò vi sóng."
    ],
    correctNum: 2,
    explain: "Quạt điện và máy điều hòa đều có công dụng làm mát không khí, phục vụ sinh hoạt gia đình."
  },
  {
    id: "d1-3b",
    code: "3b",
    question: "Câu 3b: Các sản phẩm công nghệ nào dưới đây hỗ trợ việc học tập?",
    options: [
      "Bảng, phấn, máy tính, máy chiếu.",
      "Bảng, ti vi, tủ lạnh, bút chì.",
      "Bút chì, phấn, tẩy, lò vi sóng.",
      "Bàn ghế, sách vở, bát đĩa, bút chì."
    ],
    correctNum: 1,
    explain: "Bảng, phấn, máy tính và máy chiếu đều là đồ dùng, thiết bị công nghệ phục vụ trực tiếp cho việc dạy và học."
  },
  {
    id: "d1-4a",
    code: "4a",
    question: "Câu 4a: Khi sử dụng đèn học, cần:",
    options: [
      "Ngồi thật xa đèn học.",
      "Tắt đèn khi không sử dụng.",
      "Điều chỉnh âm thanh đủ nghe.",
      "Đặt đèn trên bề mặt bàn bị ướt."
    ],
    correctNum: 2,
    explain: "Tắt đèn học khi không sử dụng giúp đảm bảo an toàn điện, tăng tuổi thọ bóng đèn và tiết kiệm điện năng."
  },
  {
    id: "d1-4b",
    code: "4b",
    question: "Câu 4b: Việc nào không nên làm khi sử dụng đèn học?",
    options: [
      "Đặt đèn trên bề mặt bằng phẳng.",
      "Tắt đèn khi không sử dụng.",
      "Điều chỉnh độ sáng phù hợp.",
      "Tắt đèn bằng cách giật dây nguồn."
    ],
    correctNum: 4,
    explain: "Không được tắt đèn bằng cách giật dây nguồn vì dễ làm đứt ngầm, hở dây gây điện giật hoặc hỏng phích cắm!"
  },
  {
    id: "d1-5a",
    code: "5a",
    question: "Câu 5a: Theo em, đặt quạt ở vị trí nào là phù hợp?",
    options: [
      "Bằng phẳng, chắc chắn.",
      "Gồ ghề, lỏng lẻo.",
      "Chật hẹp, bụi bẩn.",
      "Để trên cao để không bị ngã."
    ],
    correctNum: 1,
    explain: "Đặt quạt điện ở nơi bằng phẳng, chắc chắn giúp quạt chạy êm, ổn định và không bị đổ ngã gây nguy hiểm."
  },
  {
    id: "d1-5b",
    code: "5b",
    question: "Câu 5b: Em hãy cho biết việc làm nào là không nên làm khi sử dụng quạt điện?",
    options: [
      "Đặt quạt trên bề mặt bằng phẳng.",
      "Điều chỉnh hướng gió.",
      "Tắt quạt bằng cách giật dây nguồn.",
      "Tắt quạt khi không sử dụng."
    ],
    correctNum: 3,
    explain: "Phải tắt quạt bằng nút/công tắc rồi mới cầm vào thân phích cắm để rút nhẹ, tuyệt đối không giật dây nguồn!"
  },
  {
    id: "d1-6a",
    code: "6a",
    question: "Câu 6a: Ti vi thu tín hiệu của đài truyền hình thông qua bộ phận nào?",
    options: [
      "Loa của ti vi.",
      "Màn hình ti vi.",
      "Ăng ten của ti vi.",
      "Máy quay."
    ],
    correctNum: 3,
    explain: "Ăng ten là bộ phận giúp ti vi thu nhận tín hiệu truyền hình phát ra từ đài truyền hình."
  },
  {
    id: "d1-6b",
    code: "6b",
    image: "../../../assets/images/minh-hoa/cn3-hk1-tv-6b.png",
    imageCaption: "Quan sát 4 hình (a, b, c, d) — Chọn hình xem Ti vi đúng cách!",
    question: "Câu 6b: Hình ảnh nào dưới đây xem Ti vi đúng cách?",
    options: [
      "Hình A (đứng quá sát ngay trước màn hình ti vi).",
      "Hình B (xem ti vi quá khuya lúc 00:25, ngáp ngủ).",
      "Hình C (ngồi lệch ngay sát chân kệ ti vi).",
      "Hình D (ngồi thẳng lưng, giữ khoảng cách hợp lí nhìn trực diện)."
    ],
    correctNum: 4,
    explain: "Hình D đúng cách: hai bạn ngồi thẳng lưng, giữ khoảng cách hợp lí và nhìn trực diện vào màn hình ti vi để bảo vệ mắt."
  }
];

// ================= ĐỀ 2: 13 CÂU TRẮC NGHIỆM (1a – 7) =================
window.EXAM2_MCQS = [
  {
    id: "d2-1a",
    code: "1a",
    question: "Câu 1a: Đối tượng nào dưới đây thuộc thế giới tự nhiên?",
    options: ["Chiếc tivi.", "Cây phượng vĩ.", "Ngôi nhà tầng.", "Quyển sách giáo khoa."],
    correctNum: 2,
    explain: "Cây phượng vĩ là đối tượng thuộc thế giới tự nhiên; tivi, ngôi nhà tầng và sách giáo khoa đều do con người tạo ra."
  },
  {
    id: "d2-1b",
    code: "1b",
    question: "Câu 1b: Đối tượng nào dưới đây là sản phẩm công nghệ do con người tạo ra?",
    options: ["Dòng sông.", "Đám mây.", "Chiếc điện thoại di động.", "Hòn đá."],
    correctNum: 3,
    explain: "Chiếc điện thoại di động là sản phẩm công nghệ do con người chế tạo; dòng sông, đám mây và hòn đá là đối tượng tự nhiên."
  },
  {
    id: "d2-2a",
    code: "2a",
    question: "Câu 2a: Tác dụng chính của máy thu thanh (ra-đi-ô) là gì?",
    options: [
      "Phát ra hình ảnh và âm thanh để xem phim.",
      "Thu tín hiệu truyền thanh và phát ra âm thanh để nghe tin tức, âm nhạc.",
      "Làm mát không khí trong phòng vào mùa hè.",
      "Chiếu sáng góc học tập vào buổi tối."
    ],
    correctNum: 2,
    explain: "Máy thu thanh (ra-đi-ô) thu tín hiệu truyền thanh từ đài phát thanh và phát ra âm thanh qua loa (không có hình ảnh)."
  },
  {
    id: "d2-2b",
    code: "2b",
    question: "Câu 2b: Bộ phận nào của máy thu thanh dùng để thu sóng vô tuyến điện từ đài phát thanh?",
    options: ["Ăng-ten.", "Loa.", "Nút điều chỉnh âm lượng.", "Màn hình hiển thị."],
    correctNum: 1,
    explain: "Ăng-ten có tác dụng thu sóng vô tuyến (tín hiệu truyền thanh) từ đài phát thanh."
  },
  {
    id: "d2-3a",
    code: "3a",
    question: "Câu 3a: Vì sao chiếc bàn học được gọi là sản phẩm công nghệ?",
    options: [
      "Vì nó tự mọc lên trong rừng.",
      "Vì nó do con người làm ra từ gỗ hoặc nhựa để phục vụ việc học tập.",
      "Vì nó có thể tự di chuyển được.",
      "Vì nó có sẵn trong tự nhiên từ rất lâu đời."
    ],
    correctNum: 2,
    explain: "Sản phẩm công nghệ là những sản phẩm do con người tạo ra nhằm phục vụ cho đời sống, học tập và lao động."
  },
  {
    id: "d2-3b",
    code: "3b",
    question: "Câu 3b: Sản phẩm công nghệ nào dưới đây giúp con người bảo quản thực phẩm tươi lâu hơn?",
    options: ["Nồi cơm điện.", "Máy giặt.", "Tủ lạnh.", "Lò vi sóng."],
    correctNum: 3,
    explain: "Tủ lạnh giữ nhiệt độ thấp giúp cất giữ, bảo quản thức ăn và thực phẩm tươi lâu hơn."
  },
  {
    id: "d2-4a",
    code: "4a",
    question: "Câu 4a: Bộ phận nào của đèn học có tác dụng bảo vệ bóng đèn và tập trung ánh sáng xuống bàn học?",
    options: ["Đế đèn.", "Thân đèn.", "Chụp đèn.", "Dây nguồn."],
    correctNum: 3,
    explain: "Chụp đèn (chao đèn) vừa bảo vệ bóng đèn, tránh chói mắt vừa tập trung ánh sáng xuống trang sách trên bàn học."
  },
  {
    id: "d2-4b",
    code: "4b",
    question: "Câu 4b: Khi bật hoặc tắt đèn học, em cần thao tác vào bộ phận nào?",
    options: ["Bóng đèn.", "Công tắc đèn.", "Chụp đèn.", "Đế đèn."],
    correctNum: 2,
    explain: "Công tắc đèn là bộ phận dùng để bật hoặc tắt đèn học an toàn, tiện lợi."
  },
  {
    id: "d2-5a",
    code: "5a",
    question: "Câu 5a: Khi đang sử dụng quạt điện, nếu muốn quạt quay sang hai bên để làm mát rộng hơn, em cần điều chỉnh bộ phận nào?",
    options: [
      "Nút điều chỉnh tốc độ quay.",
      "Tuốc năng (nút chuyển hướng).",
      "Đế quạt.",
      "Lồng quạt."
    ],
    correctNum: 2,
    explain: "Tuốc năng (nút chuyển hướng gió) giúp quạt xoay đều sang hai bên để làm mát không gian rộng hơn."
  },
  {
    id: "d2-5b",
    code: "5b",
    question: "Câu 5b: Hành động nào dưới đây gây mất an toàn khi sử dụng quạt điện?",
    options: [
      "Đặt quạt ở nơi bằng phẳng, chắc chắn.",
      "Rút phích cắm điện khi không sử dụng quạt nữa.",
      "Cho ngón tay hoặc que vào lồng quạt khi cánh quạt đang quay.",
      "Nhờ người lớn vệ sinh cánh quạt và lồng quạt định kì."
    ],
    correctNum: 3,
    explain: "Cho ngón tay hay que vào lồng quạt đang quay có thể bị cánh quạt đập gây thương tích nặng và làm hỏng quạt!"
  },
  {
    id: "d2-6a",
    code: "6a",
    question: "Câu 6a: Máy thu hình (tivi) giúp con người tiếp nhận thông tin qua những giác quan nào?",
    options: [
      "Thị giác (mắt) và thính giác (tai).",
      "Khứu giác (mũi) và vị giác (lưỡi).",
      "Xúc giác (da) và khứu giác (mũi).",
      "Chỉ qua thính giác (tai)."
    ],
    correctNum: 1,
    explain: "Ti vi phát ra cả hình ảnh và âm thanh, giúp con người tiếp nhận thông tin bằng mắt (thị giác) và tai (thính giác)."
  },
  {
    id: "d2-6b",
    code: "6b",
    question: "Câu 6b: Để bật/tắt tivi hoặc chuyển kênh từ xa một cách thuận tiện, người ta thường dùng thiết bị nào?",
    options: ["Dây nguồn.", "Điều khiển từ xa.", "Ăng-ten.", "Ổ cắm điện."],
    correctNum: 2,
    explain: "Điều khiển từ xa (remote) giúp bật/tắt, chọn kênh và chỉnh âm lượng ti vi tiện lợi mà không cần lại sát màn hình."
  },
  {
    id: "d2-7",
    code: "7",
    question: "Câu 7: Buổi tối, bạn Nam ngồi học bài ở bàn học gần cửa sổ. Để bảo vệ mắt và sử dụng đèn học đúng cách, bạn Nam nên đặt đèn học ở vị trí nào?",
    options: [
      "Đặt đèn ngay trước mặt, chiếu thẳng ánh sáng vào mắt.",
      "Đặt đèn ở phía tay phải (nếu Nam thuận tay phải) để bóng tay che mất chữ.",
      "Đặt đèn ở phía bên trái (nếu Nam thuận tay phải) và điều chỉnh độ cao, góc chiếu phù hợp vào trang sách.",
      "Tắt hết các đèn khác trong phòng, chỉ bật mỗi đèn học thật sáng."
    ],
    correctNum: 3,
    explain: "Thuận tay phải nên đặt đèn bên trái để ánh sáng không bị tay cầm bút che bóng, đồng thời chỉnh góc chiếu vào trang sách và bật thêm đèn phòng."
  }
];

// ================= ĐỀ 1 – CÂU 7: ĐÚNG (Đ) / SAI (S) =================
window.TRUE_FALSE_ITEMS = [
  {
    id: "tf-1",
    text: "Để đèn sáng khi không sử dụng.",
    isTrue: false,
    explain: "Sai (S): Không sử dụng đèn phải tắt để tiết kiệm điện và đảm bảo an toàn."
  },
  {
    id: "tf-2",
    text: "Đặt đèn ở vị trí phù hợp.",
    isTrue: true,
    explain: "Đúng (Đ): Đặt đèn nơi bằng phẳng, phía tay không thuận để không bị bóng che chữ."
  },
  {
    id: "tf-3",
    text: "Để ánh sáng đèn chiếu vào mặt.",
    isTrue: false,
    explain: "Sai (S): Ánh sáng chiếu thẳng vào mặt gây chói lóa, rất hại mắt; cần chiếu xuống trang sách."
  },
  {
    id: "tf-4",
    text: "Tắt đèn khi sử dụng xong.",
    isTrue: true,
    explain: "Đúng (Đ): Tắt công tắc khi học xong giúp tiết kiệm điện năng và bảo vệ bóng đèn."
  }
];

// ================= PHẦN TỰ LUẬN (ĐỀ 1: CÂU 8–10 · ĐỀ 2: CÂU 8–10) =================
window.ESSAY_QUESTIONS = [
  {
    id: "essay-d1-8",
    tag: "Đề 1 · Câu 8",
    icon: "🌀",
    question: "Quạt điện có tác dụng gì?",
    answerLines: [
      "Quạt điện có tác dụng tạo ra gió để làm mát cho con người và không gian xung quanh."
    ]
  },
  {
    id: "essay-d1-9",
    tag: "Đề 1 · Câu 9",
    icon: "📺",
    question: "Em hãy nêu các bước sử dụng máy thu hình (ti vi)?",
    answerLines: [
      "Bước 1: Bật ti vi (nhấn nút nguồn trên ti vi hoặc trên điều khiển từ xa).",
      "Bước 2: Chọn kênh truyền hình phù hợp.",
      "Bước 3: Điều chỉnh âm thanh vừa đủ nghe.",
      "Bước 4: Tắt ti vi khi không xem nữa."
    ]
  },
  {
    id: "essay-d1-10",
    tag: "Đề 1 · Câu 10",
    icon: "📻",
    question: "Em hãy kể tên một số chương trình phát thanh dành cho thiếu nhi?",
    answerLines: [
      "Kể chuyện và hát ru cho bé.",
      "Vườn cổ tích · Hát cùng họa mi.",
      "Chương trình Thiếu nhi (Đài Tiếng nói Việt Nam – VOV) · Sóc Nhí kể chuyện…"
    ]
  },
  {
    id: "essay-d2-8",
    tag: "Đề 2 · Câu 8",
    icon: "🌀",
    question: "Em hãy kể tên 4 bộ phận chính của một chiếc quạt điện thông thường.",
    answerLines: [
      "Kể đúng 4 trong các bộ phận chính sau: Cánh quạt, Lồng quạt, Thân quạt, Đế quạt, Hộp động cơ, Bộ phận điều khiển (nút bật/tắt, tốc độ, tuốc năng), Dây nguồn."
    ]
  },
  {
    id: "essay-d2-9",
    tag: "Đề 2 · Câu 9",
    icon: "👀",
    question: "Để sử dụng máy thu hình (tivi) đúng cách và bảo vệ mắt, em cần lưu ý những điểm gì về khoảng cách ngồi xem và thời gian xem?",
    answerLines: [
      "Về khoảng cách: Không ngồi quá gần màn hình ti vi; ngồi thẳng lưng, giữ khoảng cách hợp lí và nhìn trực diện.",
      "Về thời gian: Không xem ti vi quá lâu liên tục, không thức khuya xem ti vi, cần cho mắt nghỉ ngơi."
    ]
  },
  {
    id: "essay-d2-10",
    tag: "Đề 2 · Câu 10",
    icon: "🔊",
    question: "Chủ nhật, bố của Minh đang nghe bản tin thời sự buổi sáng trên máy thu thanh (ra-đi-ô), nhưng tiếng phát ra quá nhỏ nên không nghe rõ. Nếu là Minh, em sẽ hướng dẫn hoặc giúp bố điều chỉnh bộ phận nào trên máy thu thanh? Ngoài ra, em cần lưu ý điều gì khi điều chỉnh để không làm ảnh hưởng đến người xung quanh?",
    answerLines: [
      "Bộ phận cần điều chỉnh: Nút điều chỉnh âm lượng (tăng âm lượng lên để bố nghe rõ).",
      "Lưu ý: Chỉ chỉnh âm lượng vừa đủ nghe, không mở quá to để bảo vệ thính giác và không làm ồn ảnh hưởng đến người xung quanh."
    ]
  }
];

// ================= SLIDE 5: CHỐT KIẾN THỨC TRỌNG TÂM HK1 (4 THẺ TỰ NHỚ) =================
window.RECAP_CARDS = [
  {
    badge: "Bài 1",
    title: "🌿 Tự nhiên & Công nghệ",
    answer: "Tự nhiên có sẵn (mặt trăng, cây cối, dòng sông, hòn đá). Sản phẩm công nghệ do con người làm ra (bàn học, tủ lạnh, đèn học, quạt, ti vi, điện thoại…)."
  },
  {
    badge: "Bài 2",
    title: "💡 Sử dụng đèn học",
    answer: "Chụp đèn bảo vệ bóng & tập trung ánh sáng; công tắc bật/tắt. Đặt đèn bên trái (nếu thuận tay phải), không chiếu thẳng vào mắt, tắt khi không dùng, không giật dây nguồn."
  },
  {
    badge: "Bài 3",
    title: "🌀 Sử dụng quạt điện",
    answer: "Tác dụng tạo gió làm mát; tuốc năng giúp quay hai bên. Đặt nơi bằng phẳng chắc chắn, không cho tay/que vào lồng quạt đang quay, không tắt bằng cách giật dây nguồn."
  },
  {
    badge: "Bài 4–5",
    title: "📻 Radio & 📺 Ti vi",
    answer: "Ăng-ten thu tín hiệu; điều khiển từ xa bật/tắt & chuyển kênh ti vi. Xem ti vi giữ khoảng cách hợp lí, không xem quá lâu; nghe đài chỉnh âm lượng vừa đủ."
  }
];

// Tương thích ngân hàng câu hỏi chung của hệ thống
window.QUESTS_DATA = [...window.EXAM1_MCQS, ...window.EXAM2_MCQS].map(q => ({
  id: q.id,
  icon: "📝",
  question: q.question,
  options: q.options,
  correctIndex: q.correctNum - 1,
  explain: q.explain
}));
