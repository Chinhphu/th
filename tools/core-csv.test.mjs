import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const jsDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'shared', 'js');
const coreSource = fs.readFileSync(path.join(jsDir, 'core.js'), 'utf8');
const subjectsSource = fs.readFileSync(path.join(jsDir, 'subjects.js'), 'utf8');

// Nạp core.js (kèm subjects.js nếu cần) vào môi trường trình duyệt giả lập tối thiểu
function load(pathname, { withSubjects = true } = {}) {
    const noop = () => {};
    const document = {
        readyState: 'loading',
        currentScript: null,
        title: '',
        addEventListener: noop,
        querySelector: () => null,
        querySelectorAll: () => []
    };
    const window = { location: { pathname }, addEventListener: noop, document };
    const context = vm.createContext({ window, document });
    if (withSubjects) vm.runInContext(subjectsSource, context);
    vm.runInContext(coreSource, context);
    // Date phải tạo trong cùng môi trường để buildExportFileName nhận ra là Date hợp lệ
    const date = vm.runInContext('new Date(2026, 11, 12, 20, 36, 43)', context);
    return {
        fileName: (args) => window.buildExportFileName({ date, ...args }),
        context: (fileName) => window.LessonExport.ensureLessonContext('A,B', fileName)
    };
}

const STAMP = 'Ngay_2026-12-12_20h36p43s.csv';
const ARGS = { grade: '4', classId: '4_2', lesson: '14' };

test('tiết Tin học cũ (không nạp subjects.js): tên CSV giữ nguyên, kể cả dạy chéo khối', () => {
    const page = load('/th/khoi-4/tiet-14/index.html', { withSubjects: false });
    assert.equal(page.fileName(ARGS), `KetQua_TinHoc4_Lop_4-2_Tiet_14_${STAMP}`);
    assert.equal(page.fileName({ ...ARGS, grade: '5', lesson: '9' }), `KetQua_TinHoc4_Lop_4-2_Tiet_09_${STAMP}`);
    assert.equal(page.fileName({ ...ARGS, prefix: 'KetQua_TinHoc5' }), `KetQua_TinHoc4_Lop_4-2_Tiet_14_${STAMP}`);
    assert.equal(page.fileName({ ...ARGS, prefix: 'Custom' }), `Custom_Lop_4-2_Tiet_14_${STAMP}`);
});

test('trang Tin học có nạp subjects.js: kết quả vẫn y hệt', () => {
    const page = load('/th/khoi-4/tiet-14/index.html');
    assert.equal(page.fileName(ARGS), `KetQua_TinHoc4_Lop_4-2_Tiet_14_${STAMP}`);
    assert.match(page.context(`KetQua_TinHoc4_Lop_4-2_Tiet_14_${STAMP}`), /Môn học,Tin học Tiểu học \(CTGDPT 2018\)/);
});

test('Công nghệ: tên CSV theo môn, tự sửa khối khi dạy chéo khối', () => {
    const page = load('/th/cn/khoi-5/tiet-01/index.html');
    assert.equal(page.fileName({ ...ARGS, lesson: '1' }), `KetQua_CongNghe4_Lop_4-2_Tiet_01_${STAMP}`);
    assert.equal(page.fileName({ grade: '5', classId: '4_2', lesson: '1' }), `KetQua_CongNghe4_Lop_4-2_Tiet_01_${STAMP}`);
    assert.equal(page.fileName({ ...ARGS, prefix: 'KetQua_CongNghe5' }), `KetQua_CongNghe4_Lop_4-2_Tiet_14_${STAMP}`);
});

test('Công nghệ: phần mở đầu báo cáo ghi đúng môn và chuẩn hóa khối trong tên tệp', () => {
    const page = load('/th/cn/khoi-5/tiet-01/index.html');
    const csv = page.context('KetQua_CongNghe4_Lop_4-2_Tiet_01_Ngay_2026-12-12_10h00p00s.csv');
    assert.match(csv, /Môn học,Công nghệ Tiểu học \(CTGDPT 2018\)/);
    assert.match(csv, /Khối \/ Lớp,Khối 4 - Lớp 4\/2/);
    assert.match(csv, /Tên bài học,Bài giảng Công nghệ Tiểu học/);
    assert.match(
        page.context('KetQua_CongNghe5_Lop_4-2_Tiet_01_Ngay_2026-12-12_10h00p00s.csv'),
        /Tên tệp báo cáo,KetQua_CongNghe4_Lop_4-2_Tiet_01_Ngay_2026-12-12_10h00p00s\.csv/
    );
});

test('subjectId rõ ràng ghi đè môn của trang; id lạ quay về môn của trang', () => {
    const page = load('/th/khoi-4/tiet-14/index.html');
    assert.match(page.fileName({ ...ARGS, subjectId: 'cong-nghe' }), /^KetQua_CongNghe4_/);
    assert.match(page.fileName({ ...ARGS, subjectId: 'khong-co' }), /^KetQua_TinHoc4_/);
});
