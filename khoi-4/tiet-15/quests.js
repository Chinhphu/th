/**
 * =========================================================================
 * TIN HỌC KHỐI 4 - TIẾT 15: ÔN TẬP KIỂM TRA CUỐI HỌC KÌ I (TRẮC NGHIỆM)
 * =========================================================================
 * Bám sát 100% Ma trận & Bản đặc tả Đề kiểm tra cuối Học kì I (2026 - 2027)
 * gồm 9 mạch kiến thức (Bài 1 → Bài 9) × 9 bộ = 108 câu hỏi độc lập.
 *
 * Quy tắc chia số câu theo số em ngồi chung máy (1 → 10 em):
 *   1 em: 30 câu | 2 em: 36 câu | 3 em: 39 câu | 4 em: 44 câu | 5 em: 45 câu
 *   6 em: 48 câu | 7 em: 52 câu | 8 em: 56 câu | 9 em: 58 câu | 10 em: 60 câu
 *   - Mỗi vòng 12 câu LUÔN bốc ngẫu nhiên đủ 12 slot Ma trận (10 Mức 1 + 2 Mức 2).
 *   - Khi làm lại nhiều lượt, ưu tiên bốc câu chưa gặp từ kho 108 câu + xáo mới A/B/C/D.
 *   - Điểm mỗi máy quy đổi chuẩn hóa về thang 0..1000 Xu theo tỷ lệ đúng
 *     và tự động giữ kết quả cao nhất để công bằng khi tổng hợp điểm Tổ.
 * =========================================================================
 */

