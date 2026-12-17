/**
 * ==========================================================================================
 * CỔNG THU BÀI THI THỰC HÀNH TIN HỌC CUỐI HK1 - BACKEND GOOGLE APPS SCRIPT (ExamHub.gs)
 * ==========================================================================================
 * Thiết kế độc lập hoàn toàn với TeamHub.gs (không ảnh hưởng các tiết dạy hàng ngày).
 *
 * Đặc điểm kỹ thuật:
 *  - Lưu file bài làm gốc (.docx / .pptx) lên Google Drive theo cấu trúc phẳng từng lớp:
 *      Thi_HK1_2026_2027 / Khoi_4 / Lop_4-1 / 05_Nguyen_Van_A_143210.pptx
 *  - KHÔNG XÓA file cũ khi học sinh nộp lại (giữ nguyên mọi bản nộp + ghi lịch sử FileId).
 *  - Đưa DriveApp.createFile() ra NGOÀI ScriptLock -> chống nghẽn khi nhiều máy nộp cùng lúc.
 *  - Tự tạo 1 tab Google Sheets riêng cho mỗi lớp (Lop_4-1, Lop_5-1...) với:
 *      + Dropdown chốt điểm C13 / C14 cho Giáo viên (2.0 / 1.5 / 1.0 / 0.5 / 0)
 *      + Công thức tự cộng Tổng điểm Thực hành (ưu tiên điểm GV chốt, nếu trống lấy Auto)
 *      + Link bấm mở trực tiếp file Drive mới nhất
 *
 * 📖 HƯỚNG DẪN THIẾT LẬP 4 BƯỚC (LÀM ĐÚNG 1 LẦN TRƯỚC THỨ HAI):
 *
 * BƯỚC 1: TẠO GOOGLE SPREADSHEET RIÊNG CHO KỲ THI
 *   1. Mở https://sheets.new và đặt tên: "Thi_TH_HK1_2026_2027".
 *
 * BƯỚC 2: DÁN CODE & CẤP QUYỀN GOOGLE DRIVE (QUAN TRỌNG)
 *   1. Trên Google Sheets vừa tạo: Tiện ích mở rộng (Extensions) -> Apps Script.
 *   2. Xóa toàn bộ mã mặc định, dán toàn bộ file `ExamHub.gs` này vào -> Lưu (Ctrl + S).
 *   3. Trên thanh công cụ Apps Script, chọn hàm `authorizeExamDriveOnce` -> bấm Chạy (Run).
 *   4. Bấm Xem lại quyền -> Chọn tài khoản Google của bạn -> Nâng cao -> Đi tới ... -> Cho phép.
 *      (Thư mục "Thi_HK1_2026_2027" sẽ tự tạo ngay cạnh file Sheet trên Drive.)
 *
 * BƯỚC 3: TRIỂN KHAI WEB APP
 *   1. Bấm "Triển khai" (Deploy) -> "Triển khai mới" (New deployment).
 *   2. Loại: "Ứng dụng web" (Web app):
 *      - Mô tả: "ExamHub HK1 v1"
 *      - Thực thi dưới tên (Execute as): "Tôi (email của bạn)" (BẮT BUỘC)
 *      - Ai có quyền truy cập (Who has access): "Bất kỳ ai" (Anyone) (BẮT BUỘC để HS không cần đăng nhập)
 *   3. Bấm "Triển khai" -> Sao chép URL Web App (có đuôi `/exec`).
 *
 * BƯỚC 4: GẮN URL VÀO TRANG /thi/
 *   - Dán URL `/exec` vào biến `GAS_URL` trong file `thi/exam-config.js` rồi đẩy lên GitHub,
 *   - HOẶC bấm nút ⚙️ góc trên phải trang `thi/index.html` để dán & kiểm tra kết nối ngay.
 * ==========================================================================================
 */

var EXAM_SECRET_SALT = 'TieuHoc_ExamHub_HK1_2026_2027!@#';
var EXAM_ROOT_FOLDER_ID = ''; // Để trống để tự tạo thư mục cạnh file Sheet
var EXAM_ROOT_FOLDER_NAME = 'Thi_ThucHanh_TinHoc';

