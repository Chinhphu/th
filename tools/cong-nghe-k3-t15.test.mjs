import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const lessonDir = path.join(repoRoot, 'cn', 'khoi-3', 'tiet-15');
const indexPath = path.join(lessonDir, 'index.html');
const questsPath = path.join(lessonDir, 'quests.js');
const indexHtml = fs.readFileSync(indexPath, 'utf8');
const questsSource = fs.readFileSync(questsPath, 'utf8');

test('Công nghệ 3 – Tiết 15 tuân thủ Tầng 1, giao diện Khối 3 mới và không nạp phòng máy/Office/Phe Quỷ', () => {
    assert.match(indexHtml, /<html lang="vi" data-grade="3">/);
    assert.match(indexHtml, /subjectId:\s*"cong-nghe"/);
    assert.match(indexHtml, /grade:\s*3/);
    assert.match(indexHtml, /lesson:\s*"15"/);
    assert.match(indexHtml, /key:\s*"CN_K3_T15"/);
    assert.match(indexHtml, /bgtieu_hoc_cong-nghe_k3_tiet_15_/);
    assert.match(indexHtml, /\.\.\/\.\.\/\.\.\/shared\/css\/lesson-shell\.css/);
    assert.doesNotMatch(indexHtml, /khoi-3\/shared\/style\.css/);
    assert.doesNotMatch(indexHtml, /team-hub\.js|TeamHub/);
    assert.doesNotMatch(indexHtml, /hoc-sinh\.html|\/vao\//);
    assert.doesNotMatch(indexHtml, /Phe Quỷ|Demon Mode|demon-mode\.js/);
    assert.doesNotMatch(indexHtml, /\.docx|\.pptx|Ooxml|Dropzone|studentShell/);
    assert.match(indexHtml, /buildLessonStorageKey/);
    assert.match(indexHtml, /BÀI 6: AN TOÀN VỚI MÔI TRƯỜNG CÔNG NGHỆ TRONG GIA ĐÌNH \(TIẾT 1\)/);
    assert.doesNotMatch(indexHtml, /class="nb-content"/);
    // Kiểm tra giao diện Khối 3 đời mới + khung tranh lớn Đợt 1 + khóa đủ lượt Đợt 2 + không lộ TT27 trên slide
    assert.match(indexHtml, /id="btn-hamburger"/);
    assert.match(indexHtml, /class="top-nav"/);
    assert.match(indexHtml, /class="d1-hero-stage"/);
    assert.match(indexHtml, /class="finger-legend-strip"/);
    assert.match(indexHtml, /getRound2QuotaInfo/);
    assert.doesNotMatch(indexHtml, /TT27|Thông tư 27/);
});

test('Công nghệ 3 – Tiết 15 dùng ảnh .png Hình 1a–1g và Đợt 2 luôn đủ 6 thẻ SGK + chia đều 2–6 tổ', () => {
    assert.equal((indexHtml.match(/<section class="[^"]*slide[^"]*" id="slide-/g) || []).length, 8);

    const context = vm.createContext({ window: {} });
    vm.runInContext(questsSource, context);

    const r1 = context.window.ROUND1_PICTURES;
    assert.equal(r1.length, 6);
    assert.deepEqual(Array.from(r1, p => p.code), ['a', 'b', 'c', 'd', 'e', 'g']);
    assert.deepEqual(Array.from(r1, p => p.correctNum), [1, 3, 4, 2, 1, 4]);
    for (const p of r1) {
        assert.match(p.image, /\.png$/, `Ảnh Hình 1 phải là .png: ${p.image}`);
        const resolved = path.resolve(lessonDir, p.image);
        assert.ok(fs.existsSync(resolved), `Thiếu ảnh minh họa: ${p.image}`);
    }

    const coreIds = context.window.ROUND2_CORE_CARDS.map(c => c.id);
    assert.equal(coreIds.length, 6);
    assert.deepEqual(
        Array.from(context.window.ROUND2_CORE_CARDS, c => c.correctKey),
        ['bong', 'bong', 'bong', 'bong', 'dien-giat', 'dien-giat']
    );

    const expectedByTeams = { 2: 6, 3: 6, 4: 8, 5: 10, 6: 6 };
    for (const [teamsStr, expectedCount] of Object.entries(expectedByTeams)) {
        const n = Number(teamsStr);
        const cards = context.window.getRound2CardsForTeams(n);
        assert.equal(cards.length, expectedCount, `${n} tổ phải có ${expectedCount} thẻ`);
        assert.equal(cards.length % n, 0, `${n} tổ phải chia hết số thẻ`);
        for (const coreId of coreIds) {
            assert.ok(cards.some(c => c.id === coreId), `Thiếu thẻ SGK gốc ${coreId} khi có ${n} tổ`);
        }
    }

    const r3Signs = context.window.ROUND3_SIGNS;
    assert.equal(r3Signs.length, 3);
    for (const s of r3Signs) {
        assert.match(s.image, /\.png$/, `Ảnh biển báo Đợt 3 phải là .png: ${s.image}`);
        const resolved = path.resolve(lessonDir, s.image);
        assert.ok(fs.existsSync(resolved), `Thiếu ảnh biển báo: ${s.image}`);
    }

    const r3 = context.window.ROUND3_POOL;
    assert.ok(r3.length >= 12);
    for (const item of r3) {
        assert.ok([1, 2, 3].includes(item.correctNum));
    }
});

test('Inline JavaScript của Công nghệ 3 – Tiết 15 không có lỗi cú pháp', () => {
    const scripts = [...indexHtml.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/gi)]
        .map(match => match[1])
        .filter(Boolean);
    assert.ok(scripts.length >= 1);
    for (const script of scripts) {
        assert.doesNotThrow(() => new vm.Script(script));
    }
});
