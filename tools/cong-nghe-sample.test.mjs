import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const lessonDir = path.join(repoRoot, 'cn', 'khoi-3', 'tiet-01');
const indexPath = path.join(lessonDir, 'index.html');
const questsPath = path.join(lessonDir, 'quests.js');
const indexHtml = fs.readFileSync(indexPath, 'utf8');
const questsSource = fs.readFileSync(questsPath, 'utf8');

test('Tiết mẫu Công nghệ 3 – Tiết 1 có khóa, subject, storage đúng và dùng Tầng 1 lesson-shell.css', () => {
    assert.match(indexHtml, /<html lang="vi" data-grade="3">/);
    assert.match(indexHtml, /subjectId:\s*"cong-nghe"/);
    assert.match(indexHtml, /grade:\s*3/);
    assert.match(indexHtml, /lesson:\s*"01"/);
    assert.match(indexHtml, /key:\s*"CN_K3_T01"/);
    assert.match(indexHtml, /bgtieu_hoc_cong-nghe_k3_tiet_01_/);
    assert.match(indexHtml, /<title>Công nghệ - Tiết 01: Nhận diện nguồn điện<\/title>/);
    assert.match(indexHtml, /\.\.\/\.\.\/\.\.\/shared\/css\/lesson-shell\.css/);
    assert.doesNotMatch(indexHtml, /khoi-3\/shared\/style\.css/);
    assert.doesNotMatch(indexHtml, /TÊN BÀI HỌC \(TIẾT \.\.\.\)|heading="CÔNG NGHỆ · BÀI \.\.\."/);
});

test('Tiết mẫu trọn vòng có Ghi bài, 4 câu, chốt, vận dụng, bảng vàng', () => {
    assert.equal((indexHtml.match(/<section class="[^"]*slide[^"]*" id="slide-/g) || []).length, 7);
    assert.match(indexHtml, /Nhận diện nguồn điện/);
    assert.match(indexHtml, /Nhà của em đang dùng điện|Nhận diện nguồn điện|nguồn điện/);
    assert.match(indexHtml, /BÀI 01: NHẬN DIỆN NGUỒN ĐIỆN/);
    assert.match(indexHtml, /Em ghi nhớ 3 ý/);
    assert.match(indexHtml, /Chọn nguồn điện an toàn/);
    assert.match(indexHtml, /winnerBanner/);
    assert.match(indexHtml, /leaderboardList/);
    assert.match(indexHtml, /goToSlide\(6\)/);
    assert.match(indexHtml, /goToSlide\(7\)/);
});

test('Không mở phòng máy, không nạp team-hub.js, hoc-sinh.html, Phe Quỷ, Office hoặc Student Shell', () => {
    assert.doesNotMatch(indexHtml, /team-hub\.js|TeamHub/);
    assert.doesNotMatch(indexHtml, /initRuntime\s*\(/);
    assert.doesNotMatch(indexHtml, /role\s*===?\s*['"]team['"]/);
    assert.doesNotMatch(indexHtml, /hoc-sinh\.html|\/vao\//);
    assert.doesNotMatch(indexHtml, /Phe Quỷ|Demon Mode|demon-mode\.js/);
    assert.doesNotMatch(indexHtml, /\\.docx|\\.pptx|Ooxml|Dropzone|studentShell/);
    assert.match(indexHtml, /renderTeamsSidebar:\s*renderTeams/);
    assert.match(indexHtml, /role === 'leaderboard'/);
    assert.match(indexHtml, /state\.answeredMap/);
    assert.match(indexHtml, /buildLessonStorageKey/);
});

test('Quest có đúng 4 câu và đáp án hợp lệ', () => {
    const context = vm.createContext({ window: {} });
    vm.runInContext(questsSource, context);
    const data = context.window.QUESTS_DATA;
    assert.equal(data.length, 4);
    for (const q of data) {
        assert.ok(q.question);
        assert.equal(q.options.length, 4);
        assert.ok(q.correctIndex >= 0 && q.correctIndex < 4);
        assert.ok(q.explain);
    }
    assert.deepEqual(
        Array.from(data, q => q.correctIndex),
        [0, 0, 0, 1]
    );
});

test('Inline JavaScript của trang mẫu không có lỗi cú pháp', () => {
    const scripts = [...indexHtml.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/gi)]
        .map(match => match[1])
        .filter(Boolean);
    assert.ok(scripts.length >= 1);
    for (const script of scripts) {
        assert.doesNotThrow(() => new vm.Script(script));
    }
});
