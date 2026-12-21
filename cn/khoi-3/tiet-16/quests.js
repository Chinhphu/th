/**
 * =========================================================================
 * DỮ LIỆU BÀI GIẢNG: CÔNG NGHỆ 3 – BÀI 6 (TIẾT 16 / TIẾT 2)
 * AN TOÀN VỚI MÔI TRƯỜNG CÔNG NGHỆ TRONG GIA ĐÌNH (BẢN GỌN 5–10 PHÚT)
 * =========================================================================
 * Kiểu chơi đồng bộ Tiết 15: Chiếu từng tranh lớn -> 4 đáp án (1–4)
 * -> Hô "Chốt!" các tổ giơ 1–4 ngón tay -> Chấm đồng loạt (+100 / -100 Xu).
 * Ảnh Hình 2 (a–g): `assets/images/minh-hoa/cn3-b6-h2-a.png` ... `cn3-b6-h2-g.png`
 * Ảnh Hình 3 (a–d): `assets/images/minh-hoa/cn3-b6-h3-a.png` ... `cn3-b6-h3-d.png`
 * =========================================================================
 */

window.LESSON_QUESTS_META = {
  subjectId: "cong-nghe",
  key: "CN_K3_T16",
  grade: 3,
  lesson: "16",
  title: "Bài 6: An toàn với môi trường công nghệ trong gia đình (Tiết 2)"
};

// MÀU 4 SỐ NGÓN TAY (1–4) ĐỒNG BỘ TIẾT 15
window.OPTION_NUM_COLORS = [
  { num: 1, color: "#2563eb", bg: "#eff6ff" },
  { num: 2, color: "#ea580c", bg: "#fff7ed" },
  { num: 3, color: "#0f766e", bg: "#f0fdfa" },
  { num: 4, color: "#7c3aed", bg: "#f5f3ff" }
];

