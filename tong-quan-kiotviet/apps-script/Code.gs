/**
 * GOOGLE APPS SCRIPT - HỆ THỐNG Q&A TỔNG QUAN PHẦN MỀM QUẢN LÝ BÁN HÀNG KIOTVIET
 * Spreadsheet ID: 1RK4w7p-kbuNbtCLcXfCO0rwEmIOGSVIzIU6ENTgbOWM
 * Sheet Tab: QA
 *
 * HƯỚNG DẪN NHANH:
 * 1. Mở Google Sheet -> Tiện ích mở rộng (Extensions) -> Apps Script.
 * 2. Xóa code mặc định, dán toàn bộ code này vào Code.gs và Lưu (Ctrl+S).
 * 3. Đổi ADMIN_PIN_DEFAULT bên dưới nếu muốn đổi mã PIN mặc định (hiện tại: 2026).
 * 4. Bấm Triển khai (Deploy) -> Tùy chọn triển khai mới (New deployment) -> Loại: Ứng dụng web (Web app).
 *    - Thực thi dưới dạng (Execute as): Tôi (Me)
 *    - Ai có quyền truy cập (Who has access): Bất kỳ ai (Anyone)
 * 5. Cấp quyền (Authorize) và copy URL Web App (/exec) dán vào biến GAS_WEBHOOK_URL trong file config.js.
 */

const SHEET_NAME = 'QA';
const TIMEZONE = 'Asia/Ho_Chi_Minh';
const ADMIN_PIN_DEFAULT = '2026';

// Thứ tự cột chuẩn (1-indexed):
// 1: ID | 2: Thời gian gửi | 3: Họ tên | 4: Chủ đề | 5: Câu hỏi
// 6: Phân loại | 7: Trạng thái | 8: Câu trả lời | 9: Cập nhật lúc
const COL = {
  ID: 1,
  CREATED_AT: 2,
  FULL_NAME: 3,
  TOPIC: 4,
  QUESTION: 5,
  CATEGORY: 6,
  STATUS: 7,
  ANSWER: 8,
  UPDATED_AT: 9
};

function getAdminPin_() {
  const propPin = PropertiesService.getScriptProperties().getProperty('ADMIN_PIN');
  return propPin ? String(propPin).trim() : ADMIN_PIN_DEFAULT;
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow([
      'ID',
      'Thời gian gửi',
      'Họ tên',
      'Chủ đề',
      'Câu hỏi',
      'Phân loại',
      'Trạng thái',
      'Câu trả lời',
      'Cập nhật lúc'
    ]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function formatCellDate_(val) {
  if (!val) return { text: '', ms: 0 };
  if (val instanceof Date && !isNaN(val.getTime())) {
    return {
      text: Utilities.formatDate(val, TIMEZONE, 'dd/MM/yyyy HH:mm:ss'),
      ms: val.getTime()
    };
  }
  const str = String(val).trim();
  if (!str) return { text: '', ms: 0 };
  // Parse dd/MM/yyyy HH:mm:ss
  const m = str.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{1,2})(?::(\d{1,2}))?)?/);
  if (m) {
    const d = new Date(
      Number(m[3]),
      Number(m[2]) - 1,
      Number(m[1]),
      Number(m[4] || 0),
      Number(m[5] || 0),
      Number(m[6] || 0)
    );
    return { text: str, ms: d.getTime() };
  }
  const parsed = new Date(str);
  return {
    text: str,
    ms: isNaN(parsed.getTime()) ? 0 : parsed.getTime()
  };
}

function jsonResponse_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  try {
    const sheet = getSheet_();
    const lastRow = sheet.getLastRow();
    const questions = [];

    if (lastRow >= 2) {
      const values = sheet.getRange(2, 1, lastRow - 1, 9).getValues();
      for (let i = 0; i < values.length; i++) {
        const row = values[i];
        const id = String(row[COL.ID - 1] || '').trim();
        const questionText = String(row[COL.QUESTION - 1] || '').trim();
        if (!id && !questionText) continue;

        const created = formatCellDate_(row[COL.CREATED_AT - 1]);
        const updated = formatCellDate_(row[COL.UPDATED_AT - 1]);

        questions.push({
          id: id || ('ROW-' + (i + 2)),
          created_at: created.text,
          created_ms: created.ms,
          full_name: String(row[COL.FULL_NAME - 1] || '').trim(),
          topic: String(row[COL.TOPIC - 1] || 'Khác').trim(),
          question: questionText,
          category: String(row[COL.CATEGORY - 1] || '').trim(),
          status: String(row[COL.STATUS - 1] || 'Chờ giải đáp').trim() || 'Chờ giải đáp',
          answer: String(row[COL.ANSWER - 1] || '').trim(),
          updated_at: updated.text,
          updated_ms: updated.ms
        });
      }
    }

    return jsonResponse_({
      status: 'success',
      total: questions.length,
      server_time: Utilities.formatDate(new Date(), TIMEZONE, 'dd/MM/yyyy HH:mm:ss'),
      questions: questions
    });
  } catch (err) {
    return jsonResponse_({
      status: 'error',
      message: err.message || String(err)
    });
  }
}

