import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const lessonDir = path.join(repoRoot, 'cn', 'khoi-3', 'tiet-16');
const indexPath = path.join(lessonDir, 'index.html');
const questsPath = path.join(lessonDir, 'quests.js');
const indexHtml = fs.readFileSync(indexPath, 'utf8');
const questsSource = fs.readFileSync(questsPath, 'utf8');

test('Công nghệ 3 – Tiết 16 tuân thủ Tầng 1, Tiết 2 không chép lý thuyết và không nạp phòng máy/Office/Phe Quỷ', () => {
    assert.match(indexHtml, /<html lang="vi" data-grade="3">/);
    assert.match(indexHtml, /subjectId:\s*"cong-nghe"/);
    assert.match(indexHtml, /grade:\s*3/);
    assert.match(indexHtml, /lesson:\s*"16"/);
    assert.match(indexHtml, /key:\s*"CN_K3_T16"/);
    assert.match(indexHtml, /bgtieu_hoc_cong-nghe_k3_tiet_16_/);
    assert.match(indexHtml, /\.\.\/\.\.\/\.\.\/shared\/css\/lesson-shell\.css/);
    assert.doesNotMatch(indexHtml, /khoi-3\/shared\/style\.css/);
    assert.doesNotMatch(indexHtml, /team-hub\.js|TeamHub/);
    assert.doesNotMatch(indexHtml, /hoc-sinh\.html|\/vao\//);
    assert.doesNotMatch(indexHtml, /Phe Quỷ|Demon Mode|demon-mode\.js/);
    assert.doesNotMatch(indexHtml, /\.docx|\.pptx|Ooxml|Dropzone|studentShell/);
    assert.match(indexHtml, /buildLessonStorageKey/);
    assert.match(indexHtml, /BÀI 6: AN TOÀN VỚI MÔI TRƯỜNG CÔNG NGHỆ TRONG GIA ĐÌNH \(TIẾT 2\)/);
    assert.doesNotMatch(indexHtml, /class="nb-content"/);
    assert.match(indexHtml, /id="btn-hamburger"/);
    assert.match(indexHtml, /class="top-nav"/);
    assert.doesNotMatch(indexHtml, /TT27|Thông tư 27/);
});

test('Công nghệ 3 – Tiết 16 đủ 6 slide gọn nhẹ, ảnh Hình 2 (a–g) & Hình 3 (a–d) và dữ liệu Mục 2 + Mục 3 SGK', () => {
    assert.equal((indexHtml.match(/<section class="[^"]*slide[^"]*" id="slide-/g) || []).length, 6);

    const context = vm.createContext({ window: {} });
    vm.runInContext(questsSource, context);

    assert.equal(context.window.LESSON_QUESTS_META.key, 'CN_K3_T16');
    assert.equal(context.window.SAFETY_TIPS_DATA.length, 6);
    assert.deepEqual(Array.from(context.window.SAFETY_TIPS_DATA, x => x.code), ['a', 'b', 'c', 'd', 'e', 'g']);
    assert.equal(context.window.SAFETY_TIPS_DATA.find(x => x.code === 'd').isGood, true);
    for (const item of context.window.SAFETY_TIPS_DATA) {
        assert.match(item.image, /\.png$/);
        assert.ok(fs.existsSync(path.resolve(lessonDir, item.image)), `Thiếu ảnh Hình 2: ${item.image}`);
    }

    assert.equal(context.window.FIGURE3_ITEMS.length, 4);
    assert.deepEqual(Array.from(context.window.FIGURE3_ITEMS, x => x.code), ['a', 'b', 'c', 'd']);
    for (const item of context.window.FIGURE3_ITEMS) {
        assert.match(item.image, /\.png$/);
        assert.ok(fs.existsSync(path.resolve(lessonDir, item.image)), `Thiếu ảnh Hình 3: ${item.image}`);
    }

    assert.equal(context.window.QUESTS_DATA.length, 4);
    assert.equal(context.window.INCIDENT_SUMMARY_TABLE.length, 4);
    assert.equal(context.window.RECAP_CARDS.length, 3);

    for (const item of context.window.SAFETY_TIPS_DATA) {
        assert.ok(item.question && item.question.length > 10);
        assert.equal(item.options.length, 4);
        assert.ok([1, 2, 3, 4].includes(item.correctNum));
        assert.ok(item.explain && item.explain.length > 10);
    }

    for (const q of context.window.FIGURE3_ITEMS) {
        assert.ok(q.question && q.question.length > 10);
        assert.equal(q.options.length, 4);
        assert.ok([1, 2, 3, 4].includes(q.correctNum));
        assert.ok(q.explain && q.explain.length > 10);
    }
});

test('Inline JavaScript của Công nghệ 3 – Tiết 16 không có lỗi cú pháp', () => {
    const scripts = [...indexHtml.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/gi)]
        .map(match => match[1])
        .filter(Boolean);
    assert.ok(scripts.length >= 1);
    for (const script of scripts) {
        assert.doesNotThrow(() => new vm.Script(script));
    }
});