var EXAM_HEADERS = [
  'STT',
  'Họ và Tên',
  'Lớp',
  'Thời Gian Nộp',
  'Lần Nộp',
  'Trạng Thái',
  'Điểm C13 (Auto)',
  'Điểm C14 (Auto)',
  'Điểm C13 (GV chốt)',
  'Điểm C14 (GV chốt)',
  'Tổng TH',
  'Link Bài Làm (Drive)',
  'Tên Tệp',
  'Chi Tiết C13',
  'Chi Tiết C14 (Auto)',
  'Lịch Sử Drive FileId'
];

var ALLOWED_EXTENSIONS = {
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  pdf: 'application/pdf',
  sb3: 'application/octet-stream'
};

/**
 * Chạy ĐÚNG 1 LẦN trong trình soạn thảo Apps Script để cấp quyền DriveApp và tạo thư mục gốc.
 */
function authorizeExamDriveOnce() {
  var folder = getOrCreateExamRootFolder();
  Logger.log('Cấp quyền Drive thành công! Thư mục gốc: ' + folder.getName() + ' | ID: ' + folder.getId() + ' | URL: ' + folder.getUrl());
  return { id: folder.getId(), name: folder.getName(), url: folder.getUrl() };
}

/**
 * GET:
 *  - ?action=status&classId=5_1  -> Trả về danh sách HS đã nộp của lớp để đánh dấu ✅ trên /thi/
 *  - (không có action)           -> Kiểm tra tình trạng hoạt động của Web App
 */
function doGet(e) {
  var params = (e && e.parameter) ? e.parameter : {};
  var action = String(params.action || '').trim();

  if (action === 'status') {
    return handleGetClassStatus(params);
  }

  return createJsonResponse({
    status: 'ok',
    service: 'ExamHub HK1 Receiver',
    message: 'Cổng thu bài thi thực hành HK1 đang hoạt động bình thường!',
    time: new Date().toISOString()
  });
}

/**
 * POST:
 *  - action = 'submit_exam' -> Nhận bài thi (điểm C13 + file Base64 C14 + chấm gợi ý C14)
 */
function doPost(e) {
  if (!e || !e.postData || !e.postData.contents) {
    return createJsonResponse({ status: 'error', message: 'Dữ liệu gửi lên trống (No payload).' });
  }

  var data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (parseErr) {
    return createJsonResponse({ status: 'error', message: 'JSON không hợp lệ: ' + parseErr.toString() });
  }

  var action = String(data.action || 'submit_exam').trim();
  if (action !== 'submit_exam') {
    return createJsonResponse({ status: 'error', message: 'Action không được hỗ trợ: ' + action });
  }

  try {
    return handleSubmitExam(data);
  } catch (err) {
    return createJsonResponse({ status: 'error', message: 'Lỗi máy chủ Apps Script: ' + err.toString() });
  }
}

