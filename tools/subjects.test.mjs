import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const source = fs.readFileSync(
    path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'shared', 'js', 'subjects.js'),
    'utf8'
);

function loadWindow(pathname = '/') {
    const window = {
        location: {
            pathname,
            href: `https://chinhphu.github.io/th${pathname}`
        }
    };
    vm.runInNewContext(source, { window });
    return window;
}

function load(pathname = '/') {
    const window = loadWindow(pathname);
    return window.SubjectRegistry;
}

test('Tin học là môn gốc và giữ nguyên tên gọi cũ', () => {
    const subject = load('/th/khoi-4/tiet-14/index.html').current();
    assert.deepEqual(
        [subject.id, subject.name, subject.folder, subject.keyPrefix, subject.csvPrefix, subject.features.lab],
        ['tin-hoc', 'Tin học', '', '', 'TinHoc', true]
    );
});

test('nhận diện Công nghệ theo thư mục cn/, không nhầm với tên repo hay thư mục tương tự', () => {
    const congNghe = [
        '/th/cn/khoi-4/tiet-01/',
        '/cn/khoi-3/tiet-02/index.html',
        '/C:/Users/ADMIN/bai-giang-tieu-hoc/cn/khoi-5/tiet-10/',
        'cn/khoi-4/tiet-01'
    ];
    const tinHoc = [
        '/th/khoi-4/tiet-14/',
        '/th/gv/',
        '/th/cn-khoi-4/tiet-01/',
        '/xcn/khoi-4/tiet-01/',
        ''
    ];
    for (const p of congNghe) assert.equal(load(p).current().id, 'cong-nghe', p);
    for (const p of tinHoc) assert.equal(load(p).current().id, 'tin-hoc', p);
});

test('fromPath nhận URL đầy đủ có query/hash và đường dẫn kiểu Windows', () => {
    const registry = load();
    assert.equal(registry.fromPath('http://127.0.0.1:8765/th/cn/khoi-4/tiet-01/?mode=tv#a').id, 'cong-nghe');
    assert.equal(registry.fromPath('C:\\repo\\cn\\khoi-4\\tiet-01\\index.html').id, 'cong-nghe');
    assert.equal(registry.fromPath(undefined).id, 'tin-hoc');
});

test('get: rỗng là Tin học, id lạ là null, không phân biệt hoa thường', () => {
    const registry = load();
    assert.equal(registry.get().id, 'tin-hoc');
    assert.equal(registry.get('').id, 'tin-hoc');
    assert.equal(registry.get('toan'), null);

    const congNghe = registry.get(' CONG-NGHE ');
    assert.deepEqual(
        [congNghe.name, congNghe.folder, congNghe.keyPrefix, congNghe.csvPrefix, congNghe.features.lab],
        ['Công nghệ', 'cn', 'CN', 'CongNghe', false]
    );
});

