import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath, URL } from 'node:url';

const jsDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'shared', 'js');
const subjectsSource = fs.readFileSync(path.join(jsDir, 'subjects.js'), 'utf8');
const teamHubSource = fs.readFileSync(path.join(jsDir, 'team-hub.js'), 'utf8');
const backendSource = fs.readFileSync(
    path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'backend-gas', 'TeamHub.gs'),
    'utf8'
);

function createMemoryStorage() {
    const map = new Map();
    return {
        get length() { return map.size; },
        getItem(key) { return map.has(String(key)) ? map.get(String(key)) : null; },
        setItem(key, value) { map.set(String(key), String(value)); },
        removeItem(key) { map.delete(String(key)); },
        clear() { map.clear(); },
        key(index) { return [...map.keys()][index] || null; }
    };
}

function loadTeamHub(pathname, href = `https://chinhphu.github.io/th${pathname}`, runtimeCfg = null) {
    const url = new URL(href);
    const localStorage = createMemoryStorage();
    const sessionStorage = createMemoryStorage();
    const document = {
        currentScript: null,
        title: 'Tiết thử',
        readyState: 'complete',
        location: url,
        addEventListener() {},
        querySelector() { return null; },
        querySelectorAll() { return []; },
        createElement() { return { style: {}, dataset: {}, addEventListener() {}, appendChild() {} }; },
        getElementById() { return null; },
        body: { appendChild() {} },
        documentElement: { appendChild() {} },
        head: { appendChild() {} }
    };
    const window = {
        location: {
            href: url.href,
            pathname,
            search: url.search,
            protocol: url.protocol
        },
        document,
        addEventListener() {},
        clearTimeout() {},
        setTimeout() { return 1; }
    };
    const context = vm.createContext({
        window,
        document,
        localStorage,
        sessionStorage,
        URL,
        URLSearchParams,
        console,
        setTimeout() { return 1; },
        clearTimeout() {}
    });

    vm.runInContext(subjectsSource, context);
    vm.runInContext(teamHubSource, context);

    if (runtimeCfg) window.TeamHub.initRuntime(runtimeCfg);
    return window.TeamHub;
}

test('detectLessonPath nhận đường dẫn Tin học 2 cấp và giữ khoi/tiet', () => {
    const teamHub = loadTeamHub('/th/khoi-4/tiet-14/index.html');
    assert.equal(teamHub.detectLessonPath(), 'khoi-4/tiet-14');
    assert.equal(teamHub.resolveSubjectId(), 'tin-hoc');
    const context = teamHub.getSubjectContext();
    assert.equal(context.subjectId, 'tin-hoc');
    assert.equal(context.lessonPath, 'khoi-4/tiet-14');
});

test('detectLessonPath nhận Công nghệ 3 cấp và không cắt cn', () => {
    const teamHub = loadTeamHub('/th/cn/khoi-4/tiet-01/index.html');
    assert.equal(teamHub.detectLessonPath(), 'cn/khoi-4/tiet-01');
    assert.equal(teamHub.resolveSubjectId(), 'cong-nghe');
    const context = teamHub.getSubjectContext();
    assert.equal(context.subjectId, 'cong-nghe');
    assert.equal(context.lessonPath, 'cn/khoi-4/tiet-01');
});

test('runtimeCfg.lessonPath và subjectId Công nghệ có ưu tiên cao', () => {
    const teamHub = loadTeamHub('/th/index.html', 'https://chinhphu.github.io/th/index.html', {
        lessonPath: 'cn/khoi-5/tiet-02',
        subjectId: 'cong-nghe',
        tvOnly: true
    });
    assert.equal(teamHub.detectLessonPath(), 'cn/khoi-5/tiet-02');
    assert.equal(teamHub.resolveSubjectId(), 'cong-nghe');
    assert.equal(teamHub.isTvOnly(), true);
    const context = teamHub.getSubjectContext();
    assert.equal(context.subjectId, 'cong-nghe');
    assert.equal(context.lessonPath, 'cn/khoi-5/tiet-02');
});

test('payload submit và set_room có context môn dùng chung', () => {
    const teamHub = fs.readFileSync(path.join(jsDir, 'team-hub.js'), 'utf8');
    assert.match(teamHub, /lessonKey:\s*hubState\.lessonKey/);
    assert.match(teamHub, /\.\.\.getSubjectContext\(hubState\.subjectId\)/);
    assert.match(teamHub, /action:\s*'set_room'/);
    assert.match(teamHub, /getSubjectContext,\s*\n/);
});

test('GAS Active Room lưu subjectId và fallback theo lessonPath', () => {
    assert.match(backendSource, /var subjectId = String\(data\.subjectId \|\| ''\)\.trim\(\)/);
    assert.match(backendSource, /subjectId: subjectId/);
    assert.match(backendSource, /cn\\\/khoi-/);
});
