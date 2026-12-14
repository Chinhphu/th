/**
 * =========================================================================
 * TIN HỌC KHỐI 4 - TIẾT 16: ÔN TẬP KIỂM TRA CUỐI HỌC KÌ I (TRẮC NGHIỆM)
 * =========================================================================
 * Bám sát 100% Ma trận & Bản đặc tả Đề kiểm tra cuối Học kì I (2026 - 2027)
 * gồm 9 mạch kiến thức (Bài 1 → Bài 9) × 3 bộ = 36 câu độc lập.
 *
 * Quy tắc chia số câu phi tuyến theo số em ngồi chung máy (1 → 10 em):
 *   1 em: 12 câu | 2 em: 14 câu | 3 em: 15 câu | 4 em: 16 câu | 5 em: 18 câu
 *   6 em: 18 câu | 7 em: 20 câu | 8 em: 20 câu | 9 em: 22 câu | 10 em: 24 câu
 *   - 12 câu đầu LUÔN bốc đúng tỷ lệ Ma trận (10 câu Mức 1 + 2 câu Mức 2).
 *   - Điểm mỗi máy quy đổi chuẩn hóa về thang 0..1000 Xu theo tỷ lệ đúng
 *     để công bằng tuyệt đối khi tổng hợp điểm Tổ (Tổ Nhất, Nhì, Ba...).
 * =========================================================================
 */