// MỤC 2 SGK: HÌNH 2 (6 TRANH a–g) — MỖI HÌNH 1 CÂU TRẮC NGHIỆM (1–4)
window.SAFETY_TIPS_DATA = [
  {
    id: "tip-2a",
    code: "a",
    label: "Hình 2a",
    isGood: false,
    icon: "🔌",
    device: "Ổ cắm điện",
    image: "../../../assets/images/minh-hoa/cn3-b6-h2-a.png",
    question: "Quan sát Hình 2a: Vì sao có dấu ❌ và em cần lưu ý điều gì?",
    options: [
      "Không nên cắm nhiều đồ dùng điện cùng một lúc vào ổ cắm.",
      "Cắm càng nhiều đồ điện vào một ổ càng tiết kiệm điện.",
      "Đặt ấm nước đang sôi thật sát ổ điện cho tiện sử dụng.",
      "Rút phích cắm bằng cách giật mạnh vào đoạn dây điện."
    ],
    correctNum: 1,
    scene: "Cắm cùng lúc lò vi sóng, máy nướng bánh, ấm siêu tốc, máy xay vào chung 1 ổ điện.",
    explain: "Cắm quá nhiều thiết bị công suất lớn vào chung 1 ổ dễ gây quá tải, tóe tia lửa và chập cháy điện!"
  },
  {
    id: "tip-2b",
    code: "b",
    label: "Hình 2b",
    isGood: false,
    icon: "📱",
    device: "Điện thoại di động",
    image: "../../../assets/images/minh-hoa/cn3-b6-h2-b.png",
    question: "Quan sát Hình 2b: Em cần lưu ý gì khi sử dụng điện thoại di động?",
    options: [
      "Trùm chăn xem điện thoại ban đêm để khỏi sáng phòng.",
      "Không dùng điện thoại di động trong điều kiện thiếu ánh sáng quá lâu.",
      "Dùng điện thoại liên tục đến tận khuya rồi mới đi ngủ.",
      "Bật độ sáng màn hình cao nhất khi ở trong phòng tối."
    ],
    correctNum: 2,
    scene: "Trùm chăn xem điện thoại trong phòng tối đến tận 11 giờ khuya.",
    explain: "Xem điện thoại trong bóng tối và quá khuya dễ làm mỏi mắt, giảm thị lực và ảnh hưởng giấc ngủ."
  },
  {
    id: "tip-2c",
    code: "c",
    label: "Hình 2c",
    isGood: false,
    icon: "🧊",
    device: "Tủ lạnh",
    image: "../../../assets/images/minh-hoa/cn3-b6-h2-c.png",
    question: "Quan sát Hình 2c: Sau khi lấy đồ ăn từ tủ lạnh ra, em cần làm gì?",
    options: [
      "Mở cửa tủ lạnh thật lâu để làm mát cả căn phòng.",
      "Để hé cửa tủ lạnh để lát nữa lấy đồ ăn cho nhanh.",
      "Đóng tủ lạnh ngay sau khi lấy đồ.",
      "Rút phích cắm điện tủ lạnh sau mỗi lần mở cửa."
    ],
    correctNum: 3,
    scene: "Lấy đồ ăn đi ra nhưng quên đóng cửa tủ lạnh, để tủ mở toang.",
    explain: "Đóng cửa tủ lạnh ngay giúp giữ nhiệt độ lạnh ổn định, bảo quản thức ăn tươi lâu và tiết kiệm điện."
  },
  {
    id: "tip-2d",
    code: "d",
    label: "Hình 2d",
    isGood: true,
    icon: "❄️",
    device: "Điều hòa (28 °C)",
    image: "../../../assets/images/minh-hoa/cn3-b6-h2-d.png",
    question: "Quan sát Hình 2d (không có dấu ❌): Nên chỉnh nhiệt độ điều hòa thế nào?",
    options: [
      "Chỉnh thật thấp từ 16 °C đến 18 °C cho phòng thật lạnh.",
      "Bật điều hòa cả ngày dù không có ai ở trong phòng.",
      "Mở rộng hết cửa sổ trong khi đang bật máy điều hòa.",
      "Nên chỉnh mức nhiệt độ điều hòa từ 26 °C đến 28 °C."
    ],
    correctNum: 4,
    scene: "Chỉnh điều khiển điều hòa ở mức 28 °C (việc làm đúng, không có dấu ❌).",
    explain: "Chỉnh điều hòa trong khoảng 26 °C – 28 °C vừa mát dễ chịu, bảo vệ sức khỏe vừa tiết kiệm điện năng."
  },
  {
    id: "tip-2e",
    code: "e",
    label: "Hình 2e",
    isGood: false,
    icon: "📺",
    device: "Ti vi",
    image: "../../../assets/images/minh-hoa/cn3-b6-h2-e.png",
    question: "Quan sát Hình 2e: Khi xem ti vi ở nhà, em cần lưu ý điều gì?",
    options: [
      "Ngồi sát ngay dưới màn hình để nhìn hình cho rõ.",
      "Không nên ngồi gần và xem ti vi quá lâu.",
      "Tắt hết đèn trong phòng rồi ngồi thật sát màn hình.",
      "Xem ti vi liên tục nhiều giờ liền không cần nghỉ mắt."
    ],
    correctNum: 2,
    scene: "Ngồi sát ngay dưới màn hình để xem ti vi.",
    explain: "Ngồi quá gần hoặc xem ti vi liên tục quá lâu dễ gây khô mắt, mỏi mắt và cận thị."
  },
  {
    id: "tip-2g",
    code: "g",
    label: "Hình 2g",
    isGood: false,
    icon: "📻",
    device: "Đài (Máy thu thanh)",
    image: "../../../assets/images/minh-hoa/cn3-b6-h2-g.png",
    question: "Quan sát Hình 2g: Khi nghe đài, em cần điều chỉnh âm thanh thế nào?",
    options: [
      "Mở âm lượng to hết cỡ cho cả nhà cùng nghe rõ.",
      "Tắt nhỏ hẳn âm thanh rồi áp sát tai vào loa đài.",
      "Điều chỉnh âm thanh vừa đủ khi nghe đài.",
      "Vặn âm lượng thật to rồi lấy tay bịt tai lại."
    ],
    correctNum: 3,
    scene: "Mở đài âm lượng quá lớn khiến bạn đứng cạnh phải bịt tai.",
    explain: "Nghe âm lượng vừa đủ giúp bảo vệ thính giác và không gây ồn ào ảnh hưởng tới mọi người xung quanh."
  }
];

