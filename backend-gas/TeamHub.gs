/**
 * ==========================================================================================
 * TRẠM THU BÀI LIVE THEO TỔ / MÁY TRÊN LỚP - BACKEND GOOGLE APPS SCRIPT (TeamHub.gs)
 * ==========================================================================================
 * Mô hình:
 *   - 4-5 máy Tổ (hoặc 20-30 máy theo nhóm 2-3 HS) chấm bài local trên trình duyệt
 *   - Gửi kết quả chi tiết JSON (~3 KB) về Google Sheets làm bảng Live trên TV Giáo viên
 *   - Cuối tiết, Giáo viên bấm Xuất 1 file CSV tổng hợp lưu vào Google Drive như thường lệ
 * ==========================================================================================
 *
 * 📖 HƯỚNG DẪN THIẾT LẬP 3 BƯỚC (LÀM 1 LẦN, DÙNG CHO MỌI TIẾT & MỌI KHỐI):
 *
 * BƯỚC 1: TẠO GOOGLE SPREADSHEET
 *   1. Truy cập https://sheets.new và đặt tên: "ThuBai_To_TrenLop_2026_2027".
 *   2. (Không bắt buộc tạo cột trước — hệ thống tự tạo tab "Submissions" & tiêu đề khi nhận bài đầu tiên).
 *
 * BƯỚC 2: DÁN MÃ APPS SCRIPT & TRIỂN KHAI WEB APP
 *   1. Trên Google Sheets vừa tạo, chọn: Tiện ích mở rộng (Extensions) -> Apps Script.
 *   2. Xóa toàn bộ mã mặc định và dán toàn bộ nội dung file `TeamHub.gs` này vào -> Nhấn Lưu (Ctrl + S).
 *   3. Nhấn "Triển khai" (Deploy) -> "Triển khai mới" (New deployment).
 *   4. Chọn loại: "Ứng dụng web" (Web app):
 *      - Mô tả: "TeamHub Live Receiver v1"
 *      - Thực thi dưới tên (Execute as): "Tôi (email_cua_ban@gmail.com)" (BẮT BUỘC)
 *      - Ai có quyền truy cập (Who has access): "Bất kỳ ai" (Anyone) (BẮT BUỘC để máy HS không cần đăng nhập)
 *   5. Nhấn "Triển khai" -> Cấp quyền truy cập -> Sao chép URL Web App (đuôi `/exec`).
 *
 * BƯỚC 3: GẮN URL VÀO HỆ THỐNG SLIDE
 *   - Dán URL `/exec` vào biến `GAS_URL` trong file `shared/js/team-hub.js` (làm 1 lần dùng cho toàn repo)
 *   - Hoặc dán trực tiếp tại mục "⚙️ Cài đặt link thu bài" ở màn hình Setup trên máy GV/HS.
 * ==========================================================================================
 */

var TEAM_HUB_SECRET_SALT = 'TieuHoc_TeamHub_Secret_2026_2027!@#';
var SUBMISSIONS_SHEET_NAME = 'Submissions';
var ARTWORKS_SHEET_NAME = 'Artworks';
var ART_VOTES_SHEET_NAME = 'ArtVotes';

// Thư mục lưu tranh gốc PNG trên Google Drive:
// - Để trống (''): Script tự tạo "TeamHub_Paint_Artworks" cạnh file Sheet và lưu cố định Folder ID
//   -> Sau khi tạo, Giáo viên kéo/di chuyển/đổi tên thư mục này đi đâu trong Drive cũng vẫn chạy chuẩn 100%.
// - Hoặc dán sẵn Folder ID từ đường dẫn Google Drive nếu muốn trỏ ngay vào thư mục có sẵn.
var ARTWORK_ROOT_FOLDER_ID = '';
var ARTWORK_ROOT_FOLDER_NAME = 'TeamHub_Paint_Artworks';

/**
 * Chạy hàm này ĐÚNG 1 LẦN trong trình soạn thảo Apps Script (chọn authorizeDriveOnce -> bấm Chạy / Run)
 * để cấp quyền Google Drive (DriveApp) cho Web App lưu tệp tranh gốc PNG.
 */
function authorizeDriveOnce() {
  var folder = getOrCreateArtworkRootFolder();
  Logger.log('Đã cấp quyền Drive thành công! Thư mục lưu tranh: ' + folder.getName() + ' | ID: ' + folder.getId() + ' | URL: ' + folder.getUrl());
  return { id: folder.getId(), name: folder.getName(), url: folder.getUrl() };
}

var ARTWORK_HEADERS = [
  'Thời Gian',
  'Mã Dự Án',
  'Lớp',
  'Mã Nhóm',
  'Tổ',
  'Tên Nhóm',
  'Thành Viên',
  'Tên Tác Phẩm',
  'Giai Đoạn',
  'Drive FileId',
  'Cảnh Báo',
  'Ẩn Triển Lãm',
  'Thầy Cô Chọn',
  'Thông Số JSON',
  'Preview DataURL'
];

var ART_VOTE_HEADERS = [
  'Thời Gian',
  'Mã Dự Án',
  'Lớp',
  'Mã Nhóm Bầu',
  'Tổ',
  'Tên Nhóm',
  'Thành Viên',
  'Danh Sách Bầu JSON'
];

var HEADER_COLUMNS = [
  'Thời Gian',
  'Ngày',
  'Mã Tiết',
  'Lớp',
  'Mã Máy (ClientId)',
  'Tổ / Máy',
  'Loại',
  'Thành Viên',
  'Tổng Điểm',
  'Số Chặng Đạt',
  'Đạt Chung',
  'Lần Nộp',
  'Chi Tiết JSON',
  'Xem Trước Slide JSON',
  'Chữ Ký'
];