function handleSubmitExam(data) {
  var examId = String(data.examId || 'HK1_2026_2027').trim();
  var classId = String(data.classId || '').trim();
  var stt = Number(data.stt) || 0;
  var studentName = String(data.studentName || '').trim();
  var c13Score = (data.c13Score === '' || data.c13Score === null || data.c13Score === undefined)
    ? '' : roundHalf(Number(data.c13Score));
  var c14AutoScore = (data.c14AutoScore === '' || data.c14AutoScore === null || data.c14AutoScore === undefined)
    ? '' : roundHalf(Number(data.c14AutoScore));
  var hasIncomingC14Teacher = (data.c14TeacherScore !== '' && data.c14TeacherScore !== null && data.c14TeacherScore !== undefined);
  var incomingC14Teacher = hasIncomingC14Teacher ? roundHalf(Number(data.c14TeacherScore)) : '';
  var clearPrevTeacherC14 = Boolean(data.clearPrevTeacherC14);
  var supportMode = String(data.supportMode || '').trim().toLowerCase();
  var c13Detail = String(data.c13Detail || '').trim().slice(0, 1500);
  var c14Detail = String(data.c14Detail || '').trim().slice(0, 1500);
  var fileBase64 = String(data.fileBase64 || '').trim();
  var originalFileName = String(data.fileName || '').trim();
  var fileExt = String(data.fileExt || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  var signature = String(data.signature || '').trim().toLowerCase();

  if (!classId || !studentName || stt <= 0) {
    return createJsonResponse({ status: 'error', message: 'Thiếu thông tin bắt buộc (Lớp, STT hoặc Họ tên).' });
  }

  // Kiểm tra chữ ký SHA-256: EXAM_SUBMIT|examId|classId|stt|studentName|c13Score|SALT
  var signStr = 'EXAM_SUBMIT|' + examId + '|' + classId + '|' + stt + '|' + studentName + '|' + String(c13Score) + '|' + EXAM_SECRET_SALT;
  var expectedSig = computeSha256(signStr).toLowerCase();
  if (signature !== expectedSig) {
    return createJsonResponse({ status: 'error', message: 'Chữ ký bảo mật không khớp! Kiểm tra lại EXAM_SECRET_SALT.' });
  }

  var now = new Date();
  var tz = Session.getScriptTimeZone() || 'Asia/Ho_Chi_Minh';
  var displayTime = Utilities.formatDate(now, tz, 'dd/MM HH:mm:ss');
  var timeStampName = Utilities.formatDate(now, tz, 'HHmmss');

  // 1. LƯU TỆP LÊN GOOGLE DRIVE (ĐỂ NGOÀI SCRIPTLOCK ĐỂ CHỐNG NGHẼN KHI NHIỀU MÁY NỘP CÙNG LÚC)
  var driveFileId = '';
  var driveUrl = '';
  var savedFileName = originalFileName;
  var driveWarning = '';

  if (fileBase64) {
    if (!fileExt && originalFileName.indexOf('.') !== -1) {
      fileExt = originalFileName.split('.').pop().toLowerCase().replace(/[^a-z0-9]/g, '');
    }
    var mimeType = ALLOWED_EXTENSIONS[fileExt] || 'application/octet-stream';
    if (!ALLOWED_EXTENSIONS[fileExt]) {
      return createJsonResponse({ status: 'error', message: 'Định dạng tệp .' + fileExt + ' không được phép nộp.' });
    }

    try {
      var cleanB64 = fileBase64.replace(/^data:[^;]+;base64,/, '');
      var bytes = Utilities.base64Decode(cleanB64);
      var sttPad = stt < 10 ? ('0' + stt) : String(stt);
      savedFileName = sttPad + '_' + sanitizeFileSegment(studentName) + '_' + timeStampName + '.' + fileExt;

      var clsFolder = getOrCreateClassExamFolder(examId, classId);
      var blob = Utilities.newBlob(bytes, mimeType, savedFileName);
      var created = clsFolder.createFile(blob);
      driveFileId = created.getId();
      driveUrl = 'https://drive.google.com/file/d/' + driveFileId + '/view';
    } catch (drvErr) {
      return createJsonResponse({
        status: 'error',
        message: 'Lỗi lưu tệp lên Google Drive: ' + drvErr.toString()
      });
    }
  }

  // 2. GHI NHẬN VÀO GOOGLE SHEETS (KHÓA NGẮN TRONG SCRIPTLOCK ~0.3s)
  var lock = LockService.getScriptLock();
  var hasLock = lock.tryLock(25000);
  if (!hasLock) {
    return createJsonResponse({
      status: 'busy',
      message: 'Hệ thống đang ghi bài bạn khác, máy sẽ tự gửi lại sau giây lát!',
      driveFileId: driveFileId
    });
  }

  try {
    var sheet = getOrCreateClassSheet(examId, classId);
    var cleanClsDisplay = String(classId).replace(/_/g, '/');
    var rowLookup = resolveStudentRowSafely(sheet, stt, studentName);
    var existingRow = rowLookup.rowIndex;
    if (rowLookup.assignedStt && rowLookup.assignedStt !== stt) {
      stt = rowLookup.assignedStt;
    }

    var prevCount = 0;
    var prevC13Teacher = '';
    var prevC14Teacher = '';
    var prevHistory = '';
    var prevC13Auto = '';
    var prevC13Detail = '';
    var prevDriveLinkText = '';
    var prevDriveLinkUrl = '';
    var prevFileName = '';

    if (existingRow > 1) {
      var oldVals = sheet.getRange(existingRow, 1, 1, EXAM_HEADERS.length).getValues()[0];
      var oldRich = sheet.getRange(existingRow, 12).getRichTextValue();
      prevCount = Number(oldVals[4]) || 0;
      prevC13Auto = oldVals[6];
      prevC13Teacher = oldVals[8];
      prevC14Teacher = oldVals[9];
      prevDriveLinkText = oldRich ? oldRich.getText() : String(oldVals[11] || '');
      prevDriveLinkUrl = oldRich ? (oldRich.getLinkUrl() || '') : '';
      prevFileName = String(oldVals[12] || '');
      prevC13Detail = String(oldVals[13] || '');
      prevHistory = String(oldVals[15] || '');
    }

    var newCount = prevCount + 1;
    var finalC13Auto = (c13Score !== '') ? c13Score : prevC13Auto;
    var finalC13Detail = c13Detail || prevC13Detail;
    var historyList = prevHistory ? prevHistory.split(/\s*\|\s*/).filter(Boolean) : [];
    if (driveFileId) {
      historyList.push(displayTime + ':' + driveFileId);
    }

    var targetRow = existingRow > 1 ? existingRow : (sheet.getLastRow() + 1);
    var linkText = driveUrl
      ? ('📄 Mở bài (' + savedFileName + ')')
      : (prevDriveLinkText || '');
    var finalLinkUrl = driveUrl || prevDriveLinkUrl;

    var statusText = driveFileId ? 'Đã nộp' : (prevFileName ? 'Đã nộp (Cập nhật C13)' : 'Chỉ có C13');
    if (supportMode === 'guided' && driveFileId) {
      statusText = 'Đã nộp (GV gợi mở)';
    } else if (supportMode === 'retake' && driveFileId) {
      statusText = 'KT bổ sung lần 2';
    } else if (supportMode === 'oral') {
      statusText = 'Nhận diện trực tiếp';
    } else if (supportMode === 'timeout') {
      statusText = prevFileName ? 'Hết giờ (Cập nhật C13)' : 'Hết giờ (Chỉ C13)';
    }

    var finalC14Teacher = hasIncomingC14Teacher
      ? incomingC14Teacher
      : (clearPrevTeacherC14 ? '' : prevC14Teacher);

    var rowValues = [
      stt,
      studentName,
      "'" + cleanClsDisplay,
      displayTime,
      newCount,
      statusText,
      finalC13Auto,
      c14AutoScore,
      prevC13Teacher,
      finalC14Teacher,
      '', // Cột K (Tổng TH) sẽ được ghi công thức chuẩn theo locale bên dưới
      linkText,
      savedFileName || prevFileName,
      finalC13Detail,
      c14Detail,
      historyList.join(' | ')
    ];

    sheet.getRange(targetRow, 1, 1, EXAM_HEADERS.length).setValues([rowValues]);

    // Ghi Link Drive bằng RichTextValue (100% miễn nhiễm lỗi công thức HYPERLINK ở mọi locale)
    if (finalLinkUrl && linkText) {
      try {
        var richLink = SpreadsheetApp.newRichTextValue()
          .setText(linkText)
          .setLinkUrl(finalLinkUrl)
          .build();
        sheet.getRange(targetRow, 12).setRichTextValue(richLink);
      } catch (_) {}
    }

    // Tự động sắp xếp theo STT tăng dần trước rồi mới gắn công thức đúng dòng
    var lastRow = sheet.getLastRow();
    if (lastRow > 2) {
      sheet.getRange(2, 1, lastRow - 1, EXAM_HEADERS.length).sort({ column: 1, ascending: true });
      targetRow = findStudentRowIndex(sheet, stt, studentName);
      if (targetRow < 2) targetRow = lastRow;
    }

    // Gắn dropdown chấm đè & công thức Tổng TH tương thích cả locale Tiếng Việt (;) lẫn Tiếng Anh (,)
    var useSemi = isSemicolonFormulaLocale(sheet.getParent());
    applyScoreValidation(sheet, targetRow, useSemi);
    setSafeTotalFormula(sheet, targetRow, useSemi);

    return createJsonResponse({
      status: 'success',
      message: 'Đã nộp bài thi thành công!',
      classId: classId,
      stt: stt,
      studentName: studentName,
      fileName: savedFileName,
      driveFileId: driveFileId,
      driveUrl: driveUrl,
      submitCount: newCount,
      displayTime: displayTime,
      driveWarning: driveWarning
    });
  } finally {
    lock.releaseLock();
  }
}

function handleGetClassStatus(params) {
  try {
    var examId = String(params.examId || 'HK1_2026_2027').trim();
    var classId = String(params.classId || '').trim();
    if (!classId) {
      return createJsonResponse({ status: 'success', submitted: [] });
    }
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheetName = buildClassSheetName(examId, classId);
    var sheet = ss.getSheetByName(sheetName);
    if (!sheet || sheet.getLastRow() <= 1) {
      return createJsonResponse({ status: 'success', examId: examId, classId: classId, submitted: [] });
    }

    var values = sheet.getRange(2, 1, sheet.getLastRow() - 1, 6).getValues();
    var submitted = [];
    for (var i = 0; i < values.length; i++) {
      var stt = Number(values[i][0]) || 0;
      var name = String(values[i][1] || '').trim();
      if (!stt && !name) continue;
      submitted.push({
        stt: stt,
        studentName: name,
        displayTime: String(values[i][3] || ''),
        submitCount: Number(values[i][4]) || 1,
        status: String(values[i][5] || 'Đã nộp')
      });
    }

    return createJsonResponse({
      status: 'success',
      classId: classId,
      submitted: submitted,
      serverTime: new Date().toISOString()
    });
  } catch (err) {
    return createJsonResponse({ status: 'error', message: 'Lỗi đọc trạng thái lớp: ' + err.toString() });
  }
}

/* ================= QUẢN LÝ TAB SHEETS & THƯ MỤC DRIVE ================= */

function extractTermShortTag(examId) {
  var raw = String(examId || 'HK1').trim().toUpperCase();
  var m = raw.match(/^(HK[12]|GK[12]|THI\d*)/);
  return m ? m[1] : sanitizeFileSegment(raw).slice(0, 12);
}

function buildClassSheetName(examId, classId) {
  var termTag = extractTermShortTag(examId);
  var clean = String(classId || '5_1').replace(/[^a-zA-Z0-9_-]/g, '-').replace(/_/g, '-');
  return termTag + '_Lop_' + clean;
}

function getOrCreateClassSheet(examId, classId) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = buildClassSheetName(examId, classId);
  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
    sheet.appendRow(EXAM_HEADERS);
    var hdr = sheet.getRange(1, 1, 1, EXAM_HEADERS.length);
    hdr.setFontWeight('bold');
    hdr.setBackground('#14213d');
    hdr.setFontColor('#ffd84d');
    hdr.setHorizontalAlignment('center');
    sheet.setFrozenRows(1);

    // Chỉnh độ rộng cột gọn gàng dễ nhìn trên laptop & điện thoại
    var widths = [52, 195, 62, 120, 68, 92, 105, 105, 115, 115, 82, 190, 200, 240, 260, 180];
    for (var c = 0; c < widths.length; c++) {
      try { sheet.setColumnWidth(c + 1, widths[c]); } catch (_) {}
    }
  }
  return sheet;
}

