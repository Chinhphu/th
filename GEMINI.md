# Antigravity & Gemini Workspace Rules

Repo GitHub Pages: `https://chinhphu.github.io/th/` (Repo `Chinhphu/th`).

Tất cả chỉ thị bắt buộc, quy chuẩn kỹ thuật, khung sư phạm và kiến trúc phòng máy (`TeamHub`, `Student Shell`, `review-export.js`, `ooxml-core.js`, Phe Quỷ Khối 5...) của repo này được quy định đầy đủ và đồng bộ tại:
- 👉 **[AGENTS.md](./AGENTS.md)** — Chỉ thị bắt buộc & Checklist kiểm tra dành cho AI Agent.
- 👉 **[STANDARDS.md](./STANDARDS.md)** — Cẩm nang quy chuẩn kỹ thuật & sư phạm toàn hệ thống.
- 👉 **[arena/README.md](./arena/README.md)** — Quy chuẩn phát triển phân khu Đấu Trường Toàn Trường (`arena/*`) và quy trình đóng sổ mùa giải.
- 👉 **[games/README.md](./games/README.md)** — Quy chuẩn phân khu mini-games chia sẻ độc lập (`games/*`) dành cho người dùng khác.

Mọi AI Agent khi làm việc trong workspace này bắt buộc phải đọc và tuân thủ tuyệt đối các tài liệu trên. Hai phân khu `arena/` và `games/` hoạt động **độc lập hoàn toàn** với hệ thống bài giảng `khoi-1` đến `khoi-5` — tuyệt đối không để chỉnh sửa ở `games/` ảnh hưởng tới bài giảng hay `arena/`.

## Đa môn
- Tin học giữ nguyên ở `khoi-N/tiet-NN/`.
- Công nghệ ở `cn/khoi-N/tiet-NN/`, không dùng `subjects/`.
- Công nghệ khai báo `subjectId: "cong-nghe"` và `tvOnly: true`; không mở `/vao/`, không tạo `hoc-sinh.html`, không dùng TeamHub phòng máy/Office/Phe Quỷ.
- Dùng `shared/js/subjects.js` làm SubjectRegistry và `tools/new-lesson.mjs` để tạo tiết mới.