/**
 * Nhận bài nộp chi tiết từ máy Tổ / Máy HS (hỗ trợ đồng thời 20-30 máy nhờ ScriptLock)
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  var hasLock = lock.tryLock(30000);

  if (!hasLock) {
    return createJsonResponse({
      status: 'busy',
      message: 'Hệ thống đang bận ghi nhận máy khác, sẽ tự thử lại sau giây lát!'
    });
  }

  try {
    if (!e || !e.postData || !e.postData.contents) {
      return createJsonResponse({
        status: 'error',
        message: 'Dữ liệu gửi lên trống (No payload).'
      });
    }

    var data;
    try {
      data = JSON.parse(e.postData.contents);
    } catch (parseErr) {
      return createJsonResponse({
        status: 'error',
        message: 'JSON không hợp lệ: ' + parseErr.toString()
      });
    }

    var postAction = String(data.action || '').trim();
    if (postAction === 'set_room') {
      return handleSetActiveRoom(data);
    }
    if (postAction === 'close_room') {
      return handleCloseActiveRoom(data);
    }
    if (postAction === 'submit_art') {
      return handleSubmitArtwork(data);
    }
    if (postAction === 'set_art_phase') {
      return handleSetArtPhase(data);
    }
    if (postAction === 'moderate_art') {
      return handleModerateArtwork(data);
    }
    if (postAction === 'submit_art_vote') {
      return handleSubmitArtVote(data);
    }

    var lessonKey = String(data.lessonKey || '').trim();
    var sessionDate = String(data.sessionDate || '').trim();
    var classId = String(data.classId || '').trim();
    var clientId = String(data.clientId || '').trim();
    var stationName = String(data.stationName || '').trim();
    var stationType = String(data.stationType || 'machine').trim();
    var teamName = String(data.teamName || '').trim();
    var members = Array.isArray(data.members) ? data.members : [];
    var score = Number(data.score) || 0;
    var passedCount = Number(data.passedCount) || 0;
    var totalCount = Number(data.totalCount) || 0;
    var overallPass = !!data.pass;
    var attempts = Number(data.attempts) || 1;
    var details = Array.isArray(data.details) ? data.details : [];
    if (teamName && details.length > 0 && !details[0].teamName) {
      details[0].teamName = teamName;
    }
    var slidesPreview = data.slidesPreview || [];
    var signature = String(data.signature || '').trim().toLowerCase();

    if (!lessonKey || !classId || !clientId || !stationName) {
      return createJsonResponse({
        status: 'error',
        message: 'Thiếu thông tin bắt buộc (lessonKey, classId, clientId hoặc stationName).'
      });
    }

    // Kiểm tra chữ ký SHA-256: lessonKey|classId|clientId|stationName|score|SALT
    var signString = lessonKey + '|' + classId + '|' + clientId + '|' + stationName + '|' + score + '|' + TEAM_HUB_SECRET_SALT;
    var expectedSig = computeSha256(signString).toLowerCase();
    if (signature !== expectedSig) {
      return createJsonResponse({
        status: 'error',
        message: 'Chữ ký bảo mật không khớp! Vui lòng kiểm tra TEAM_HUB_SECRET_SALT.'
      });
    }

    var sheet = getOrCreateSubmissionsSheet();
    var now = new Date();
    var dateStr = sessionDate || Utilities.formatDate(now, Session.getScriptTimeZone() || 'Asia/Ho_Chi_Minh', 'yyyy-MM-dd');
    var membersText = members.join(', ');
    var stageRatio = "'" + passedCount + '/' + totalCount;
    var groupKey = buildGroupKey(stationType, stationName, clientId);

    var rowData = [
      now,
      "'" + dateStr,
      lessonKey,
      "'" + classId,
      clientId,
      stationName,
      stationType,
      membersText,
      score,
      stageRatio,
      overallPass ? 'Đạt' : 'Chưa đạt',
      attempts,
      JSON.stringify(details),
      JSON.stringify(slidesPreview),
      signature
    ];

    // Nếu Tổ/Máy này đã nộp trước đó trong cùng tiết + ngày + lớp -> cập nhật đè ngay trên dòng đó (tránh rối bảng Sheet)
    var existingRowIndex = findExistingRowIndex(sheet, dateStr, lessonKey, classId, groupKey);
    if (existingRowIndex > 1) {
      sheet.getRange(existingRowIndex, 1, 1, HEADER_COLUMNS.length).setValues([rowData]);
    } else {
      sheet.appendRow(rowData);
    }

    return createJsonResponse({
      status: 'success',
      message: 'Đã ghi nhận kết quả thành công!',
      stationName: stationName,
      clientId: clientId,
      submittedAt: now.toISOString(),
      score: score
    });
  } catch (err) {
    return createJsonResponse({
      status: 'error',
      message: 'Lỗi máy chủ Apps Script: ' + err.toString()
    });
  } finally {
    lock.releaseLock();
  }
}

/**
 * Máy Giáo viên lấy danh sách bài nộp Live (gộp theo clientId, ưu tiên bản nộp mới nhất)
 * Tham số query:
 *   ?action=list&lessonKey=K4_T13&classId=4_1&date=2026-12-02
 */