test('GradeIdentity ánh xạ 5 khối tới lesson-shell.css dùng chung và giữ đường dẫn legacy riêng', () => {
    const window = loadWindow('/th/cn/khoi-4/tiet-01/');
    const grade = window.GradeIdentity;
    assert.equal(grade.all().length, 5);
    assert.equal(grade.SHELL_CSS_PATH, 'shared/css/lesson-shell.css');

    const rootDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
    const shellCssFile = path.join(rootDir, 'shared', 'css', 'lesson-shell.css');
    assert.ok(fs.existsSync(shellCssFile), 'shared/css/lesson-shell.css phải tồn tại');
    const shellCss = fs.readFileSync(shellCssFile, 'utf8');
    for (let g = 1; g <= 5; g++) {
        assert.match(shellCss, new RegExp(`data-grade="${g}"`));
    }
    assert.match(shellCss, /\.modal-overlay\s*\{[^}]*display:\s*none;/);
    assert.match(shellCss, /#end-screen\s*\{[^}]*display:\s*none;/);

    const expected = {
        1: ['Baloo 2', 'khoi-1/shared/style.css', 'k1-layout'],
        2: ['Nunito', 'khoi-2/theme/style.css', 'k2-slide-scroll-bottom-nav'],
        3: ['Quicksand', 'khoi-3/shared/style.css', 'k3-main-sidebar-pc'],
        4: ['Be Vietnam Pro', 'khoi-4/theme/style.css', 'k4-header-grid'],
        5: ['Be Vietnam Pro', 'khoi-5/shared/style.css', 'k5-web-components']
    };
    for (const [gradeNo, data] of Object.entries(expected)) {
        const identity = grade.get(Number(gradeNo));
        assert.equal(identity.fontName, data[0]);
        assert.equal(identity.cssPath, 'shared/css/lesson-shell.css');
        assert.equal(identity.legacyCssPath, data[1]);
        assert.equal(identity.layout, data[2]);
        assert.equal(grade.getStylePath(Number(gradeNo)), 'shared/css/lesson-shell.css');
        assert.equal(grade.getLegacyStylePath(Number(gradeNo)), data[1]);
        assert.ok(fs.existsSync(path.join(rootDir, data[1].replace(/\//g, path.sep))), data[1]);
        assert.doesNotMatch(identity.cssPath, /^cn\//);
    }

    assert.equal(grade.get(6), null);
    assert.equal(grade.getStylePath(6), '');
    assert.equal(grade.getLegacyStylePath(6), '');
});

test('SubjectRegistry cung cấp cờ features, resolve và hàm tạo khóa/đường dẫn/storage thống nhất', () => {
    const reg = load('/th/cn/khoi-3/tiet-01/');
    assert.equal(reg.resolve('cn').id, 'cong-nghe');
    assert.equal(reg.resolve('TH').id, 'tin-hoc');
    assert.equal(reg.resolve('khong-ton-tai'), null);

    assert.equal(reg.hasFeature('lab', 'tin-hoc'), true);
    assert.equal(reg.hasFeature('demonMode', 'tin-hoc'), true);
    assert.equal(reg.hasFeature('office', 'tin-hoc'), true);
    assert.equal(reg.hasFeature('lab', 'cong-nghe'), false);
    assert.equal(reg.hasFeature('demonMode', 'cong-nghe'), false);
    assert.equal(reg.hasFeature('office', 'cong-nghe'), false);

    assert.equal(reg.buildLessonKey('tin-hoc', 4, 14), 'K4_T14');
    assert.equal(reg.buildLessonKey('cong-nghe', 3, 1), 'CN_K3_T01');
    assert.equal(reg.buildLessonCode('tin-hoc', 4, 14), '414');
    assert.equal(reg.buildLessonCode('cong-nghe', 3, 1), 'CN301');
    assert.equal(reg.buildLessonPath('tin-hoc', 4, 14), 'khoi-4/tiet-14');
    assert.equal(reg.buildLessonPath('cong-nghe', 3, 1), 'cn/khoi-3/tiet-01');
    assert.equal(reg.buildStoragePrefix('tin-hoc', 4, 14), 'bgtieu_hoc_k4_tiet_14_');
    assert.equal(reg.buildStoragePrefix('cong-nghe', 3, 1), 'bgtieu_hoc_cong-nghe_k3_tiet_01_');
});

test('applyGradeIdentity chỉ đặt data-grade và biến CSS, không tự tiêm <link> CSS game cũ', () => {
    let appendedToHead = 0;
    const props = {};
    const document = {
        readyState: 'loading',
        currentScript: { src: 'https://chinhphu.github.io/th/shared/js/subjects.js' },
        head: { appendChild() { appendedToHead++; } },
        documentElement: { dataset: {}, style: { setProperty(k, v) { props[k] = v; } } },
        body: { dataset: {}, style: { setProperty() {} }, classList: { add() {}, remove() {} } },
        addEventListener() {},
        querySelectorAll: () => []
    };
    const window = { location: { pathname: '/th/cn/khoi-3/tiet-01/', href: 'https://chinhphu.github.io/th/cn/khoi-3/tiet-01/' } };
    vm.runInNewContext(source, { window, document, URL });
    // Giả lập gọi muộn khi document.currentScript đã là null
    document.currentScript = null;
    window.GradeIdentity.apply(3);
    assert.equal(appendedToHead, 0);
    assert.equal(document.documentElement.dataset.grade, '3');
    assert.match(props['--grade-font'], /Quicksand/);
    assert.equal(window.GradeIdentity.resolveStyleHref(3), '../../../shared/css/lesson-shell.css');
});
