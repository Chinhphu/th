import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const jsDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'shared', 'js');
const subjectsSource = fs.readFileSync(path.join(jsDir, 'subjects.js'), 'utf8');
const catalogSource = fs.readFileSync(path.join(jsDir, 'lesson-catalog.js'), 'utf8');

function loadLocation(location = 'http://127.0.0.1:8765/th/gv/index.html') {
    const url = new URL(location);
    const window = {
        location: {
            href: url.href,
            pathname: url.pathname,
            protocol: url.protocol,
            search: url.search
        }
    };
    const context = vm.createContext({
        window,
        URL,
        URLSearchParams
    });
    vm.runInContext(subjectsSource, context);
    vm.runInContext(catalogSource, context);
    return window;
}

test('Tin học giữ các khóa, lớp và mã cũ; bổ sung K3_T15, K3_T16, K4_T15 và CN_K3_T15–T17, CN_K4_T16', () => {
    const window = loadLocation();
    const catalog = window.LessonCatalog;
    assert.equal(catalog.all().length, 73);
    assert.equal(catalog.listBySubject('tin-hoc').length, 68);
    assert.equal(catalog.listBySubject('cong-nghe').length, 5);
    assert.equal(catalog.listBySubject('all').length, 73);
    assert.equal(catalog.listByGrade(3).length, 16);
    assert.equal(catalog.listByGrade(3, 'cong-nghe').length, 4);
    assert.equal(catalog.listByGrade(4).length, 17);
    assert.equal(catalog.listByGrade(4, 'cong-nghe').length, 1);
    assert.equal(catalog.findByKey('K3_T99').path, 'games/co-ca-ngua');
    assert.equal(catalog.isTvOnly('K3_T99'), true);
    assert.equal(catalog.findByKey('K4_T99').path, 'games/mario-maker');
    assert.equal(catalog.findByKey('K5_T99').path, 'games/mario-maker');
    assert.equal(
        catalog.buildStudentUrl('games/mario-maker', { classId: '4_1', basePrefix: '../', forceStudentPage: true }),
        '../games/mario-maker/hoc-sinh.html?class=4_1'
    );
    assert.equal(catalog.findByKey('K4_T18').path, 'khoi-4/tiet-18');
    assert.equal(catalog.findByKey('K5_T16').path, 'khoi-5/tiet-16');
    assert.equal(catalog.findByKey('CN_K3_T15').path, 'cn/khoi-3/tiet-15');
    assert.equal(catalog.isTvOnly('CN_K3_T15'), true);
    assert.equal(catalog.findByKey('CN_K3_T16').path, 'cn/khoi-3/tiet-16');
    assert.equal(catalog.isTvOnly('CN_K3_T16'), true);
    assert.equal(catalog.findByKey('CN_K3_T17').path, 'cn/khoi-3/tiet-17');
    assert.equal(catalog.isTvOnly('CN_K3_T17'), true);
    assert.equal(catalog.findByKey('CN_K4_T16').path, 'cn/khoi-4/tiet-16');
    assert.equal(catalog.isTvOnly('CN_K4_T16'), true);
    assert.equal(catalog.findByKey('K3_T15').path, 'khoi-3/tiet-15');
    assert.equal(catalog.isTvOnly('K3_T15'), true);
    assert.equal(catalog.findByKey('K3_T16').path, 'khoi-3/tiet-16');
    assert.equal(catalog.isTvOnly('K3_T16'), true);
    assert.equal(catalog.findByKey('K4_T14').path, 'khoi-4/tiet-14');
    assert.equal(catalog.findByKey('K4_T15').path, 'khoi-4/tiet-15');
    assert.match(catalog.findByKey('K4_T15').title, /Ôn tập kiểm tra cuối Học kì I/);
    assert.equal(catalog.findByKey('K4_T15').type, 'quiz');
    assert.equal(catalog.findByKey('K4_T16').path, 'khoi-4/tiet-16');
    assert.match(catalog.findByKey('K4_T16').title, /Bài 9.*Hiệu ứng chuyển trang/);
    assert.equal(catalog.findByKey('K4_T16').type, 'pptx');
    assert.equal(catalog.findByKey('K5_T15').path, 'khoi-5/tiet-15');
    assert.match(catalog.findByKey('K5_T15').title, /Ôn tập kiểm tra cuối Học kì I/);
    assert.equal(catalog.findByPath('khoi-4/tiet-14/index.html').key, 'K4_T14');
    assert.equal(catalog.findByCode('414').key, 'K4_T14');
    assert.equal(catalog.isTvOnly('K3_T14'), true);
    assert.match(
        catalog.buildStudentUrl('khoi-3/tiet-14', { classId: '3_2', basePrefix: '../' }),
        /^\.\.\/khoi-3\/tiet-14\/\?role=team/
    );

    for (const input of ['414', '4-14', '4_14', 'K4_T14', 'K4T14']) {
        const parsed = catalog.parseCodeInput(input);
        assert.equal(parsed.validSyntax, true, input);
        assert.equal(parsed.subjectId, 'tin-hoc', input);
        assert.equal(parsed.key, 'K4_T14', input);
        assert.equal(parsed.path, 'khoi-4/tiet-14', input);
        assert.equal(parsed.lesson.key, 'K4_T14', input);
    }
});

