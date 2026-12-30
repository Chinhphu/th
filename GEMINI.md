# Antigravity & Gemini Workspace Rules

Repo GitHub Pages: `https://chinhphu.github.io/th/` (Repo `Chinhphu/th`).

Tất cả chỉ thị bắt buộc, quy chuẩn kỹ thuật, khung sư phạm và kiến trúc phòng máy (`TeamHub`, `Student Shell`, `review-export.js`, `ooxml-core.js`, nút Hoàn tác `Undo` phạt `-10%`, Bộ Hiệu Lệnh Điều Hành Phòng Máy trên máy GV, Phe Quỷ Khối 5...) của repo này được quy định đầy đủ và đồng bộ tại:
- 👉 **[AGENTS.md](./AGENTS.md)** — Chỉ thị bắt buộc & Checklist kiểm tra dành cho AI Agent.
- 👉 **[STANDARDS.md](./STANDARDS.md)** — Cẩm nang quy chuẩn kỹ thuật & sư phạm toàn hệ thống.
- 👉 **[arena/README.md](./arena/README.md)** — Quy chuẩn phát triển phân khu Đấu Trường Toàn Trường (`arena/*`) và quy trình đóng sổ mùa giải.
- 👉 **[games/README.md](./games/README.md)** — Quy chuẩn phân khu mini-games chia sẻ độc lập (`games/*`) dành cho người dùng khác.

Mọi AI Agent khi làm việc trong workspace này bắt buộc phải đọc và tuân thủ tuyệt đối các tài liệu trên. Hai phân khu `arena/` và `games/` hoạt động **độc lập hoàn toàn** với hệ thống bài giảng `khoi-1` đến `khoi-5` — tuyệt đối không để chỉnh sửa ở `games/` ảnh hưởng tới bài giảng hay `arena/`.

## Đa môn (Kiến trúc 3 tầng)
- `shared/js/subjects.js` là nguồn sự thật duy nhất (SSOT) cho danh mục môn & bảng cờ `features: { lab, demonMode, office }`.
- Tin học là môn gốc mặc định ở `khoi-N/tiet-NN/` (58 tiết cũ giữ nguyên). Công nghệ nằm ở `cn/khoi-N/tiet-NN/`, không dùng `subjects/`.
- Môn TV-only (`features.lab === false`, như Công nghệ) chỉ nạp **Tầng 1**: `shared/css/lesson-shell.css` + `<html lang="vi" data-grade="N">` và khung `shared/template-tv.html`; tuyệt đối không nạp `team-hub.js`, không mở `/vao/`, không tạo `hoc-sinh.html`, không dùng CSS game Tin học cũ / Office / Phe Quỷ.
- Dùng `tools/new-lesson.mjs` để tạo tiết mới và `node --test tools/*.test.mjs` + `node tools/check-links.mjs` để kiểm tra.