function generateNextId_(sheet) {
  const lastRow = sheet.getLastRow();
  let maxNum = 0;
  if (lastRow >= 2) {
    const ids = sheet.getRange(2, COL.ID, lastRow - 1, 1).getValues();
    for (let i = 0; i < ids.length; i++) {
      const raw = String(ids[i][0] || '').trim();
      const match = raw.match(/QA-(\d+)/i);
      if (match) {
        const num = parseInt(match[1], 10);
        if (num > maxNum) maxNum = num;
      }
    }
  }
  const next = maxNum + 1;
  return 'QA-' + String(next).padStart(3, '0');
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const rawBody = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const data = JSON.parse(rawBody);
    const action = String(data.action || '').trim();

    if (action === 'verify_pin') {
      const inputPin = String(data.pin || '').trim();
      if (inputPin && inputPin === getAdminPin_()) {
        return jsonResponse_({ status: 'success', message: 'Xác thực thành công.' });
      }
      return jsonResponse_({ status: 'error', message: 'Mã PIN giảng viên không chính xác!' });
    }

    const sheet = getSheet_();

    if (action === 'create') {
      const fullName = String(data.full_name || '').trim();
      const topic = String(data.topic || '').trim() || 'Khác';
      const question = String(data.question || '').trim();

      if (!fullName || !question) {
        return jsonResponse_({ status: 'error', message: 'Vui lòng nhập đầy đủ Họ tên và Câu hỏi.' });
      }

      const newId = generateNextId_(sheet);
      const now = new Date();
      const nowText = Utilities.formatDate(now, TIMEZONE, 'dd/MM/yyyy HH:mm:ss');

      sheet.appendRow([
        newId,
        now,
        fullName,
        topic,
        question,
        '',
        'Chờ giải đáp',
        '',
        ''
      ]);

      const newRowIndex = sheet.getLastRow();
      sheet.getRange(newRowIndex, COL.CREATED_AT).setNumberFormat('dd/MM/yyyy HH:mm:ss');
      sheet.getRange(newRowIndex, 1, 1, 9).setVerticalAlignment('top').setWrap(true);

      return jsonResponse_({
        status: 'success',
        message: 'Đã ghi nhận câu hỏi thành công.',
        item: {
          id: newId,
          created_at: nowText,
          created_ms: now.getTime(),
          full_name: fullName,
          topic: topic,
          question: question,
          category: '',
          status: 'Chờ giải đáp',
          answer: '',
          updated_at: '',
          updated_ms: 0
        }
      });
    }

    if (action === 'update_answer') {
      const inputPin = String(data.pin || '').trim();
      if (!inputPin || inputPin !== getAdminPin_()) {
        return jsonResponse_({ status: 'error', message: 'Mã PIN giảng viên không hợp lệ hoặc đã hết phiên.' });
      }

      const targetId = String(data.id || '').trim();
      if (!targetId) {
        return jsonResponse_({ status: 'error', message: 'Thiếu mã câu hỏi (ID).' });
      }

      const lastRow = sheet.getLastRow();
      if (lastRow < 2) {
        return jsonResponse_({ status: 'error', message: 'Chưa có dữ liệu câu hỏi trên Sheet.' });
      }

      const ids = sheet.getRange(2, COL.ID, lastRow - 1, 1).getValues();
      let foundRow = -1;
      for (let i = 0; i < ids.length; i++) {
        if (String(ids[i][0] || '').trim() === targetId) {
          foundRow = i + 2;
          break;
        }
      }

      if (foundRow === -1) {
        return jsonResponse_({ status: 'error', message: 'Không tìm thấy câu hỏi ' + targetId });
      }

      const category = String(data.category !== undefined ? data.category : '').trim();
      const answer = String(data.answer !== undefined ? data.answer : '').trim();
      const requestedStatus = String(data.status || '').trim();
      const validStatus = (requestedStatus === 'Hoàn thành' || requestedStatus === 'Lưu nháp' || requestedStatus === 'Chờ giải đáp')
        ? requestedStatus
        : (answer ? 'Lưu nháp' : 'Chờ giải đáp');

      const now = new Date();
      const nowText = Utilities.formatDate(now, TIMEZONE, 'dd/MM/yyyy HH:mm:ss');

      sheet.getRange(foundRow, COL.CATEGORY).setValue(category);
      sheet.getRange(foundRow, COL.STATUS).setValue(validStatus);
      sheet.getRange(foundRow, COL.ANSWER).setValue(answer);
      sheet.getRange(foundRow, COL.UPDATED_AT).setValue(now).setNumberFormat('dd/MM/yyyy HH:mm:ss');

      return jsonResponse_({
        status: 'success',
        message: 'Đã cập nhật ' + targetId + ' (' + validStatus + ').',
        id: targetId,
        category: category,
        status_value: validStatus,
        answer: answer,
        updated_at: nowText,
        updated_ms: now.getTime()
      });
    }

    return jsonResponse_({ status: 'error', message: 'Hành động không hợp lệ: ' + action });
  } catch (err) {
    return jsonResponse_({ status: 'error', message: err.message || String(err) });
  } finally {
    try { lock.releaseLock(); } catch (e2) {}
  }
}