(function (window) {
  'use strict';

  const QUESTION_COUNT_TABLE = {
    1: 12,
    2: 14,
    3: 15,
    4: 16,
    5: 18,
    6: 18,
    7: 20,
    8: 20,
    9: 22,
    10: 24
  };

  // 36 câu = 3 bộ đầy đủ theo đúng tỷ lệ Ma trận HKI Lớp 4 (mỗi bộ 12 câu: 10 Mức 1 + 2 Mức 2)
  const QUESTION_BANK = [
    // ==================== BÀI 1: PHẦN CỨNG VÀ PHẦN MỀM (6 câu Mức 1) ====================
    {
      id: 'b1_1',
      set: 1,
      slot: 'b1a',
      lesson: 1,
      level: 1,
      question: 'Thiết bị nào dưới đây là phần cứng của máy tính?',
      options: ['Bàn phím', 'Phần mềm PowerPoint', 'Trình duyệt Chrome', 'Trò chơi luyện gõ phím'],
      correctIdx: 0,
      explain: 'Phần cứng là các thiết bị vật lí nhìn thấy và chạm tay vào được như bàn phím, chuột, màn hình, thân máy.'
    },
    {
      id: 'b1_2',
      set: 1,
      slot: 'b1b',
      lesson: 1,
      level: 1,
      question: 'Phần mềm máy tính có vai trò gì?',
      options: [
        'Điều khiển phần cứng hoạt động và giúp con người làm việc',
        'Giữ cho màn hình không bị bụi bẩn',
        'Cung cấp nguồn điện trực tiếp cho máy tính',
        'Thay thế hoàn toàn bàn phím và chuột'
      ],
      correctIdx: 0,
      explain: 'Phần mềm là các chương trình điều khiển phần cứng và giúp người dùng soạn thảo, vẽ, trình chiếu, học tập.'
    },
    {
      id: 'b1_3',
      set: 2,
      slot: 'b1a',
      lesson: 1,
      level: 1,
      question: 'Mục nào sau đây là phần mềm máy tính?',
      options: ['Phần mềm vẽ Paint', 'Con chuột máy tính', 'Màn hình máy tính', 'Loa máy tính'],
      correctIdx: 0,
      explain: 'Paint là phần mềm ứng dụng chạy trong máy tính; chuột, màn hình và loa đều là phần cứng.'
    },
    {
      id: 'b1_4',
      set: 2,
      slot: 'b1b',
      lesson: 1,
      level: 1,
      question: 'Mối quan hệ giữa phần cứng và phần mềm máy tính là gì?',
      options: [
        'Phải có cả phần cứng và phần mềm thì máy tính mới hoạt động được',
        'Chỉ cần phần cứng là máy tính tự làm được mọi việc',
        'Chỉ cần phần mềm mà không cần màn hình hay thân máy',
        'Phần cứng và phần mềm không liên quan đến nhau'
      ],
      correctIdx: 0,
      explain: 'Phần cứng là bộ phận vật lí còn phần mềm điều khiển phần cứng; máy tính cần cả hai để hoạt động.'
    },
    {
      id: 'b1_5',
      set: 3,
      slot: 'b1a',
      lesson: 1,
      level: 1,
      question: 'Nhóm nào dưới đây gồm toàn các thiết bị phần cứng?',
      options: [
        'Màn hình, thân máy, chuột, bàn phím',
        'Word, Paint, chuột, bàn phím',
        'PowerPoint, Chrome, màn hình, loa',
        'Windows, Word, PowerPoint, Paint'
      ],
      correctIdx: 0,
      explain: 'Màn hình, thân máy, chuột và bàn phím đều là thiết bị phần cứng của máy tính.'
    },
    {
      id: 'b1_6',
      set: 3,
      slot: 'b1b',
      lesson: 1,
      level: 1,
      question: 'Nhóm nào dưới đây gồm toàn các phần mềm máy tính?',
      options: [
        'Word, PowerPoint, Paint',
        'Chuột, máy in, loa',
        'Bàn phím, Word, màn hình',
        'Thân máy, tai nghe, Chrome'
      ],
      correctIdx: 0,
      explain: 'Word, PowerPoint và Paint đều là các phần mềm máy tính.'
    },

    // ==================== BÀI 2: GÕ BÀN PHÍM ĐÚNG CÁCH (3 câu Mức 1) ====================
    {
      id: 'b2_1',
      set: 1,
      slot: 'b2',
      lesson: 2,
      level: 1,
      question: 'Khi đặt tay lên hàng phím cơ sở, hai ngón trỏ đặt lên hai phím có gai nào?',
      options: ['F và J', 'A và S', 'D và K', 'G và H'],
      correctIdx: 0,
      explain: 'Hai phím có gai là F (ngón trỏ trái) và J (ngón trỏ phải) giúp định vị tay mà không cần nhìn bàn phím.'
    },
    {
      id: 'b2_2',
      set: 2,
      slot: 'b2',
      lesson: 2,
      level: 1,
      question: 'Trên bàn phím chuẩn, hai ngón cái dùng để gõ phím nào?',
      options: ['Phím cách (Spacebar)', 'Phím Enter', 'Phím Shift', 'Phím Backspace'],
      correctIdx: 0,
      explain: 'Hai ngón cái đặt nhẹ trên phím cách (Spacebar) để gõ dấu cách giữa các từ.'
    },
    {
      id: 'b2_3',
      set: 3,
      slot: 'b2',
      lesson: 2,
      level: 1,
      question: 'Lợi ích của việc gõ bàn phím đúng cách bằng 10 ngón là gì?',
      options: [
        'Gõ nhanh hơn, chính xác hơn và ít mỏi tay',
        'Làm cho màn hình sáng hơn',
        'Giúp máy tính có thêm nhiều phần mềm',
        'Không cần bật nguồn máy tính vẫn gõ được'
      ],
      correctIdx: 0,
      explain: 'Gõ phím đúng 10 ngón giúp nhập văn bản nhanh, ít sai chính tả và bảo vệ cổ tay, mắt.'
    },

    // ==================== BÀI 3: THÔNG TIN TRÊN TRANG WEB (3 câu Mức 1) ====================
    {
      id: 'b3_1',
      set: 1,
      slot: 'b3',
      lesson: 3,
      level: 1,
      question: 'Khi rê chuột vào một siêu liên kết (link) trên trang web, con trỏ chuột thường đổi thành hình gì?',
      options: ['Hình bàn tay', 'Hình mũi tên hai chiều', 'Hình dấu cộng', 'Hình đồng hồ cát'],
      correctIdx: 0,
      explain: 'Khi trỏ vào siêu liên kết, con trỏ chuột chuyển thành hình bàn tay; nháy chuột sẽ mở trang web khác.'
    },
    {
      id: 'b3_2',
      set: 2,
      slot: 'b3',
      lesson: 3,
      level: 1,
      question: 'Trên một trang web thường có những dạng thông tin nào?',
      options: [
        'Văn bản, hình ảnh, âm thanh, video và siêu liên kết',
        'Chỉ có chữ viết đen trắng',
        'Chỉ có âm thanh, không có hình ảnh',
        'Chỉ có số và phép tính'
      ],
      correctIdx: 0,
      explain: 'Trang web kết hợp đa dạng văn bản, hình ảnh, âm thanh, video và các siêu liên kết.'
    },
    {
      id: 'b3_3',
      set: 3,
      slot: 'b3',
      lesson: 3,
      level: 1,
      question: 'Siêu liên kết trên trang web dùng để làm gì?',
      options: [
        'Chuyển nhanh đến một trang web hoặc nội dung khác khi nháy chuột',
        'Tắt nguồn máy tính ngay lập tức',
        'Xóa sạch dữ liệu trong ổ đĩa',
        'Thay đổi cỡ chữ của bàn phím'
      ],
      correctIdx: 0,
      explain: 'Siêu liên kết giúp người xem nhảy sang trang thông tin liên quan chỉ bằng một cú nháy chuột.'
    },

    // ==================== BÀI 4: TÌM KIẾM THÔNG TIN TRÊN INTERNET (3 Mức 1 + 3 Mức 2) ====================
    {
      id: 'b4_1',
      set: 1,
      slot: 'b4_m1',
      lesson: 4,
      level: 1,
      question: 'Công cụ nào dưới đây là máy tìm kiếm thông tin trên Internet?',
      options: ['Google', 'Paint', 'PowerPoint', 'UniKey'],
      correctIdx: 0,
      explain: 'Google (hoặc Bing, Cốc Cốc...) là máy tìm kiếm giúp tra cứu thông tin trên Internet.'
    },
    {
      id: 'b4_2',
      set: 2,
      slot: 'b4_m1',
      lesson: 4,
      level: 1,
      question: 'Từ khóa tìm kiếm trên Internet là gì?',
      options: [
        'Một từ hoặc cụm từ ngắn gọn liên quan đến nội dung cần tìm',
        'Mật khẩu đăng nhập vào máy tính',
        'Tên của chiếc màn hình đang sử dụng',
        'Một đoạn văn thật dài nhiều trang'
      ],
      correctIdx: 0,
      explain: 'Từ khóa là từ hoặc cụm từ ngắn gọn, sát nội dung cần tìm để máy tìm kiếm trả kết quả chính xác.'
    },
    {
      id: 'b4_3',
      set: 3,
      slot: 'b4_m1',
      lesson: 4,
      level: 1,
      question: 'Để tìm thông tin bằng máy tìm kiếm Google, em cần gõ từ khóa vào đâu?',
      options: [
        'Ô tìm kiếm rồi nhấn phím Enter',
        'Thanh đồng hồ ở góc dưới màn hình',
        'Biểu tượng thùng rác trên màn hình nền',
        'Nút tắt nguồn trên thân máy'
      ],
      correctIdx: 0,
      explain: 'Em gõ từ khóa vào ô tìm kiếm của máy tìm kiếm rồi nhấn Enter để xem danh sách kết quả.'
    },
    {
      id: 'b4_4',
      set: 1,
      slot: 'b4_m2',
      lesson: 4,
      level: 2,
      question: 'Em muốn tìm bài thơ “Chuyện cổ tích về loài người” của Xuân Quỳnh. Từ khóa nào phù hợp và cho kết quả chính xác nhất?',
      options: [
        'Bài thơ Chuyện cổ tích về loài người Xuân Quỳnh',
        'Bài thơ hay',
        'Chuyện cổ tích',
        'Loài người'
      ],
      correctIdx: 0,
      explain: 'Từ khóa nêu rõ tên bài thơ và tác giả giúp máy tìm kiếm trả kết quả chính xác ngay đầu trang.'
    },
    {
      id: 'b4_5',
      set: 2,
      slot: 'b4_m2',
      lesson: 4,
      level: 2,
      question: 'Em muốn tìm hình ảnh về các loài hoa ngày Tết ở miền Nam. Từ khóa nào sau đây hợp lí nhất?',
      options: [
        'Hình ảnh hoa ngày Tết miền Nam',
        'Bông hoa đẹp',
        'Miền Nam',
        'Ngày lễ trong năm'
      ],
      correctIdx: 0,
      explain: 'Từ khóa đủ ý (hình ảnh + hoa ngày Tết + miền Nam) giúp lọc đúng kết quả em cần.'
    },
    {
      id: 'b4_6',
      set: 3,
      slot: 'b4_m2',
      lesson: 4,
      level: 2,
      question: 'Em cần tìm thông tin về cách phòng tránh bệnh cúm mùa ở trẻ em. Từ khóa nào tìm nhanh và đúng nhất?',
      options: [
        'Cách phòng tránh bệnh cúm mùa ở trẻ em',
        'Bệnh thường gặp',
        'Trẻ em đi học',
        'Thời tiết các mùa'
      ],
      correctIdx: 0,
      explain: 'Từ khóa rõ chủ đề (phòng tránh + bệnh cúm mùa + trẻ em) tránh kết quả lan man.'
    },

    // ==================== BÀI 5: THAO TÁC VỚI TỆP VÀ THƯ MỤC (3 câu Mức 1) ====================
    {
      id: 'b5_1',
      set: 1,
      slot: 'b5',
      lesson: 5,
      level: 1,
      question: 'Để đổi tên một tệp hoặc thư mục trong Windows, em chọn lệnh nào sau khi nháy chuột phải?',
      options: ['Rename', 'Delete', 'Copy', 'Paste'],
      correctIdx: 0,
      explain: 'Rename dùng để đổi tên; Copy để sao chép; Paste để dán; Delete để xóa.'
    },
    {
      id: 'b5_2',
      set: 2,
      slot: 'b5',
      lesson: 5,
      level: 1,
      question: 'Để sao chép một tệp sang thư mục khác (giữ nguyên tệp ở vị trí cũ), em dùng cặp lệnh nào?',
      options: ['Copy và Paste', 'Cut và Delete', 'Rename và Delete', 'New và Close'],
      correctIdx: 0,
      explain: 'Copy (sao chép) kết hợp Paste (dán) tạo thêm bản sao ở thư mục mới và vẫn giữ bản gốc.'
    },
    {
      id: 'b5_3',
      set: 3,
      slot: 'b5',
      lesson: 5,
      level: 1,
      question: 'Để di chuyển hẳn một tệp từ thư mục này sang thư mục khác, em dùng cặp lệnh nào?',
      options: ['Cut và Paste', 'Copy và Rename', 'Delete và Rename', 'Copy và Delete'],
      correctIdx: 0,
      explain: 'Cut (cắt) rồi Paste (dán) giúp chuyển tệp sang vị trí mới mà không để lại bản cũ.'
    },

    // ==================== BÀI 6: SỬ DỤNG PHẦN MỀM KHI ĐƯỢC PHÉP (3 Mức 1 + 3 Mức 2) ====================
    {
      id: 'b6_1',
      set: 1,
      slot: 'b6_m1',
      lesson: 6,
      level: 1,
      question: 'Phần mềm miễn phí là phần mềm như thế nào?',
      options: [
        'Người dùng được sử dụng mà không phải trả tiền mua',
        'Phần mềm bắt buộc phải mua bản quyền bằng tiền',
        'Phần mềm chỉ dùng được khi bị bẻ khóa trái phép',
        'Phần mềm không chạy được trên máy tính'
      ],
      correctIdx: 0,
      explain: 'Phần mềm miễn phí cho phép người dùng tải và sử dụng hợp pháp mà không tốn phí.'
    },
    {
      id: 'b6_2',
      set: 2,
      slot: 'b6_m1',
      lesson: 6,
      level: 1,
      question: 'Phần mềm không miễn phí (có bản quyền trả phí) có đặc điểm nào?',
      options: [
        'Phải mua bản quyền hoặc được tác giả cho phép mới được sử dụng',
        'Ai cũng có thể tự ý bẻ khóa để dùng thoải mái',
        'Luôn tự động có sẵn trong mọi chiếc USB',
        'Không có tác giả hay nhà sản xuất'
      ],
      correctIdx: 0,
      explain: 'Phần mềm không miễn phí cần mua quyền sử dụng hợp pháp để tôn trọng công sức tác giả.'
    },
    {
      id: 'b6_3',
      set: 3,
      slot: 'b6_m1',
      lesson: 6,
      level: 1,
      question: 'Phát biểu nào sau đây đúng về bản quyền phần mềm?',
      options: [
        'Chỉ sử dụng phần mềm miễn phí hoặc phần mềm có bản quyền hợp pháp',
        'Nên tìm bản bẻ khóa trên mạng để khỏi tốn tiền',
        'Sao chép phần mềm trả phí cho cả lớp dùng chung là đúng quy định',
        'Phần mềm nào trên Internet cũng là miễn phí hết'
      ],
      correctIdx: 0,
      explain: 'Sử dụng phần mềm có bản quyền hoặc miễn phí hợp pháp giúp máy an toàn và tôn trọng pháp luật.'
    },
    {
      id: 'b6_4',
      set: 1,
      slot: 'b6_m2',
      lesson: 6,
      level: 2,
      question: 'Bạn An thấy một phần mềm vẽ tranh rất đẹp nhưng yêu cầu trả phí. Cách ứng xử nào của An là đúng quy định?',
      options: [
        'Hỏi ý kiến ba mẹ để mua bản quyền hoặc chọn phần mềm vẽ miễn phí khác',
        'Tìm trang web lạ tải bản bẻ khóa về cài vào máy',
        'Nhờ bạn sao chép lậu từ máy khác sang USB để dùng',
        'Tự ý tải đại tệp không rõ nguồn gốc về chạy thử'
      ],
      correctIdx: 0,
      explain: 'Hỏi người lớn mua bản quyền hoặc dùng phần mềm miễn phí hợp pháp vừa đúng luật vừa tránh vi-rút.'
    },
    {
      id: 'b6_5',
      set: 2,
      slot: 'b6_m2',
      lesson: 6,
      level: 2,
      question: 'Một người bạn gửi cho em đường link tải “bản bẻ khóa” của phần mềm học tiếng Anh trả phí. Em nên làm gì?',
      options: [
        'Từ chối không tải vì vi phạm bản quyền và dễ nhiễm vi-rút máy tính',
        'Tải ngay về máy và gửi tiếp cho các bạn khác trong lớp',
        'Cài thử vào máy tính phòng máy ở trường',
        'Tắt phần mềm diệt vi-rút để cài cho nhanh'
      ],
      correctIdx: 0,
      explain: 'Bản bẻ khóa vừa vi phạm bản quyền phần mềm vừa thường ẩn chứa mã độc gây hại cho máy tính.'
    },
    {
      id: 'b6_6',
      set: 3,
      slot: 'b6_m2',
      lesson: 6,
      level: 2,
      question: 'Khi cần một phần mềm hỗ trợ học tập trên máy tính ở nhà, cách làm nào an toàn và đúng quy định nhất?',
      options: [
        'Nhờ ba mẹ hoặc thầy cô tải phần mềm miễn phí uy tín hoặc mua bản quyền',
        'Bấm vào mọi quảng cáo tải miễn phí hiện lên trên web',
        'Cài bản sao chép không có phép của tác giả',
        'Tải phần mềm lạ không biết tên tác giả'
      ],
      correctIdx: 0,
      explain: 'Tải từ nguồn chính thức, có sự đồng ý của người lớn và tôn trọng bản quyền là thói quen sử dụng công nghệ đúng đắn.'
    },

    // ==================== BÀI 7: TẠO BÀI TRÌNH CHIẾU (3 câu Mức 1) ====================
    {
      id: 'b7_1',
      set: 1,
      slot: 'b7',
      lesson: 7,
      level: 1,
      question: 'Trong PowerPoint, để thêm một trang chiếu mới, em chọn nút lệnh nào trên thẻ Home?',
      options: ['New Slide', 'Font Color', 'Save', 'Transitions'],
      correctIdx: 0,
      explain: 'Nút New Slide (trên thẻ Home) dùng để chèn thêm một trang chiếu mới vào bài trình chiếu.'
    },
    {
      id: 'b7_2',
      set: 2,
      slot: 'b7',
      lesson: 7,
      level: 1,
      question: 'Để lưu bài trình chiếu PowerPoint, em có thể dùng tổ hợp phím nhanh nào?',
      options: ['Ctrl + S', 'Ctrl + P', 'Ctrl + Z', 'Alt + F4'],
      correctIdx: 0,
      explain: 'Tổ hợp phím Ctrl + S (hoặc biểu tượng đĩa mềm 💾 / File → Save) dùng để lưu tệp.'
    },
    {
      id: 'b7_3',
      set: 3,
      slot: 'b7',
      lesson: 7,
      level: 1,
      question: 'Trong phần mềm PowerPoint, phần mềm này dùng để làm gì?',
      options: [
        'Tạo và trình chiếu các trang chiếu phục vụ thuyết trình',
        'Luyện gõ bàn phím bằng 10 ngón',
        'Tìm kiếm thông tin trên mạng Internet',
        'Diệt vi-rút cho ổ đĩa cứng'
      ],
      correctIdx: 0,
      explain: 'PowerPoint là phần mềm trình chiếu giúp tạo các trang chiếu có chữ, ảnh và hiệu ứng.'
    },

    // ==================== BÀI 8: ĐỊNH DẠNG VĂN BẢN TRÊN TRANG CHIẾU (3 câu Mức 1) ====================
    {
      id: 'b8_1',
      set: 1,
      slot: 'b8',
      lesson: 8,
      level: 1,
      question: 'Trong PowerPoint, nút lệnh B, I, U trên thẻ Home có chức năng lần lượt là gì?',
      options: [
        'In đậm, in nghiêng, gạch chân',
        'Đổi màu chữ, tăng cỡ chữ, xóa chữ',
        'Chèn ảnh, thêm trang mới, lưu tệp',
        'Căn trái, căn giữa, căn phải'
      ],
      correctIdx: 0,
      explain: 'B (Bold) là in đậm, I (Italic) là in nghiêng, U (Underline) là gạch chân văn bản.'
    },
    {
      id: 'b8_2',
      set: 2,
      slot: 'b8',
      lesson: 8,
      level: 1,
      question: 'Trước khi đổi cỡ chữ, màu chữ hoặc kiểu chữ cho một dòng văn bản trên trang chiếu, em cần làm gì đầu tiên?',
      options: [
        'Chọn (bôi đen) phần văn bản cần định dạng',
        'Đóng phần mềm PowerPoint lại',
        'Xóa hết dòng chữ đó đi',
        'Nhấn phím F5 để trình chiếu'
      ],
      correctIdx: 0,
      explain: 'Luôn phải bôi đen (chọn) đoạn chữ cần định dạng rồi mới bấm nút đổi phông, cỡ, màu hoặc B/I/U.'
    },
    {
      id: 'b8_3',
      set: 3,
      slot: 'b8',
      lesson: 8,
      level: 1,
      question: 'Trong PowerPoint, nút lệnh Font Color (chữ A có gạch màu bên dưới) dùng để làm gì?',
      options: [
        'Thay đổi màu chữ',
        'Tạo danh sách gạch đầu dòng',
        'Thêm hiệu ứng chuyển trang',
        'Đổi phông chữ sang in nghiêng'
      ],
      correctIdx: 0,
      explain: 'Nút Font Color (biểu tượng chữ A có vạch màu) dùng để đổi màu sắc cho phần chữ đang chọn.'
    },

    // ==================== BÀI 9: HIỆU ỨNG CHUYỂN TRANG (3 câu Mức 1) ====================
    {
      id: 'b9_1',
      set: 1,
      slot: 'b9',
      lesson: 9,
      level: 1,
      question: 'Hiệu ứng chuyển trang chiếu có tác dụng gì?',
      options: [
        'Làm bài trình chiếu thêm sinh động, hấp dẫn và thu hút người xem',
        'Tự động sửa lỗi chính tả tiếng Việt',
        'Tăng dung lượng ổ cứng của máy tính',
        'Thay thế hoàn toàn nội dung chữ trên trang chiếu'
      ],
      correctIdx: 0,
      explain: 'Hiệu ứng chuyển trang tạo sự chuyển tiếp mượt mà giữa các trang chiếu, giúp bài thuyết trình cuốn hút hơn.'
    },
    {
      id: 'b9_2',
      set: 2,
      slot: 'b9',
      lesson: 9,
      level: 1,
      question: 'Để chọn hiệu ứng chuyển trang trong PowerPoint, em mở dải lệnh (thẻ) nào?',
      options: ['Transitions', 'Insert', 'Design', 'Review'],
      correctIdx: 0,
      explain: 'Dải lệnh Transitions chứa nhóm Transition to This Slide để chọn kiểu hiệu ứng chuyển trang.'
    },
    {
      id: 'b9_3',
      set: 3,
      slot: 'b9',
      lesson: 9,
      level: 1,
      question: 'Để xem thử hiệu ứng chuyển trang trên toàn màn hình, em nhấn phím nào?',
      options: ['Phím F5', 'Phím Backspace', 'Phím Caps Lock', 'Phím Delete'],
      correctIdx: 0,
      explain: 'Nhấn F5 để bắt đầu trình chiếu toàn màn hình từ trang đầu tiên và kiểm tra hiệu ứng.'
    }
  ];

  // Hàm băm tạo seed ổn định theo tên nhóm/máy để F5 không đổi đề nhưng máy kế bên khác đề
  function hashSeed(str) {
    let h = 2166136261 >>> 0;
    const s = String(str || 'k4t16');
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
    return QUESTION_COUNT_TABLE[n] || 12;
  }

  // Tạo bản câu hỏi đã xáo trộn thứ tự đáp án A/B/C/D theo seed riêng từng máy
  function prepareQuestion(rawQ, rng) {
    const indexed = rawQ.options.map((text, idx) => ({
      text,
      isCorrect: idx === rawQ.correctIdx
    }));
    const shuffled = shuffleWithRng(indexed, rng);
    return {
      id: rawQ.id,
      lesson: rawQ.lesson,
      level: rawQ.level,
      slot: rawQ.slot,
      question: rawQ.question,
      options: shuffled.map(x => x.text),
      correctIdx: shuffled.findIndex(x => x.isCorrect),
      explain: rawQ.explain
    };
  }

  // Bốc đề phân tầng theo Ma trận: 12 câu đầu luôn đủ 12 slot Ma trận, câu 13..24 bốc tiếp vòng 2 không trùng
  function buildQuizForGroup(memberCount, seedKey, existingIds) {
    const targetCount = getQuestionCountForGroup(memberCount);
    const rng = createRng(seedKey || 'default');
    const alreadyIds = Array.isArray(existingIds) ? existingIds.slice() : [];
    const usedSet = new Set(alreadyIds);

    // Nếu đã có danh sách câu sẵn (trường hợp thêm bạn vào máy đang làm dở), chỉ bốc thêm số câu còn thiếu
    const needed = Math.max(0, targetCount - alreadyIds.length);
    if (needed === 0) return [];

    // Nhóm câu theo 12 slot Ma trận
    const slotOrder = ['b1a', 'b1b', 'b2', 'b3', 'b4_m1', 'b4_m2', 'b5', 'b6_m1', 'b6_m2', 'b7', 'b8', 'b9'];
    const bySlot = {};
    slotOrder.forEach(sl => {
      bySlot[sl] = shuffleWithRng(
        QUESTION_BANK.filter(q => q.slot === sl && !usedSet.has(q.id)),
        rng
      );
    });

    const pickedRaw = [];
    // Vòng 1 & Vòng 2: mỗi vòng lấy 1 câu mỗi slot để giữ tỷ lệ Ma trận đều nhất
    for (let round = 0; round < 3 && pickedRaw.length < needed; round++) {
      const roundSlots = shuffleWithRng(slotOrder, rng);
      for (let i = 0; i < roundSlots.length && pickedRaw.length < needed; i++) {
        const pool = bySlot[roundSlots[i]];
        if (pool && pool.length > 0) {
          const q = pool.shift();
          pickedRaw.push(q);
          usedSet.add(q.id);
        }
      }
    }

    return pickedRaw.map(raw => prepareQuestion(raw, rng));
  }

  // Lấy bộ 12 câu cố định (1, 2 hoặc 3) dùng cho chế độ chiếu trên TV
  function getTvQuestionSet(setNo) {
    const target = Number(setNo) === 2 ? 2 : (Number(setNo) === 3 ? 3 : 1);
    const rawList = QUESTION_BANK.filter(q => q.set === target);
    const rng = createRng(`tv_set_${target}`);
    return rawList.map(raw => prepareQuestion(raw, rng));
  }

  // Quy đổi điểm công bằng thang 0..1000 Xu bất kể máy làm 12 hay 24 câu
  function computeNormalizedScore(correctCount, totalCount) {
    const total = Math.max(1, Number(totalCount) || 1);
    const correct = Math.max(0, Math.min(total, Number(correctCount) || 0));
    return Math.round((correct / total) * 1000);
  }

  window.QUESTS_DATA = {
    lessonKey: 'K4_T16',
    title: 'Ôn tập kiểm tra cuối Học kì I',
    questionCountTable: QUESTION_COUNT_TABLE,
    warmup: {
      badge: 'Khởi động · 3 phút',
      question: 'Tuần sau lớp mình kiểm tra cuối Học kì I môn Tin học. Theo em, bài kiểm tra gồm mấy phần chính?',
      answer: 'Gồm 2 phần chính: Trắc nghiệm lý thuyết (6 điểm – 12 câu từ Bài 1 đến Bài 9) và Thực hành trên máy tính (4 điểm – Thư mục & PowerPoint).'
    },
    notebook: {
      title: 'ÔN TẬP KIỂM TRA CUỐI HỌC KÌ I',
      content: ''
    },
    summaryCards: [
      {
        badge: 'Ghi nhớ 1',
        title: 'Phần cứng – Phần mềm & Phím gõ',
        desc: 'Phần cứng nhìn thấy, chạm được (chuột, bàn phím, màn hình); phần mềm điều khiển phần cứng (Word, PowerPoint, Paint). Hai phím có gai đặt ngón trỏ là <b>F</b> và <b>J</b>.',
        color: '#2563eb',
        bg: '#dbeafe'
      },
      {
        badge: 'Ghi nhớ 2',
        title: 'Tìm kiếm & Bản quyền phần mềm',
        desc: 'Chọn <b>từ khóa ngắn gọn, đúng trọng tâm</b>. Chỉ dùng phần mềm <b>miễn phí uy tín</b> hoặc <b>có bản quyền hợp pháp</b>, tuyệt đối không tải bản bẻ khóa.',
        color: '#16a34a',
        bg: '#dcfce7'
      },
      {
        badge: 'Ghi nhớ 3',
        title: 'Tệp, Thư mục & PowerPoint',
        desc: '<b>Rename</b> (đổi tên), <b>Copy/Cut + Paste</b> (sao chép/di chuyển). Trong PowerPoint: <b>bôi đen</b> trước khi định dạng (B, I, U, màu chữ); chọn hiệu ứng ở thẻ <b>Transitions</b> và bấm <b>F5</b> để kiểm tra.',
        color: '#ea580c',
        bg: '#ffedd5'
      }
    ],
    questionBank: QUESTION_BANK
  };

  window.LESSON_QUESTS_META = {
    subjectId: 'tin-hoc',
    key: 'K4_T16',
    grade: 4,
    lesson: '16',
    title: 'Ôn tập kiểm tra cuối Học kì I'
  };

  window.K4T16Quiz = {
    QUESTION_COUNT_TABLE,
    QUESTION_BANK,
    getQuestionCountForGroup,
    buildQuizForGroup,
    getTvQuestionSet,
    computeNormalizedScore
  };
})(window);