(function (window) {
  'use strict';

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

  // 108 câu = 9 bộ đầy đủ theo đúng tỷ lệ Ma trận HKI Lớp 4 (mỗi bộ 12 câu: 10 Mức 1 + 2 Mức 2)
  const QUESTION_BANK = [
    // ==================== BÀI 1: PHẦN CỨNG VÀ PHẦN MỀM (18 câu Mức 1: 9 b1a + 9 b1b) ====================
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
    {
      id: 'b1_7',
      set: 4,
      slot: 'b1a',
      lesson: 1,
      level: 1,
      question: 'Thiết bị phần cứng nào dùng để hiển thị hình ảnh và chữ viết của máy tính ra bên ngoài?',
      options: ['Màn hình', 'Bàn phím', 'Chuột máy tính', 'Micro'],
      correctIdx: 0,
      explain: 'Màn hình là thiết bị phần cứng xuất thông tin dưới dạng hình ảnh và văn bản cho người dùng xem.'
    },
    {
      id: 'b1_8',
      set: 4,
      slot: 'b1b',
      lesson: 1,
      level: 1,
      question: 'Khi máy tính đang hoạt động, thao tác nào sau đây có thể gây hỏng phần cứng hoặc mất dữ liệu?',
      options: [
        'Rút dây nguồn đột ngột khi chưa tắt máy đúng cách',
        'Lưu tệp bài làm bằng tổ hợp phím Ctrl + S',
        'Đóng các phần mềm đang mở trước khi tắt máy',
        'Chọn Start → Power → Shut down để tắt máy'
      ],
      correctIdx: 0,
      explain: 'Ngắt điện đột ngột khi máy đang chạy có thể gây lỗi hệ điều hành, hỏng ổ cứng và mất bài đang làm.'
    },
    {
      id: 'b1_9',
      set: 5,
      slot: 'b1a',
      lesson: 1,
      level: 1,
      question: 'Trong các mục sau, đâu là một phần mềm hệ điều hành phổ biến trên máy tính?',
      options: ['Windows', 'Thân máy', 'Máy in', 'Tai nghe'],
      correctIdx: 0,
      explain: 'Windows là hệ điều hành — phần mềm nền tảng quản lí toàn bộ hoạt động của máy tính.'
    },
    {
      id: 'b1_10',
      set: 5,
      slot: 'b1b',
      lesson: 1,
      level: 1,
      question: 'Cách tắt máy tính an toàn để bảo vệ cả phần cứng và phần mềm là gì?',
      options: [
        'Lưu bài, đóng phần mềm rồi chọn Start → Power → Shut down',
        'Bấm giữ nút nguồn thật mạnh ngay lập tức',
        'Rút phích cắm điện ra khỏi ổ cắm',
        'Chỉ tắt nút nguồn trên màn hình rồi đi về'
      ],
      correctIdx: 0,
      explain: 'Tắt máy bằng lệnh Shut down giúp máy tính đóng an toàn các chương trình và bảo vệ linh kiện.'
    },
    {
      id: 'b1_11',
      set: 6,
      slot: 'b1a',
      lesson: 1,
      level: 1,
      question: 'Bộ phận phần cứng nào chứa bộ xử lí và bộ nhớ để xử lí thông tin của máy tính để bàn?',
      options: ['Thân máy', 'Bàn phím', 'Loa máy tính', 'Chuột máy tính'],
      correctIdx: 0,
      explain: 'Thân máy chứa bộ xử lí trung tâm (CPU), bộ nhớ và nhiều linh kiện quan trọng để xử lí thông tin.'
    },
    {
      id: 'b1_12',
      set: 6,
      slot: 'b1b',
      lesson: 1,
      level: 1,
      question: 'Nếu một chiếc máy tính mới lắp chỉ có phần cứng mà chưa cài hệ điều hành và phần mềm thì điều gì xảy ra?',
      options: [
        'Máy tính không thể hoạt động để phục vụ người dùng học tập hay làm việc',
        'Máy tính vẫn tự soạn thảo văn bản bình thường',
        'Máy tính tự mở được PowerPoint và Paint',
        'Máy tính chạy nhanh gấp đôi bình thường'
      ],
      correctIdx: 0,
      explain: 'Không có phần mềm điều khiển thì phần cứng máy tính không thể thực hiện công việc nào.'
    },
    {
      id: 'b1_13',
      set: 7,
      slot: 'b1a',
      lesson: 1,
      level: 1,
      question: 'Phần mềm nào dưới đây giúp em gõ chữ tiếng Việt có dấu trên máy tính?',
      options: ['UniKey', 'Chuột quang', 'Màn hình LED', 'Bàn phím cơ'],
      correctIdx: 0,
      explain: 'UniKey là phần mềm hỗ trợ gõ tiếng Việt (kiểu Telex hoặc VNI) trên máy tính.'
    },
    {
      id: 'b1_14',
      set: 7,
      slot: 'b1b',
      lesson: 1,
      level: 1,
      question: 'Điều gì xảy ra nếu bàn phím hoặc chuột của máy tính bị hỏng?',
      options: [
        'Người dùng gặp khó khăn khi nhập lệnh để điều khiển phần mềm',
        'Phần mềm Word và Paint sẽ tự biến mất khỏi ổ đĩa',
        'Màn hình sẽ đổi sang màu đen vĩnh viễn',
        'Không ảnh hưởng gì vì phần mềm tự hiểu suy nghĩ của người dùng'
      ],
      correctIdx: 0,
      explain: 'Chuột và bàn phím là thiết bị phần cứng giúp con người ra lệnh cho phần mềm làm việc.'
    },
    {
      id: 'b1_15',
      set: 8,
      slot: 'b1a',
      lesson: 1,
      level: 1,
      question: 'Thiết bị phần cứng nào giúp phát ra âm thanh khi em nghe nhạc hoặc xem video bài giảng?',
      options: ['Loa hoặc tai nghe', 'Phần mềm Word', 'Phần mềm Paint', 'Bàn phím'],
      correctIdx: 0,
      explain: 'Loa và tai nghe là các thiết bị phần cứng dùng để đưa âm thanh từ máy tính ra ngoài.'
    },
    {
      id: 'b1_16',
      set: 8,
      slot: 'b1b',
      lesson: 1,
      level: 1,
      question: 'Thói quen nào dưới đây giúp bảo vệ phần cứng máy tính bền lâu và an toàn?',
      options: [
        'Giữ tay khô sạch, không ăn uống hay để cốc nước gần bàn phím',
        'Gõ thật mạnh lên bàn phím và đập chuột xuống bàn',
        'Che kín các khe tản nhiệt của thân máy bằng sách vở',
        'Tự ý tháo vỏ thân máy khi máy đang cắm điện'
      ],
      correctIdx: 0,
      explain: 'Nước và vụn thức ăn rất dễ làm chập, hỏng bàn phím và linh kiện điện tử bên trong máy tính.'
    },
    {
      id: 'b1_17',
      set: 9,
      slot: 'b1a',
      lesson: 1,
      level: 1,
      question: 'Trình duyệt web Google Chrome hoặc Microsoft Edge thuộc loại nào?',
      options: ['Phần mềm', 'Phần cứng', 'Thiết bị lưu trữ', 'Thiết bị nguồn điện'],
      correctIdx: 0,
      explain: 'Chrome và Edge là các phần mềm trình duyệt web giúp người dùng truy cập Internet.'
    },
    {
      id: 'b1_18',
      set: 9,
      slot: 'b1b',
      lesson: 1,
      level: 1,
      question: 'Điểm khác nhau cơ bản giữa phần cứng và phần mềm là gì?',
      options: [
        'Phần cứng là thiết bị vật lí nhìn thấy, chạm được; phần mềm là chương trình chạy bên trong máy',
        'Phần cứng có thể chạy được còn phần mềm thì không',
        'Phần mềm cầm nắm được bằng tay còn phần cứng thì không',
        'Phần cứng và phần mềm là hai tên gọi khác nhau của cùng một bộ phận'
      ],
      correctIdx: 0,
      explain: 'Ta nhìn thấy và chạm được vào phần cứng, còn phần mềm là các chương trình điều khiển phần cứng hoạt động.'
    },

    // ==================== BÀI 2: GÕ BÀN PHÍM ĐÚNG CÁCH (9 câu Mức 1) ====================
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
    {
      id: 'b2_4',
      set: 4,
      slot: 'b2',
      lesson: 2,
      level: 1,
      question: 'Hàng phím cơ sở trên bàn phím chứa những phím chữ cái nào theo thứ tự từ trái sang phải?',
      options: [
        'A, S, D, F, G, H, J, K, L',
        'Q, W, E, R, T, Y, U, I, O, P',
        'Z, X, C, V, B, N, M',
        '1, 2, 3, 4, 5, 6, 7, 8, 9, 0'
      ],
      correctIdx: 0,
      explain: 'Hàng phím cơ sở (nằm giữa hàng trên Q-P và hàng dưới Z-M) gồm dãy phím A, S, D, F, G, H, J, K, L.'
    },
    {
      id: 'b2_5',
      set: 5,
      slot: 'b2',
      lesson: 2,
      level: 1,
      question: 'Khi đặt tay đúng ở hàng phím cơ sở, bốn ngón tay trái (từ ngón út đến ngón trỏ) đặt lên các phím nào?',
      options: ['A, S, D, F', 'Q, W, E, R', 'J, K, L, ;', 'Z, X, C, V'],
      correctIdx: 0,
      explain: 'Bàn tay trái đặt lần lượt: ngón út (A), áp út (S), ngón giữa (D), ngón trỏ (F).'
    },
    {
      id: 'b2_6',
      set: 6,
      slot: 'b2',
      lesson: 2,
      level: 1,
      question: 'Khi đặt tay đúng ở hàng phím cơ sở, bốn ngón tay phải (từ ngón trỏ đến ngón út) đặt lên các phím nào?',
      options: ['J, K, L, ;', 'A, S, D, F', 'U, I, O, P', 'G, H, J, K'],
      correctIdx: 0,
      explain: 'Bàn tay phải đặt lần lượt: ngón trỏ (J), ngón giữa (K), áp út (L), ngón út (;).'
    },
    {
      id: 'b2_7',
      set: 7,
      slot: 'b2',
      lesson: 2,
      level: 1,
      question: 'Sau khi vươn ngón tay lên hàng phím trên hoặc xuống hàng phím dưới để gõ một chữ, em cần làm gì?',
      options: [
        'Đưa ngón tay quay trở về vị trí xuất phát trên hàng phím cơ sở',
        'Giữ nguyên ngón tay ở hàng phím đó cho đến hết bài',
        'Nhấc cả hai bàn tay ra khỏi bàn phím',
        'Dùng một ngón trỏ duy nhất để gõ các phím tiếp theo'
      ],
      correctIdx: 0,
      explain: 'Luôn đưa ngón tay trở về hàng phím cơ sở sau khi gõ để giữ đúng nhịp và không bị lạc vị trí phím.'
    },
    {
      id: 'b2_8',
      set: 8,
      slot: 'b2',
      lesson: 2,
      level: 1,
      question: 'Phím nào trên khu vực chính của bàn phím giúp em xuống dòng khi soạn thảo văn bản?',
      options: ['Phím Enter', 'Phím Spacebar', 'Phím Caps Lock', 'Phím Esc'],
      correctIdx: 0,
      explain: 'Phím Enter dùng để kết thúc đoạn văn và xuống dòng mới (hoặc xác nhận lệnh).'
    },
    {
      id: 'b2_9',
      set: 9,
      slot: 'b2',
      lesson: 2,
      level: 1,
      question: 'Khi luyện gõ bàn phím bằng 10 ngón, tư thế và thói quen nào sau đây là đúng nhất?',
      options: [
        'Ngồi thẳng lưng, cổ tay thả lỏng, tập nhìn lên màn hình thay vì cúi nhìn bàn phím',
        'Cúi sát mặt xuống bàn phím để tìm từng chữ cái',
        'Nằm dài lên bàn và chỉ dùng hai ngón trỏ để mổ phím',
        'Đặt hai cổ tay cứng đờ và ấn thật mạnh vào từng phím'
      ],
      correctIdx: 0,
      explain: 'Tư thế thẳng lưng và hạn chế nhìn bàn phím giúp bảo vệ cột sống, mắt và tăng tốc độ gõ 10 ngón.'
    },

    // ==================== BÀI 3: THÔNG TIN TRÊN TRANG WEB (9 câu Mức 1) ====================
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
    {
      id: 'b3_4',
      set: 4,
      slot: 'b3',
      lesson: 3,
      level: 1,
      question: 'Phần mềm nào dưới đây dùng để mở và xem các trang web trên Internet?',
      options: ['Trình duyệt web (Chrome, Edge, Cốc Cốc...)', 'Phần mềm vẽ Paint', 'Phần mềm PowerPoint', 'Phần mềm gõ tiếng Việt UniKey'],
      correctIdx: 0,
      explain: 'Để truy cập và xem các trang web, em cần mở một trình duyệt web như Google Chrome, Microsoft Edge hoặc Cốc Cốc.'
    },
    {
      id: 'b3_5',
      set: 5,
      slot: 'b3',
      lesson: 3,
      level: 1,
      question: 'Khi đã biết địa chỉ một trang web (ví dụ: thieunien.vn), em gõ địa chỉ đó vào đâu để mở trang?',
      options: [
        'Thanh địa chỉ của trình duyệt rồi nhấn phím Enter',
        'Thanh đồng hồ ở góc dưới bên phải màn hình',
        'Tên của thư mục Documents trên máy tính',
        'Hộp thoại đổi tên tệp trong Windows'
      ],
      correctIdx: 0,
      explain: 'Thanh địa chỉ ở phía trên trình duyệt dùng để nhập địa chỉ trang web cần truy cập.'
    },
    {
      id: 'b3_6',
      set: 6,
      slot: 'b3',
      lesson: 3,
      level: 1,
      question: 'Trên thanh công cụ của trình duyệt web, nút mũi tên quay sang trái (Back) dùng để làm gì?',
      options: [
        'Quay lại trang web vừa xem ngay trước đó',
        'Đóng toàn bộ cửa sổ trình duyệt web',
        'In nội dung trang web ra giấy',
        'Phóng to cỡ chữ trên màn hình'
      ],
      correctIdx: 0,
      explain: 'Nút Back (mũi tên quay trái) giúp em trở về trang web vừa truy cập trước đó.'
    },
    {
      id: 'b3_7',
      set: 7,
      slot: 'b3',
      lesson: 3,
      level: 1,
      question: 'Nút biểu tượng mũi tên xoay tròn (Reload / Refresh) trên trình duyệt web có tác dụng gì?',
      options: [
        'Tải lại trang web hiện tại',
        'Xóa lịch sử học tập trên máy tính',
        'Tạo một thư mục mới trên màn hình nền',
        'Tắt kết nối mạng Internet'
      ],
      correctIdx: 0,
      explain: 'Nút Reload (mũi tên xoay tròn) dùng để tải lại trang web khi trang bị chậm hoặc cần cập nhật nội dung mới.'
    },
    {
      id: 'b3_8',
      set: 8,
      slot: 'b3',
      lesson: 3,
      level: 1,
      question: 'Khi đang xem trang web học tập mà bất ngờ hiện ra hình ảnh hoặc nội dung lạ, không phù hợp với lứa tuổi, em nên làm gì?',
      options: [
        'Đóng ngay trang đó lại và báo cho thầy cô hoặc ba mẹ biết',
        'Bấm vào mọi đường link trên trang đó để xem tiếp',
        'Chia sẻ ngay đường link đó cho các bạn khác trong lớp',
        'Nhập họ tên, số điện thoại của ba mẹ vào trang đó'
      ],
      correctIdx: 0,
      explain: 'Không phải mọi thông tin trên Internet đều phù hợp với học sinh; khi gặp nội dung lạ cần đóng ngay và báo người lớn.'
    },
    {
      id: 'b3_9',
      set: 9,
      slot: 'b3',
      lesson: 3,
      level: 1,
      question: 'Trên một trang web, những thành phần nào có thể chứa siêu liên kết để nháy vào mở trang mới?',
      options: [
        'Cả chữ viết (văn bản) và hình ảnh',
        'Chỉ có chữ viết màu đen mới làm được siêu liên kết',
        'Chỉ có âm thanh mới là siêu liên kết',
        'Không có thành phần nào trên trang web mở được trang khác'
      ],
      correctIdx: 0,
      explain: 'Siêu liên kết có thể được gắn vào cả văn bản lẫn hình ảnh (hoặc nút bấm) trên trang web.'
    },

    // ==================== BÀI 4: TÌM KIẾM THÔNG TIN TRÊN INTERNET (9 Mức 1 + 9 Mức 2) ====================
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
    {
      id: 'b4_7',
      set: 4,
      slot: 'b4_m1',
      lesson: 4,
      level: 1,
      question: 'Sau khi gõ từ khóa và nhấn Enter trên Google, để chỉ xem các bức ảnh liên quan, em chọn thẻ (mục) nào?',
      options: ['Hình ảnh (Images)', 'Tin tức (News)', 'Bản đồ (Maps)', 'Sách (Books)'],
      correctIdx: 0,
      explain: 'Chọn thẻ Hình ảnh (Images) giúp máy tìm kiếm lọc và hiển thị toàn bộ ảnh liên quan đến từ khóa.'
    },
    {
      id: 'b4_8',
      set: 5,
      slot: 'b4_m1',
      lesson: 4,
      level: 1,
      question: 'Khi danh sách kết quả tìm kiếm hiện ra quá chung chung, không đúng nội dung em cần, em nên làm gì?',
      options: [
        'Đổi từ khóa cho cụ thể, rõ trọng tâm hơn rồi tìm lại',
        'Tắt máy tính và không tìm nữa',
        'Gõ lại y nguyên một chữ thật chung chung',
        'Xóa trình duyệt web khỏi máy tính'
      ],
      correctIdx: 0,
      explain: 'Từ khóa càng sát chủ đề và cụ thể thì máy tìm kiếm càng trả về kết quả chính xác hơn.'
    },
    {
      id: 'b4_9',
      set: 6,
      slot: 'b4_m1',
      lesson: 4,
      level: 1,
      question: 'Để mở xem nội dung chi tiết của một kết quả tìm kiếm trên Google, em làm thế nào?',
      options: [
        'Nháy chuột vào dòng tiêu đề (siêu liên kết) của kết quả phù hợp',
        'Nhấn phím Backspace liên tục',
        'Nháy chuột vào khoảng trống màu trắng bên lề màn hình',
        'Gõ thêm dấu cách vào cuối màn hình'
      ],
      correctIdx: 0,
      explain: 'Mỗi kết quả tìm kiếm có tiêu đề là một siêu liên kết; nháy chuột vào đó sẽ mở trang web chứa thông tin.'
    },
    {
      id: 'b4_10',
      set: 7,
      slot: 'b4_m1',
      lesson: 4,
      level: 1,
      question: 'Ngoài Google, công cụ nào dưới đây cũng là một máy tìm kiếm thông tin trên Internet?',
      options: ['Bing (hoặc Cốc Cốc Search)', 'Microsoft Word', 'Microsoft PowerPoint', 'Phần mềm Paint'],
      correctIdx: 0,
      explain: 'Google, Bing, Yahoo, Cốc Cốc đều là các máy tìm kiếm thông tin trên Internet.'
    },
    {
      id: 'b4_11',
      set: 8,
      slot: 'b4_m1',
      lesson: 4,
      level: 1,
      question: 'Muốn lọc nhanh các đoạn phim hướng dẫn gấp giấy trên máy tìm kiếm, sau khi nhập từ khóa em nên chọn thẻ nào?',
      options: ['Video', 'Hình ảnh', 'Bản đồ', 'Sách'],
      correctIdx: 0,
      explain: 'Thẻ Video trên máy tìm kiếm giúp hiển thị riêng các đoạn video phù hợp với từ khóa.'
    },
    {
      id: 'b4_12',
      set: 9,
      slot: 'b4_m1',
      lesson: 4,
      level: 1,
      question: 'Trình tự đúng khi tìm kiếm thông tin trên Internet bằng máy tìm kiếm là gì?',
      options: [
        'Mở trình duyệt → Vào máy tìm kiếm → Nhập từ khóa, nhấn Enter → Chọn kết quả phù hợp',
        'Nhập từ khóa vào màn hình nền → Mở Paint → Nhấn F5',
        'Tắt mạng Internet → Mở trình duyệt → Nhấn Ctrl + S',
        'Chọn kết quả trước → Sau đó mới bật máy tính và gõ từ khóa'
      ],
      correctIdx: 0,
      explain: 'Muốn tìm kiếm hiệu quả cần mở trình duyệt, vào máy tìm kiếm, nhập từ khóa, nhấn Enter rồi mở kết quả đúng.'
    },
    {
      id: 'b4_13',
      set: 4,
      slot: 'b4_m2',
      lesson: 4,
      level: 2,
      question: 'Em muốn tìm tiểu sử về anh hùng nhỏ tuổi Kim Đồng. Từ khóa nào cho kết quả chính xác và nhanh nhất?',
      options: [
        'Tiểu sử anh hùng Kim Đồng',
        'Anh hùng',
        'Nhỏ tuổi',
        'Lịch sử rất hay'
      ],
      correctIdx: 0,
      explain: 'Từ khóa nêu rõ “tiểu sử” và tên nhân vật “anh hùng Kim Đồng” giúp thu hẹp đúng kết quả cần tìm.'
    },
    {
      id: 'b4_14',
      set: 5,
      slot: 'b4_m2',
      lesson: 4,
      level: 2,
      question: 'Em cần tìm bản đồ các tỉnh, thành phố của Việt Nam cho bài Lịch sử và Địa lí. Từ khóa nào phù hợp nhất?',
      options: [
        'Bản đồ hành chính Việt Nam',
        'Đất nước',
        'Thành phố đẹp',
        'Địa lí lớp 4'
      ],
      correctIdx: 0,
      explain: 'Từ khóa “Bản đồ hành chính Việt Nam” ngắn gọn, đúng thuật ngữ nên ra ngay bản đồ các tỉnh thành.'
    },
    {
      id: 'b4_15',
      set: 6,
      slot: 'b4_m2',
      lesson: 4,
      level: 2,
      question: 'Em muốn tìm hiểu vòng đời phát triển của loài bướm cho môn Khoa học lớp 4. Từ khóa nào nên gõ nhất?',
      options: [
        'Vòng đời phát triển của bướm',
        'Các loài côn trùng',
        'Con vật biết bay',
        'Môn Khoa học'
      ],
      correctIdx: 0,
      explain: 'Từ khóa tập trung đúng vào “vòng đời phát triển của bướm” giúp ra ngay sơ đồ và kiến thức cần học.'
    },
    {
      id: 'b4_16',
      set: 7,
      slot: 'b4_m2',
      lesson: 4,
      level: 2,
      question: 'Em muốn tìm lời bài hát “Em yêu trường em” của nhạc sĩ Hoàng Vân. Từ khóa nào cho kết quả đúng nhất?',
      options: [
        'Lời bài hát Em yêu trường em Hoàng Vân',
        'Bài hát thiếu nhi',
        'Trường học',
        'Nhạc sĩ Việt Nam'
      ],
      correctIdx: 0,
      explain: 'Gõ đủ “lời bài hát” + tên bài + tên nhạc sĩ giúp tìm đúng lời bài hát ngay đầu danh sách.'
    },
    {
      id: 'b4_17',
      set: 8,
      slot: 'b4_m2',
      lesson: 4,
      level: 2,
      question: 'Em muốn tìm cách trồng cây đậu xanh bằng bông gòn cho thí nghiệm ở lớp. Từ khóa nào hợp lí nhất?',
      options: [
        'Cách trồng đậu xanh bằng bông gòn',
        'Các loại hạt đậu',
        'Cây xanh quanh em',
        'Thí nghiệm vui'
      ],
      correctIdx: 0,
      explain: 'Từ khóa nêu rõ đối tượng (đậu xanh) và cách làm (trồng bằng bông gòn) cho kết quả hướng dẫn sát nhất.'
    },
    {
      id: 'b4_18',
      set: 9,
      slot: 'b4_m2',
      lesson: 4,
      level: 2,
      question: 'Em muốn tìm thông tin giới thiệu về di tích Văn Miếu – Quốc Tử Giám ở Hà Nội. Từ khóa nào rõ trọng tâm nhất?',
      options: [
        'Giới thiệu Văn Miếu Quốc Tử Giám Hà Nội',
        'Du lịch miền Bắc',
        'Thủ đô Hà Nội',
        'Các di tích cổ'
      ],
      correctIdx: 0,
      explain: 'Từ khóa chỉ đích danh “Văn Miếu Quốc Tử Giám Hà Nội” giúp tránh các trang du lịch chung chung.'
    },

    // ==================== BÀI 5: THAO TÁC VỚI TỆP VÀ THƯ MỤC (9 câu Mức 1) ====================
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
    {
      id: 'b5_4',
      set: 4,
      slot: 'b5',
      lesson: 5,
      level: 1,
      question: 'Để tạo một thư mục mới trong cửa sổ quản lí tệp (File Explorer), em nháy chuột phải vào vùng trống rồi chọn lệnh nào?',
      options: ['New → Folder', 'Delete → Folder', 'Rename → Folder', 'Cut → Paste'],
      correctIdx: 0,
      explain: 'Chọn New → Folder (hoặc nút New folder trên thanh lệnh) sẽ tạo ra một thư mục mới để đặt tên.'
    },
    {
      id: 'b5_5',
      set: 5,
      slot: 'b5',
      lesson: 5,
      level: 1,
      question: 'Tổ hợp phím tắt dùng để sao chép (Copy) tệp hoặc thư mục đang chọn là gì?',
      options: ['Ctrl + C', 'Ctrl + V', 'Ctrl + X', 'Ctrl + Z'],
      correctIdx: 0,
      explain: 'Ctrl + C tương ứng với lệnh Copy (sao chép đối tượng đang chọn).'
    },
    {
      id: 'b5_6',
      set: 6,
      slot: 'b5',
      lesson: 5,
      level: 1,
      question: 'Tổ hợp phím tắt dùng để dán (Paste) tệp hoặc thư mục đã sao chép/cắt vào thư mục đích là gì?',
      options: ['Ctrl + V', 'Ctrl + C', 'Ctrl + S', 'Ctrl + P'],
      correctIdx: 0,
      explain: 'Ctrl + V tương ứng với lệnh Paste (dán đối tượng vào vị trí mới).'
    },
    {
      id: 'b5_7',
      set: 7,
      slot: 'b5',
      lesson: 5,
      level: 1,
      question: 'Tổ hợp phím tắt dùng để cắt (Cut) khi muốn di chuyển tệp sang thư mục khác là gì?',
      options: ['Ctrl + X', 'Ctrl + C', 'Ctrl + A', 'Ctrl + F'],
      correctIdx: 0,
      explain: 'Ctrl + X là lệnh Cut (cắt), sau đó mở thư mục đích và nhấn Ctrl + V để di chuyển tệp.'
    },
    {
      id: 'b5_8',
      set: 8,
      slot: 'b5',
      lesson: 5,
      level: 1,
      question: 'Để xóa một tệp hoặc thư mục không còn cần dùng nữa, sau khi chọn đối tượng em dùng lệnh nào?',
      options: ['Delete', 'Rename', 'Copy', 'New Folder'],
      correctIdx: 0,
      explain: 'Lệnh Delete (hoặc phím Delete trên bàn phím) dùng để xóa tệp/thư mục không cần thiết.'
    },
    {
      id: 'b5_9',
      set: 9,
      slot: 'b5',
      lesson: 5,
      level: 1,
      question: 'Khi tạo và đặt tên cho thư mục lưu bài học trên máy tính, em nên đặt tên như thế nào?',
      options: [
        'Ngắn gọn, dễ nhớ, gợi đúng nội dung bên trong (ví dụ: BaiTapTinHoc4)',
        'Đặt tên thật dài chứa nhiều kí tự đặc biệt như ?, *, /',
        'Đặt tên ngẫu nhiên bằng các chữ cái không có nghĩa như asdfgh',
        'Không cần đặt tên, để tất cả tệp lẫn lộn ngoài màn hình nền'
      ],
      correctIdx: 0,
      explain: 'Đặt tên rõ nghĩa giúp dễ tìm kiếm, quản lí khoa học và tránh lỗi kí tự cấm trong Windows.'
    },

    // ==================== BÀI 6: SỬ DỤNG PHẦN MỀM KHI ĐƯỢC PHÉP (9 Mức 1 + 9 Mức 2) ====================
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
    {
      id: 'b6_7',
      set: 4,
      slot: 'b6_m1',
      lesson: 6,
      level: 1,
      question: 'Ai là người có quyền cho phép người khác sử dụng, sao chép hoặc phát hành một phần mềm?',
      options: [
        'Tác giả hoặc chủ sở hữu bản quyền phần mềm',
        'Bất kì ai tải phần mềm đó về máy đầu tiên',
        'Người bán chuột và bàn phím',
        'Mọi người dùng trên mạng xã hội'
      ],
      correctIdx: 0,
      explain: 'Chỉ tác giả hoặc chủ sở hữu bản quyền mới có quyền quyết định điều kiện sử dụng phần mềm.'
    },
    {
      id: 'b6_8',
      set: 5,
      slot: 'b6_m1',
      lesson: 6,
      level: 1,
      question: 'Hành động nào dưới đây là VI PHẠM bản quyền phần mềm?',
      options: [
        'Tự ý bẻ khóa phần mềm trả phí để dùng mà không mua bản quyền',
        'Tải và dùng phần mềm Scratch miễn phí từ trang chủ',
        'Mua thẻ bản quyền phần mềm học tập tại cửa hàng uy tín',
        'Sử dụng phần mềm Paint có sẵn cùng hệ điều hành Windows bản quyền'
      ],
      correctIdx: 0,
      explain: 'Bẻ khóa (crack) phần mềm trả phí là hành vi xâm phạm quyền tác giả và vi phạm pháp luật.'
    },
    {
      id: 'b6_9',
      set: 6,
      slot: 'b6_m1',
      lesson: 6,
      level: 1,
      question: 'Vì sao chúng ta cần tôn trọng bản quyền phần mềm?',
      options: [
        'Vì phần mềm là sản phẩm trí tuệ tốn nhiều công sức, chi phí của tác giả và được pháp luật bảo vệ',
        'Vì phần mềm miễn phí không thể chạy được trên máy tính',
        'Vì chỉ có người lớn mới cần dùng phần mềm trên máy tính',
        'Vì phần mềm không do con người viết ra'
      ],
      correctIdx: 0,
      explain: 'Tôn trọng bản quyền là tôn trọng công sức sáng tạo của tác giả và tuân thủ pháp luật.'
    },
    {
      id: 'b6_10',
      set: 7,
      slot: 'b6_m1',
      lesson: 6,
      level: 1,
      question: 'Phần mềm nào dưới đây là phần mềm miễn phí phổ biến cho phép học sinh tải về học tập hợp pháp?',
      options: [
        'Phần mềm lập trình Scratch (hoặc phần mềm vẽ Tux Paint)',
        'Bản bẻ khóa của phần mềm chỉnh sửa ảnh trả phí',
        'Trò chơi sao chép lậu từ trang web không rõ nguồn gốc',
        'Phần mềm thu phí nhưng bị tắt mã kiểm tra bản quyền'
      ],
      correctIdx: 0,
      explain: 'Scratch và Tux Paint là các phần mềm giáo dục miễn phí, an toàn cho học sinh tiểu học.'
    },
    {
      id: 'b6_11',
      set: 8,
      slot: 'b6_m1',
      lesson: 6,
      level: 1,
      question: 'Khi tải phần mềm bẻ khóa từ các trang web lạ về máy tính, nguy cơ lớn nhất là gì?',
      options: [
        'Máy tính dễ bị nhiễm vi-rút, mất dữ liệu và vi phạm bản quyền',
        'Máy tính chạy mát hơn và tiết kiệm điện hơn',
        'Bàn phím sẽ gõ nhanh hơn bình thường',
        'Màn hình sẽ tự động tăng độ phân giải'
      ],
      correctIdx: 0,
      explain: 'Tệp bẻ khóa thường bị kẻ xấu cài sẵn vi-rút hoặc mã độc đánh cắp thông tin cá nhân.'
    },
    {
      id: 'b6_12',
      set: 9,
      slot: 'b6_m1',
      lesson: 6,
      level: 1,
      question: 'Khi một phần mềm cho dùng thử miễn phí 7 ngày đã hết hạn, người dùng nên làm gì nếu muốn tiếp tục dùng?',
      options: [
        'Mua bản quyền hợp pháp hoặc chuyển sang phần mềm miễn phí tương tự',
        'Tìm công cụ bẻ khóa trên mạng để dùng tiếp miễn phí',
        'Chỉnh lùi đồng hồ máy tính để đánh lừa phần mềm',
        'Sao chép trộm mã bản quyền của người khác'
      ],
      correctIdx: 0,
      explain: 'Hết thời hạn dùng thử, người dùng cần mua bản quyền hoặc chọn phần mềm miễn phí thay thế.'
    },
    {
      id: 'b6_13',
      set: 4,
      slot: 'b6_m2',
      lesson: 6,
      level: 2,
      question: 'Gia đình bạn Minh mua bản quyền phần mềm học Toán chỉ cho phép cài trên 1 máy tính. Bạn Nam xin chép sang máy nhà Nam để dùng chung. Minh nên làm gì?',
      options: [
        'Giải thích quy định bản quyền chỉ dùng cho 1 máy và gợi ý Nam dùng phần mềm miễn phí hoặc nhờ ba mẹ mua riêng',
        'Chép ngay ra USB đưa Nam cài lên máy nhà Nam',
        'Gửi luôn mã bản quyền cho cả nhóm lớp cùng cài',
        'Tải bản bẻ khóa gửi cho Nam dùng tạm'
      ],
      correctIdx: 0,
      explain: 'Cài vượt quá số máy được cấp phép là vi phạm thỏa thuận bản quyền phần mềm.'
    },
    {
      id: 'b6_14',
      set: 5,
      slot: 'b6_m2',
      lesson: 6,
      level: 2,
      question: 'Khi đang tìm phần mềm luyện gõ phím miễn phí, trên trang web lạ hiện nút nhấp nháy “Tải ngay bản VIP miễn phí 100%”. Em nên làm gì?',
      options: [
        'Không bấm vào quảng cáo lạ, chỉ tải từ trang chủ uy tín có ba mẹ hoặc thầy cô kiểm tra',
        'Bấm tải ngay vì thấy chữ miễn phí 100%',
        'Tải về rồi mở tất cả các tệp lạ trong đó lên',
        'Gửi trang web đó cho nhiều bạn cùng tải'
      ],
      correctIdx: 0,
      explain: 'Các nút quảng cáo nhấp nháy thường dẫn tới phần mềm rác hoặc vi-rút giả mạo.'
    },
    {
      id: 'b6_15',
      set: 6,
      slot: 'b6_m2',
      lesson: 6,
      level: 2,
      question: 'Bạn Hoa muốn cài phần mềm vẽ tranh để luyện tập ở nhà nhưng không muốn tốn tiền. Cách làm nào của Hoa là đúng nhất?',
      options: [
        'Nhờ ba mẹ tìm và cài phần mềm vẽ miễn phí hợp pháp như Paint hoặc Tux Paint',
        'Tìm bản bẻ khóa của phần mềm vẽ trả phí đắt tiền',
        'Xin bạn bản sao chép trái phép trong USB',
        'Tự tải bừa một tệp cài đặt không rõ tác giả'
      ],
      correctIdx: 0,
      explain: 'Chọn phần mềm miễn phí hợp pháp vừa tiết kiệm chi phí vừa bảo đảm an toàn cho máy tính.'
    },
    {
      id: 'b6_16',
      set: 7,
      slot: 'b6_m2',
      lesson: 6,
      level: 2,
      question: 'Trong giờ thực hành, một bạn mang USB chứa trò chơi bẻ khóa định cài vào máy tính của trường. Em nên khuyên bạn điều gì?',
      options: [
        'Không cài vì vừa vi phạm bản quyền, vừa dễ lây vi-rút làm hỏng máy phòng Tin học',
        'Cài nhanh trước khi thầy cô nhìn thấy',
        'Cài thử sang nhiều máy khác để cả tổ cùng chơi',
        'Tắt phần mềm bảo vệ của máy trường rồi cài vào'
      ],
      correctIdx: 0,
      explain: 'Cài phần mềm bẻ khóa trên máy trường vi phạm nội quy, vi phạm bản quyền và có thể lây mã độc cả phòng máy.'
    },
    {
      id: 'b6_17',
      set: 8,
      slot: 'b6_m2',
      lesson: 6,
      level: 2,
      question: 'Nhà sản xuất cho phép tải bản dùng thử miễn phí 7 ngày ngay trên trang chủ của họ. Việc gia đình em tải về dùng thử trong 7 ngày có được phép không?',
      options: [
        'Được phép, vì tác giả và nhà sản xuất đã cho phép dùng thử hợp pháp',
        'Không được phép vì phần mềm đó sau 7 ngày sẽ tính phí',
        'Là hành vi bẻ khóa phần mềm trái phép',
        'Chỉ được tải nếu không kết nối Internet'
      ],
      correctIdx: 0,
      explain: 'Dùng thử đúng thời hạn từ trang chủ chính thức là hoàn toàn hợp pháp vì đã được chủ sở hữu cho phép.'
    },
    {
      id: 'b6_18',
      set: 9,
      slot: 'b6_m2',
      lesson: 6,
      level: 2,
      question: 'Anh trai em tự viết một phần mềm đố vui học từ vựng và tặng miễn phí cho các em nhỏ dùng học tập. Việc em tải về sử dụng là đúng hay sai?',
      options: [
        'Đúng, vì tác giả đã đồng ý cho phép sử dụng miễn phí',
        'Sai, vì mọi phần mềm đều phải trả tiền mới được dùng',
        'Sai, vì học sinh tiểu học không được dùng phần mềm học từ vựng',
        'Chỉ đúng khi em không cho ai biết tên tác giả'
      ],
      correctIdx: 0,
      explain: 'Khi tác giả cho phép sử dụng miễn phí thì việc tải và dùng phần mềm đó là hợp pháp.'
    },

    // ==================== BÀI 7: TẠO BÀI TRÌNH CHIẾU (9 câu Mức 1) ====================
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
      question: 'Phần mềm Microsoft PowerPoint dùng để làm gì?',
      options: [
        'Tạo và trình chiếu các trang chiếu phục vụ thuyết trình',
        'Luyện gõ bàn phím bằng 10 ngón',
        'Tìm kiếm thông tin trên mạng Internet',
        'Diệt vi-rút cho ổ đĩa cứng'
      ],
      correctIdx: 0,
      explain: 'PowerPoint là phần mềm trình chiếu giúp tạo các trang chiếu có chữ, ảnh và hiệu ứng.'
    },
    {
      id: 'b7_4',
      set: 4,
      slot: 'b7',
      lesson: 7,
      level: 1,
      question: 'Để chèn một hình ảnh có sẵn trong máy tính vào trang chiếu PowerPoint, em chọn thẻ và nút lệnh nào?',
      options: ['Thẻ Insert → Pictures', 'Thẻ Home → New Slide', 'Thẻ Transitions → Preview', 'Thẻ File → Close'],
      correctIdx: 0,
      explain: 'Trong PowerPoint, muốn chèn ảnh từ máy tính vào trang chiếu ta vào thẻ Insert rồi chọn Pictures.'
    },
    {
      id: 'b7_5',
      set: 5,
      slot: 'b7',
      lesson: 7,
      level: 1,
      question: 'Tệp bài trình chiếu sau khi lưu bằng phần mềm Microsoft PowerPoint thường có phần mở rộng là gì?',
      options: ['.pptx', '.docx', '.mp3', '.jpg'],
      correctIdx: 0,
      explain: 'Tệp PowerPoint có phần mở rộng chuẩn là .pptx (còn .docx là Word, .jpg là hình ảnh, .mp3 là âm thanh).'
    },
    {
      id: 'b7_6',
      set: 6,
      slot: 'b7',
      lesson: 7,
      level: 1,
      question: 'Trang chiếu đầu tiên (trang tiêu đề) của một bài trình chiếu thường ghi những thông tin nào?',
      options: [
        'Tên chủ đề (tiêu đề) bài trình chiếu và tên người trình bày',
        'Toàn bộ nội dung dài nhiều trang của cả bài',
        'Mật khẩu máy tính của người thuyết trình',
        'Chỉ để trống không có chữ hay hình ảnh nào'
      ],
      correctIdx: 0,
      explain: 'Trang chiếu đầu tiên giúp người xem biết ngay tên chủ đề bài thuyết trình và tác giả thực hiện.'
    },
    {
      id: 'b7_7',
      set: 7,
      slot: 'b7',
      lesson: 7,
      level: 1,
      question: 'Trong PowerPoint, để thay đổi bố cục (cách sắp xếp khung tiêu đề và khung nội dung) của trang chiếu, em chọn nút lệnh nào trên thẻ Home?',
      options: ['Layout', 'Bold', 'Pictures', 'Duration'],
      correctIdx: 0,
      explain: 'Nút Layout trên thẻ Home cho phép chọn bố cục trang chiếu như Title Slide, Title and Content, Two Content...'
    },
    {
      id: 'b7_8',
      set: 8,
      slot: 'b7',
      lesson: 7,
      level: 1,
      question: 'Sau khi chèn hình ảnh vào trang chiếu PowerPoint, để thu nhỏ hoặc phóng to ảnh cân đối, em làm thế nào?',
      options: [
        'Nháy chọn ảnh rồi kéo thả các nút tròn ở góc khung ảnh',
        'Nhấn phím Delete trên bàn phím',
        'Nháy chuột vào nút New Slide',
        'Tắt phần mềm PowerPoint rồi mở lại'
      ],
      correctIdx: 0,
      explain: 'Kéo thả nút tròn ở 4 góc khung ảnh giúp đổi kích thước ảnh mà vẫn giữ đúng tỉ lệ, không bị méo hình.'
    },
    {
      id: 'b7_9',
      set: 9,
      slot: 'b7',
      lesson: 7,
      level: 1,
      question: 'Để gõ nội dung chữ vào trang chiếu trong PowerPoint, em cần nháy chuột vào vị trí nào?',
      options: [
        'Vào bên trong khung văn bản (như Click to add title / Text Box)',
        'Vào thanh tiêu đề màu cam trên cùng của cửa sổ',
        'Vào khoảng nền xám bên ngoài trang chiếu',
        'Vào biểu tượng thùng rác trên màn hình'
      ],
      correctIdx: 0,
      explain: 'Trong PowerPoint, văn bản luôn được nhập bên trong các khung văn bản (Text Box / khung giữ chỗ).'
    },

    // ==================== BÀI 8: ĐỊNH DẠNG VĂN BẢN TRÊN TRANG CHIẾU (9 câu Mức 1) ====================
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
    {
      id: 'b8_4',
      set: 4,
      slot: 'b8',
      lesson: 8,
      level: 1,
      question: 'Để tạo danh sách liệt kê có dấu đầu dòng (gạch đầu dòng) trên trang chiếu, em chọn nút lệnh nào trên thẻ Home?',
      options: ['Bullets', 'New Slide', 'Font Color', 'Save'],
      correctIdx: 0,
      explain: 'Nút Bullets trong nhóm Paragraph (thẻ Home) giúp tạo dấu chấm hoặc kí hiệu đầu dòng rõ ràng, dễ đọc.'
    },
    {
      id: 'b8_5',
      set: 5,
      slot: 'b8',
      lesson: 8,
      level: 1,
      question: 'Trong nhóm Font trên thẻ Home của PowerPoint, ô Font (hiển thị Arial, Times New Roman...) dùng để làm gì?',
      options: [
        'Chọn phông chữ cho văn bản',
        'Chèn thêm hình ảnh vào trang chiếu',
        'Gắn hiệu ứng chuyển trang chiếu',
        'Đóng tệp bài trình chiếu'
      ],
      correctIdx: 0,
      explain: 'Ô Font cho phép thay đổi kiểu phông chữ (như Arial, Tahoma, Times New Roman...) cho đoạn chữ đang chọn.'
    },
    {
      id: 'b8_6',
      set: 6,
      slot: 'b8',
      lesson: 8,
      level: 1,
      question: 'Ô Font Size (hiển thị con số như 24, 32, 44) trong nhóm Font trên thẻ Home dùng để làm gì?',
      options: [
        'Thay đổi cỡ chữ (độ lớn nhỏ của chữ)',
        'Đếm số lượng trang chiếu trong bài',
        'Chỉnh thời gian chuyển trang chiếu',
        'Đổi màu nền của màn hình máy tính'
      ],
      correctIdx: 0,
      explain: 'Ô Font Size điều chỉnh kích thước chữ to hay nhỏ để người xem ngồi xa vẫn đọc rõ.'
    },
    {
      id: 'b8_7',
      set: 7,
      slot: 'b8',
      lesson: 8,
      level: 1,
      question: 'Khi trình bày chữ trên trang chiếu để cả lớp nhìn rõ nhất, em nên chọn màu chữ và màu nền như thế nào?',
      options: [
        'Màu chữ tương phản rõ với màu nền (nền sáng – chữ đậm hoặc nền tối – chữ sáng)',
        'Màu chữ giống hệt màu nền cho đồng bộ',
        'Dùng thật nhiều màu chói lóa trên cùng một dòng chữ',
        'Chỉnh cỡ chữ thật nhỏ để nhét thật nhiều chữ lên 1 trang'
      ],
      correctIdx: 0,
      explain: 'Độ tương phản rõ giữa chữ và nền giúp văn bản nổi bật, dễ đọc khi chiếu lên TV hoặc máy chiếu.'
    },
    {
      id: 'b8_8',
      set: 8,
      slot: 'b8',
      lesson: 8,
      level: 1,
      question: 'Trong nhóm Paragraph trên thẻ Home, nút lệnh căn giữa (Center) thường giúp trình bày phần nào đẹp mắt nhất?',
      options: [
        'Tiêu đề của trang chiếu',
        'Đường dẫn tệp trên thanh tiêu đề',
        'Các nút lệnh trên thanh công cụ',
        'Tên thư mục trong ổ đĩa C'
      ],
      correctIdx: 0,
      explain: 'Căn giữa giúp tiêu đề nằm cân đối ở chính giữa khung tiêu đề của trang chiếu.'
    },
    {
      id: 'b8_9',
      set: 9,
      slot: 'b8',
      lesson: 8,
      level: 1,
      question: 'Nếu em lỡ chọn nhầm màu chữ hoặc xóa nhầm đoạn văn bản trong PowerPoint và muốn quay lại bước ngay trước đó, em nhấn tổ hợp phím nào?',
      options: ['Ctrl + Z', 'Ctrl + S', 'Ctrl + C', 'Alt + F4'],
      correctIdx: 0,
      explain: 'Ctrl + Z (Undo) giúp hoàn tác ngay thao tác vừa làm nhầm trong PowerPoint và Word.'
    },

    // ==================== BÀI 9: HIỆU ỨNG CHUYỂN TRANG (9 câu Mức 1) ====================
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
      question: 'Để xem thử hiệu ứng chuyển trang trên toàn màn hình từ trang đầu tiên, em nhấn phím nào?',
      options: ['Phím F5', 'Phím Backspace', 'Phím Caps Lock', 'Phím Delete'],
      correctIdx: 0,
      explain: 'Nhấn F5 để bắt đầu trình chiếu toàn màn hình từ trang đầu tiên và kiểm tra hiệu ứng.'
    },
    {
      id: 'b9_4',
      set: 4,
      slot: 'b9',
      lesson: 9,
      level: 1,
      question: 'Để bỏ hiệu ứng chuyển trang đang gắn trên một trang chiếu, em chọn mục nào trong nhóm Transition to This Slide?',
      options: ['None', 'Fade', 'Push', 'Wipe'],
      correctIdx: 0,
      explain: 'Chọn None sẽ gỡ bỏ hiệu ứng chuyển trang khỏi trang chiếu đang được chọn.'
    },
    {
      id: 'b9_5',
      set: 5,
      slot: 'b9',
      lesson: 9,
      level: 1,
      question: 'Trên thẻ Transitions, nút lệnh Preview (góc trên bên trái) có chức năng gì?',
      options: [
        'Xem trước nhanh hiệu ứng chuyển trang ngay trên trang chiếu đang chọn',
        'Xóa trang chiếu hiện tại khỏi bài trình chiếu',
        'Đổi phông chữ cho toàn bộ bài trình chiếu',
        'Lưu tệp bài trình chiếu thành tên mới'
      ],
      correctIdx: 0,
      explain: 'Nút Preview cho phép xem thử hiệu ứng chuyển trang ngay tại màn hình soạn thảo mà chưa cần bấm F5.'
    },
    {
      id: 'b9_6',
      set: 6,
      slot: 'b9',
      lesson: 9,
      level: 1,
      question: 'Nút lệnh Apply To All trên dải lệnh Transitions dùng để làm gì?',
      options: [
        'Áp dụng cùng một kiểu hiệu ứng chuyển trang cho tất cả các trang chiếu trong bài',
        'Xóa hết văn bản trên tất cả các trang chiếu',
        'Chèn cùng một hình ảnh vào mọi trang chiếu',
        'In tất cả các trang chiếu ra máy in'
      ],
      correctIdx: 0,
      explain: 'Apply To All giúp gắn nhanh một kiểu hiệu ứng chuyển trang thống nhất cho toàn bộ các trang chiếu.'
    },
    {
      id: 'b9_7',
      set: 7,
      slot: 'b9',
      lesson: 9,
      level: 1,
      question: 'Khi đang trình chiếu toàn màn hình (sau khi nhấn F5), để thoát về màn hình soạn thảo PowerPoint, em nhấn phím nào?',
      options: ['Phím Esc', 'Phím Spacebar', 'Phím Enter', 'Phím Tab'],
      correctIdx: 0,
      explain: 'Phím Esc (góc trên bên trái bàn phím) dùng để thoát khỏi chế độ trình chiếu toàn màn hình.'
    },
    {
      id: 'b9_8',
      set: 8,
      slot: 'b9',
      lesson: 9,
      level: 1,
      question: 'Khi gắn hiệu ứng chuyển trang cho bài trình chiếu học tập, cách làm nào sau đây là hợp lí nhất?',
      options: [
        'Chọn hiệu ứng nhẹ nhàng, thống nhất, tránh lạm dụng nhiều kiểu gây rối mắt',
        'Mỗi trang gắn một kiểu hiệu ứng thật cầu kì và kéo dài thật lâu',
        'Gắn thêm thật nhiều âm thanh ồn ào vào mọi trang chiếu',
        'Không cần kiểm tra lại bằng phím F5 trước khi trình bày'
      ],
      correctIdx: 0,
      explain: 'Hiệu ứng gọn nhẹ, thống nhất giúp người nghe tập trung vào nội dung bài thuyết trình.'
    },
    {
      id: 'b9_9',
      set: 9,
      slot: 'b9',
      lesson: 9,
      level: 1,
      question: 'Ô Duration trên thẻ Transitions dùng để điều chỉnh yếu tố nào của hiệu ứng chuyển trang?',
      options: [
        'Thời gian diễn ra hiệu ứng chuyển trang (nhanh hay chậm)',
        'Số lượng trang chiếu mới được chèn thêm',
        'Cỡ chữ của tiêu đề trên trang chiếu',
        'Màu sắc của khung văn bản'
      ],
      correctIdx: 0,
      explain: 'Duration quy định thời lượng (tính bằng giây) để hiệu ứng chuyển trang diễn ra nhanh hoặc chậm.'
    }
  ];

  const TOTAL_TV_SETS = 9;

  // Hàm băm tạo seed ổn định theo tên nhóm/máy để F5 không đổi đề nhưng máy kế bên khác đề
  function hashSeed(str) {
    let h = 2166136261 >>> 0;
    const s = String(str || 'k4t15');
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

  // Bốc đề phân tầng theo Ma trận từ kho 108 câu: mỗi vòng 12 câu đủ 12 slot Ma trận, ưu tiên câu chưa gặp khi làm lại
  function buildQuizForGroup(memberCount, seedKey, existingIds, opts) {
    const targetCount = getQuestionCountForGroup(memberCount);
    const rng = createRng(seedKey || 'default');
    const alreadyIds = Array.isArray(existingIds) ? existingIds.slice() : [];
    const usedSet = new Set(alreadyIds);
    const deprioritizeSet = new Set(Array.isArray(opts && opts.deprioritizeIds) ? opts.deprioritizeIds : []);

    // Nếu đã có danh sách câu sẵn (trường hợp thêm bạn vào máy đang làm dở), chỉ bốc thêm số câu còn thiếu
    const needed = Math.max(0, targetCount - alreadyIds.length);
    if (needed === 0) return [];

    // Nhóm câu theo 12 slot Ma trận; câu chưa gặp ở lượt trước xếp lên trước rồi xáo ngẫu nhiên
    const slotOrder = ['b1a', 'b1b', 'b2', 'b3', 'b4_m1', 'b4_m2', 'b5', 'b6_m1', 'b6_m2', 'b7', 'b8', 'b9'];
    const bySlot = {};
    slotOrder.forEach(sl => {
      const avail = QUESTION_BANK.filter(q => q.slot === sl && !usedSet.has(q.id));
      const fresh = shuffleWithRng(avail.filter(q => !deprioritizeSet.has(q.id)), rng);
      const seen = shuffleWithRng(avail.filter(q => deprioritizeSet.has(q.id)), rng);
      bySlot[sl] = fresh.concat(seen);
    });

    const pickedRaw = [];
    // Bốc từng vòng 12 slot Ma trận đến khi đủ số câu yêu cầu (tối đa hết kho 108 câu)
    while (pickedRaw.length < needed) {
      let pickedInRound = 0;
      const roundSlots = shuffleWithRng(slotOrder, rng);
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

    return pickedRaw.map(raw => prepareQuestion(raw, rng));
  }

  // Lấy bộ 12 câu theo bộ 1..9 (hoặc ngẫu nhiên) dùng cho chế độ chiếu trên TV
  function getTvQuestionSet(setNo, randomSeed) {
    if (setNo === 'random') {
      const rng = createRng(randomSeed || 'tv_random_1');
      const slotOrder = ['b1a', 'b1b', 'b2', 'b3', 'b4_m1', 'b4_m2', 'b5', 'b6_m1', 'b6_m2', 'b7', 'b8', 'b9'];
      const picked = shuffleWithRng(slotOrder, rng).map(sl => {
        const pool = shuffleWithRng(QUESTION_BANK.filter(q => q.slot === sl), rng);
        return pool[0];
      }).filter(Boolean);
      return picked.map(raw => prepareQuestion(raw, rng));
    }
    const n = Math.max(1, Math.min(TOTAL_TV_SETS, Math.floor(Number(setNo) || 1)));
    const rawList = QUESTION_BANK.filter(q => q.set === n);
    const rng = createRng(`tv_set_${n}`);
    return rawList.map(raw => prepareQuestion(raw, rng));
  }

  // Quy đổi điểm công bằng thang 0..1000 Xu bất kể máy làm 30 hay 60 câu
  function computeNormalizedScore(correctCount, totalCount) {
    const total = Math.max(1, Number(totalCount) || 1);
    const correct = Math.max(0, Math.min(total, Number(correctCount) || 0));
    return Math.round((correct / total) * 1000);
  }

  window.QUESTS_DATA = {
    lessonKey: 'K4_T15',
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
    key: 'K4_T15',
    grade: 4,
    lesson: '15',
    title: 'Ôn tập kiểm tra cuối Học kì I'
  };

  window.K4T15Quiz = {
    QUESTION_COUNT_TABLE,
    QUESTION_BANK,
    TOTAL_TV_SETS,
    getQuestionCountForGroup,
    buildQuizForGroup,
    getTvQuestionSet,
    computeNormalizedScore
  };
})(window);
