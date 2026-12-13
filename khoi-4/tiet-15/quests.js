window.QUESTS_DATA = {
  lessonKey: "K4_T15",
  title: "Bài 9: Hiệu ứng chuyển trang",
  starterFileName: "GiaDinhEm_HieuUngChuyenTrang.pptx",

  warmup: {
    id: "w1",
    badge: "Khởi động - 5 phút",
    title: "Hai bài giống nội dung, khác cách chuyển trang",
    prompt: "Hai bài khác nhau chỗ nào? Bài nào thu hút hơn?",
    answer: "Bài có hiệu ứng chuyển trang làm bài thuyết trình sinh động, hấp dẫn và thu hút người xem hơn.",
    noEffectLabel: "Chưa có hiệu ứng",
    effectLabel: "Có hiệu ứng chuyển trang"
  },

  notebook: {
    title: "BÀI 9: HIỆU ỨNG CHUYỂN TRANG",
    content:
      "Hiệu ứng chuyển trang làm bài thuyết trình sinh động, hấp dẫn hơn. → Chọn trang chiếu → vào Transitions → nhóm Transition to This Slide → chọn kiểu hiệu ứng."
  },

  exploration: {
    badge: "📖 Hình 35 - Trang 39 - 40 SGK",
    title: "Hai bước tạo hiệu ứng chuyển trang",
    steps: [
      {
        no: "1",
        title: "Chọn trang chiếu",
        text: "Nháy chọn trang cần gắn hiệu ứng trong khung Thumbnails."
      },
      {
        no: "2",
        title: "Chọn hiệu ứng",
        text: "Vào Transitions → chọn 1 kiểu trong Transition to This Slide."
      }
    ],
    trueFalse: [
      {
        id: "a",
        text: "Mỗi trang chiếu có thể có nhiều kiểu hiệu ứng chuyển trang cùng lúc.",
        answer: false,
        explain: "Sai. Mỗi trang chỉ áp dụng 1 kiểu hiệu ứng tại một thời điểm; chọn kiểu mới sẽ thay kiểu cũ."
      },
      {
        id: "b",
        text: "Một bài trình chiếu có thể có nhiều hiệu ứng chuyển trang khác nhau.",
        answer: true,
        explain: "Đúng. Có thể chọn hiệu ứng riêng cho từng trang."
      },
      {
        id: "c",
        text: "Hiệu ứng chuyển trang làm bài thuyết trình sinh động, hấp dẫn hơn.",
        answer: true,
        explain: "Đúng. Hiệu ứng hỗ trợ bài trình chiếu hấp dẫn, nhưng nội dung vẫn là trọng tâm."
      }
    ]
  },

  practice: {
    badge: "Thực hành - 15 phút",
    title: "Gia đình em",
    reward: 200,
    studentTask: "Gắn hiệu ứng chuyển trang cho ít nhất 2 trong 3 trang rồi bấm F5 kiểm tra.",
    teacherRelay: [
      "Tổ 1: mở tệp và kiểm tra 3 trang.",
      "Tổ 2: gắn hiệu ứng cho Trang 2.",
      "Tổ 3: gắn hiệu ứng cho Trang 3.",
      "Tổ 4: bấm F5 kiểm tra, lưu tệp."
    ]
  },

  starterSlides: [
    {
      slideTitle: "Gia đình em",
      titleStyle: { fontSizePt: 36, bold: true, italic: false, color: "2563EB", fontName: "Arial", align: "ctr", bullet: false },
      lines: ["Tình thương ở mỗi thành viên"],
      pptxLines: [
        { text: "Tình thương ở mỗi thành viên", style: { fontSizePt: 24, bold: false, italic: false, color: "1F2937", fontName: "Arial", align: "ctr", bullet: false } }
      ]
    },
    {
      slideTitle: "Thành viên của gia đình",
      titleStyle: { fontSizePt: 32, bold: true, italic: false, color: "166534", fontName: "Arial", align: "ctr", bullet: false },
      lines: ["Bố", "Mẹ", "Em"],
      pptxLines: [
        { text: "Bố", style: { fontSizePt: 24, bold: false, italic: false, color: "1F2937", fontName: "Arial", align: "l", bullet: true } },
        { text: "Mẹ", style: { fontSizePt: 24, bold: false, italic: false, color: "1F2937", fontName: "Arial", align: "l", bullet: true } },
        { text: "Em", style: { fontSizePt: 24, bold: false, italic: false, color: "1F2937", fontName: "Arial", align: "l", bullet: true } }
      ]
    },
    {
      slideTitle: "Em yêu gia đình",
      titleStyle: { fontSizePt: 32, bold: true, italic: false, color: "C2410C", fontName: "Arial", align: "ctr", bullet: false },
      lines: ["Giúp đỡ nhau", "Chia sẻ niềm vui"],
      pptxLines: [
        { text: "Giúp đỡ nhau", style: { fontSizePt: 24, bold: false, italic: false, color: "1F2937", fontName: "Arial", align: "l", bullet: true } },
        { text: "Chia sẻ niềm vui", style: { fontSizePt: 24, bold: false, italic: false, color: "1F2937", fontName: "Arial", align: "l", bullet: true } }
      ]
    }
  ],

  pptxMilestones: [
    {
      id: "m1",
      no: 1,
      icon: "✨",
      shortTab: "Hiệu ứng",
      title: "Gắn hiệu ứng chuyển trang",
      reward: 200,
      rules: [
        {
          id: "m1_slide_count",
          shortLabel: "Ý 1: Đủ trang",
          reward: 100,
          name: "Bài trình chiếu có ít nhất 3 trang",
          type: "slide_count",
          minSlides: 3
        },
        {
          id: "m1_transition_count",
          shortLabel: "Ý 2: Hiệu ứng",
          reward: 100,
          name: "Gắn hiệu ứng cho ít nhất 2 trang",
          type: "slide_transition_count",
          minSlides: 2,
          slideIndices: [0, 1, 2]
        }
      ]
    }
  ],

  summaryCards: [
    {
      badge: "Ý 1",
      title: "Tác dụng",
      desc: "Hiệu ứng chuyển trang làm bài thuyết trình sinh động, hấp dẫn.",
      color: "#2563eb",
      bg: "#dbeafe"
    },
    {
      badge: "Ý 2",
      title: "Nơi chọn",
      desc: "Vào dải lệnh Transitions và nhóm Transition to This Slide.",
      color: "#16a34a",
      bg: "#dcfce7"
    },
    {
      badge: "Ý 3",
      title: "Quy trình",
      desc: "Chọn trang chiếu → chọn 1 kiểu hiệu ứng.",
      color: "#c2410c",
      bg: "#ffedd5"
    }
  ],

  consolidationQuiz: [
    {
      id: "cq1",
      question: "Muốn gắn hiệu ứng, em chọn dải lệnh nào?",
      options: ["Home", "Insert", "Transitions", "Review"],
      correctIdx: 2,
      points: 100
    },
    {
      id: "cq2",
      question: "Một trang chiếu có thể có cùng lúc nhiều hiệu ứng chuyển trang?",
      options: ["Có", "Không"],
      correctIdx: 1,
      points: 100
    },
    {
      id: "cq3",
      question: "Thuyết trình nghiêm túc nên chọn hiệu ứng nào?",
      options: ["Nhẹ nhàng, vừa phải", "Xoay lật nhanh liên tục"],
      correctIdx: 0,
      points: 100
    },
    {
      id: "cq4",
      question: "Thao tác nào đúng để kiểm tra hiệu ứng?",
      options: ["Nhấn F5", "Tắt máy", "Xóa bài"],
      correctIdx: 0,
      points: 100
    },
    {
      id: "cq5",
      question: "Trong một bài trình chiếu có thể dùng nhiều kiểu hiệu ứng khác nhau?",
      options: ["Có", "Không"],
      correctIdx: 0,
      points: 100
    },
    {
      id: "cq6",
      question: "Khi chọn hiệu ứng mới cho trang đã có hiệu ứng cũ, điều gì xảy ra?",
      options: ["Hiệu ứng cũ bị thay", "Cả hai chạy cùng lúc"],
      correctIdx: 0,
      points: 100
    }
  ]
};