function doGet(e) {
  var params = (e && e.parameter) ? e.parameter : {};
  var action = String(params.action || '').trim();

  if (action === 'get_room') {
    return handleGetActiveRoom();
  }
  if (action === 'get_station') {
    return handleGetStationProgress(params);
  }
  if (action === 'list_art') {
    return handleListArtworks(params);
  }
  if (action === 'get_art_full') {
    return handleGetArtworkFull(params);
  }
  if (action === 'find_my_art') {
    return handleFindMyArtwork(params);
  }

  if (action !== 'list') {
    return createJsonResponse({
      status: 'ok',
      service: 'TeamHub Live Receiver',
      message: 'API Thu Bài Theo Tổ/Máy đang hoạt động bình thường!',
      time: new Date().toISOString()
    });
  }

  try {
    var lessonKey = String(params.lessonKey || '').trim();
    var classId = String(params.classId || '').trim();
    var filterDate = String(params.date || '').trim();

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(SUBMISSIONS_SHEET_NAME);
    if (!sheet) {
      return createJsonResponse({ status: 'success', items: [], totalRows: 0 });
    }

    var values = sheet.getDataRange().getValues();
    if (!values || values.length <= 1) {
      return createJsonResponse({ status: 'success', items: [], totalRows: 0 });
    }

    var byClientMap = {};
    var matchedRows = 0;

    for (var i = 1; i < values.length; i++) {
      var row = values[i];
      var rowTime = row[0];
      var rowDate = stripQuote(row[1]);
      var rowLesson = String(row[2] || '').trim();
      var rowClass = stripQuote(row[3]);
      var rowClientId = String(row[4] || '').trim();
      var rowStation = String(row[5] || '').trim();

      if (lessonKey && rowLesson !== lessonKey) continue;
      if (classId && rowClass !== classId) continue;
      if (filterDate && rowDate !== filterDate) continue;
      if (!rowClientId) continue;

      matchedRows++;
      var membersRaw = String(row[7] || '').trim();
      var membersList = membersRaw ? membersRaw.split(/\s*,\s*/).filter(Boolean) : [];
      var ratioRaw = stripQuote(row[9]);
      var ratioParts = ratioRaw.split('/');

      var parsedDetails = safeJsonParse(row[12], []);
      var parsedPreview = safeJsonParse(row[13], []);
      var rowStationType = String(row[6] || 'machine').trim();
      var detectedTeamName = (parsedDetails.length > 0 && parsedDetails[0] && parsedDetails[0].teamName)
        ? String(parsedDetails[0].teamName).trim()
        : (/^Tổ\s*\d+/i.test(rowStation) ? rowStation : '');
      var groupKey = buildGroupKey(rowStationType, rowStation, rowClientId);
      var prevCount = byClientMap[groupKey] ? byClientMap[groupKey].submitCount : 0;

      // Duyệt từ trên xuống dưới -> bản ghi sau luôn là bản nộp mới nhất của Tổ/Máy đó
      byClientMap[groupKey] = {
        submittedAt: (rowTime instanceof Date) ? rowTime.toISOString() : String(rowTime || ''),
        displayTime: (rowTime instanceof Date)
          ? Utilities.formatDate(rowTime, Session.getScriptTimeZone() || 'Asia/Ho_Chi_Minh', 'HH:mm:ss')
          : String(rowTime || ''),
        date: rowDate,
        lessonKey: rowLesson,
        classId: rowClass,
        clientId: rowClientId,
        stationName: rowStation,
        stationType: rowStationType,
        teamName: detectedTeamName,
        summaryMetric: (parsedDetails.length > 0 && parsedDetails[0] && parsedDetails[0].summaryMetric) || '',
        members: membersList,
        score: Number(row[8]) || 0,
        passedCount: Number(ratioParts[0]) || 0,
        totalCount: Number(ratioParts[1]) || 0,
        pass: String(row[10] || '').trim() === 'Đạt',
        attempts: Number(row[11]) || 1,
        submitCount: prevCount + 1,
        details: parsedDetails,
        slidesPreview: parsedPreview
      };
    }

    var items = [];
    for (var key in byClientMap) {
      if (Object.prototype.hasOwnProperty.call(byClientMap, key)) {
        items.push(byClientMap[key]);
      }
    }

    // Sắp xếp tự nhiên theo Tổ trước, rồi theo Tên nhóm / Máy (Tổ 1 -> Tổ 2 -> ...)
    items.sort(function (a, b) {
      var ta = String(a.teamName || '');
      var tb = String(b.teamName || '');
      if (ta !== tb) {
        if (!ta) return 1;
        if (!tb) return -1;
        return ta.localeCompare(tb, 'vi', { numeric: true });
      }
      return String(a.stationName || '').localeCompare(String(b.stationName || ''), 'vi', { numeric: true });
    });

    return createJsonResponse({
      status: 'success',
      items: items,
      totalRows: matchedRows,
      serverTime: new Date().toISOString()
    });
  } catch (err) {
    return createJsonResponse({
      status: 'error',
      message: 'Lỗi đọc danh sách bài nộp: ' + err.toString()
    });
  }
}

function getOrCreateSubmissionsSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SUBMISSIONS_SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SUBMISSIONS_SHEET_NAME);
    sheet.appendRow(HEADER_COLUMNS);
    var headerRange = sheet.getRange(1, 1, 1, HEADER_COLUMNS.length);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#14213d');
    headerRange.setFontColor('#ffd84d');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function handleSetActiveRoom(data) {
  var lessonPath = String(data.lessonPath || '').trim();
  var lessonKey = String(data.lessonKey || '').trim();
  var subjectId = String(data.subjectId || '').trim();
  if (!subjectId) {
    subjectId = /(?:^|\/)cn\/khoi-\d+\/tiet-\d+(?:\/|$)/i.test(lessonPath)
      ? 'cong-nghe'
      : 'tin-hoc';
  }
  var lessonTitle = String(data.lessonTitle || '').trim();
  var classId = String(data.classId || '').trim();
  var signature = String(data.signature || '').trim().toLowerCase();

  if (!lessonPath || !classId) {
    return createJsonResponse({ status: 'error', message: 'Thiếu thông tin bài học hoặc lớp!' });
  }

  var signString = 'ROOM|' + lessonPath + '|' + classId + '|' + TEAM_HUB_SECRET_SALT;
  var expectedSig = computeSha256(signString).toLowerCase();
  if (signature !== expectedSig) {
    return createJsonResponse({ status: 'error', message: 'Chữ ký phòng học không hợp lệ!' });
  }

  var now = new Date();
  var tz = Session.getScriptTimeZone() || 'Asia/Ho_Chi_Minh';
  var room = {
    lessonPath: lessonPath,
    lessonKey: lessonKey,
    subjectId: subjectId,
    lessonTitle: lessonTitle,
    classId: classId,
    hasStudentPage: !!data.hasStudentPage,
    date: Utilities.formatDate(now, tz, 'yyyy-MM-dd'),
    displayTime: Utilities.formatDate(now, tz, 'HH:mm:ss'),
    updatedAt: now.toISOString()
  };

  var roomJson = JSON.stringify(room);
  PropertiesService.getScriptProperties().setProperty('TEAM_HUB_ACTIVE_ROOM', roomJson);
  try { CacheService.getScriptCache().put('TEAM_HUB_ACTIVE_ROOM', roomJson, 21600); } catch (_) {}
  return createJsonResponse({
    status: 'success',
    message: 'Đã mở cổng vào tiết học cho học sinh!',
    room: room
  });
}

function handleCloseActiveRoom(data) {
  var signature = String(data.signature || '').trim().toLowerCase();
  var expectedSig = computeSha256('CLOSE_ROOM|' + TEAM_HUB_SECRET_SALT).toLowerCase();
  if (signature !== expectedSig) {
    return createJsonResponse({ status: 'error', message: 'Chữ ký đóng cổng không hợp lệ!' });
  }
  PropertiesService.getScriptProperties().deleteProperty('TEAM_HUB_ACTIVE_ROOM');
  try { CacheService.getScriptCache().remove('TEAM_HUB_ACTIVE_ROOM'); } catch (_) {}
  return createJsonResponse({ status: 'success', message: 'Đã đóng cổng học sinh!' });
}

function handleGetActiveRoom() {
  var raw = null;
  try { raw = CacheService.getScriptCache().get('TEAM_HUB_ACTIVE_ROOM'); } catch (_) {}
  if (!raw) {
    raw = PropertiesService.getScriptProperties().getProperty('TEAM_HUB_ACTIVE_ROOM');
    if (raw) {
      try { CacheService.getScriptCache().put('TEAM_HUB_ACTIVE_ROOM', raw, 21600); } catch (_) {}
    }
  }
  var room = safeJsonParse(raw, null);
  return createJsonResponse({
    status: 'success',
    room: room
  });
}

