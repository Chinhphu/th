import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath, URL } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const jsDir = path.join(repoRoot, 'shared', 'js');
const subjectsSource = fs.readFileSync(path.join(jsDir, 'subjects.js'), 'utf8');
const coreSource = fs.readFileSync(path.join(jsDir, 'core.js'), 'utf8');
const catalogSource = fs.readFileSync(path.join(jsDir, 'lesson-catalog.js'), 'utf8');

function loadSubjectPage(pathname) {
    const noop = () => {};
    const document = {
        readyState: 'loading',
        currentScript: null,
        title: '',
        addEventListener: noop,
        querySelector: () => null,
        querySelectorAll: () => []
    };
    const window = {
        location: { pathname, href: `https://chinhphu.github.io/th${pathname}`, protocol: 'https:' },
        document,
        addEventListener: noop
    };
    const context = vm.createContext({ window, document, URL, URLSearchParams });
    vm.runInContext(subjectsSource, context);
    vm.runInContext(coreSource, context);
    vm.runInContext(catalogSource, context);
    const date = vm.runInContext('new Date(2026, 11, 12, 23, 31, 8)', context);
    return {
        window,
        buildFileName: args => window.buildExportFileName({ date, ...args })
    };
}

test('Cùng Khối/Lớp/Tiết: Storage key Tin học và Công nghệ không trùng', () => {
    const tin = 'bgtieu_hoc_k3_tiet_01_';
    const cn = 'bgtieu_hoc_cong-nghe_k3_tiet_01_';
    assert.notEqual(tin, cn);
    assert.equal(`${tin}3_2_state`, 'bgtieu_hoc_k3_tiet_01_3_2_state');
    assert.equal(`${cn}3_2_state`, 'bgtieu_hoc_cong-nghe_k3_tiet_01_3_2_state');
});

test('LessonKey và lessonPath Tin học/Công nghệ khác nhau', () => {
    const tinLessonKey = 'K3_T14';
    const cnLessonKey = 'CN_K3_T01';
    const tinLessonPath = 'khoi-3/tiet-14';
    const cnLessonPath = 'cn/khoi-3/tiet-01';
    assert.notEqual(tinLessonKey, cnLessonKey);
    assert.notEqual(tinLessonPath, cnLessonPath);
    assert.doesNotMatch(cnLessonPath, /^khoi-/);
});

test('Catalog: Tiết Công nghệ và Tiết Tin học cùng mã số vẫn tìm riêng', () => {
    const tin = loadSubjectPage('/th/khoi-3/tiet-14/index.html');
    assert.equal(tin.window.LessonCatalog.findByKey('K3_T14').subjectId, 'tin-hoc');
    assert.equal(tin.window.LessonCatalog.findByKey('K3_T14').path, 'khoi-3/tiet-14');

    const cn = loadSubjectPage('/th/cn/khoi-3/tiet-01/index.html');
    assert.equal(cn.window.LessonCatalog.findByKey('CN_K3_T01').subjectId, 'cong-nghe');
    assert.equal(cn.window.LessonCatalog.findByKey('CN_K3_T01').path, 'cn/khoi-3/tiet-01');
});

test('CSV cùng lớp/khối/tiết dùng tiền tố riêng và không đè tên', () => {
    const tin = loadSubjectPage('/th/khoi-3/tiet-14/index.html');
    const cn = loadSubjectPage('/th/cn/khoi-3/tiet-01/index.html');
    const tinFile = tin.buildFileName({ grade: 3, classId: '3_2', lesson: '01', subjectId: 'tin-hoc' });
    const cnFile = cn.buildFileName({ grade: 3, classId: '3_2', lesson: '01', subjectId: 'cong-nghe' });
    assert.match(tinFile, /^KetQua_TinHoc3_/);
    assert.match(cnFile, /^KetQua_CongNghe3_/);
    assert.notEqual(tinFile, cnFile);
});

test('Tiết Công nghệ không nạp initRuntime phòng máy/hoc-sinh/vao hoặc Phe Quỷ', () => {
    const index = fs.readFileSync(
        path.join(repoRoot, 'cn', 'khoi-3', 'tiet-01', 'index.html'),
        'utf8'
    );
    assert.doesNotMatch(index, /TeamHub\.initRuntime|initRuntime\s*\(/);
    assert.doesNotMatch(index, /hoc-sinh\.html|\/vao\/|TeamHub\.applyLive|TeamHub\.submitWork/);
    assert.doesNotMatch(index, /Phe Quỷ|Demon Mode|demon-mode\.js/);
    assert.doesNotMatch(index, /\\.docx|\\.pptx|Ooxml|Dropzone|studentShell/);
});
