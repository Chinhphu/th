import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { createLesson, GRADE_CSS, parseArgs } from './new-lesson.mjs';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function makeTempRepo() {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'bgtieu-new-lesson-'));
    fs.mkdirSync(path.join(root, 'shared', 'js'), { recursive: true });
    fs.copyFileSync(
        path.join(repoRoot, 'shared', 'template.html'),
        path.join(root, 'shared', 'template.html')
    );
    fs.writeFileSync(
        path.join(root, 'shared', 'js', 'lesson-catalog.js'),
        `const LESSONS = [
        { key: "K4_T14", code: "414", subjectId: "tin-hoc", subjectName: "Tin học", grade: 4, tiet: "14", path: "khoi-4/tiet-14", title: "Tiết 14", type: "pptx", hasStudentPage: true, tvOnly: false }
    ].map(normalizedLesson);

const TYPE_LABELS = {};`
    );
    return root;
}

test('parseArgs nhận subject/grade/lesson/force/dry-run', () => {
    const args = parseArgs([
        '--subject', 'cn',
        '--grade', '4',
        '--lesson', '01',
        '--title', 'Thiết kế',
        '--force',
        '--dry-run'
    ]);
    assert.equal(args.subject, 'cn');
    assert.equal(args.grade, '4');
    assert.equal(args.lesson, '01');
    assert.equal(args.title, 'Thiết kế');
    assert.equal(args.force, true);
    assert.equal(args['dry-run'], true);
});

test('tạo Công nghệ Khối 4 Tiết 01: HTML, quests, catalog và khóa lưu trữ', () => {
    const root = makeTempRepo();
    const plan = createLesson({
        root,
        subject: 'cn',
        grade: 4,
        lesson: '01',
        title: 'Nhận diện nguồn điện',
        type: 'quiz'
    });

    const lessonDir = path.join(root, 'cn', 'khoi-4', 'tiet-01');
    assert.equal(plan.path, 'cn/khoi-4/tiet-01');
    assert.equal(plan.config.key, 'CN_K4_T01');
    assert.equal(plan.config.code, 'CN401');
    assert.equal(plan.config.storagePrefix, 'bgtieu_hoc_cong-nghe_k4_tiet_01_');
    assert.equal(fs.existsSync(path.join(lessonDir, 'index.html')), true);
    assert.equal(fs.existsSync(path.join(lessonDir, 'quests.js')), true);
    assert.equal(fs.existsSync(path.join(lessonDir, 'hoc-sinh.html')), false);

    const html = fs.readFileSync(path.join(lessonDir, 'index.html'), 'utf8');
    assert.match(html, /\.\.\/\.\.\/\.\.\/shared\/js\/subjects\.js/);
    assert.match(html, /\.\.\/\.\.\/\.\.\/shared\/js\/core\.js/);
    assert.match(html, /\.\.\/\.\.\/\.\.\/khoi-4\/theme\/style\.css/);
    assert.match(html, /subjectId: "cong-nghe"|subjectId: 'cong-nghe'/);
    assert.match(html, /CN_K4_T01/);
    assert.match(html, /bgtieu_hoc_cong-nghe_k4_tiet_01_/);
    assert.match(html, /CÔNG NGHỆ/);

    const quests = fs.readFileSync(path.join(lessonDir, 'quests.js'), 'utf8');
    assert.match(quests, /window\.QUESTS_DATA\s*= \[\];/);
    assert.match(quests, /CN_K4_T01/);

    const catalog = fs.readFileSync(path.join(root, 'shared', 'js', 'lesson-catalog.js'), 'utf8');
    assert.match(catalog, /CN_K4_T01/);
    assert.match(catalog, /cn\/khoi-4\/tiet-01/);
    assert.match(catalog, /subjectId: "cong-nghe"/);
    assert.match(catalog, /tvOnly: true/);
    assert.doesNotMatch(catalog, /cn\/khoi-4\/tiet-01[\s\S]*cn\/khoi-4\/tiet-01/);

    fs.rmSync(root, { recursive: true, force: true });
});

test('mặc định không ghi đè đường dẫn hoặc catalog đã có', () => {
    const root = makeTempRepo();
    createLesson({
        root,
        subject: 'cn',
        grade: 4,
        lesson: '01',
        title: 'Tiết mẫu'
    });

    assert.throws(() => createLesson({
        root,
        subject: 'cn',
        grade: 4,
        lesson: '01',
        title: 'Tiết trùng'
    }), /đã tồn tại|Catalog đã có/i);

    fs.rmSync(root, { recursive: true, force: true });
});

test('--force cập nhật file và catalog đã có, không nhân đôi', () => {
    const root = makeTempRepo();
    createLesson({
        root,
        subject: 'cn',
        grade: 4,
        lesson: '01',
        title: 'Tiêu đề cũ'
    });
    const plan = createLesson({
        root,
        subject: 'cn',
        grade: 4,
        lesson: '01',
        title: 'Tiêu đề mới',
        force: true
    });

    assert.equal(plan.overwritten, true);
    const html = fs.readFileSync(path.join(root, 'cn', 'khoi-4', 'tiet-01', 'index.html'), 'utf8');
    const catalog = fs.readFileSync(path.join(root, 'shared', 'js', 'lesson-catalog.js'), 'utf8');
    assert.match(html, /Tiêu đề mới/);
    assert.match(catalog, /Tiêu đề mới/);
    assert.doesNotMatch(catalog, /Tiêu đề cũ/);
    assert.equal((catalog.match(/CN_K4_T01/g) || []).length, 1);
    fs.rmSync(root, { recursive: true, force: true });
});

test('dry-run không tạo thư mục hoặc đổi catalog', () => {
    const root = makeTempRepo();
    const catalogPath = path.join(root, 'shared', 'js', 'lesson-catalog.js');
    const before = fs.readFileSync(catalogPath, 'utf8');
    const plan = createLesson({
        root,
        subject: 'cn',
        grade: 5,
        lesson: '02',
        title: 'Mạch điện',
        dryRun: true
    });

    assert.equal(plan.path, 'cn/khoi-5/tiet-02');
    assert.equal(fs.existsSync(path.join(root, 'cn', 'khoi-5', 'tiet-02')), false);
    assert.equal(fs.readFileSync(catalogPath, 'utf8'), before);
    assert.match(plan.indexHtml, /khoi-5\/shared\/style\.css/);
    fs.rmSync(root, { recursive: true, force: true });
});