function handleGetStationProgress(params) {
  try {
    var lessonKey = String(params.lessonKey || '').trim();
    var classId = String(params.classId || '').trim();
    var filterDate = String(params.date || '').trim();
    var targetClientId = String(params.clientId || '').trim();

    if (!lessonKey || !classId || !targetClientId) {
      return createJsonResponse({ status: 'success', item: null });
    }

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(SUBMISSIONS_SHEET_NAME);
    if (!sheet) {
      return createJsonResponse({ status: 'success', item: null });
    }

    var values = sheet.getDataRange().getValues();
    if (!values || values.length <= 1) {
      return createJsonResponse({ status: 'success', item: null });
    }

    var matched = null;
    for (var i = 1; i < values.length; i++) {
      var row = values[i];
      var rowDate = stripQuote(row[1]);
      var rowLesson = String(row[2] || '').trim();
      var rowClass = stripQuote(row[3]);
      var rowClientId = String(row[4] || '').trim();

      if (rowLesson !== lessonKey || rowClass !== classId || rowClientId !== targetClientId) continue;
      if (filterDate && rowDate !== filterDate) continue;

      var rowTime = row[0];
      var rowStation = String(row[5] || '').trim();
      var rowStationType = String(row[6] || 'group').trim();
      var membersRaw = String(row[7] || '').trim();
      var membersList = membersRaw ? membersRaw.split(/\s*,\s*/).filter(Boolean) : [];
      var ratioRaw = stripQuote(row[9]);
      var ratioParts = ratioRaw.split('/');
      var parsedDetails = safeJsonParse(row[12], []);
      var parsedPreview = safeJsonParse(row[13], []);
      var detectedTeamName = (parsedDetails.length > 0 && parsedDetails[0] && parsedDetails[0].teamName)
        ? String(parsedDetails[0].teamName).trim()
        : (/^Tổ\s*\d+/i.test(rowStation) ? rowStation : '');

      matched = {
        submittedAt: (rowTime instanceof Date) ? rowTime.toISOString() : String(rowTime || ''),
        displayTime: (rowTime instanceof Date)
          ? Utilities.formatDate(rowTime, Session.getScriptTimeZone() || 'Asia/Ho_Chi_Minh', 'HH:mm:ss')
          : String(rowTime || ''),
        date: rowDate,
        lessonKey: rowLesson,
        classId: rowClass,
        clientId: rowClientId,
        stationName: rowStation,
        stationType: rowStationType,
        teamName: detectedTeamName,
        summaryMetric: (parsedDetails.length > 0 && parsedDetails[0] && parsedDetails[0].summaryMetric) || '',
        members: membersList,
        score: Number(row[8]) || 0,
        passedCount: Number(ratioParts[0]) || 0,
        totalCount: Number(ratioParts[1]) || 0,
        pass: String(row[10] || '').trim() === 'Đạt',
        attempts: Number(row[11]) || 1,
        details: parsedDetails,
        slidesPreview: parsedPreview
      };
    }

    return createJsonResponse({
      status: 'success',
      item: matched,
      serverTime: new Date().toISOString()
    });
  } catch (err) {
    return createJsonResponse({
      status: 'error',
      message: 'Lỗi đọc tiến độ nhóm: ' + err.toString()
    });
  }
}

function buildGroupKey(stationType, stationName, clientId) {
  var cid = String(clientId || '').trim();
  var sType = String(stationType || '').trim();
  if (sType === 'group' || cid.indexOf('GRP-') === 0) {
    return 'GRP|' + cid;
  }
  if (sType === 'team') {
    return 'TEAM|' + String(stationName || '').trim().toLowerCase();
  }
  return 'PC|' + String(stationName || '').trim().toLowerCase() + '|' + cid;
}

function findExistingRowIndex(sheet, dateStr, lessonKey, classId, groupKey) {
  var lastRow = sheet.getLastRow();
  if (lastRow <= 1) return -1;
  var metaValues = sheet.getRange(2, 2, lastRow - 1, 6).getValues();
  for (var i = 0; i < metaValues.length; i++) {
    var r = metaValues[i];
    var rDate = stripQuote(r[0]);
    var rLesson = String(r[1] || '').trim();
    var rClass = stripQuote(r[2]);
    var rClient = String(r[3] || '').trim();
    var rStation = String(r[4] || '').trim();
    var rType = String(r[5] || 'team').trim();
    if (rDate === dateStr && rLesson === lessonKey && rClass === classId) {
      if (buildGroupKey(rType, rStation, rClient) === groupKey) {
        return i + 2;
      }
    }
  }
  return -1;
}

