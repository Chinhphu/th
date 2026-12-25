import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = fs.readFileSync(path.join(root, 'khoi-4', 'tiet-11', 'index.html'), 'utf8');
const script = [...html.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/gi)].at(-1)[1];

function extract(start, end) {
    const first = script.indexOf(start);
    const last = script.indexOf(end, first);
    assert.ok(first >= 0 && last > first, 'Không tìm được hàm cần kiểm tra');
    return script.slice(first, last);
}

test('JavaScript của tiết học có cú pháp hợp lệ', () => {
    assert.doesNotThrow(() => new vm.Script(script));
});

test('Mỗi tháng chỉ được cộng lãi một lần và chuyển sang tháng tiếp theo', () => {
    const ledger = [];
    const context = vm.createContext({
        teams: [{ name: 'Tổ 1', corpName: 'Công ty', money: 2012, currentInterest: 21, baseInterest: 11, history: [] }],
        curRound: 4, lastSettledRound: 3, roundPhase: 'playing', lastRoundReport: null,
        roundTurnsPlayed: 1, curCustomerIdx: 0, curTargetCorp: null, botEnabled: 0,
        SUBSCRIPTIONS: {}, recordLedgerTrade: (...args) => ledger.push(args),
        logTrade: () => {}, playSound: () => {}, fireConfetti: () => {},
        drawTeams: () => {}, saveState: () => {}, renderRoundReport: () => {}
    });
    vm.runInContext(extract('        function settleSingleEntityRound(', '        function renderRoundReport()'), context);
    vm.runInContext('autoSettleRound(); autoSettleRound()', context);
    assert.equal(context.teams[0].money, 2435);
    assert.equal(context.teams[0].history.length, 1);
    assert.equal(context.lastSettledRound, 4);
    assert.equal(context.curRound, 5);
    assert.equal(context.roundPhase, 'report');
    assert.equal(ledger.length, 1);
});

test('Kết thúc giữa tháng giữ số dư và không cộng lãi', () => {
    const logs = [];
    const context = vm.createContext({
        teams: [{ money: 1200 }], curRound: 5, lastSettledRound: 4, roundPhase: 'playing',
        turnStepTimer: null, gachaTimer: null, curTargetCorp: {}, activeDiscountPrice: 50,
        confirm: () => true, $: () => ({ style: {} }), logTrade: msg => logs.push(msg),
        saveState: () => {}, clearTimeout: () => {}, clearInterval: () => {}
    });
    vm.runInContext(extract('        function endMarket()', '        function go(idx)'), context);
    assert.equal(vm.runInContext('endMarket()', context), true);
    assert.equal(context.teams[0].money, 1200);
    assert.equal(context.lastSettledRound, 4);
    assert.equal(context.roundPhase, 'ended');
    assert.match(logs[0], /không tính lãi tháng dở dang/);
});

test('Dữ liệu phiên sai cấu trúc được báo lỗi, không coi là lớp mới', () => {
    const errors = [];
    const warnings = [];
    const context = vm.createContext({
        localStorage: { getItem: () => '{}' },
        getStorageKey: () => 'test',
        console: { error: (...args) => errors.push(args) },
        window: { toast: message => warnings.push(message) }
    });
    vm.runInContext(extract('        function loadState()', '        /* NÚT DUY NHẤT LÀM MỚI PHIÊN HỌC'), context);
    assert.equal(vm.runInContext('loadState()', context), null);
    assert.equal(errors.length, 1);
    assert.match(warnings[0], /Dữ liệu cũ chưa bị xóa/);
});