// MỤC 3 SGK: HÌNH 3 (4 TRANH a–d) — MỖI HÌNH 1 CÂU TRẮC NGHIỆM (1–4)
window.FIGURE3_ITEMS = [
  {
    id: "h3-a",
    code: "a",
    label: "Hình 3a",
    icon: "🔥",
    title: "Phát hiện cháy ở bếp",
    image: "../../../assets/images/minh-hoa/cn3-b6-h3-a.png",
    question: "Quan sát Hình 3a: Thấy bếp bùng cháy to, cách xử lí đúng là gì?",
    options: [
      "Chạy ra ngoài, hô to “Cháy! Cháy!” báo động và nhờ người lớn gọi 114.",
      "Đứng lại tự lấy cốc nước nhỏ tạt vào đám cháy đang bùng lớn.",
      "Chạy vào góc phòng trốn thật kín để lửa không chạm tới.",
      "Ở lại thu gom hết đồ chơi rồi mới gọi mọi người."
    ],
    correctNum: 1,
    explain: "Khi thấy cháy, cần rời khỏi khu vực nguy hiểm ngay, hô to “Cháy! Cháy!” báo động cho mọi người và nhờ người lớn gọi số 114 (Cứu hỏa)."
  },
  {
    id: "h3-b",
    code: "b",
    label: "Hình 3b",
    icon: "💨",
    title: "Thoát khỏi phòng có khói",
    image: "../../../assets/images/minh-hoa/cn3-b6-h3-b.png",
    question: "Quan sát Hình 3b: Khi trong phòng có nhiều khói đen, em xử lí thế nào?",
    options: [
      "Đứng thẳng người chạy thật nhanh xuyên qua đám khói dày.",
      "Đóng kín cửa phòng và ngồi yên chờ khói tự bay hết.",
      "Lấy khăn che miệng, mũi và cúi khom người di chuyển ra khỏi phòng.",
      "Hít thật sâu rồi nín thở đi thẳng giữa đám khói đen."
    ],
    correctNum: 3,
    explain: "Khói nóng bay lên cao nên sát mặt sàn ít khói hơn; lấy khăn (tốt nhất là khăn ướt) che miệng, mũi và cúi khom/bò sát sàn thoát ra cửa!"
  },
  {
    id: "h3-c",
    code: "c",
    label: "Hình 3c",
    icon: "⚡",
    title: "Phát hiện dây điện bị hở",
    image: "../../../assets/images/minh-hoa/cn3-b6-h3-c.png",
    question: "Quan sát Hình 3c: Thấy dây điện bị hở, tóe tia lửa, em cần làm gì?",
    options: [
      "Dùng tay không cầm đoạn dây điện hở kéo ra khỏi ổ cắm.",
      "Không chạm vào, tránh xa và chạy đi báo ngay cho người lớn.",
      "Lấy nước lạnh dội vào ổ cắm cho tắt tia lửa điện.",
      "Lấy băng dính tự quấn lại dây điện trong lúc vẫn cắm."
    ],
    correctNum: 2,
    explain: "Tuyệt đối không chạm tay vào dây điện hở! Hãy tránh xa và chạy đi báo ngay cho bố mẹ/người lớn ngắt các nguồn điện an toàn."
  },
  {
    id: "h3-d",
    code: "d",
    label: "Hình 3d",
    icon: "📞",
    title: "Gọi số điện thoại khẩn cấp",
    image: "../../../assets/images/minh-hoa/cn3-b6-h3-d.png",
    question: "Quan sát Hình 3d: Khi có sự cố khẩn cấp, em gọi số nào cho đúng?",
    options: [
      "Gọi 115 khi có cháy nổ và gọi 114 khi có người bị thương.",
      "Gọi thử cả 114 và 115 lúc rảnh rỗi để kiểm tra điện thoại.",
      "Tự xử lí một mình, không cần gọi ai hay báo người lớn.",
      "Gọi 114 khi có cháy nổ (Cứu hỏa) và gọi 115 khi cần cấp cứu y tế."
    ],
    correctNum: 4,
    explain: "Ghi nhớ: 114 là số Cứu hỏa (cháy nổ), 115 là số Cấp cứu y tế (điện giật, bỏng nặng, chảy máu nhiều). Luôn báo người lớn ngay khi có sự cố!"
  }
];