function stripQuote(val) {
  return String(val || '').replace(/^'+/, '').trim();
}

function safeJsonParse(raw, fallback) {
  try {
    return raw ? JSON.parse(String(raw)) : fallback;
  } catch (_) {
    return fallback;
  }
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

/* ==========================================================================================
 * PHÂN HỆ TRIỂN LÃM TRANH PAINT & BÌNH CHỌN (DÙNG CHUNG LIÊN TIẾT, LƯU PNG GỐC LÊN DRIVE)
 * ========================================================================================== */

function getOrCreateStyledSheet(name, headers) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
    var headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#0f766e');
    headerRange.setFontColor('#ffffff');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function getOrCreateArtworkRootFolder() {
  var props = PropertiesService.getScriptProperties();
  var explicitId = String(ARTWORK_ROOT_FOLDER_ID || '').trim();
  if (explicitId) {
    try {
      var explicitFolder = DriveApp.getFolderById(explicitId);
      if (explicitFolder && !explicitFolder.isTrashed()) return explicitFolder;
    } catch (_) {}
  }

  var savedId = String(props.getProperty('TEAM_HUB_ART_ROOT_FOLDER_ID') || '').trim();
  if (savedId) {
    try {
      var savedFolder = DriveApp.getFolderById(savedId);
      if (savedFolder && !savedFolder.isTrashed()) return savedFolder;
    } catch (_) {}
  }

  var parentFolder = null;
  try {
    var ssFile = DriveApp.getFileById(SpreadsheetApp.getActiveSpreadsheet().getId());
    var parents = ssFile.getParents();
    if (parents.hasNext()) parentFolder = parents.next();
  } catch (_) {}
  if (!parentFolder) parentFolder = DriveApp.getRootFolder();

  var existing = parentFolder.getFoldersByName(ARTWORK_ROOT_FOLDER_NAME);
  var rootFolder = existing.hasNext() ? existing.next() : parentFolder.createFolder(ARTWORK_ROOT_FOLDER_NAME);
  try { props.setProperty('TEAM_HUB_ART_ROOT_FOLDER_ID', rootFolder.getId()); } catch (_) {}
  return rootFolder;
}

function getOrCreateClassArtworkFolder(classId) {
  var cleanCls = String(classId || '5_1').replace(/[^a-zA-Z0-9_-]/g, '-').replace(/_/g, '-');
  var folderName = 'Lop_' + cleanCls;
  var propKey = 'TEAM_HUB_ART_CLS_FOLDER_' + cleanCls;
  var props = PropertiesService.getScriptProperties();
  var savedId = String(props.getProperty(propKey) || '').trim();
  if (savedId) {
    try {
      var saved = DriveApp.getFolderById(savedId);
      if (saved && !saved.isTrashed()) return saved;
    } catch (_) {}
  }

  var root = getOrCreateArtworkRootFolder();
  var iter = root.getFoldersByName(folderName);
  var clsFolder = iter.hasNext() ? iter.next() : root.createFolder(folderName);
  try { props.setProperty(propKey, clsFolder.getId()); } catch (_) {}
  return clsFolder;
}

function getArtConfigKey(projectKey, classId) {
  return 'TEAM_HUB_ART_CFG_' + String(projectKey || '').trim() + '_' + String(classId || '').trim();
}

function readArtPhaseConfig(projectKey, classId) {
  var key = getArtConfigKey(projectKey, classId);
  var raw = null;
  try { raw = CacheService.getScriptCache().get(key); } catch (_) {}
  if (!raw) {
    raw = PropertiesService.getScriptProperties().getProperty(key);
    if (raw) {
      try { CacheService.getScriptCache().put(key, raw, 21600); } catch (_) {}
    }
  }
  var parsed = safeJsonParse(raw, null);
  return {
    phase: (parsed && parsed.phase) ? String(parsed.phase) : 'drawing',
    maxVotes: (parsed && Number(parsed.maxVotes) >= 1 && Number(parsed.maxVotes) <= 3) ? Number(parsed.maxVotes) : 2,
    updatedAt: (parsed && parsed.updatedAt) ? String(parsed.updatedAt) : ''
  };
}

function saveArtPhaseConfig(projectKey, classId, cfg) {
  var key = getArtConfigKey(projectKey, classId);
  var payload = JSON.stringify({
    phase: String(cfg.phase || 'drawing'),
    maxVotes: Math.max(1, Math.min(3, Number(cfg.maxVotes) || 2)),
    updatedAt: new Date().toISOString()
  });
  PropertiesService.getScriptProperties().setProperty(key, payload);
  try { CacheService.getScriptCache().put(key, payload, 21600); } catch (_) {}
  return safeJsonParse(payload, {});
}

function sanitizeFileSegment(str) {
  var s = String(str || '').trim();
  if (!s) return 'Nhom';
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
  return out.replace(/[^a-zA-Z0-9_-]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 48) || 'Nhom';
}

function findArtworkRowIndex(sheet, projectKey, classId, clientId) {
  var lastRow = sheet.getLastRow();
  if (lastRow <= 1) return -1;
  var vals = sheet.getRange(2, 2, lastRow - 1, 3).getValues();
  for (var i = 0; i < vals.length; i++) {
    var rProj = String(vals[i][0] || '').trim();
    var rCls = stripQuote(vals[i][1]);
    var rCid = String(vals[i][2] || '').trim();
    if (rProj === projectKey && rCls === classId && rCid === clientId) {
      return i + 2;
    }
  }
  return -1;
}

function getArtThumbCacheKey(projectKey, classId, clientId) {
  return 'ART_TH_' + computeSha256(projectKey + '|' + classId + '|' + clientId).slice(0, 24);
}

function handleSubmitArtwork(data) {
  var projectKey = String(data.projectKey || '').trim();
  var classId = String(data.classId || '').trim();
  var clientId = String(data.clientId || '').trim();
  var teamName = String(data.teamName || '').trim();
  var stationName = String(data.stationName || '').trim();
  var members = Array.isArray(data.members) ? data.members : [];
  var title = String(data.title || '').trim().slice(0, 80);
  var stage = String(data.stage || 'draft').trim();
  var previewDataUrl = String(data.previewDataUrl || '').trim();
  var pngBase64 = String(data.pngBase64 || '').trim();
  var suspectPhoto = !!data.suspectPhoto;
  var meta = (data.meta && typeof data.meta === 'object') ? data.meta : {};
  var signature = String(data.signature || '').trim().toLowerCase();

  if (!projectKey || !classId || !clientId || !previewDataUrl) {
    return createJsonResponse({ status: 'error', message: 'Thiếu dữ liệu bức tranh bắt buộc!' });
  }

  var signString = 'ART_SUBMIT|' + projectKey + '|' + classId + '|' + clientId + '|' + stage + '|' + TEAM_HUB_SECRET_SALT;
  var expectedSig = computeSha256(signString).toLowerCase();
  if (signature !== expectedSig) {
    return createJsonResponse({ status: 'error', message: 'Chữ ký nộp tranh không hợp lệ!' });
  }

  // Nếu ở tiết Triển lãm (Tiết 18) GV đã khóa nộp bài -> từ chối nộp đè mới
  var cfg = readArtPhaseConfig(projectKey, classId);
  if (stage === 'final' && cfg.phase !== 'drawing') {
    return createJsonResponse({
      status: 'locked',
      phase: cfg.phase,
      message: 'Thầy đã khóa cổng nộp tranh để chuẩn bị Triển lãm bình chọn!'
    });
  }

  if (previewDataUrl.length > 48000) {
    return createJsonResponse({
      status: 'error',
      message: 'Ảnh xem trước vượt giới hạn 48KB, vui lòng thử lưu lại!'
    });
  }

  var sheet = getOrCreateStyledSheet(ARTWORKS_SHEET_NAME, ARTWORK_HEADERS);
  var existingIdx = findArtworkRowIndex(sheet, projectKey, classId, clientId);
  var prevDriveId = '';
  var prevTeacherPick = '';
  var prevMeta = {};
  if (existingIdx > 1) {
    var prevRow = sheet.getRange(existingIdx, 1, 1, ARTWORK_HEADERS.length).getValues()[0];
    prevDriveId = String(prevRow[9] || '').trim();
    prevTeacherPick = String(prevRow[12] || '').trim();
    prevMeta = safeJsonParse(prevRow[13], {});
  }

  var driveFileId = prevDriveId;
  var driveError = '';
  if (pngBase64) {
    try {
      var cleanBase64 = pngBase64.replace(/^data:image\/[a-zA-Z0-9.+-]+;base64,/, '');
      var bytes = Utilities.base64Decode(cleanBase64);
      var clsFolder = getOrCreateClassArtworkFolder(classId);
      var cleanCls = String(classId).replace(/_/g, '-');
      var fileName = 'Lop_' + cleanCls + '_' + sanitizeFileSegment(teamName || 'To') + '_' + sanitizeFileSegment(stationName || clientId) + '.png';
      var blob = Utilities.newBlob(bytes, 'image/png', fileName);
      var createdFile = clsFolder.createFile(blob);
      driveFileId = createdFile.getId();
      if (prevDriveId && prevDriveId !== driveFileId) {
        try { DriveApp.getFileById(prevDriveId).setTrashed(true); } catch (_) {}
      }
    } catch (drvErr) {
      driveError = drvErr.toString();
    }
  }

  var now = new Date();
  var submitCount = (Number(prevMeta.submitCount) || 0) + 1;
  var mergedMeta = {
    width: Number(meta.width) || 800,
    height: Number(meta.height) || 500,
    coverage: Number(meta.coverage) || 0,
    colorCount: Number(meta.colorCount) || 0,
    bypassed: !!meta.bypassed,
    performer: String(meta.performer || ''),
    lessonKey: String(meta.lessonKey || ''),
    submitCount: submitCount
  };

  var rowData = [
    now,
    projectKey,
    "'" + classId,
    clientId,
    teamName,
    stationName,
    members.join(', '),
    title,
    stage,
    driveFileId,
    suspectPhoto ? 'Cần GV xem' : '',
    '', // Nộp mới sẽ tự hiện lại nếu trước đó bị ẩn do lỗi/giấy trắng
    prevTeacherPick,
    JSON.stringify(mergedMeta),
    previewDataUrl
  ];

  if (existingIdx > 1) {
    sheet.getRange(existingIdx, 1, 1, ARTWORK_HEADERS.length).setValues([rowData]);
  } else {
    sheet.appendRow(rowData);
  }

  try {
    CacheService.getScriptCache().put(getArtThumbCacheKey(projectKey, classId, clientId), previewDataUrl, 21600);
  } catch (_) {}

  var tz = Session.getScriptTimeZone() || 'Asia/Ho_Chi_Minh';
  return createJsonResponse({
    status: 'success',
    message: stage === 'draft' ? 'Đã lưu bản nháp lên Mây!' : 'Đã nộp tranh chính thức thành công!',
    clientId: clientId,
    driveFileId: driveFileId,
    driveWarning: driveError || '',
    submitCount: submitCount,
    title: title,
    stage: stage,
    displayTime: Utilities.formatDate(now, tz, 'HH:mm:ss'),
    submittedAt: now.toISOString()
  });
}

function handleSetArtPhase(data) {
  var projectKey = String(data.projectKey || '').trim();
  var classId = String(data.classId || '').trim();
  var phase = String(data.phase || 'drawing').trim();
  var maxVotes = Number(data.maxVotes) || 2;
  var signature = String(data.signature || '').trim().toLowerCase();

  if (!projectKey || !classId) {
    return createJsonResponse({ status: 'error', message: 'Thiếu mã dự án hoặc lớp!' });
  }
  var allowed = { drawing: 1, locked: 1, voting: 1, revealed: 1 };
  if (!allowed[phase]) {
    return createJsonResponse({ status: 'error', message: 'Trạng thái pha không hợp lệ!' });
  }
  var expectedSig = computeSha256('ART_PHASE|' + projectKey + '|' + classId + '|' + phase + '|' + TEAM_HUB_SECRET_SALT).toLowerCase();
  if (signature !== expectedSig) {
    return createJsonResponse({ status: 'error', message: 'Chữ ký đổi pha không hợp lệ!' });
  }

  var saved = saveArtPhaseConfig(projectKey, classId, { phase: phase, maxVotes: maxVotes });
  return createJsonResponse({
    status: 'success',
    config: saved
  });
}

function handleModerateArtwork(data) {
  var projectKey = String(data.projectKey || '').trim();
  var classId = String(data.classId || '').trim();
  var targetClientId = String(data.targetClientId || '').trim();
  var signature = String(data.signature || '').trim().toLowerCase();

  if (!projectKey || !classId || !targetClientId) {
    return createJsonResponse({ status: 'error', message: 'Thiếu thông tin tác phẩm cần cập nhật!' });
  }
  var expectedSig = computeSha256('ART_MOD|' + projectKey + '|' + classId + '|' + targetClientId + '|' + TEAM_HUB_SECRET_SALT).toLowerCase();
  if (signature !== expectedSig) {
    return createJsonResponse({ status: 'error', message: 'Chữ ký duyệt tranh không hợp lệ!' });
  }

  var sheet = getOrCreateStyledSheet(ARTWORKS_SHEET_NAME, ARTWORK_HEADERS);
  var rowIdx = findArtworkRowIndex(sheet, projectKey, classId, targetClientId);
  if (rowIdx <= 1) {
    return createJsonResponse({ status: 'error', message: 'Không tìm thấy bức tranh này!' });
  }

  if (data.title !== undefined) {
    sheet.getRange(rowIdx, 8).setValue(String(data.title || '').trim().slice(0, 80));
  }
  if (data.hidden !== undefined) {
    sheet.getRange(rowIdx, 12).setValue(data.hidden ? 'Ẩn' : '');
  }
  if (data.teacherPick !== undefined) {
    sheet.getRange(rowIdx, 13).setValue(data.teacherPick ? 'Chọn' : '');
  }

  return createJsonResponse({
    status: 'success',
    targetClientId: targetClientId
  });
}

function handleSubmitArtVote(data) {
  var projectKey = String(data.projectKey || '').trim();
  var classId = String(data.classId || '').trim();
  var voterClientId = String(data.voterClientId || '').trim();
  var teamName = String(data.teamName || '').trim();
  var stationName = String(data.stationName || '').trim();
  var members = Array.isArray(data.members) ? data.members : [];
  var rawVotedIds = Array.isArray(data.votedIds) ? data.votedIds : [];
  var signature = String(data.signature || '').trim().toLowerCase();

  if (!projectKey || !classId || !voterClientId) {
    return createJsonResponse({ status: 'error', message: 'Thiếu thông tin người bình chọn!' });
  }

  var cleanIds = [];
  var seen = {};
  for (var i = 0; i < rawVotedIds.length; i++) {
    var vid = String(rawVotedIds[i] || '').trim();
    if (!vid || vid === voterClientId || seen[vid]) continue;
    seen[vid] = true;
    cleanIds.push(vid);
  }

  var expectedSig = computeSha256('ART_VOTE|' + projectKey + '|' + classId + '|' + voterClientId + '|' + rawVotedIds.join(',') + '|' + TEAM_HUB_SECRET_SALT).toLowerCase();
  if (signature !== expectedSig) {
    return createJsonResponse({ status: 'error', message: 'Chữ ký phiếu bình chọn không hợp lệ!' });
  }

  var cfg = readArtPhaseConfig(projectKey, classId);
  if (cfg.phase !== 'voting') {
    return createJsonResponse({
      status: 'locked',
      phase: cfg.phase,
      message: 'Cổng bình chọn hiện đang đóng!'
    });
  }
  if (cleanIds.length === 0) {
    return createJsonResponse({ status: 'error', message: 'Em hãy chọn ít nhất 1 bức tranh trước khi gửi!' });
  }
  if (cleanIds.length > cfg.maxVotes) {
    cleanIds = cleanIds.slice(0, cfg.maxVotes);
  }

  var sheet = getOrCreateStyledSheet(ART_VOTES_SHEET_NAME, ART_VOTE_HEADERS);
  var lastRow = sheet.getLastRow();
  var existingRow = -1;
  if (lastRow > 1) {
    var vals = sheet.getRange(2, 2, lastRow - 1, 3).getValues();
    for (var r = 0; r < vals.length; r++) {
      if (String(vals[r][0] || '').trim() === projectKey && stripQuote(vals[r][1]) === classId && String(vals[r][2] || '').trim() === voterClientId) {
        existingRow = r + 2;
        break;
      }
    }
  }

  var now = new Date();
  var rowData = [
    now,
    projectKey,
    "'" + classId,
    voterClientId,
    teamName,
    stationName,
    members.join(', '),
    JSON.stringify(cleanIds)
  ];
  if (existingRow > 1) {
    sheet.getRange(existingRow, 1, 1, ART_VOTE_HEADERS.length).setValues([rowData]);
  } else {
    sheet.appendRow(rowData);
  }

  return createJsonResponse({
    status: 'success',
    message: 'Đã ghi nhận phiếu bình chọn của nhóm!',
    votedIds: cleanIds,
    submittedAt: now.toISOString()
  });
}

function collectArtVotesMap(projectKey, classId) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var voteSheet = ss.getSheetByName(ART_VOTES_SHEET_NAME);
  var counts = {};
  var voters = {};
  if (!voteSheet || voteSheet.getLastRow() <= 1) {
    return { counts: counts, voters: voters, voterCount: 0 };
  }
  var vals = voteSheet.getDataRange().getValues();
  for (var i = 1; i < vals.length; i++) {
    var row = vals[i];
    if (String(row[1] || '').trim() !== projectKey || stripQuote(row[2]) !== classId) continue;
    var voterId = String(row[3] || '').trim();
    if (!voterId) continue;
    var votedIds = safeJsonParse(row[7], []);
    if (!Array.isArray(votedIds)) votedIds = [];
    voters[voterId] = {
      voterClientId: voterId,
      teamName: String(row[4] || '').trim(),
      stationName: String(row[5] || '').trim(),
      members: String(row[6] || '').trim().split(/\s*,\s*/).filter(Boolean),
      votedIds: votedIds
    };
  }
  var voterCount = 0;
  for (var vk in voters) {
    if (!Object.prototype.hasOwnProperty.call(voters, vk)) continue;
    voterCount++;
    var list = voters[vk].votedIds;
    for (var j = 0; j < list.length; j++) {
      var targetId = String(list[j] || '').trim();
      if (!targetId) continue;
      counts[targetId] = (counts[targetId] || 0) + 1;
    }
  }
  return { counts: counts, voters: voters, voterCount: voterCount };
}

function handleListArtworks(params) {
  try {
    var projectKey = String(params.projectKey || '').trim();
    var classId = String(params.classId || '').trim();
    var view = String(params.view || 'teacher').trim();
    var requesterId = String(params.clientId || '').trim();
    var includePreview = String(params.includePreview || '1') !== '0';

    if (!projectKey || !classId) {
      return createJsonResponse({ status: 'success', config: { phase: 'drawing', maxVotes: 2 }, items: [], voterCount: 0 });
    }

    var cfg = readArtPhaseConfig(projectKey, classId);
    var voteInfo = collectArtVotesMap(projectKey, classId);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(ARTWORKS_SHEET_NAME);
    if (!sheet || sheet.getLastRow() <= 1) {
      return createJsonResponse({
        status: 'success',
        config: cfg,
        items: [],
        voterCount: voteInfo.voterCount,
        myVotes: (requesterId && voteInfo.voters[requesterId]) ? voteInfo.voters[requesterId].votedIds : []
      });
    }

    var values = sheet.getDataRange().getValues();
    var tz = Session.getScriptTimeZone() || 'Asia/Ho_Chi_Minh';
    var rawItems = [];
    for (var i = 1; i < values.length; i++) {
      var row = values[i];
      if (String(row[1] || '').trim() !== projectKey || stripQuote(row[2]) !== classId) continue;
      var cid = String(row[3] || '').trim();
      if (!cid) continue;
      var rowTime = row[0];
      var hidden = String(row[11] || '').trim() === 'Ẩn';
      var teacherPick = String(row[12] || '').trim() === 'Chọn';
      var suspectPhoto = String(row[10] || '').trim() !== '';
      var meta = safeJsonParse(row[13], {});
      rawItems.push({
        rowOrder: i,
        submittedAt: (rowTime instanceof Date) ? rowTime.toISOString() : String(rowTime || ''),
        displayTime: (rowTime instanceof Date) ? Utilities.formatDate(rowTime, tz, 'HH:mm:ss') : String(rowTime || ''),
        displayDate: (rowTime instanceof Date) ? Utilities.formatDate(rowTime, tz, 'dd/MM') : '',
        projectKey: projectKey,
        classId: classId,
        clientId: cid,
        teamName: String(row[4] || '').trim(),
        stationName: String(row[5] || '').trim(),
        members: String(row[6] || '').trim().split(/\s*,\s*/).filter(Boolean),
        title: String(row[7] || '').trim(),
        stage: String(row[8] || 'draft').trim(),
        driveFileId: String(row[9] || '').trim(),
        suspectPhoto: suspectPhoto,
        hidden: hidden,
        teacherPick: teacherPick,
        meta: meta,
        voteCount: voteInfo.counts[cid] || 0,
        previewDataUrl: includePreview ? String(row[14] || '') : ''
      });
    }

    var isBlindStudent = (view === 'student' && cfg.phase === 'voting');
    var items = [];
    var codeNum = 0;
    for (var k = 0; k < rawItems.length; k++) {
      var it = rawItems[k];
      if (view === 'student' && it.hidden && it.clientId !== requesterId) continue;
      codeNum++;
      var displayCode = '#' + (codeNum < 10 ? '0' + codeNum : String(codeNum));
      var isMine = Boolean(requesterId && it.clientId === requesterId);

      if (isBlindStudent) {
        items.push({
          clientId: it.clientId,
          displayCode: displayCode,
          title: it.title || ('Tác phẩm ' + displayCode),
          isMine: isMine,
          stage: it.stage,
          previewDataUrl: it.previewDataUrl
        });
      } else {
        items.push({
          submittedAt: it.submittedAt,
          displayTime: it.displayTime,
          displayDate: it.displayDate,
          clientId: it.clientId,
          displayCode: displayCode,
          teamName: it.teamName,
          stationName: it.stationName,
          members: it.members,
          title: it.title || ('Tác phẩm ' + displayCode),
          rawTitle: it.title,
          stage: it.stage,
          driveFileId: it.driveFileId,
          suspectPhoto: it.suspectPhoto,
          hidden: it.hidden,
          teacherPick: it.teacherPick,
          meta: it.meta,
          voteCount: it.voteCount,
          isMine: isMine,
          previewDataUrl: it.previewDataUrl
        });
      }
    }

    return createJsonResponse({
      status: 'success',
      config: cfg,
      items: items,
      voterCount: voteInfo.voterCount,
      voters: view === 'teacher' ? voteInfo.voters : undefined,
      myVotes: (requesterId && voteInfo.voters[requesterId]) ? voteInfo.voters[requesterId].votedIds : [],
      serverTime: new Date().toISOString()
    });
  } catch (err) {
    return createJsonResponse({
      status: 'error',
      message: 'Lỗi tải danh sách tranh: ' + err.toString()
    });
  }
}

function handleGetArtworkFull(params) {
  try {
    var projectKey = String(params.projectKey || '').trim();
    var classId = String(params.classId || '').trim();
    var clientId = String(params.clientId || '').trim();
    var reqDriveId = String(params.driveFileId || '').trim();

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(ARTWORKS_SHEET_NAME);
    var matchedRow = null;
    if (sheet && sheet.getLastRow() > 1) {
      var values = sheet.getDataRange().getValues();
      for (var i = 1; i < values.length; i++) {
        var r = values[i];
        if (projectKey && String(r[1] || '').trim() !== projectKey) continue;
        if (classId && stripQuote(r[2]) !== classId) continue;
        if (clientId && String(r[3] || '').trim() === clientId) {
          matchedRow = r;
          break;
        }
        if (reqDriveId && String(r[9] || '').trim() === reqDriveId) {
          matchedRow = r;
          break;
        }
      }
    }

    var driveId = reqDriveId || (matchedRow ? String(matchedRow[9] || '').trim() : '');
    var title = matchedRow ? String(matchedRow[7] || '').trim() : '';
    var teamName = matchedRow ? String(matchedRow[4] || '').trim() : '';
    var stationName = matchedRow ? String(matchedRow[5] || '').trim() : '';
    var previewFallback = matchedRow ? String(matchedRow[14] || '').trim() : '';

    if (driveId) {
      try {
        var file = DriveApp.getFileById(driveId);
        var blob = file.getBlob();
        var b64 = Utilities.base64Encode(blob.getBytes());
        return createJsonResponse({
          status: 'success',
          source: 'drive',
          fileName: file.getName(),
          title: title,
          teamName: teamName,
          stationName: stationName,
          dataUrl: 'data:' + (blob.getContentType() || 'image/png') + ';base64,' + b64
        });
      } catch (_) {}
    }

    if (previewFallback) {
      var cleanCls = String(classId || '5-1').replace(/_/g, '-');
      return createJsonResponse({
        status: 'success',
        source: 'preview_fallback',
        fileName: 'Lop_' + cleanCls + '_' + sanitizeFileSegment(stationName || clientId || 'Tranh') + '.png',
        title: title,
        teamName: teamName,
        stationName: stationName,
        dataUrl: previewFallback
      });
    }

    return createJsonResponse({ status: 'error', message: 'Không tìm thấy tệp tranh gốc!' });
  } catch (err) {
    return createJsonResponse({ status: 'error', message: 'Lỗi tải tranh gốc: ' + err.toString() });
  }
}

function handleFindMyArtwork(params) {
  try {
    var projectKey = String(params.projectKey || '').trim();
    var classId = String(params.classId || '').trim();
    var clientId = String(params.clientId || '').trim();
    var membersRaw = String(params.members || '').trim();
    var reqMembers = membersRaw ? membersRaw.split(/\s*,\s*/).map(function (s) { return s.toLowerCase(); }).filter(Boolean) : [];

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(ARTWORKS_SHEET_NAME);
    if (!sheet || sheet.getLastRow() <= 1) {
      return createJsonResponse({ status: 'success', exactMatch: null, memberMatches: [], allDrafts: [] });
    }

    var values = sheet.getDataRange().getValues();
    var tz = Session.getScriptTimeZone() || 'Asia/Ho_Chi_Minh';
    var exactMatch = null;
    var memberMatches = [];
    var allDrafts = [];

    for (var i = 1; i < values.length; i++) {
      var row = values[i];
      if (String(row[1] || '').trim() !== projectKey || stripQuote(row[2]) !== classId) continue;
      var cid = String(row[3] || '').trim();
      var rowMembers = String(row[6] || '').trim().split(/\s*,\s*/).filter(Boolean);
      var rowTime = row[0];
      var item = {
        clientId: cid,
        teamName: String(row[4] || '').trim(),
        stationName: String(row[5] || '').trim(),
        members: rowMembers,
        title: String(row[7] || '').trim(),
        stage: String(row[8] || 'draft').trim(),
        driveFileId: String(row[9] || '').trim(),
        displayDate: (rowTime instanceof Date) ? Utilities.formatDate(rowTime, tz, 'dd/MM HH:mm') : String(rowTime || ''),
        previewDataUrl: String(row[14] || '')
      };
      allDrafts.push(item);

      if (clientId && cid === clientId) {
        exactMatch = item;
      } else if (reqMembers.length > 0) {
        var rowLower = rowMembers.map(function (m) { return m.toLowerCase(); });
        var overlap = false;
        for (var j = 0; j < reqMembers.length; j++) {
          if (rowLower.indexOf(reqMembers[j]) !== -1) { overlap = true; break; }
        }
        if (overlap) memberMatches.push(item);
      }
    }

    return createJsonResponse({
      status: 'success',
      exactMatch: exactMatch,
      memberMatches: memberMatches,
      allDrafts: allDrafts
    });
  } catch (err) {
    return createJsonResponse({ status: 'error', message: 'Lỗi tìm tranh tuần trước: ' + err.toString() });
  }
}