function isSemicolonFormulaLocale(ss) {
  try {
    var locale = String((ss && ss.getSpreadsheetLocale()) || 'en_US').toLowerCase();
    return /^(vi|fr|de|es|it|nl|pl|pt|ru|tr|id|sv|da|fi|nb|cs|hu|ro|uk)/i.test(locale);
  } catch (_) {
    return false;
  }
}

function buildTotalFormulaForRow(rowIndex, sep) {
  var r = String(rowIndex);
  return '=IF(ISBLANK(I' + r + ')' + sep + 'N(G' + r + ')' + sep + 'I' + r + ')+IF(ISBLANK(J' + r + ')' + sep + 'N(H' + r + ')' + sep + 'J' + r + ')';
}

function setSafeTotalFormula(sheet, rowIndex, useSemi) {
  var cell = sheet.getRange(rowIndex, 11);
  var primarySep = useSemi ? ';' : ',';
  var fallbackSep = useSemi ? ',' : ';';
  cell.setFormula(buildTotalFormulaForRow(rowIndex, primarySep));
  SpreadsheetApp.flush();
  var disp = String(cell.getDisplayValue() || '');
  if (disp.indexOf('#ERROR') === 0 || disp.indexOf('#NAME') === 0) {
    cell.setFormula(buildTotalFormulaForRow(rowIndex, fallbackSep));
  }
}

