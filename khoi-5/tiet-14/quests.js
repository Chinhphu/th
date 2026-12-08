/**
 * Tiết 14 Khối 5 – Bài 7: Thực hành soạn thảo văn bản (Tiết 2)
 * Trục duy nhất: "TÒA SOẠN BÁO TƯỜNG — Xuất bản bài hát Em đi giữa biển vàng" (Hình 40, SGK trang 36).
 *
 * Nguồn dữ liệu duy nhất (Single Source of Truth) cho cả:
 *   - index.html   (Giáo viên: Mode 1 Laptop + 1 TV & Mode Phòng máy Hybrid)
 *   - hoc-sinh.html (Máy trạm học sinh: 1 bài duy nhất = 100%, chấm 3 ý độc lập trên 1 tệp có sẵn chữ)
 *
 * Bộ chấm chuyên biệt window.Bai7T2Grader kế thừa window.DocxGrader.loadDocument (shared/js/docx-grader.js)
 * và window.OoxmlCore.SimpleZipBuilder (shared/js/ooxml-core.js) — KHÔNG sửa logic bộ chấm dùng chung.
 * Chạy 100% offline, không CDN.
 */
(function (window) {
  'use strict';

  // =========================================================================
  // 1. LỜI BÀI HÁT CHUẨN HÌNH 40 (SGK TRANG 36)
  // =========================================================================
  const SONG = {
    title: 'Em đi giữa biển vàng',
    authors: ['Nhạc: Bùi Đình Thảo', 'Lời: Nguyễn Khoa Đăng, Bùi Đình Thảo'],
    // role: refrain (cam) | body (xanh lá) | ending (đỏ)
    lyrics: [
      { text: 'Em đi giữa biển vàng,', role: 'refrain' },
      { text: 'Nghe mênh mang trên đồng lúa hát,', role: 'body' },
      { text: 'Hương lúa chín thoang thoảng bay,', role: 'body' },
      { text: 'Làm lung lay hàng cột điện,', role: 'body' },
      { text: 'Làm xao động cả rặng cây.', role: 'body' },
      { text: 'Em đi giữa biển vàng,', role: 'refrain' },
      { text: 'Nghe mênh mang trên đồng lúa hát,', role: 'body' },
      { text: 'Hương lúa trĩu trong lòng tay,', role: 'body' },
      { text: 'Như đựng đầy mưa gió nắng,', role: 'body' },
      { text: 'Như mang nặng giọt mồ hôi,', role: 'body' },
      { text: 'Của bao người nuôi lúa lớn, lúa ơi,', role: 'ending' },
      { text: 'Của bao người nuôi lúa lớn, lúa ơi.', role: 'ending', copied: true }
    ],
    imageFile: 'dong-lua-bien-vang.jpg',
    imagePath: '../../assets/images/minh-hoa/dong-lua-bien-vang.jpg',
    sourceLine: 'Nguồn ảnh: Kho ảnh minh họa lớp Tin học'
  };

  const COLORS = { green: '00B050', orange: 'ED7D31', red: 'FF0000', black: '000000' };

  // =========================================================================
  // 2. PHÒNG MÁY: 1 BÀI DUY NHẤT = 100% (3 Ý CHẤM ĐỘC LẬP, KHÔNG GÕ CHỮ)
  //    Thực tế 35 phút phòng máy (lớp 4/6, 08/12/2026): HS chỉ kịp 1 bước chính.
  //    Tệp có sẵn đủ 12 dòng lời (Tahoma 13, chữ đen), Nhạc / Lời đang nằm SAI chỗ (dưới tên bài).
  //    Làm được 1–2 ý vẫn có điểm (Mức H), đủ 3 ý = 300 Xu (Mức T).
  // =========================================================================
  const LAB_TASK = {
    id: 'lab',
    icon: '📰',
    shortTab: 'Biên tập Hình 40',
    title: 'Biên tập bài hát giống Hình 40',
    reward: 300,
    starterFileName: 'BaoTuong_EmDiGiuaBienVang.docx',
    rules: [
      { id: 'm1_authors', shortLabel: 'Ý 1: Dời Nhạc / Lời', reward: 100 },
      { id: 'm2_title', shortLabel: 'Ý 2: Tên bài 16 + B', reward: 100 },
      { id: 'm3_ending_red', shortLabel: 'Ý 3: Câu kết màu Đỏ', reward: 100 }
    ],
    // Bản chữ thường cho màn TV của Giáo viên (Slide 3 – Phòng máy)
    checklist: [
      'Bôi đen 2 dòng “Nhạc / Lời” (ngay dưới tên bài) → Ctrl + X → bấm vào cuối dòng cuối cùng → Enter → Ctrl + V.',
      'Bôi đen tên bài “Em đi giữa biển vàng” ở dòng đầu → chọn cỡ chữ 16 → bấm nút B (in đậm).',
      'Bôi đen 2 dòng “Của bao người nuôi lúa lớn, lúa ơi” → bấm mũi tên nhỏ (▾) cạnh chữ A có gạch đỏ → chọn màu Đỏ.'
    ],
    // Bản HTML cho máy học sinh (máy chấm tự bật ✅ / ❌ lên từng ý)
    stepGuides: [
      {
        ruleIds: ['m1_authors'],
        html: '<div class="k5-step-line"><b>Dời</b> 2 dòng <span class="ss-quote">Nhạc / Lời</span> (ngay dưới tên bài) xuống <b>cuối bài</b>:</div>' +
              '<div class="k5-step-sub">Bôi đen 2 dòng đó → <span class="ss-kbd">Ctrl + X</span> → bấm vào cuối dòng cuối cùng → <span class="ss-kbd">Enter</span> → <span class="ss-kbd">Ctrl + V</span>.</div>'
      },
      {
        ruleIds: ['m2_title'],
        html: '<div class="k5-step-line"><b>Bôi đen</b> tên bài <span class="ss-quote">Em đi giữa biển vàng</span> ở dòng đầu:</div>' +
              '<div class="k5-step-sub">Chọn cỡ chữ <span class="ss-quote">16</span> → bấm <span class="ss-kbd">B</span> (in đậm).</div>'
      },
      {
        ruleIds: ['m3_ending_red'],
        html: '<div class="k5-step-line"><b>Bôi đen</b> 2 dòng <span class="ss-quote">Của bao người nuôi lúa lớn, lúa ơi</span>:</div>' +
              '<div class="k5-step-sub">Bấm mũi tên nhỏ <span class="ss-kbd">▾</span> cạnh chữ <span class="ss-kbd ss-kbd-fontcolor">A</span> → chọn màu <span class="k5-color-chip red">Đỏ</span>.</div>'
      }
    ]
  };

  // =========================================================================
  // 3. 6 GÓI NHIỆM VỤ CHO MODE 1 LAPTOP + 1 TV (PRE-STAGED .DOCX)
  //    Số thứ tự hiển thị & tên tệp tải về đồng bộ 100% theo số Phong bì (#1–#6).
  // =========================================================================
  const TV_PACKAGES = [
    {
      id: 'p1',
      slug: 'BoCuc_SaoChep',
      icon: '✂️',
      title: 'Dời tác giả & Sao chép câu kết',
      shortLabel: 'Dời tác giả + Sao chép',
      variant: 'raw',
      fileName: 'BoCuc_SaoChep.docx',
      reward: 300,
      rules: ['m1_authors', 'm1_copied'],
      tasks: [
        'Di chuyển 2 dòng “Nhạc: Bùi Đình Thảo” và “Lời: Nguyễn Khoa Đăng, Bùi Đình Thảo” xuống cuối bài (bôi đen → Ctrl + X → xuống cuối bài → Ctrl + V, giống Hình 40).',
        'Sao chép dòng “Của bao người nuôi lúa lớn, lúa ơi,” thành 2 dòng giống nhau (bôi đen → Ctrl + C → xuống dòng ngay dưới → Ctrl + V, đổi dấu phẩy cuối thành dấu chấm).'
      ],
      taskSteps: [
        {
          title: '<b>Di chuyển</b> 2 dòng tác giả xuống <b>cuối bài</b> (giống Hình 40):',
          detail: 'Bôi đen 2 dòng <span class="tv-quote">Nhạc: Bùi Đình Thảo</span> và <span class="tv-quote">Lời: Nguyễn Khoa Đăng, Bùi Đình Thảo</span> → bấm <span class="tv-kbd">Ctrl + X</span> → đưa con trỏ xuống cuối bài → bấm <span class="tv-kbd">Ctrl + V</span>.'
        },
        {
          title: '<b>Sao chép</b> câu kết thành <b>2 dòng giống nhau</b>:',
          detail: 'Bôi đen dòng <span class="tv-quote">Của bao người nuôi lúa lớn, lúa ơi,</span> → bấm <span class="tv-kbd">Ctrl + C</span> → xuống dòng ngay bên dưới → bấm <span class="tv-kbd">Ctrl + V</span> <i>(đổi dấu <b>,</b> cuối thành dấu <b>.</b>)</i>.'
        }
      ]
    },
    {
      id: 'p2',
      slug: 'Phong_KieuChu',
      icon: '🔤',
      title: 'Phông chữ, Cỡ chữ & Kiểu chữ',
      shortLabel: 'Phông & Kiểu chữ',
      variant: 'content',
      fileName: 'Phong_KieuChu.docx',
      reward: 300,
      rules: ['m2_font', 'm2_title', 'm2_size13', 'm2_italic'],
      tasks: [
        'Chọn toàn bộ bài (Ctrl + A): đổi phông chữ Tahoma và cỡ chữ 13 (gõ số 13 vào ô cỡ chữ rồi nhấn Enter).',
        'Bôi đen tên bài hát “Em đi giữa biển vàng”: đổi cỡ chữ 16 và bấm nút B (in đậm).',
        'Bôi đen 2 dòng “Nhạc: …” và “Lời: …” ở cuối bài: bấm nút I (in nghiêng).'
      ],
      taskSteps: [
        {
          title: '<b>Đổi phông và cỡ chữ cho cả bài:</b>',
          detail: 'Nhấn <span class="tv-kbd">Ctrl + A</span> chọn toàn bộ bài → đổi phông chữ <span class="tv-quote">Tahoma</span>, cỡ chữ <span class="tv-quote">13</span> <i>(gõ số <b>13</b> vào ô cỡ chữ rồi nhấn <span class="tv-kbd">Enter</span>)</i>.'
        },
        {
          title: '<b>Làm nổi bật tên bài hát:</b>',
          detail: 'Bôi đen dòng đầu <span class="tv-quote">Em đi giữa biển vàng</span> → đổi cỡ chữ <span class="tv-quote">16</span> và bấm nút <span class="tv-kbd">B</span> <i>(in đậm)</i>.'
        },
        {
          title: '<b>In nghiêng phần tên tác giả:</b>',
          detail: 'Bôi đen 2 dòng <span class="tv-quote">Nhạc: …</span> và <span class="tv-quote">Lời: …</span> ở cuối bài → bấm nút <span class="tv-kbd">I</span> <i>(in nghiêng)</i>.'
        }
      ]
    },
    {
      id: 'p3',
      slug: 'PhoiMau_Hinh40',
      icon: '🎨',
      title: 'Phối màu chữ như Hình 40',
      shortLabel: 'Phối màu Hình 40',
      variant: 'styled',
      fileName: 'PhoiMau_Hinh40.docx',
      reward: 300,
      rules: ['m3_title_green', 'm3_refrain_orange', 'm3_body_green', 'm3_ending_red'],
      tasks: [
        'Chọn toàn bộ bài (Ctrl + A) → bấm nút màu chữ A → chọn màu Xanh lá (cho tên bài, lời bài hát và Nhạc / Lời).',
        'Bôi đen 2 dòng điệp khúc “Em đi giữa biển vàng,” trong lời bài hát (không tính tên bài ở đầu) → đổi màu Cam.',
        'Bôi đen 2 dòng kết lời “Của bao người nuôi lúa lớn, lúa ơi” (nằm ngay trên phần Nhạc / Lời) → đổi màu Đỏ.'
      ],
      taskSteps: [
        {
          title: '<b>Tô màu Xanh lá cho toàn bài:</b>',
          detail: 'Nhấn <span class="tv-kbd">Ctrl + A</span> chọn cả bài → bấm nút màu chữ <span class="tv-kbd">A</span> → chọn <span class="tv-chip green">🟢 Xanh lá</span>.'
        },
        {
          title: '<b>Tô màu Cam cho 2 dòng điệp khúc:</b>',
          detail: 'Bôi đen 2 dòng <span class="tv-quote">Em đi giữa biển vàng,</span> trong lời bài hát <i>(giữ tên bài ở dòng đầu màu xanh lá)</i> → đổi sang <span class="tv-chip orange">🟠 Cam</span>.'
        },
        {
          title: '<b>Tô màu Đỏ cho 2 dòng kết lời:</b>',
          detail: 'Bôi đen 2 dòng <span class="tv-quote">Của bao người nuôi lúa lớn, lúa ơi</span> <i>(nằm ngay trên dòng Nhạc / Lời)</i> → đổi sang <span class="tv-chip red">🔴 Đỏ</span>.'
        }
      ]
    },
    {
      id: 'p4',
      slug: 'MinhHoa_NguonAnh',
      icon: '🖼️',
      title: 'Chèn ảnh đồng lúa & Ghi nguồn ảnh',
      shortLabel: 'Chèn ảnh + Nguồn',
      variant: 'colored',
      fileName: 'MinhHoa_NguonAnh.docx',
      reward: 300,
      rules: ['m4_image', 'm4_source'],
      tasks: [
        'Tải ảnh đồng lúa ở nút xanh lá bên dưới → trong Word chọn thẻ Insert → Pictures (→ This Device) → mở Downloads chọn ảnh dong-lua-bien-vang.jpg.',
        'Đặt con trỏ sau dòng “Lời: Nguyễn Khoa Đăng, Bùi Đình Thảo”, nhấn Enter xuống dòng cuối cùng và gõ: Nguồn ảnh: Kho ảnh minh họa lớp Tin học.'
      ],
      taskSteps: [
        {
          title: '<b>Chèn ảnh đồng lúa minh họa vào bài:</b>',
          detail: 'Bấm nút <b>🖼️ Tải ảnh đồng lúa</b> ở bên dưới → trong Word chọn thẻ <span class="tv-kbd">Insert</span> → <span class="tv-kbd">Pictures</span> <i>(→ <span class="tv-kbd">This Device</span>)</i> → vào mục <b>Downloads</b> chọn ảnh <span class="tv-quote">dong-lua-bien-vang.jpg</span>.'
        },
        {
          title: '<b>Ghi dòng nguồn ảnh ở cuối bài:</b>',
          detail: 'Đưa con trỏ xuống dòng sau dòng <span class="tv-quote">Lời: Nguyễn Khoa Đăng, Bùi Đình Thảo</span> và gõ: <span class="tv-quote">Nguồn ảnh: Kho ảnh minh họa lớp Tin học</span>.'
        }
      ]
    },
    {
      id: 'p5',
      slug: 'TongHop_TacGia_Anh',
      icon: '📰',
      title: 'Tổng hợp: Dời tác giả & Chèn ảnh',
      shortLabel: 'Dời tác giả + Ảnh',
      variant: 'colored_authors_top',
      fileName: 'TongHop_TacGia_Anh.docx',
      reward: 300,
      rules: ['m1_authors', 'm4_image', 'm4_source'],
      tasks: [
        'Di chuyển 2 dòng “Nhạc: …” và “Lời: …” đang nằm dưới tên bài xuống cuối lời bài hát (bôi đen → Ctrl + X → xuống cuối bài → Ctrl + V).',
        'Tải ảnh đồng lúa ở nút bên dưới → vào Insert → Pictures (→ This Device) → chọn ảnh dong-lua-bien-vang.jpg trong Downloads.',
        'Xuống dòng cuối cùng (sau dòng “Lời: …”) và gõ: Nguồn ảnh: Kho ảnh minh họa lớp Tin học.'
      ],
      taskSteps: [
        {
          title: '<b>Di chuyển 2 dòng tác giả xuống cuối bài:</b>',
          detail: 'Bôi đen 2 dòng <span class="tv-quote">Nhạc: …</span> và <span class="tv-quote">Lời: …</span> dưới tên bài → bấm <span class="tv-kbd">Ctrl + X</span> → xuống cuối lời bài hát bấm <span class="tv-kbd">Ctrl + V</span>.'
        },
        {
          title: '<b>Chèn ảnh đồng lúa minh họa:</b>',
          detail: 'Bấm nút <b>🖼️ Tải ảnh đồng lúa</b> bên dưới → trong Word chọn <span class="tv-kbd">Insert</span> → <span class="tv-kbd">Pictures</span> <i>(→ <span class="tv-kbd">This Device</span>)</i> → chọn ảnh trong <b>Downloads</b>.'
        },
        {
          title: '<b>Ghi dòng nguồn ảnh ở cuối bài:</b>',
          detail: 'Xuống dòng sau dòng <span class="tv-quote">Lời: …</span> và gõ: <span class="tv-quote">Nguồn ảnh: Kho ảnh minh họa lớp Tin học</span>.'
        }
      ]
    },
    {
      id: 'p6',
      slug: 'TongHop_TieuDe_MauDo',
      icon: '🧩',
      title: 'Tổng hợp: Tên bài, Tác giả & Câu kết đỏ',
      shortLabel: 'Tên bài + Màu đỏ',
      variant: 'tahoma_plain',
      fileName: 'TongHop_TieuDe_MauDo.docx',
      reward: 300,
      rules: ['m2_title', 'm2_italic', 'm3_ending_red'],
      tasks: [
        'Bôi đen tên bài hát “Em đi giữa biển vàng”: đổi cỡ chữ 16 và bấm nút B (in đậm).',
        'Bôi đen 2 dòng “Nhạc: …” và “Lời: …” ở cuối bài: bấm nút I (in nghiêng).',
        'Bôi đen 2 dòng kết lời “Của bao người nuôi lúa lớn, lúa ơi” (nằm ngay trên dòng Nhạc / Lời): bấm nút màu chữ A chọn màu Đỏ.'
      ],
      taskSteps: [
        {
          title: '<b>Làm nổi bật tên bài hát:</b>',
          detail: 'Bôi đen dòng đầu <span class="tv-quote">Em đi giữa biển vàng</span> → đổi cỡ chữ <span class="tv-quote">16</span> và bấm nút <span class="tv-kbd">B</span> <i>(in đậm)</i>.'
        },
        {
          title: '<b>In nghiêng phần tên tác giả:</b>',
          detail: 'Bôi đen 2 dòng <span class="tv-quote">Nhạc: …</span> và <span class="tv-quote">Lời: …</span> ở cuối bài → bấm nút <span class="tv-kbd">I</span> <i>(in nghiêng)</i>.'
        },
        {
          title: '<b>Tô màu Đỏ cho 2 dòng kết lời:</b>',
          detail: 'Bôi đen 2 dòng <span class="tv-quote">Của bao người nuôi lúa lớn, lúa ơi</span> <i>(nằm ngay trên dòng Nhạc / Lời)</i> → bấm nút màu chữ <span class="tv-kbd">A</span> chọn <span class="tv-chip red">🔴 Đỏ</span>.'
        }
      ]
    }
  ];

  const RULE_LABELS = {
    m1_authors: 'Nhạc / Lời nằm cuối bài như Hình 40 (không bị lặp)',
    m1_typed: 'Có đủ các dòng lời bài hát',
    m1_copied: 'Nhân đôi dòng kết “Của bao người nuôi lúa lớn, lúa ơi”',
    m1_lyrics: 'Đủ 12 dòng lời bài hát',
    m2_font: 'Cả bài dùng phông Tahoma',
    m2_title: 'Tên bài hát cỡ 16, in đậm (B)',
    m2_size13: 'Lời bài hát cỡ chữ 13',
    m2_italic: '2 dòng Nhạc / Lời in nghiêng (I)',
    m3_title_green: 'Tên bài hát màu xanh lá',
    m3_refrain_orange: '2 dòng “Em đi giữa biển vàng,” màu cam',
    m3_body_green: 'Các dòng lời còn lại và Nhạc / Lời màu xanh lá',
    m3_ending_red: '2 dòng kết “Của bao người…” màu đỏ',
    m4_image: 'Đã chèn ảnh minh họa',
    m4_source: 'Có dòng “Nguồn ảnh: …” ở cuối cùng',
    bonus_square: 'Ảnh đặt Layout Options → Square'
  };

  // =========================================================================
  // 4. SLIDE 1 — SOI 4 LỖI BẢN IN
  // =========================================================================
  const WARMUP_ERRORS = [
    { id: 'e1', no: 1, target: 'authors', label: 'Tác giả sai chỗ & thiếu câu kết', hint: 'Nhạc / Lời đang nằm dưới tên bài (Hình 40 để ở cuối), và câu kết “Của bao người…” mới có 1 lần.' },
    { id: 'e2', no: 2, target: 'title', label: 'Sai phông & cỡ chữ', hint: 'Chữ chưa phải Tahoma, tên bài chưa to (16) và chưa đậm.' },
    { id: 'e3', no: 3, target: 'body', label: 'Chưa tô màu như Hình 40', hint: 'Cả bài đen trơn: thiếu xanh lá, cam, đỏ.' },
    { id: 'e4', no: 4, target: 'image', label: 'Thiếu ảnh & nguồn ảnh', hint: 'Chưa có ảnh minh họa, chưa ghi dòng Nguồn ảnh.' }
  ];

  // =========================================================================
  // 5. SLIDE 4 — BÀN KIỂM DUYỆT: 6 THẺ TÌNH HUỐNG (+50 XU/THẺ)
  // =========================================================================
  const REVIEW_CARDS = [
    {
      id: 'rc1', no: 1, icon: '✂️', points: 50,
      situation: 'Bạn Nam muốn đưa 2 dòng “Nhạc / Lời” từ dưới tên bài xuống cuối bài (như Hình 40) mà KHÔNG phải gõ lại. Nam nên làm gì?',
      options: ['A. Gõ lại 2 dòng ở cuối rồi xóa 2 dòng cũ', 'B. Bôi đen → Ctrl + X → đặt con trỏ ở cuối bài → Ctrl + V', 'C. Bôi đen → Ctrl + C → Ctrl + V', 'D. Bôi đen rồi nhấn Delete'],
      correctIdx: 1,
      explain: 'Di chuyển = Cắt (Ctrl + X) rồi Dán (Ctrl + V). Copy (Ctrl + C) sẽ làm tác giả bị lặp 2 lần!'
    },
    {
      id: 'rc2', no: 2, icon: '🔠', points: 50,
      situation: 'Bạn Lan chọn cỡ chữ 16 nhưng tên bài hát vẫn nhỏ như cũ. Lan đã quên bước nào?',
      options: ['A. Quên bôi đen tên bài hát trước khi chọn cỡ chữ', 'B. Quên tắt máy', 'C. Quên đổi sang phông Arial', 'D. Quên nhấn Enter'],
      correctIdx: 0,
      explain: 'Muốn định dạng chữ nào thì phải BÔI ĐEN (chọn) chữ đó trước, rồi mới chọn cỡ chữ.'
    },
    {
      id: 'rc3', no: 3, icon: '𝐼', points: 50,
      situation: 'Muốn dòng “Nhạc: Bùi Đình Thảo” in nghiêng, em bôi đen dòng đó rồi bấm nút nào?',
      options: ['A. Nút B', 'B. Nút I', 'C. Nút U', 'D. Nút A (màu chữ)'],
      correctIdx: 1,
      explain: 'B = đậm, I = nghiêng, U = gạch chân. Phím tắt in nghiêng: Ctrl + I.'
    },
    {
      id: 'rc4', no: 4, icon: '🖼️', points: 50,
      situation: 'Ảnh đồng lúa đã nằm trong thư mục Downloads. Để chèn ảnh vào bài, em chọn đường nào?',
      options: ['A. Home → Font', 'B. File → Save', 'C. Insert → Pictures → chọn ảnh trong máy', 'D. Layout → Margins'],
      correctIdx: 2,
      explain: 'Thẻ Insert → Pictures (This Device / Từ máy) → mở Downloads → chọn ảnh → Insert.'
    },
    {
      id: 'rc5', no: 5, icon: '©️', points: 50,
      situation: 'Vì sao dưới ảnh lấy từ nơi khác, em phải ghi thêm dòng “Nguồn ảnh: …”?',
      options: ['A. Cho bài dài hơn', 'B. Để trung thực và tôn trọng người làm ra bức ảnh', 'C. Để ảnh đẹp hơn', 'D. Vì Word bắt buộc'],
      correctIdx: 1,
      explain: 'Ghi nguồn là trung thực, tôn trọng tác giả và bản quyền của bức ảnh.'
    },
    {
      id: 'rc6', no: 6, icon: '💾', points: 50,
      situation: 'Bạn Minh sửa bài xong, nộp vào ô kiểm tra nhưng máy báo vẫn còn y nguyên lỗi cũ. Lỗi thường gặp nhất là gì?',
      options: ['A. Ảnh quá đẹp', 'B. Quên nhấn Ctrl + S lưu bài trước khi nộp', 'C. Chữ quá to', 'D. Bàn phím bị bẩn'],
      correctIdx: 1,
      explain: 'Sửa xong phải nhấn Ctrl + S để LƯU, tệp trong Downloads mới có phần em vừa sửa!'
    }
  ];

  const SUMMARY_CARDS = [
    {
      badge: 'GHI NHỚ 1 • BỐ CỤC', color: '#2563eb', bg: '#eff6ff',
      title: 'Bôi đen trước – thao tác sau',
      desc: 'Di chuyển: <b>Ctrl + X → Ctrl + V</b>. Sao chép: <b>Ctrl + C → Ctrl + V</b>. Không gõ lại cái đã có.'
    },
    {
      badge: 'GHI NHỚ 2 • ĐỊNH DẠNG', color: '#16a34a', bg: '#ecfdf5',
      title: 'Phông – Cỡ – Kiểu – Màu',
      desc: '<b>Tahoma 13</b>, tên bài <b>16 + B</b>, tác giả <b>I</b>; tô màu bằng nút <b>A</b> cho đúng ý đồ.'
    },
    {
      badge: 'GHI NHỚ 3 • ẢNH & LƯU', color: '#d97706', bg: '#fffbeb',
      title: 'Ảnh có nguồn – Bài có lưu',
      desc: '<b>Insert → Pictures</b>, ghi <b>Nguồn ảnh</b> ở cuối, rồi <b>Ctrl + S</b> trước khi nộp.'
    }
  ];

  // =========================================================================
  // 6. BỘ CHẤM XML CHUYÊN BIỆT TIẾT 14
  // =========================================================================
  function normText(str) {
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

  function parseHex(hexVal) {
    const raw = String(hexVal || '').trim().replace(/^#/, '').toUpperCase();
    if (!/^[0-9A-F]{6}$/.test(raw)) return null;
    return { raw, r: parseInt(raw.slice(0, 2), 16), g: parseInt(raw.slice(2, 4), 16), b: parseInt(raw.slice(4, 6), 16) };
  }

  // Cam / vàng cam / vàng (chấp nhận cả Orange, Gold, Yellow, Accent 2/4 đậm nhạt của Word)
  function isOrangeColor(hex, theme) {
    const c = parseHex(hex);
    if (c) return c.r >= 130 && c.g >= 55 && c.b <= 155 && (c.r - c.b) >= 60 && c.r >= c.g * 0.95;
    const t = String(theme || '').toLowerCase();
    return t === 'accent2' || t === 'accent4';
  }

  function isGreenColor(hex, theme) {
    const c = parseHex(hex);
    if (c) return c.g >= 65 && c.g > c.r * 1.08 && c.g > c.b * 1.08;
    return String(theme || '').toLowerCase() === 'accent6';
  }

  function isRedColor(hex, theme) {
    const c = parseHex(hex);
    if (c) return c.r >= 110 && c.r > c.g * 1.65 && c.r > c.b * 1.65;
    return String(theme || '').toLowerCase() === 'accent3';
  }

  function hasEmbeddedImage(doc) {
    if (!doc) return false;
    if (doc.hasImages) return true;
    const raw = String(doc.rawXml || '');
    if (/<w:drawing\b|<wp:inline\b|<wp:anchor\b|<w:pict\b|<v:imagedata\b|<a:blip\b/i.test(raw)) return true;
    if (doc.zipReader && typeof doc.zipReader.getFileNames === 'function') {
      if (doc.zipReader.getFileNames().some(f => /^word\/media\//i.test(f))) return true;
    }
    return false;
  }

  function textRunsOf(p) {
    const runs = (p && p.runs ? p.runs : []).filter(r => r.text && r.text.trim().length > 0);
    if (runs.length) return runs;
    return p ? [{ text: p.text || '', fontFamily: p.fontFamily, fontSize: p.fontSize, bold: p.bold, italic: p.italic, colorHex: p.colorHex, colorTheme: p.colorTheme }] : [];
  }

  // Tỷ lệ ký tự trong đoạn thỏa điều kiện (chịu được lỗi bôi đen sót 1–2 ký tự)
  function charRatio(p, testFn) {
    const runs = textRunsOf(p);
    let total = 0;
    let okCount = 0;
    runs.forEach(r => {
      const len = r.text.replace(/\s/g, '').length || 1;
      total += len;
      if (testFn(r, p)) okCount += len;
    });
    return total ? okCount / total : 0;
  }

  const runFont = (r, p) => normText(r.fontFamily || (p && p.fontFamily) || '');
  const runSize = (r, p) => (typeof r.fontSize === 'number' ? r.fontSize : (p && typeof p.fontSize === 'number' ? p.fontSize : null));
  const runColorIs = fn => (r, p) => fn(r.colorHex || (p && p.colorHex), r.colorTheme || (p && p.colorTheme));

  // Tách các đoạn có Shift+Enter / dán từ web (<w:br/>, <w:cr/>) thành từng dòng hiển thị riêng biệt
  function expandVisualLines(doc) {
    const rawParas = doc.paragraphs || [];
    const pEls = (doc.xmlDoc && typeof doc.getElementsByTagNames === 'function')
      ? doc.getElementsByTagNames(['w:p', 'p'])
      : [];
    const out = [];
    rawParas.forEach(p => {
      const pEl = pEls[p.index];
      const hasBr = pEl && Array.from(pEl.getElementsByTagName('*')).some(n => n.localName === 'br' || n.localName === 'cr');
      if (!hasBr) {
        if (p.text && p.text.trim().length > 0) out.push(p);
        return;
      }
      const rEls = Array.from(pEl.getElementsByTagName('*')).filter(n => n.localName === 'r');
      let curRuns = [];
      let curText = '';
      const flush = () => {
        const trimmed = curText.trim();
        if (trimmed.length > 0) {
          out.push(Object.assign({}, p, { text: trimmed, rawText: curText, runs: curRuns }));
        }
        curRuns = [];
        curText = '';
      };
      rEls.forEach((rEl, rIdx) => {
        const meta = (p.runs && p.runs[rIdx]) || { fontFamily: p.fontFamily, fontSize: p.fontSize, bold: p.bold, italic: p.italic, colorHex: p.colorHex, colorTheme: p.colorTheme };
        const kids = Array.from(rEl.childNodes || []).filter(n => n.nodeType === 1);
        kids.forEach(ch => {
          if (ch.localName === 't') {
            const txt = ch.textContent || '';
            curText += txt;
            curRuns.push(Object.assign({}, meta, { text: txt }));
          } else if (ch.localName === 'br' || ch.localName === 'cr') {
            flush();
          }
        });
      });
      flush();
    });
    return out;
  }

  const KNOWN_LYRIC_KEYS = [
    'em di giua bien vang',
    'nghe menh mang',
    'huong lua chin',
    'lam lung lay',
    'lam xao dong',
    'huong lua triu',
    'nhu dung day',
    'nhu mang nang',
    'cua bao nguoi nuoi lua'
  ];

  function analyzeDoc(doc) {
    const paras = expandVisualLines(doc)
      .map(p => ({ p, n: normText(p.text) }))
      .filter(x => x.n.length > 0)
      .map((x, i) => ({ p: x.p, i, n: x.n }));
    const titleKey = normText(SONG.title);
    const titleItems = paras.filter(x => x.n === titleKey);
    const title = titleItems[0] || null;
    const isSource = x =>
      /\bnguon\b/.test(x.n) ||
      x.n.includes('nguon anh') ||
      x.n.includes('nguon hinh') ||
      x.n.includes('kho anh minh hoa') ||
      x.n.includes('anh minh hoa lop tin');
    const nhac = paras.filter(x => x.n.includes('bui dinh thao') && !x.n.includes('nguyen khoa dang'));
    const loi = paras.filter(x => x.n.includes('nguyen khoa dang'));
    const sources = paras.filter(isSource);
    const lyrics = paras.filter(x => x !== title && !nhac.includes(x) && !loi.includes(x) && !sources.includes(x));
    const songLyrics = lyrics.filter(x => KNOWN_LYRIC_KEYS.some(k => x.n.includes(k)));
    const effectiveLyrics = songLyrics.length >= 4 ? songLyrics : lyrics;
    const refrains = effectiveLyrics.filter(x => x.n === titleKey);
    const endings = effectiveLyrics.filter(x => x.n.includes('cua bao nguoi nuoi lua'));
    const body = effectiveLyrics.filter(x => !refrains.includes(x) && !endings.includes(x));
    return { paras, title, nhac, loi, sources, lyrics: effectiveLyrics, allExtraLyrics: lyrics, refrains, endings, body };
  }

  const ok = (id, message) => ({ id, name: RULE_LABELS[id] || id, passed: true, message });
  const bad = (id, message) => ({ id, name: RULE_LABELS[id] || id, passed: false, message });

  function evaluateRule(doc, a, ruleId) {
    switch (ruleId) {
      case 'm1_authors': {
        if (!a.title) return bad(ruleId, 'Không tìm thấy tên bài hát “Em đi giữa biển vàng” ở đầu bài.');
        if (!a.nhac.length || !a.loi.length) return bad(ruleId, 'Bị mất dòng “Nhạc: …” hoặc “Lời: …”.');
        if (a.nhac.length > 1 || a.loi.length > 1) return bad(ruleId, 'Tác giả đang bị lặp 2 lần → em đã dùng Copy. Xóa bản thừa dưới tên bài nha!');
        const lastLyric = a.lyrics.length ? a.lyrics[a.lyrics.length - 1].i : -1;
        const nIdx = a.nhac[0].i;
        const lIdx = a.loi[0].i;
        if (nIdx > lastLyric && lIdx > lastLyric && nIdx < lIdx) {
          return ok(ruleId, 'Nhạc / Lời đã nằm cuối bài như Hình 40.');
        }
        return bad(ruleId, 'Nhạc / Lời chưa nằm cuối bài như Hình 40 (Ctrl + X → Ctrl + V).');
      }
      case 'm1_typed': {
        const bodyCount = a.body.length;
        if (bodyCount >= 8) return ok(ruleId, 'Đã có đủ các dòng lời bài hát.');
        const missing = Math.max(1, 8 - bodyCount);
        return bad(ruleId, `Còn thiếu ${missing} dòng lời bài hát.`);
      }
      case 'm1_copied': {
        if (a.endings.length >= 2) return ok(ruleId, 'Đã có đủ 2 dòng cuối “Của bao người…”.');
        const doubledInline = a.endings.some(x => (x.n.match(/cua bao nguoi nuoi lua/g) || []).length >= 2);
        if (doubledInline) return bad(ruleId, 'Cần nhấn Enter xuống dòng trước khi dán dòng “Của bao người…” thành 2 dòng riêng.');
        return bad(ruleId, 'Dòng “Của bao người nuôi lúa lớn, lúa ơi” cần có 2 dòng (Ctrl + C → Ctrl + V).');
      }
      case 'm1_lyrics': {
        const count = a.lyrics.length;
        if (count >= 12 && a.endings.length >= 2) return ok(ruleId, `Đủ ${count} dòng lời bài hát.`);
        if (a.endings.length < 2) return bad(ruleId, 'Dòng “Của bao người nuôi lúa lớn, lúa ơi” cần có 2 lần (Ctrl + C → Ctrl + V).');
        return bad(ruleId, `Mới có ${count}/12 dòng lời bài hát.`);
      }
      case 'm2_font': {
        const targets = [a.title].filter(Boolean).concat(a.lyrics, a.nhac, a.loi);
        if (!targets.length) return bad(ruleId, 'Không có chữ để kiểm tra.');
        const good = targets.filter(x => charRatio(x.p, (r, p) => runFont(r, p).includes('tahoma')) >= 0.9).length;
        return good >= Math.ceil(targets.length * 0.9)
          ? ok(ruleId, 'Cả bài đã dùng phông Tahoma.')
          : bad(ruleId, `Mới ${good}/${targets.length} dòng dùng Tahoma → Ctrl + A rồi chọn phông Tahoma.`);
      }
      case 'm2_title': {
        if (!a.title) return bad(ruleId, 'Không tìm thấy tên bài hát.');
        const sized = charRatio(a.title.p, (r, p) => { const s = runSize(r, p); return s !== null && Math.abs(s - 16) <= 0.5; }) >= 0.9;
        const bold = charRatio(a.title.p, r => !!r.bold) >= 0.9;
        const errs = [];
        if (!sized) errs.push('chưa cỡ 16');
        if (!bold) errs.push('chưa in đậm (B)');
        return errs.length ? bad(ruleId, `Tên bài hát ${errs.join(', ')}.`) : ok(ruleId, 'Tên bài hát cỡ 16, in đậm.');
      }
      case 'm2_size13': {
        if (!a.lyrics.length) return bad(ruleId, 'Không tìm thấy lời bài hát.');
        const good = a.lyrics.filter(x => charRatio(x.p, (r, p) => { const s = runSize(r, p); return s !== null && Math.abs(s - 13) <= 0.5; }) >= 0.9).length;
        return good >= Math.ceil(a.lyrics.length * 0.9)
          ? ok(ruleId, 'Lời bài hát đã cỡ 13.')
          : bad(ruleId, `Mới ${good}/${a.lyrics.length} dòng lời cỡ 13 (gõ 13 → Enter).`);
      }
      case 'm2_italic': {
        const miss = [];
        if (!a.nhac.length || charRatio(a.nhac[0].p, r => !!r.italic) < 0.9) miss.push('“Nhạc: …”');
        if (!a.loi.length || charRatio(a.loi[0].p, r => !!r.italic) < 0.9) miss.push('“Lời: …”');
        return miss.length ? bad(ruleId, `Dòng ${miss.join(' và ')} chưa in nghiêng (I).`) : ok(ruleId, '2 dòng Nhạc / Lời đã in nghiêng.');
      }
      case 'm3_title_green': {
        if (!a.title) return bad(ruleId, 'Không tìm thấy tên bài hát.');
        return charRatio(a.title.p, runColorIs(isGreenColor)) >= 0.8
          ? ok(ruleId, 'Tên bài hát màu xanh lá.')
          : bad(ruleId, 'Tên bài hát chưa màu xanh lá.');
      }
      case 'm3_refrain_orange': {
        if (a.refrains.length < 2) return bad(ruleId, 'Cần có đủ 2 dòng “Em đi giữa biển vàng,” trong lời bài hát.');
        const good = a.refrains.filter(x => charRatio(x.p, runColorIs(isOrangeColor)) >= 0.8).length;
        return good >= a.refrains.length
          ? ok(ruleId, 'Hai dòng “Em đi giữa biển vàng,” màu cam.')
          : bad(ruleId, `Mới ${good}/${a.refrains.length} dòng “Em đi giữa biển vàng,” màu cam.`);
      }
      case 'm3_body_green': {
        const greens = a.body.concat(a.nhac, a.loi);
        if (!a.body.length) return bad(ruleId, 'Không tìm thấy lời bài hát.');
        const good = greens.filter(x => charRatio(x.p, runColorIs(isGreenColor)) >= 0.8).length;
        return good >= Math.ceil(greens.length * 0.85)
          ? ok(ruleId, 'Lời bài hát và Nhạc / Lời màu xanh lá.')
          : bad(ruleId, `Mới ${good}/${greens.length} dòng (lời + Nhạc / Lời) màu xanh lá.`);
      }
      case 'm3_ending_red': {
        if (!a.endings.length) return bad(ruleId, 'Không tìm thấy dòng “Của bao người nuôi lúa lớn, lúa ơi”.');
        const good = a.endings.filter(x => charRatio(x.p, runColorIs(isRedColor)) >= 0.8).length;
        return good >= a.endings.length
          ? ok(ruleId, 'Dòng cuối “Của bao người…” màu đỏ.')
          : bad(ruleId, `Mới ${good}/${a.endings.length} dòng “Của bao người…” màu đỏ.`);
      }
      case 'm4_image':
        return hasEmbeddedImage(doc) ? ok(ruleId, 'Đã có ảnh minh họa.') : bad(ruleId, 'Chưa có ảnh (Insert → Pictures).');
      case 'm4_source': {
        if (!a.sources.length) return bad(ruleId, 'Chưa có dòng “Nguồn ảnh: Kho ảnh minh họa lớp Tin học”.');
        const lastSrc = a.sources[a.sources.length - 1];
        const lastLyricIdx = a.lyrics.length ? a.lyrics[a.lyrics.length - 1].i : -1;
        const lastNhacIdx = a.nhac.length ? a.nhac[a.nhac.length - 1].i : -1;
        const lastLoiIdx = a.loi.length ? a.loi[a.loi.length - 1].i : -1;
        const lastCoreText = Math.max(lastLyricIdx, lastNhacIdx, lastLoiIdx);
        const inlineAfterLoi = lastSrc.i === lastLoiIdx && (
          lastSrc.n.indexOf('nguon') > lastSrc.n.indexOf('nguyen khoa dang') ||
          lastSrc.n.indexOf('kho anh') > lastSrc.n.indexOf('nguyen khoa dang')
        );
        return (lastSrc.i > lastCoreText || inlineAfterLoi)
          ? ok(ruleId, 'Dòng Nguồn ảnh đã ở cuối cùng.')
          : bad(ruleId, 'Dòng Nguồn ảnh cần đặt ở cuối bài (sau dòng “Lời: …”).');
      }
      case 'bonus_square':
        return doc.hasSquareWrap ? ok(ruleId, 'Ảnh đã đặt Square.') : bad(ruleId, 'Ảnh chưa đặt Layout Options → Square.');
      default:
        return ok(ruleId, 'Hợp lệ.');
    }
  }

  async function loadDoc(file) {
    if (!window.DocxGrader || typeof window.DocxGrader.loadDocument !== 'function') {
      throw new Error('Thiếu thư viện docx-grader.js');
    }
    return window.DocxGrader.loadDocument(file);
  }

  function gradeLoaded(doc, ruleIds) {
    const a = analyzeDoc(doc);
    const details = (ruleIds || []).map(id => evaluateRule(doc, a, id));
    const passedCount = details.filter(d => d.passed).length;
    return { pass: details.length > 0 && passedCount === details.length, passedCount, totalCount: details.length, details };
  }

  /** Chấm 1 bộ tiêu chí (dùng cho Gói TV). */
  async function gradeFile(file, ruleIds) {
    try {
      const doc = await loadDoc(file);
      const res = gradeLoaded(doc, ruleIds);
      res.fileName = file.name || '';
      return res;
    } catch (err) {
      return {
        pass: false, passedCount: 0, totalCount: (ruleIds || []).length, fileName: file ? file.name : '', readError: true,
        details: [{ id: 'parse_err', name: 'Không đọc được tệp', passed: false, message: 'Không đọc được tệp .docx — mở Word nhấn Ctrl + S rồi chọn lại tệp.' }]
      };
    }
  }

  /**
   * Nhận biết tệp nộp vẫn y nguyên tệp gốc phòng máy (HS quên Ctrl + S hoặc chọn nhầm tệp chưa sửa trong Downloads):
   * Nhạc / Lời vẫn nằm ngay dưới tên bài + MỌI chữ vẫn y như tệp gốc (Tahoma 13, không đậm/nghiêng, chữ đen).
   * Chỉ cần HS đổi bất kỳ định dạng nào (kể cả làm sai chỗ) là KHÔNG báo "chưa thay đổi" để tránh nhắc nhầm.
   */
  function detectUneditedLabStarter(a) {
    if (!a || !a.title || !a.nhac.length || !a.loi.length || !a.lyrics.length) return false;
    const firstLyricIdx = a.lyrics[0].i;
    const authorsStillTop = a.nhac[0].i < firstLyricIdx && a.loi[0].i < firstLyricIdx;
    const allRunsLikeStarter = a.paras.every(x => textRunsOf(x.p).every(r => {
      const c = parseHex(r.colorHex || (x.p && x.p.colorHex));
      const size = runSize(r, x.p);
      const font = runFont(r, x.p);
      return !r.bold && !r.italic &&
        (!c || (c.r + c.g + c.b) <= 60) &&
        (size === null || Math.abs(size - 13) <= 0.5) &&
        (!font || font.includes('tahoma'));
    }));
    return authorsStillTop && allRunsLikeStarter;
  }

  /** Phòng máy: 1 lần thả tệp → chấm 3 ý độc lập của 1 bài duy nhất (+ cảnh báo tệp chưa sửa). */
  async function gradeLabTask(file) {
    try {
      const doc = await loadDoc(file);
      const a = analyzeDoc(doc);
      const details = LAB_TASK.rules.map(rule => Object.assign(evaluateRule(doc, a, rule.id), { shortLabel: rule.shortLabel }));
      const passedCount = details.filter(d => d.passed).length;
      return {
        ok: true,
        fileName: file.name || '',
        result: { pass: passedCount === details.length, passedCount, totalCount: details.length, details },
        looksUneditedStarter: passedCount === 0 && detectUneditedLabStarter(a)
      };
    } catch (err) {
      return { ok: false, fileName: file ? file.name : '', error: 'Không đọc được tệp .docx — mở Word nhấn Ctrl + S rồi chọn lại tệp.' };
    }
  }

  // =========================================================================
  // 7. SINH TỆP .DOCX OFFLINE (SimpleZipBuilder) — TỆP GỐC & 6 GÓI TV
  // =========================================================================
  function xmlEsc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function buildVariantParagraphs(variant) {
    const plain = { font: 'Times New Roman', size: 11, color: COLORS.black };
    const L = SONG.lyrics;
    const title = { text: SONG.title, kind: 'title' };
    const authors = SONG.authors.map(t => ({ text: t, kind: 'author' }));
    const lyricLine = (item) => ({ text: item.text, kind: 'lyric', role: item.role });

    let order;
    if (variant === 'lab') {
      // Tệp phòng máy: đủ 12 dòng lời (đã có sẵn 2 dòng kết), Tahoma 13 chữ đen; Nhạc / Lời nằm SAI chỗ (dưới tên bài)
      order = [title].concat(authors, L.map(lyricLine));
    } else if (variant === 'raw') {
      // Tệp gốc: đủ lời bài hát, chỉ thiếu dòng kết nhân đôi; tác giả nằm SAI chỗ (dưới tên bài)
      const partial = L.filter(x => !x.copied).map(lyricLine);
      order = [title].concat(authors, partial);
    } else if (variant === 'colored_authors_top') {
      order = [title].concat(authors, L.map(lyricLine));
    } else {
      // Đúng bố cục Hình 40: tên bài → 12 dòng lời → Nhạc / Lời ở cuối
      order = [title].concat(L.map(lyricLine), authors);
    }

    const styled = variant === 'styled' || variant === 'colored' || variant === 'colored_authors_top';
    const tahomaPlain = variant === 'tahoma_plain';
    const labPlain = variant === 'lab';
    const colored = variant === 'colored' || variant === 'colored_authors_top';

    return order.map(p => {
      const out = Object.assign({ bold: false, italic: false }, plain, { text: p.text });
      if (styled) {
        out.font = 'Tahoma';
        out.size = p.kind === 'title' ? 16 : 13;
        out.bold = p.kind === 'title';
        out.italic = p.kind === 'author';
      } else if (tahomaPlain || labPlain) {
        out.font = 'Tahoma';
        out.size = 13;
      }
      if (colored) {
        if (p.kind === 'lyric' && p.role === 'refrain') out.color = COLORS.orange;
        else if (p.kind === 'lyric' && p.role === 'ending') out.color = COLORS.red;
        else out.color = COLORS.green;
      } else if (tahomaPlain) {
        // Giữ sẵn màu cam cho 2 dòng điệp khúc để khi hoàn thiện gói khớp 100% Hình 40
        out.color = (p.kind === 'lyric' && p.role === 'refrain') ? COLORS.orange : COLORS.green;
      }
      return out;
    });
  }

  function createDocxBlob(variant) {
    if (!window.OoxmlCore || !window.OoxmlCore.SimpleZipBuilder) throw new Error('Cần ooxml-core.js để tạo tệp .docx.');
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
      '<w:pPr><w:spacing w:before="0" w:after="60"/></w:pPr>' +
      '<w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/><w:color w:val="000000"/><w:sz w:val="22"/><w:szCs w:val="22"/></w:rPr>' +
      '</w:style></w:styles>');

    const parasXml = buildVariantParagraphs(variant).map(p => {
      const sz = Math.round(p.size * 2);
      return '<w:p><w:pPr><w:spacing w:before="0" w:after="60"/></w:pPr><w:r><w:rPr>' +
        `<w:rFonts w:ascii="${p.font}" w:hAnsi="${p.font}" w:cs="${p.font}"/>` +
        (p.bold ? '<w:b/><w:bCs/>' : '') +
        (p.italic ? '<w:i/><w:iCs/>' : '') +
        `<w:color w:val="${p.color}"/><w:sz w:val="${sz}"/><w:szCs w:val="${sz}"/>` +
        `</w:rPr><w:t xml:space="preserve">${xmlEsc(p.text)}</w:t></w:r></w:p>`;
    }).join('');

    zip.addFile('word/document.xml',
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>' +
      parasXml +
      '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1418" w:header="709" w:footer="709" w:gutter="0"/></w:sectPr>' +
      '</w:body></w:document>');

    return new Blob([zip.buildUint8Array()], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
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

  function downloadDocx(variant, fileName) {
    const blob = createDocxBlob(variant);
    triggerDownload(URL.createObjectURL(blob), fileName, true);
  }

  function downloadStarterDocx() { downloadDocx('raw', 'BaoTuong_EmDiGiuaBienVang.docx'); }
  function downloadLabStarterDocx() { downloadDocx('lab', LAB_TASK.starterFileName); }

  function downloadPackageDocx(pkgId, customFileName) {
    const pkg = TV_PACKAGES.find(p => p.id === pkgId);
    if (pkg) downloadDocx(pkg.variant, customFileName || pkg.fileName);
  }

  function downloadIllustration() { triggerDownload(SONG.imagePath, SONG.imageFile, false); }

  // =========================================================================
  // 8. XUẤT API
  // =========================================================================
  window.QUESTS_DATA = {
    song: SONG,
    colors: COLORS,
    labTask: LAB_TASK,
    tvPackages: TV_PACKAGES,
    ruleLabels: RULE_LABELS,
    warmupErrors: WARMUP_ERRORS,
    reviewCards: REVIEW_CARDS,
    summaryCards: SUMMARY_CARDS,
    points: {
      labRule: 100,
      tvPackage: 300,
      tvBountyPackage: 400,
      tvVoteCorrect: 80,
      tvVoteWrong: 50,
      reviewCard: 50,
      bombPenalty: 50,
      bombCleanBonus: 30
    }
  };

  window.Bai7T2Grader = {
    normText,
    analyzeDoc,
    evaluateRule,
    gradeLoaded,
    gradeFile,
    gradeLabTask,
    detectUneditedLabStarter,
    createDocxBlob,
    buildVariantParagraphs,
    downloadStarterDocx,
    downloadLabStarterDocx,
    downloadPackageDocx,
    downloadIllustration,
    hasEmbeddedImage,
    isOrangeColor,
    isGreenColor,
    isRedColor
  };
})(typeof window !== 'undefined' ? window : globalThis);
