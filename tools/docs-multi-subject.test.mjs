import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function read(name) {
    return fs.readFileSync(path.join(repoRoot, name), 'utf8');
}

test('README/GEMINI/AGENTS/STANDARDS ghi rõ repo đa môn và /th/', () => {
    const files = ['README.md', 'GEMINI.md', 'AGENTS.md', 'STANDARDS.md'].map(read);
    for (const text of files) {
        assert.doesNotMatch(text, /(?:đã|bắt buộc|nên)\s+dùng thư mục `subjects\/`/i);
    }
    const combined = files.join('\n');
    assert.match(combined, /Công nghệ/);
    assert.match(combined, /cn\/khoi-N\/tiet-NN/);
    assert.match(combined, /tvOnly/);
    assert.match(combined, /KetQua_CongNghe/);
    assert.match(read('README.md'), /chinhphu\.github\.io\/th\//);
    assert.match(read('GEMINI.md'), /chinhphu\.github\.io\/th\//);
});

test('Cây thư mục STANDARDS có cn/ và tools/', () => {
    const standards = read('STANDARDS.md');
    assert.match(standards, /├── cn\//);
    assert.match(standards, /├── tools\//);
    assert.match(standards, /Quy Chuẩn Riêng Môn Công Nghệ/);
});

test('Tiết mẫu Công nghệ và hạ tầng Tầng 1 thực tế tồn tại', () => {
    const lessonDir = path.join(repoRoot, 'cn', 'khoi-3', 'tiet-01');
    assert.equal(fs.existsSync(path.join(lessonDir, 'index.html')), true);
    assert.equal(fs.existsSync(path.join(lessonDir, 'quests.js')), true);
    assert.equal(fs.existsSync(path.join(lessonDir, 'hoc-sinh.html')), false);
    assert.equal(fs.existsSync(path.join(repoRoot, 'shared', 'css', 'lesson-shell.css')), true);
    assert.equal(fs.existsSync(path.join(repoRoot, 'shared', 'template-tv.html')), true);
    assert.match(read('AGENTS.md'), /lesson-shell\.css/);
    assert.match(read('STANDARDS.md'), /lesson-shell\.css/);
    assert.match(read('GEMINI.md'), /lesson-shell\.css/);
});
