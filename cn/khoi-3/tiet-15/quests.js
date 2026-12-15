/**
 * =========================================================================
 * DỮ LIỆU BÀI GIẢNG: CÔNG NGHỆ 3 – BÀI 6 (TIẾT 15 / TIẾT 1)
 * "BẢO VỆ BẠN NHỎ" — AN TOÀN VỚI MÔI TRƯỜNG CÔNG NGHỆ TRONG GIA ĐÌNH
 * =========================================================================
 * Ảnh Hình 1 (a–g): `assets/images/minh-hoa/cn3-b6-h1-a.png` ... `cn3-b6-h1-g.png`
 * Ảnh 3 Biển báo (Đợt 3): `assets/images/minh-hoa/cn3-b6-bb-1.png` ... `cn3-b6-bb-3.png`
 * =========================================================================
 */

window.LESSON_QUESTS_META = {
  subjectId: "cong-nghe",
  key: "CN_K3_T15",
  grade: 3,
  lesson: "15",
  title: "Bài 6: An toàn với môi trường công nghệ trong gia đình (Tiết 1)"
};

// ĐỢT 1: 4 NHÓM NGUY HIỂM CỐ ĐỊNH THEO SỐ NGÓN TAY (1–4)
window.ROUND1_CHOICES = [
  { num: 1, key: "dien-giat", icon: "⚡", label: "Điện giật", color: "#2563eb", bg: "#eff6ff" },
  { num: 2, key: "bong",      icon: "🔥", label: "Bỏng",      color: "#ea580c", bg: "#fff7ed" },
  { num: 3, key: "chay-no",   icon: "💥", label: "Cháy nổ",   color: "#dc2626", bg: "#fef2f2" },
  { num: 4, key: "dut-tay",   icon: "🔪", label: "Đứt tay",   color: "#0f766e", bg: "#f0fdfa" }
];

// ĐỢT 1: HÌNH 1 (6 TRANH a–g TRONG SGK — ĐỊNH DẠNG .PNG)
window.ROUND1_PICTURES = [
  {
    id: "h1-a",
    code: "a",
    label: "Hình 1a",
    image: "../../../assets/images/minh-hoa/cn3-b6-h1-a.png",
    situation: "Vừa tắm vừa bật bình nóng lạnh (đèn đỏ đang sáng)",
    correctNum: 1,
    dangerText: "1 – Điện giật",
    explain: "Bình nóng lạnh đang bật có thể rò rỉ điện qua nước, rất dễ gây điện giật nguy hiểm tính mạng. Cần tắt bình nóng lạnh trước khi tắm!"
  },
  {
    id: "h1-b",
    code: "b",
    label: "Hình 1b",
    image: "../../../assets/images/minh-hoa/cn3-b6-h1-b.png",
    situation: "Bật lửa soi tìm bóng ngay sát bình gas",
    correctNum: 3,
    dangerText: "3 – Cháy nổ",
    explain: "Khí gas rất dễ bắt lửa; dùng bật lửa cạnh bình gas có thể gây cháy nổ dữ dội và bỏng nặng. Tuyệt đối không nghịch lửa gần bình gas!"
  },
  {
    id: "h1-c",
    code: "c",
    label: "Hình 1c",
    image: "../../../assets/images/minh-hoa/cn3-b6-h1-c.png",
    situation: "Dùng tay không nhặt mảnh bình hoa vỡ",
    correctNum: 4,
    dangerText: "4 – Đứt tay",
    explain: "Mảnh gốm/thủy tinh vỡ có cạnh rất sắc nhọn, dùng tay không nhặt sẽ gây đứt tay, chảy máu. Cần báo người lớn dùng chổi và hốt rác để dọn!"
  },
  {
    id: "h1-d",
    code: "d",
    label: "Hình 1d",
    image: "../../../assets/images/minh-hoa/cn3-b6-h1-d.png",
    situation: "Đưa tay sát vòi ấm điện đang sôi bốc hơi",
    correctNum: 2,
    dangerText: "2 – Bỏng",
    explain: "Hơi nước từ vòi ấm đang sôi rất nóng (100°C), đưa tay lại gần sẽ bị bỏng hơi nước hoặc bỏng nước sôi."
  },
  {
    id: "h1-e",
    code: "e",
    label: "Hình 1e",
    image: "../../../assets/images/minh-hoa/cn3-b6-h1-e.png",
    situation: "Dùng tua-vít chọc vào lỗ ổ cắm điện",
    correctNum: 1,
    dangerText: "1 – Điện giật",
    explain: "Tua-vít bằng kim loại dẫn điện rất mạnh; chọc vào lỗ ổ cắm sẽ bị dòng điện truyền qua người gây điện giật cực kỳ nguy hiểm!"
  },
  {
    id: "h1-g",
    code: "g",
    label: "Hình 1g",
    image: "../../../assets/images/minh-hoa/cn3-b6-h1-g.png",
    situation: "Dùng dao sắc để gọt / chơi đồ chơi",
    correctNum: 4,
    dangerText: "4 – Đứt tay",
    explain: "Dao sắc nhọn là vật dễ gây đứt tay, thương tích. Trẻ nhỏ không tự ý dùng dao sắc để gọt hay nghịch đồ chơi!"
  }
];