window.LESSON_QUESTS_META = {
  subjectId: "tin-hoc",
  key: "K4_T15",
  grade: 4,
  lesson: "15",
  title: "Bài 9: Hiệu ứng chuyển trang"
};

window.Bai9T1Grader = (function () {
  function getData() {
    return window.QUESTS_DATA || {};
  }

  async function downloadStarterPptx(customName) {
    const data = getData();
    if (!window.PptxGrader || typeof window.PptxGrader.downloadPptx !== "function") {
      throw new Error("Thiếu module PptxGrader để tạo tệp .pptx mẫu.");
    }
    return await window.PptxGrader.downloadPptx(
      customName || data.starterFileName || "GiaDinhEm_HieuUngChuyenTrang.pptx",
      data.starterSlides || []
    );
  }

  function detectUneditedStarter(doc) {
    if (!doc || !Array.isArray(doc.slides) || doc.slides.length === 0) return false;
    const noTransitions = doc.slides.every(slide => !slide.hasTransition);
    if (!noTransitions) return false;

    const allText = doc.slides.map(slide => String(slide.allText || "")).join("\n");
    const starterPhrases = ["Gia đình em", "Thành viên của gia đình", "Em yêu gia đình"];
    const hasStarterText = starterPhrases.every(text => allText.includes(text));
    return hasStarterText;
  }

  async function gradeAllMilestones(file) {
    const data = getData();
    const milestones = data.pptxMilestones || [];
    if (!window.PptxGrader || !window.PptxGrader.PptxGraderEngine) {
      return { ok: false, error: "Chưa nạp bộ chấm PptxGrader." };
    }
    try {
      const doc = await window.PptxGrader.PptxGraderEngine.loadDocument(file);
      const fileName = (file && file.name) ? file.name : "";
      const looksUneditedStarter = detectUneditedStarter(doc);
      const slidesPreview = (doc.slides || []).map((slide, idx) => ({
        page: idx + 1,
        text: String(slide.allText || "").replace(/\s+/g, " ").trim().slice(0, 180),
        lines: slide.nonEmptyLineCount || 0,
        images: (slide.pictures || []).length,
        hasTransition: !!slide.hasTransition
      }));
      const results = {};
      milestones.forEach(milestone => {
        const details = (milestone.rules || []).map(rule =>
          window.PptxGrader.PptxGraderEngine.evaluateRule(doc, rule, fileName)
        );
        const passedCount = details.filter(detail => detail.passed).length;
        const totalCount = details.length;
        results[milestone.id] = {
          id: milestone.id,
          pass: totalCount > 0 ? passedCount === totalCount : true,
          passedCount,
          totalCount,
          details,
          slidesPreview
        };
      });
      return {
        ok: true,
        fileName,
        slideCount: doc.slideCount,
        slidesPreview,
        looksUneditedStarter,
        results
      };
    } catch (err) {
      return {
        ok: false,
        error: `⚠️ Không đọc được tệp .pptx: ${err.message || "Tệp không hợp lệ"}`
      };
    }
  }

  return {
    downloadStarterPptx,
    gradeAllMilestones
  };
})();