function applyScoreValidation(sheet, rowIndex, useSemi) {
  try {
    var choices = useSemi ? ['2', '1,5', '1', '0,5', '0'] : ['2', '1.5', '1', '0.5', '0'];
    var rule = SpreadsheetApp.newDataValidation()
      .requireValueInList(choices, true)
      .setAllowInvalid(true)
      .build();
    sheet.getRange(rowIndex, 9, 1, 2).setDataValidation(rule);
    sheet.getRange(rowIndex, 7, 1, 5).setHorizontalAlignment('center');
    sheet.getRange(rowIndex, 11).setFontWeight('bold').setBackground('#ecfdf5');
  } catch (_) {}
}

function normalizeNameForCompare(name) {
  return String(name || '')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

function findStudentRowIndex(sheet, stt, studentName) {
  var lastRow = sheet.getLastRow();
  if (lastRow <= 1) return -1;
  var vals = sheet.getRange(2, 1, lastRow - 1, 2).getValues();
  var targetNorm = normalizeNameForCompare(studentName);
  // Ưu tiên khớp đúng CẢ STT và Họ tên (tránh ghi đè khi 2 HS trùng tên hoặc 2 HS mới trùng STT)
  for (var i = 0; i < vals.length; i++) {
    var rStt = Number(vals[i][0]) || 0;
    var rName = normalizeNameForCompare(vals[i][1]);
    if (stt > 0 && rStt === stt && (!targetNorm || !rName || rName === targetNorm)) {
      return i + 2;
    }
  }
  // Chỉ fallback theo tên khi không có STT hợp lệ
  if (stt <= 0 && targetNorm) {
    for (var j = 0; j < vals.length; j++) {
      if (normalizeNameForCompare(vals[j][1]) === targetNorm) {
        return j + 2;
      }
    }
  }
  return -1;
}

/**
 * Tìm dòng an toàn chống ghi đè:
 *  - Nếu đúng cả STT + Họ tên -> cập nhật dòng cũ (HS nộp lại).
 *  - Nếu trùng STT nhưng KHÁC Họ tên (VD 2 HS mới chuyển tới ở 2 máy khác nhau cùng tự gán STT 46)
 *    -> KHÔNG ghi đè, tự động cấp STT mới = maxStt + 1 để ghi thêm dòng mới!
 */
function resolveStudentRowSafely(sheet, stt, studentName) {
  var lastRow = sheet.getLastRow();
  if (lastRow <= 1) return { rowIndex: -1, assignedStt: stt };
  var vals = sheet.getRange(2, 1, lastRow - 1, 2).getValues();
  var targetNorm = normalizeNameForCompare(studentName);
  var maxStt = 0;
  var sttCollisionOtherName = false;

  for (var i = 0; i < vals.length; i++) {
    var rStt = Number(vals[i][0]) || 0;
    var rName = normalizeNameForCompare(vals[i][1]);
    if (rStt > maxStt) maxStt = rStt;
    if (stt > 0 && rStt === stt) {
      if (!targetNorm || !rName || rName === targetNorm) {
        return { rowIndex: i + 2, assignedStt: stt };
      }
      sttCollisionOtherName = true;
    }
  }

  if (sttCollisionOtherName) {
    return { rowIndex: -1, assignedStt: Math.max(maxStt + 1, stt + 1) };
  }
  return { rowIndex: -1, assignedStt: stt };
}

function getOrCreateExamRootFolder() {
  var props = PropertiesService.getScriptProperties();
  var explicitId = String(EXAM_ROOT_FOLDER_ID || '').trim();
  if (explicitId) {
    try {
      var f = DriveApp.getFolderById(explicitId);
      if (f && !f.isTrashed()) return f;
    } catch (_) {}
  }

  var savedId = String(props.getProperty('EXAM_HUB_ROOT_FOLDER_ID') || '').trim();
  if (savedId) {
    try {
      var saved = DriveApp.getFolderById(savedId);
      if (saved && !saved.isTrashed()) return saved;
    } catch (_) {}
  }

  var parentFolder = null;
  try {
    var ssFile = DriveApp.getFileById(SpreadsheetApp.getActiveSpreadsheet().getId());
    var parents = ssFile.getParents();
    if (parents.hasNext()) parentFolder = parents.next();
  } catch (_) {}
  if (!parentFolder) parentFolder = DriveApp.getRootFolder();

  var iter = parentFolder.getFoldersByName(EXAM_ROOT_FOLDER_NAME);
  var root = iter.hasNext() ? iter.next() : parentFolder.createFolder(EXAM_ROOT_FOLDER_NAME);
  try { props.setProperty('EXAM_HUB_ROOT_FOLDER_ID', root.getId()); } catch (_) {}
  return root;
}

function getOrCreateClassExamFolder(examId, classId) {
  var cleanExam = sanitizeFileSegment(examId || 'HK1_2026_2027');
  var cleanCls = String(classId || '5_1').replace(/[^a-zA-Z0-9_-]/g, '-').replace(/_/g, '-');
  var gradeMatch = cleanCls.match(/^([1-5])/);
  var gradeNum = gradeMatch ? gradeMatch[1] : 'Khac';
  var gradeFolderName = 'Khoi_' + gradeNum;
  var classFolderName = 'Lop_' + cleanCls;

  var props = PropertiesService.getScriptProperties();
  var clsPropKey = 'EXAM_HUB_CLS_' + cleanExam + '_' + cleanCls;
  var savedClsId = String(props.getProperty(clsPropKey) || '').trim();
  if (savedClsId) {
    try {
      var savedCls = DriveApp.getFolderById(savedClsId);
      if (savedCls && !savedCls.isTrashed()) return savedCls;
    } catch (_) {}
  }

  var root = getOrCreateExamRootFolder();

  // Thư mục Kỳ thi (HK1_2026_2027 / HK2_2026_2027)
  var examPropKey = 'EXAM_HUB_TERM_' + cleanExam;
  var examFolder = null;
  var savedExamId = String(props.getProperty(examPropKey) || '').trim();
  if (savedExamId) {
    try {
      var eF = DriveApp.getFolderById(savedExamId);
      if (eF && !eF.isTrashed()) examFolder = eF;
    } catch (_) {}
  }
  if (!examFolder) {
    var eIter = root.getFoldersByName(cleanExam);
    examFolder = eIter.hasNext() ? eIter.next() : root.createFolder(cleanExam);
    try { props.setProperty(examPropKey, examFolder.getId()); } catch (_) {}
  }

  // Thư mục Khối (Khoi_4 / Khoi_5)
  var gradePropKey = 'EXAM_HUB_GRADE_' + cleanExam + '_' + gradeNum;
  var gradeFolder = null;
  var savedGradeId = String(props.getProperty(gradePropKey) || '').trim();
  if (savedGradeId) {
    try {
      var gF = DriveApp.getFolderById(savedGradeId);
      if (gF && !gF.isTrashed()) gradeFolder = gF;
    } catch (_) {}
  }
  if (!gradeFolder) {
    var gIter = examFolder.getFoldersByName(gradeFolderName);
    gradeFolder = gIter.hasNext() ? gIter.next() : examFolder.createFolder(gradeFolderName);
    try { props.setProperty(gradePropKey, gradeFolder.getId()); } catch (_) {}
  }

  // Thư mục Lớp (Lop_4-1 / Lop_5-1)
  var cIter = gradeFolder.getFoldersByName(classFolderName);
  var clsFolder = cIter.hasNext() ? cIter.next() : gradeFolder.createFolder(classFolderName);
  try { props.setProperty(clsPropKey, clsFolder.getId()); } catch (_) {}
  return clsFolder;
}

/* ================= TIỆN ÍCH ================= */

function roundHalf(val) {
  var n = Number(val);
  if (isNaN(n)) return 0;
  return Math.round(n * 100) / 100;
}

function sanitizeFileSegment(str) {
  var s = String(str || '').trim();
  if (!s) return 'HocSinh';
  var map = {
    'à':'a','á':'a','ạ':'a','ả':'a','ã':'a','â':'a','ầ':'a','ấ':'a','ậ':'a','ẩ':'a','ẫ':'a','ă':'a','ằ':'a','ắ':'a','ặ':'a','ẳ':'a','ẵ':'a',
    'è':'e','é':'e','ẹ':'e','ẻ':'e','ẽ':'e','ê':'e','ề':'e','ế':'e','ệ':'e','ể':'e','ễ':'e',
    'ì':'i','í':'i','ị':'i','ỉ':'i','ĩ':'i',
    'ò':'o','ó':'o','ọ':'o','ỏ':'o','õ':'o','ô':'o','ồ':'o','ố':'o','ộ':'o','ổ':'o','ỗ':'o','ơ':'o','ờ':'o','ớ':'o','ợ':'o','ở':'o','ỡ':'o',
    'ù':'u','ú':'u','ụ':'u','ủ':'u','ũ':'u','ư':'u','ừ':'u','ứ':'u','ự':'u','ử':'u','ữ':'u',
    'ỳ':'y','ý':'y','ỵ':'y','ỷ':'y','ỹ':'y','đ':'d',
    'À':'A','Á':'A','Ạ':'A','Ả':'A','Ã':'A','Â':'A','Ầ':'A','Ấ':'A','Ậ':'A','Ẩ':'A','Ẫ':'A','Ă':'A','Ằ':'A','Ắ':'A','Ặ':'A','Ẳ':'A','Ẵ':'A',
    'È':'E','É':'E','Ẹ':'E','Ẻ':'E','Ẽ':'E','Ê':'E','Ề':'E','Ế':'E','Ệ':'E','Ể':'E','Ễ':'E',
    'Ì':'I','Í':'I','Ị':'I','Ỉ':'I','Ĩ':'I',
    'Ò':'O','Ó':'O','Ọ':'O','Ỏ':'O','Õ':'O','Ô':'O','Ồ':'O','Ố':'O','Ộ':'O','Ổ':'O','Ỗ':'O','Ơ':'O','Ờ':'O','Ớ':'O','Ợ':'O','Ở':'O','Ỡ':'O',
    'Ù':'U','Ú':'U','Ụ':'U','Ủ':'U','Ũ':'U','Ư':'U','Ừ':'U','Ứ':'U','Ự':'U','Ử':'U','Ữ':'U',
    'Ỳ':'Y','Ý':'Y','Ỵ':'Y','Ỷ':'Y','Ỹ':'Y','Đ':'D'
  };
  var out = '';
  for (var i = 0; i < s.length; i++) {
    var ch = s.charAt(i);
    out += (map[ch] !== undefined) ? map[ch] : ch;
  }
  return out.replace(/[^a-zA-Z0-9_-]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 48) || 'HocSinh';
}

function computeSha256(message) {
  var bytes = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    message,
    Utilities.Charset.UTF_8
  );
  var hexString = '';
  for (var i = 0; i < bytes.length; i++) {
    var b = bytes[i];
    if (b < 0) b += 256;
    var byteHex = b.toString(16);
    if (byteHex.length === 1) byteHex = '0' + byteHex;
    hexString += byteHex;
  }
  return hexString;
}

function createJsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
