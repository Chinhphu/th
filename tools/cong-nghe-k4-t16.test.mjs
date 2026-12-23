import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const lessonDir = path.join(repoRoot, 'cn', 'khoi-4', 'tiet-16');
const indexPath = path.join(lessonDir, 'index.html');
const questsPath = path.join(lessonDir, 'quests.js');
const indexHtml = fs.readFileSync(indexPath, 'utf8');
const questsSource = fs.readFileSync(questsPath, 'utf8');

test('Công nghệ 4 – Tiết 16 tuân thủ Tầng 1, bản sắc Khối 4 và không nạp phòng máy/Office/Phe Quỷ', () => {
    assert.match(indexHtml, /<html lang="vi" data-grade="4">/);
    assert.match(indexHtml, /subjectId:\s*"cong-nghe"/);
    assert.match(indexHtml, /grade:\s*4/);
    assert.match(indexHtml, /lesson:\s*"16"/);
    assert.match(indexHtml, /key:\s*"CN_K4_T16"/);
    assert.match(indexHtml, /bgtieu_hoc_cong-nghe_k4_tiet_16_/);
    assert.match(indexHtml, /\.\.\/\.\.\/\.\.\/shared\/css\/lesson-shell\.css/);
    assert.doesNotMatch(indexHtml, /khoi-4\/theme\/style\.css/);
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

test('Công nghệ 4 – Tiết 16 đủ 7 slide và toàn bộ 14 câu đề cương + 4 câu tự luận', () => {
    assert.equal((indexHtml.match(/<section class="[^"]*slide[^"]*" id="slide-/g) || []).length, 7);

    const context = vm.createContext({ window: {} });
    vm.runInContext(questsSource, context);

    assert.equal(context.window.LESSON_QUESTS_META.key, 'CN_K4_T16');
    assert.equal(context.window.TOPIC1_MCQS.length, 7);
    assert.equal(context.window.TOPIC2_MCQS.length, 5);
    assert.equal(context.window.FILL_BLANK_ITEMS.length, 2);
    assert.equal(context.window.ESSAY_QUESTIONS.length, 4);
    assert.equal(context.window.RECAP_CARDS.length, 4);

    assert.deepEqual(
        Array.from(context.window.TOPIC1_MCQS, q => q.correctNum),
        [4, 3, 2, 3, 4, 2, 3]
    );
    assert.deepEqual(
        Array.from(context.window.TOPIC2_MCQS, q => q.correctNum),
        [2, 4, 3, 4, 2]
    );

    for (const q of [...context.window.TOPIC1_MCQS, ...context.window.TOPIC2_MCQS]) {
        assert.equal(q.options.length, 4);
        assert.ok([1, 2, 3, 4].includes(q.correctNum));
        assert.ok(q.explain && q.explain.length > 10);
    }

    const essay3 = context.window.ESSAY_QUESTIONS.find(e => e.id === 'essay-3');
    assert.ok(essay3 && Array.isArray(essay3.doLines) && essay3.doLines.length === 5);
    assert.ok(Array.isArray(essay3.dontLines) && essay3.dontLines.length === 1);
});

test('Inline JavaScript của Công nghệ 4 – Tiết 16 không có lỗi cú pháp', () => {
    const scripts = [...indexHtml.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/gi)]
        .map(match => match[1])
        .filter(Boolean);
    assert.ok(scripts.length >= 1);
    for (const script of scripts) {
        assert.doesNotThrow(() => new vm.Script(script));
    }
});