// ĐỢT 2: 6 THẺ GỐC SGK (LUÔN ĐẢM BẢO XUẤT HIỆN DÙ LỚP CÓ BAO NHIÊU TỔ)
window.ROUND2_CORE_CARDS = [
  {
    id: "card-1",
    no: 1,
    isBonus: false,
    icon: "🔥",
    title: "Lửa gần bình gas",
    prompt: "Để ngọn lửa hoặc bật lửa lại gần bình gas đang đặt trong bếp.",
    correctKey: "bong",
    answerLabel: "🔥 BỎNG",
    explain: "Lửa gần bình gas gây cháy nổ và bỏng nặng cho cơ thể! (Nhắc thêm: cháy nổ là nguyên nhân trực tiếp gây bỏng nặng)."
  },
  {
    id: "card-2",
    no: 2,
    isBonus: false,
    icon: "🫖",
    title: "Phích nước nóng",
    prompt: "Tự ý rót nước từ phích nước nóng hoặc chạm vào vỏ/miệng phích vừa mở nắp.",
    correctKey: "bong",
    answerLabel: "🔥 BỎNG",
    explain: "Nước trong phích rất nóng, dễ làm tràn đổ hoặc bốc hơi gây bỏng da nghiêm trọng."
  },
  {
    id: "card-3",
    no: 3,
    isBonus: false,
    icon: "🌡️",
    title: "Bàn là đang nóng",
    prompt: "Chạm tay vào mặt đế bàn là đang cắm điện hoặc vừa mới rút phích cắm.",
    correctKey: "bong",
    answerLabel: "🔥 BỎNG",
    explain: "Mặt đế bàn là có nhiệt độ rất cao, kể cả khi mới rút điện vẫn còn nóng rất lâu và dễ gây bỏng tay."
  },
  {
    id: "card-4",
    no: 4,
    isBonus: false,
    icon: "🍲",
    title: "Hơi xì từ nồi hầm (nồi áp suất)",
    prompt: "Đưa tay hoặc ghé mặt lại gần van xả hơi nóng đang xì mạnh từ nồi hầm.",
    correctKey: "bong",
    answerLabel: "🔥 BỎNG",
    explain: "Luồng hơi nước áp suất cao thoát ra từ nồi hầm cực nóng, dễ gây bỏng mặt và bỏng tay."
  },
  {
    id: "card-5",
    no: 5,
    isBonus: false,
    icon: "🔌",
    title: "Chọc tay / vật vào ổ điện",
    prompt: "Dùng tay ướt hoặc vật bằng kim loại chọc vào lỗ ổ cắm điện trên tường.",
    correctKey: "dien-giat",
    answerLabel: "⚡ ĐIỆN GIẬT",
    explain: "Bên trong ổ cắm có nguồn điện lưới 220V; chọc vào ổ cắm sẽ bị điện giật rất nguy hiểm."
  },
  {
    id: "card-6",
    no: 6,
    isBonus: false,
    icon: "⚠️",
    title: "Dây điện bị hở vỏ",
    prompt: "Chạm vào đoạn dây điện bị chuột cắn, bong tróc lớp vỏ nhựa cách điện.",
    correctKey: "dien-giat",
    answerLabel: "⚡ ĐIỆN GIẬT",
    explain: "Lõi đồng bên trong dây điện bị hở đang mang điện, chạm vào sẽ bị điện giật ngay lập tức. Phải tránh xa và báo người lớn!"
  }
];