test('Catalog hiểu mã Công nghệ CN401/CN4_T01/CN_K4_T01', () => {
    const window = loadLocation();
    const catalog = window.LessonCatalog;

    for (const input of ['CN401', 'CN4_01', 'CN4-T01', 'CN4 T01', 'CN_K4_T01', 'cong-nghe401']) {
        const parsed = catalog.parseCodeInput(input);
        assert.equal(parsed.validSyntax, true, input);
        assert.equal(parsed.subjectId, 'cong-nghe', input);
        assert.equal(parsed.grade, 4, input);
        assert.equal(parsed.tiet, '01', input);
        assert.equal(parsed.key, 'CN_K4_T01', input);
        assert.equal(parsed.path, 'cn/khoi-4/tiet-01', input);
        assert.equal(parsed.lesson, null, input);
    }
});

test('Đăng ký tiết Công nghệ và tvOnly không phòng máy', () => {
    const window = loadLocation();
    const catalog = window.LessonCatalog;
    const lesson = catalog.registerLesson({
        key: 'CN_K4_T01',
        code: 'CN401',
        subjectId: 'cong-nghe',
        grade: 4,
        tiet: '01',
        path: 'cn/khoi-4/tiet-01',
        title: 'Tiết 01: Công nghệ – Khởi động',
        type: 'quiz',
        hasStudentPage: false
    });

    assert.equal(lesson.subjectName, 'Công nghệ');
    assert.equal(lesson.tvOnly, true);
    assert.equal(catalog.findByKey('CN_K4_T01').path, 'cn/khoi-4/tiet-01');
    assert.equal(catalog.findByPath('cn/khoi-4/tiet-01/index.html').key, 'CN_K4_T01');
    assert.equal(catalog.parseCodeInput('CN401').lesson.key, 'CN_K4_T01');
    assert.equal(catalog.listBySubject('cong-nghe').length, 6);
    assert.equal(catalog.listBySubject('all').length, 74);
    assert.equal(catalog.listByGrade(4).length, 17);
    assert.equal(catalog.listByGrade(4, 'cong-nghe').length, 2);
    assert.equal(catalog.isTvOnly(lesson), true);
    assert.equal(catalog.isTvOnly('CN_K4_T01'), true);
    assert.equal(catalog.isTvOnly('K3_T14'), true);

    assert.equal(
        catalog.buildTeacherUrl(lesson, { classId: '4_2', basePrefix: '../' }),
        '../cn/khoi-4/tiet-01/?mode=tv&class=4_2'
    );
    assert.equal(catalog.buildStudentUrl(lesson, { classId: '4_2', basePrefix: '../' }), '');
});

test('Đăng ký trùng mã hoặc trùng đường dẫn chỉ thay thế, không nhân đôi', () => {
    const window = loadLocation();
    const catalog = window.LessonCatalog;
    catalog.registerLesson({
        key: 'CN_K4_T01',
        code: 'CN401',
        subjectId: 'cong-nghe',
        grade: 4,
        tiet: '01',
        path: 'cn/khoi-4/tiet-01',
        title: 'Bản 1',
        type: 'quiz'
    });
    catalog.registerLesson({
        key: 'CN_K4_T01',
        code: 'CN401',
        subjectId: 'cong-nghe',
        grade: 4,
        tiet: '01',
        path: 'cn/khoi-4/tiet-01',
        title: 'Bản 2',
        type: 'quiz'
    });

    assert.equal(catalog.listBySubject('cong-nghe').length, 6);
    assert.equal(catalog.findByKey('CN_K4_T01').title, 'Bản 2');
});