// Tương thích chuẩn ngân hàng câu hỏi chung
window.QUESTS_DATA = window.FIGURE3_ITEMS.map(item => ({
  id: item.id,
  icon: item.icon,
  question: item.question,
  options: item.options,
  correctIndex: item.correctNum - 1,
  explain: item.explain
}));

// BẢNG TỔNG HỢP 4 TÌNH HUỐNG – 7 THẺ CÁCH XỬ LÍ (SGK MỤC 3 — XEM CHỐT THÊM)
window.INCIDENT_SUMMARY_TABLE = [
  {
    icon: "🔥",
    situation: "Bỏng",
    steps: "Thẻ 2: Rửa vết bỏng bằng nước nguội sạch · Thẻ 4: Lấy bông, băng gạc để băng vết bỏng · (Nặng: báo người lớn / gọi 115)"
  },
  {
    icon: "💨",
    situation: "Cháy khói",
    steps: "Hô to “Cháy! Cháy!” · Thẻ 6: Lấy khăn che miệng, mũi và cúi khom người di chuyển ra khỏi phòng · Thẻ 3: Gọi số 114"
  },
  {
    icon: "⚡",
    situation: "Điện giật",
    steps: "Báo người lớn · Thẻ 1: Ngắt các nguồn điện · Thẻ 7: Gọi điện đến số 115"
  },
  {
    icon: "🩹",
    situation: "Cắt đâm (vật sắc nhọn)",
    steps: "Thẻ 5: Lấy bông, băng gạc để băng bó vết chảy máu · (Nặng: báo người lớn / gọi 115)"
  }
];

// SLIDE 4: CHỐT KIẾN THỨC NGẮN GỌN (3 THẺ TỰ NHỚ TRƯỚC KHI MỞ)
window.RECAP_CARDS = [
  {
    badge: "Ý 1",
    title: "🛡️ Hình 2: An toàn & Tiết kiệm",
    answer: "Không cắm nhiều thiết bị chung 1 ổ; không xem điện thoại trong tối hay ngồi quá sát ti vi; đóng tủ lạnh ngay; chỉnh điều hòa 26 °C – 28 °C; nghe đài âm lượng vừa đủ."
  },
  {
    badge: "Ý 2",
    title: "🚨 Hình 3: Xử lí đúng sự cố",
    answer: "Cháy khói → hô to “Cháy! Cháy!”, khăn che mũi miệng, cúi khom thoát ra, gọi 114 · Điện → báo người lớn ngắt nguồn, gọi 115 · Bỏng → rửa nước nguội, băng gạc · Cắt đâm → băng bó vết chảy máu."
  },
  {
    badge: "Ý 3",
    title: "📞 Báo người lớn & số khẩn cấp",
    answer: "Khi thấy dây điện hở hay bất kì sự cố mất an toàn nào, luôn bình tĩnh báo ngay cho người lớn hoặc gọi 114 (Cứu hỏa) · 115 (Cấp cứu)."
  }
];