// ĐỢT 2: 4 THẺ MỞ RỘNG TỰ BÙ KHI SỐ TỔ KHÔNG CHIA HẾT 6 (4 tổ -> +2 thẻ = 8; 5 tổ -> +4 thẻ = 10)
window.ROUND2_BONUS_CARDS = [
  {
    id: "card-bonus-1",
    no: 7,
    isBonus: true,
    icon: "💧🔌",
    title: "Tay ướt bật công tắc / cắm điện",
    prompt: "Vừa rửa tay ướt sũng chưa lau khô đã vội bấm công tắc đèn hoặc cắm phích điện vào ổ.",
    correctKey: "dien-giat",
    answerLabel: "⚡ ĐIỆN GIẬT",
    explain: "Nước dẫn điện rất mạnh; tay ướt chạm vào công tắc hay phích cắm dễ làm dòng điện truyền qua người gây điện giật!"
  },
  {
    id: "card-bonus-2",
    no: 8,
    isBonus: true,
    icon: "🍲♨️",
    title: "Chạm tay vào nồi canh đang sôi",
    prompt: "Thấy nồi canh đang đun sôi trên bếp liền dùng tay không nhấc vung hoặc chạm vào thành nồi.",
    correctKey: "bong",
    answerLabel: "🔥 BỎNG",
    explain: "Thành nồi và nắp vung đang đun trên bếp rất nóng, chạm tay không sẽ bị bỏng da tay ngay lập tức!"
  },
  {
    id: "card-bonus-3",
    no: 9,
    isBonus: true,
    icon: "📱🔌",
    title: "Vừa cắm sạc điện thoại vừa chơi",
    prompt: "Cầm điện thoại đang cắm dây sạc vào ổ điện tường để chơi game, kéo căng dây sạc bị sờn vỏ.",
    correctKey: "dien-giat",
    answerLabel: "⚡ ĐIỆN GIẬT",
    explain: "Thiết bị đang sạc có nguy cơ rò rỉ điện từ ổ cắm qua dây sạc, rất dễ gây điện giật hoặc cháy nổ!"
  },
  {
    id: "card-bonus-4",
    no: 10,
    isBonus: true,
    icon: "💡",
    title: "Chạm vào bóng đèn đang sáng lâu",
    prompt: "Tò mò đưa tay chạm trực tiếp vào bóng đèn bàn học hoặc bóng đèn sưởi đang bật sáng lâu.",
    correctKey: "bong",
    answerLabel: "🔥 BỎNG",
    explain: "Bóng đèn bật sáng lâu tỏa nhiệt lượng rất cao, chạm tay vào dễ bị bỏng rát!"
  }
];

// Hàm lấy danh sách thẻ Đợt 2 theo số tổ: luôn đủ 6 thẻ SGK gốc + bù thẻ mở rộng cho chia hết số tổ
window.getRound2CardsForTeams = function getRound2CardsForTeams(teamCount) {
  const n = Math.max(2, Math.min(6, Number(teamCount) || 4));
  const core = window.ROUND2_CORE_CARDS || [];
  const bonus = window.ROUND2_BONUS_CARDS || [];
  const targetCount = Math.ceil(core.length / n) * n;
  const needExtra = Math.max(0, targetCount - core.length);
  return [...core, ...bonus.slice(0, needExtra)].map((card, idx) => ({
    ...card,
    no: idx + 1
  }));
};

// Giữ tương thích ngược
window.ROUND2_CARDS = window.ROUND2_CORE_CARDS;

// ĐỢT 3: 3 BIỂN BÁO CẢNH BÁO (1 = CÓ ĐIỆN · 2 = VẬT SẮC NHỌN · 3 = KHÍ GA — ĐỊNH DẠNG .PNG)
window.ROUND3_SIGNS = [
  { num: 1, key: "co-dien",  label: "Có điện",      short: "1 = Có điện",      image: "../../../assets/images/minh-hoa/cn3-b6-bb-1.png", color: "#d97706", bg: "#fefce8" },
  { num: 2, key: "sac-nhon", label: "Vật sắc nhọn", short: "2 = Vật sắc nhọn", image: "../../../assets/images/minh-hoa/cn3-b6-bb-2.png", color: "#0f766e", bg: "#f0fdfa" },
  { num: 3, key: "khi-ga",   label: "Khí ga",       short: "3 = Khí ga",       image: "../../../assets/images/minh-hoa/cn3-b6-bb-3.png", color: "#dc2626", bg: "#fef2f2" }
];

