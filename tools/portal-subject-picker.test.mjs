import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath, URL, URLSearchParams } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const jsDir = path.join(root, 'shared', 'js');
const subjectsSource = fs.readFileSync(path.join(jsDir, 'subjects.js'), 'utf8');
const catalogSource = fs.readFileSync(path.join(jsDir, 'lesson-catalog.js'), 'utf8');
const gvSource = fs.readFileSync(path.join(root, 'gv', 'index.html'), 'utf8');
const vaoSource = fs.readFileSync(path.join(root, 'vao', 'index.html'), 'utf8');

function loadCatalog(location = 'https://chinhphu.github.io/th/gv/index.html') {
    const url = new URL(location);
    const window = {
        location: {
            href: url.href,
            pathname: url.pathname,
            protocol: url.protocol,
            search: url.search
        }
    };
    const context = vm.createContext({ window, URL, URLSearchParams });
    vm.runInContext(subjectsSource, context);
    vm.runInContext(catalogSource, context);
    return window;
}

test('/gv/ nạp subjects trước lesson-catalog và có bộ chọn môn', () => {
    const subjectsIndex = gvSource.indexOf('shared/js/subjects.js');
    const catalogIndex = gvSource.indexOf('shared/js/lesson-catalog.js');
    assert.ok(subjectsIndex >= 0);
    assert.ok(catalogIndex >= 0);
    assert.ok(subjectsIndex < catalogIndex);
    assert.match(gvSource, /id="subjectTabs"/);
    assert.match(gvSource, /setSubjectFilter/);
    assert.match(gvSource, /listByGrade\([\s\S]*state\.subjectId/);
    assert.match(gvSource, /listBySubject\(state\.subjectId\)/);
    assert.match(gvSource, /state\.gradeFilter = 'all'/);
    assert.doesNotMatch(gvSource, /Tất cả \(55 tiết\)/);
    assert.match(gvSource, /id="gvSubjectTitle"/);
    assert.match(gvSource, /updateSubjectHeading/);
    assert.doesNotMatch(gvSource, /id="gvClassSelect"/);
});

test('/gv/ lọc Tin học đã bổ sung T15–T16; Công nghệ có CN_K3_T01, CN_K3_T15–T17 và CN_K4_T16', () => {
    const window = loadCatalog();
    const catalog = window.LessonCatalog;
    assert.equal(catalog.listBySubject('tin-hoc').length, 65);
    assert.equal(catalog.listBySubject('cong-nghe').length, 5);
    assert.equal(catalog.listByGrade(3, 'tin-hoc').length, 15);
    assert.equal(catalog.listByGrade(3, 'cong-nghe').length, 4);
    assert.equal(catalog.listByGrade(4, 'tin-hoc').length, 16);
    assert.equal(catalog.listByGrade(4, 'cong-nghe').length, 1);

    catalog.registerLesson({
        key: 'CN_K4_T01',
        code: 'CN401',
        subjectId: 'cong-nghe',
        grade: 4,
        tiet: '01',
        path: 'cn/khoi-4/tiet-01',
        title: 'Tiết 01 Công nghệ',
        type: 'quiz',
        hasStudentPage: false
    });
    assert.equal(catalog.listBySubject('tin-hoc').length, 65);
    assert.equal(catalog.listBySubject('cong-nghe').length, 6);
    assert.equal(catalog.listByGrade(4, 'cong-nghe').length, 2);
});

test('/gv/ đọc theo cờ features.lab, tìm mã không phân biệt hoa/thường và không hardcode cong-nghe', () => {
    assert.doesNotMatch(gvSource, /state\.subjectId === ['"]cong-nghe['"]/);
    assert.match(gvSource, /features\.lab === false/);
    assert.match(gvSource, /String\(item\.code \|\| ''\)\.toLowerCase\(\)\.includes\(q\)/);
    assert.match(gvSource, /syncModeUiForSubject/);

    const window = loadCatalog();
    const list = window.LessonCatalog.listBySubject('cong-nghe');
    const q = 'cn301';
    const found = list.filter(item =>
        String(item.title || '').toLowerCase().includes(q) ||
        String(item.code || '').toLowerCase().includes(q) ||
        String(item.key || '').toLowerCase().includes(q)
    );
    assert.equal(found.length, 1);
    assert.equal(found[0].key, 'CN_K3_T01');
});

test('/vao/ nhận diện môn theo room.subjectId, fallback fromPath và không cho môn TV bắt đầu học', () => {
    const subjectsIndex = vaoSource.indexOf('shared/js/subjects.js');
    const catalogIndex = vaoSource.indexOf('shared/js/lesson-catalog.js');
    assert.ok(subjectsIndex >= 0);
    assert.ok(catalogIndex >= 0);
    assert.ok(subjectsIndex < catalogIndex);
    assert.match(vaoSource, /renderOpenRoom\(room\)/);
    assert.match(vaoSource, /room\.subjectId/);
    assert.match(vaoSource, /resolveRoomSubject/);
    assert.match(vaoSource, /isRoomTvOnly/);
    assert.match(vaoSource, /room\.lessonKey \|\| room\.lessonPath/);
    assert.match(vaoSource, /features\.lab === false/);
    assert.match(vaoSource, /Chỉ dạy TV/);
    assert.match(vaoSource, /con không cần vào máy/);
    assert.match(vaoSource, /window\.enterActiveRoom/);
});
