import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath, URL } from 'node:url';

const jsDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'shared', 'js');
const subjectsSource = fs.readFileSync(path.join(jsDir, 'subjects.js'), 'utf8');
const uiSource = fs.readFileSync(path.join(jsDir, 'ui-components.js'), 'utf8');
const templateSource = fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'shared', 'template.html'), 'utf8');
const demonSource = fs.readFileSync(path.join(jsDir, 'demon-mode.js'), 'utf8');

function loadUi(location) {
    const url = new URL(location);
    const elements = [];
    const titleElement = {
        getAttribute(name) {
            return name === 'data-subject-title' ? 'Khung Bài Giảng Chuẩn' : null;
        },
        textContent: ''
    };
    const nbSubject = { textContent: 'Tin học' };
    elements.push(nbSubject);
    const document = {
        readyState: 'complete',
        title: 'Tiêu đề',
        addEventListener() {},
        querySelector(selector) {
            return selector === 'title[data-subject-title]' ? titleElement : null;
        },
        querySelectorAll(selector) {
            if (selector.includes('[data-subject-name]')) return elements;
            if (selector.includes('.nb-subject')) return elements;
            return [];
        }
    };
    class MockHTMLElement {}
    const customElements = {
        get() { return null; },
        define() {}
    };
    const window = {
        location: {
            href: url.href,
            pathname: url.pathname,
            protocol: url.protocol,
            search: url.search
        }
    };
    const context = vm.createContext({
        window,
        document,
        HTMLElement: MockHTMLElement,
        customElements,
        URL,
        URLSearchParams
    });
    vm.runInContext(subjectsSource, context);
    vm.runInContext(uiSource, context);
    return { window, nbSubject, titleElement };
}

test('UiSubject trả Tin học khi trang cũ không nạp subjects.js', () => {
    const source = uiSource;
    const document = {
        readyState: 'complete',
        querySelector() { return null; },
        querySelectorAll() { return []; },
        addEventListener() {}
    };
    class MockHTMLElement {}
    const customElements = { get() { return null; }, define() {} };
    const context = vm.createContext({ window: { location: { pathname: '/th/khoi-4/tiet-14/index.html' } }, document, HTMLElement: MockHTMLElement, customElements, URL, URLSearchParams });
    vm.runInContext(source, context);
    assert.equal(context.window.UiSubject.resolveName(), 'Tin học');
    assert.equal(context.window.UiSubject.resolveSetupHeading('TIN HỌC · BÀI ...', 'Tin học', 4, false),
        'Tin học · BÀI ...');
});

test('UiSubject nhận Công nghệ theo đường dẫn cn và thay nhãn setup/ghi bài', () => {
    const { window, nbSubject, titleElement } = loadUi('https://chinhphu.github.io/th/cn/khoi-4/tiet-01/index.html');
    assert.equal(window.UiSubject.resolveName(), 'Công nghệ');
    assert.equal(window.UiSubject.resolveSetupHeading('TIN HỌC · BÀI ...', 'Công nghệ', 4, false),
        'Công nghệ · BÀI ...');
    assert.equal(window.UiSubject.resolveSetupHeading('BÀI ...', 'Công nghệ', 4, false),
        'CÔNG NGHỆ · BÀI ...');
    assert.equal(window.UiSubject.resolveSetupHeading('', 'Công nghệ', 4, true),
        '🛠️ CÔNG NGHỆ · BÀI HỌC 🛠️');
    window.UiSubject.applySubjectNameToDom();
    assert.equal(nbSubject.textContent, 'Công nghệ');
    assert.equal(titleElement.textContent, 'Công nghệ Tiểu học - Khung Bài Giảng Chuẩn');
});

test('template tiền đề dùng subjects.js, data-subject-name và subjectId động', () => {
    const subjectsIndex = templateSource.indexOf('shared/js/subjects.js');
    const coreIndex = templateSource.indexOf('shared/js/core.js');
    assert.ok(subjectsIndex >= 0);
    assert.ok(subjectsIndex < coreIndex);
    assert.match(templateSource, /data-subject-name/);
    assert.match(templateSource, /subjectId: SUBJECT\.id/);
    assert.match(templateSource, /lessonPath: LESSON_META\.subjectId === 'tin-hoc'/);
    assert.match(templateSource, /bgtieu_hoc_\$\{LESSON_META\.subjectId\}/);
    assert.doesNotMatch(templateSource, /heading="TIN HỌC/);
});

test('demon-mode chặn Công nghệ thay vì xem như Khối 5', () => {
    assert.match(demonSource, /subject && subject\.id !== 'tin-hoc'/);
});