// Ngân hàng 12 đồ vật/tình huống Đợt 3 (xếp xen kẽ 1-2-3 đều nhau để cắt linh hoạt theo số tổ lớp)
window.ROUND3_POOL = [
  {
    id: "s-1",
    icon: "🔌",
    objectName: "Ổ cắm điện trên tường",
    hint: "Nơi cắm phích điện của tivi, quạt, đèn bàn...",
    correctNum: 1,
    explain: "Ổ cắm điện có nguồn điện lưới nguy hiểm → Biển báo số 1: Có điện."
  },
  {
    id: "s-2",
    icon: "🛢️",
    objectName: "Bình gas trong nhà bếp",
    hint: "Bình chứa khí đốt phục vụ nấu ăn hằng ngày.",
    correctNum: 3,
    explain: "Bình gas chứa khí đốt dễ cháy nổ → Biển báo số 3: Khí ga."
  },
  {
    id: "s-3",
    icon: "🔪",
    objectName: "Dao bếp & kéo sắc",
    hint: "Dụng cụ có lưỡi bén dùng để cắt, thái đồ.",
    correctNum: 2,
    explain: "Dao, kéo có lưỡi bén dễ làm đứt tay → Biển báo số 2: Vật sắc nhọn."
  },
  {
    id: "s-4",
    icon: "🔌",
    objectName: "Đoạn dây điện bị hở vỏ",
    hint: "Dây dẫn điện bị sờn, lộ lõi kim loại bên trong.",
    correctNum: 1,
    explain: "Dây điện hở gây nguy cơ rò rỉ điện giật → Biển báo số 1: Có điện."
  },
  {
    id: "s-5",
    icon: "🍳",
    objectName: "Bếp gas & dây dẫn gas",
    hint: "Thiết bị đốt khí đốt để đun nấu thức ăn.",
    correctNum: 3,
    explain: "Bếp gas dùng khí gas dễ bắt lửa → Biển báo số 3: Khí ga."
  },
  {
    id: "s-6",
    icon: "⚙️",
    objectName: "Lưỡi dao máy xay sinh tố",
    hint: "Bộ phận kim loại xoay rất nhanh bên trong cối xay.",
    correctNum: 2,
    explain: "Lưỡi máy xay rất sắc, dễ gây thương tích nếu thò tay vào → Biển báo số 2: Vật sắc nhọn."
  },
  {
    id: "s-7",
    icon: "🚿",
    objectName: "Bình nóng lạnh trong phòng tắm",
    hint: "Thiết bị dùng điện để làm nóng nước tắm.",
    correctNum: 1,
    explain: "Bình nóng lạnh sử dụng điện năng trong môi trường ẩm ướt → Biển báo số 1: Có điện."
  },
  {
    id: "s-8",
    icon: "🏺",
    objectName: "Mảnh vỡ thủy tinh / bình gốm",
    hint: "Các mảnh sắc nhọn rơi vỡ trên sàn nhà.",
    correctNum: 2,
    explain: "Mảnh vỡ thủy tinh, gốm sứ rất sắc bén → Biển báo số 2: Vật sắc nhọn."
  },
  {
    id: "s-9",
    icon: "🛢️",
    objectName: "Bình gas mini du lịch",
    hint: "Lon khí gas nhỏ dùng cho bếp lẩu gia đình.",
    correctNum: 3,
    explain: "Bình gas mini chứa khí gas nén dễ cháy nổ nếu gần nguồn nhiệt → Biển báo số 3: Khí ga."
  },
  {
    id: "s-10",
    icon: "🎛️",
    objectName: "Tủ cầu dao / bảng điện tổng",
    hint: "Hộp chia nguồn điện chính cho cả ngôi nhà.",
    correctNum: 1,
    explain: "Bảng điện tổng mang điện áp cao, trẻ em không tự ý mở → Biển báo số 1: Có điện."
  },
  {
    id: "s-11",
    icon: "✂️",
    objectName: "Dao rọc giấy",
    hint: "Dụng cụ thủ công có lưỡi thép mỏng, rất sắc.",
    correctNum: 2,
    explain: "Lưỡi dao rọc giấy rất bén, dễ trượt gây đứt tay → Biển báo số 2: Vật sắc nhọn."
  },
  {
    id: "s-12",
    icon: "🛢️",
    objectName: "Van khóa bình gas",
    hint: "Bộ phận mở/đóng đường dẫn khí đốt từ bình gas ra bếp.",
    correctNum: 3,
    explain: "Van bình gas liên quan trực tiếp đến đường dẫn khí gas → Biển báo số 3: Khí ga."
  }
];

// CHỐT KIẾN THỨC 5 PHÚT CUỐI (3 THẺ TỰ NHỚ TRƯỚC KHI MỞ)
window.RECAP_CARDS = [
  {
    badge: "Ý 1",
    title: "⚠️ 4 Nguy hiểm thường gặp",
    answer: "Dùng đồ dùng công nghệ sai cách có thể gây: Điện giật, Bỏng, Cháy nổ, Đứt tay."
  },
  {
    badge: "Ý 2",
    title: "⚠️ 3 Biển báo cảnh báo",
    answer: "Nhận biết nhanh 3 biển báo: Có điện (tia sét), Vật sắc nhọn, Khí ga (dễ cháy nổ)."
  },
  {
    badge: "Ý 3",
    title: "🛡️ Cách bảo vệ bản thân",
    answer: "Không nghịch ổ điện, bình gas, nước sôi, vật sắc nhọn; thấy nguy hiểm phải tránh xa và báo người lớn ngay!"
  }
];

// Tương thích chuẩn ngân hàng câu hỏi chung của hệ thống
window.QUESTS_DATA = window.ROUND1_PICTURES.map(p => ({
  id: p.id,
  icon: "🛡️",
  question: `${p.label}: ${p.situation}`,
  options: window.ROUND1_CHOICES.map(c => `${c.num}. ${c.icon} ${c.label}`),
  correctIndex: p.correctNum - 1,
  explain: p.explain
}));
