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

function load(pathname = '/') {
    const window = { location: { pathname } };
    vm.runInNewContext(source, { window });
    return window.SubjectRegistry;
}

test('Tin học là môn gốc và giữ nguyên tên gọi cũ', () => {
    const subject = load('/bai-giang-tieu-hoc/khoi-4/tiet-14/index.html').current();
    assert.deepEqual(
        [subject.id, subject.name, subject.folder, subject.keyPrefix, subject.csvPrefix, subject.features.lab],
        ['tin-hoc', 'Tin học', '', '', 'TinHoc', true]
    );
});

test('nhận diện Công nghệ theo thư mục cn/, không nhầm với tên repo hay thư mục tương tự', () => {
    const congNghe = [
        '/bai-giang-tieu-hoc/cn/khoi-4/tiet-01/',
        '/cn/khoi-3/tiet-02/index.html',
        '/C:/Users/ADMIN/bai-giang-tieu-hoc/cn/khoi-5/tiet-10/',
        'cn/khoi-4/tiet-01'
    ];
    const tinHoc = [
        '/bai-giang-tieu-hoc/khoi-4/tiet-14/',
        '/bai-giang-tieu-hoc/gv/',
        '/bai-giang-tieu-hoc/cn-khoi-4/tiet-01/',
        '/xcn/khoi-4/tiet-01/',
        ''
    ];
    for (const p of congNghe) assert.equal(load(p).current().id, 'cong-nghe', p);
    for (const p of tinHoc) assert.equal(load(p).current().id, 'tin-hoc', p);
});

test('fromPath nhận URL đầy đủ có query/hash và đường dẫn kiểu Windows', () => {
    const registry = load();
    assert.equal(registry.fromPath('http://127.0.0.1:8765/bai-giang-tieu-hoc/cn/khoi-4/tiet-01/?mode=tv#a').id, 'cong-nghe');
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
