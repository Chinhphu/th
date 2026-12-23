import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const lessonDir = path.join(repoRoot, 'cn', 'khoi-3', 'tiet-17');
const indexPath = path.join(lessonDir, 'index.html');
const questsPath = path.join(lessonDir, 'quests.js');
const indexHtml = fs.readFileSync(indexPath, 'utf8');
const questsSource = fs.readFileSync(questsPath, 'utf8');

test('Công nghệ 3 – Tiết 17 tuân thủ Tầng 1, không nạp phòng máy/Office/Phe Quỷ và không lộ TT27', () => {
    assert.match(indexHtml, /<html lang="vi" data-grade="3">/);
    assert.match(indexHtml, /subjectId:\s*"cong-nghe"/);
    assert.match(indexHtml, /grade:\s*3/);
    assert.match(indexHtml, /lesson:\s*"17"/);
    assert.match(indexHtml, /key:\s*"CN_K3_T17"/);
    assert.match(indexHtml, /bgtieu_hoc_cong-nghe_k3_tiet_17_/);
    assert.match(indexHtml, /\.\.\/\.\.\/\.\.\/shared\/css\/lesson-shell\.css/);
    assert.doesNotMatch(indexHtml, /khoi-3\/shared\/style\.css/);
    assert.doesNotMatch(indexHtml, /team-hub\.js|TeamHub/);
    assert.doesNotMatch(indexHtml, /hoc-sinh\.html|\/vao\//);
    assert.doesNotMatch(indexHtml, /Phe Quỷ|Demon Mode|demon-mode\.js/);
    assert.doesNotMatch(indexHtml, /\.docx|\.pptx|Ooxml|Dropzone|studentShell/);
    assert.match(indexHtml, /buildLessonStorageKey/);
    assert.match(indexHtml, /ÔN TẬP KIỂM TRA CUỐI HỌC KÌ I/);
    assert.doesNotMatch(indexHtml, /class="nb-content"/);
    assert.match(indexHtml, /id="btn-hamburger"/);
    assert.match(indexHtml, /class="top-nav"/);
    assert.match(indexHtml, /class="btn-speak"/);
    assert.match(indexHtml, /speakVietnamese/);
    assert.doesNotMatch(indexHtml, /TT27|Thông tư 27/);
});

test('Công nghệ 3 – Tiết 17 đủ 7 slide và toàn bộ câu hỏi Đề cương Đề 1 + Đề 2', () => {
    assert.equal((indexHtml.match(/<section class="[^"]*slide[^"]*" id="slide-/g) || []).length, 7);

    const context = vm.createContext({ window: {} });
    vm.runInContext(questsSource, context);

    assert.equal(context.window.LESSON_QUESTS_META.key, 'CN_K3_T17');
    assert.equal(context.window.EXAM1_MCQS.length, 12);
    assert.equal(context.window.EXAM2_MCQS.length, 13);
    assert.equal(context.window.TRUE_FALSE_ITEMS.length, 4);
    assert.equal(context.window.ESSAY_QUESTIONS.length, 6);
    assert.equal(context.window.RECAP_CARDS.length, 4);

    const q6b = context.window.EXAM1_MCQS.find(q => q.id === 'd1-6b');
    assert.ok(q6b && q6b.image);
    assert.ok(fs.existsSync(path.resolve(lessonDir, q6b.image)), `Thiếu ảnh Câu 6b: ${q6b.image}`);

    for (const q of [...context.window.EXAM1_MCQS, ...context.window.EXAM2_MCQS]) {
        assert.equal(q.options.length, 4);
        assert.ok([1, 2, 3, 4].includes(q.correctNum));
        assert.ok(q.explain && q.explain.length > 10);
    }

    assert.deepEqual(
        Array.from(context.window.TRUE_FALSE_ITEMS, x => x.isTrue),
        [false, true, false, true]
    );
});

test('Inline JavaScript của Công nghệ 3 – Tiết 17 không có lỗi cú pháp', () => {
    const scripts = [...indexHtml.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/gi)]
        .map(match => match[1])
        .filter(Boolean);
    assert.ok(scripts.length >= 1);
    for (const script of scripts) {
        assert.doesNotThrow(() => new vm.Script(script));
    }
});
