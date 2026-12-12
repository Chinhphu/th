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

test('GradeIdentity ánh xạ 5 khối tới đúng font, layout và CSS gốc', () => {
    const window = loadWindow('/th/cn/khoi-4/tiet-01/');
    const grade = window.GradeIdentity;
    assert.equal(grade.all().length, 5);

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
        assert.equal(identity.cssPath, data[1]);
        assert.equal(identity.layout, data[2]);
        assert.equal(grade.getStylePath(Number(gradeNo)), data[1]);
        assert.ok(fs.existsSync(path.join(
            path.dirname(fileURLToPath(import.meta.url)),
            '..',
            data[1].replace(/\//g, path.sep)
        )), data[1]);
        assert.doesNotMatch(identity.cssPath, /^cn\//);
    }

    assert.equal(grade.get(6), null);
    assert.equal(grade.getStylePath(6), '');
});
