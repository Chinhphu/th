#!/usr/bin/env node
/**
 * Kiểm tra tham chiếu tương đối trong html/css/js (không cần cài thư viện).
 *
 *   node tools/check-links.mjs                        quét thư mục gốc repo
 *   node tools/check-links.mjs --root <thư mục>       quét thư mục khác (vd bản chuẩn lấy từ tag)
 *   node tools/check-links.mjs --baseline <thư mục>   chỉ tính các mục MỚI so với thư mục chuẩn
 *   node tools/check-links.mjs --json                 xuất JSON
 *
 * LỖI (thoát mã 1): src/href/poster/action/url()/@import trỏ tới tệp không có — kể cả sai hoa/thường
 *   (GitHub Pages phân biệt, Windows thì không), trỏ ra ngoài repo, hoặc bắt đầu bằng "/" (hỏng dưới subpath Pages).
 * CẢNH BÁO: chuỗi '../…' hoặc '/assets/…' trong <script> nội tuyến trỏ tới tệp không có.
 * THAM KHẢO: chuỗi như trên trong tệp .js. Chúng được hiểu theo TRANG đang mở nên không kiểm tra tĩnh được;
 *   dùng để tìm mã còn phụ thuộc độ sâu thư mục.
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const argv = process.argv.slice(2);
const opt = (name) => { const i = argv.indexOf(name); return i >= 0 ? argv[i + 1] : null; };
const repoRoot = path.resolve(opt('--root') || path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
const baselineRoot = opt('--baseline') ? path.resolve(opt('--baseline')) : null;
const asJson = argv.includes('--json');

function loadSubjectFolders(root) {
    const file = path.join(root, 'shared', 'js', 'subjects.js');
    if (!fs.existsSync(file)) return ['cn'];
    try {
        const window = { location: { pathname: '/' } };
        vm.runInNewContext(fs.readFileSync(file, 'utf8'), { window });
        return window.SubjectRegistry
            ? window.SubjectRegistry.all().map(s => s.folder).filter(Boolean)
            : ['cn'];
    } catch {
        return ['cn'];
    }
}

const SUBJECT_FOLDERS = loadSubjectFolders(repoRoot).map(f => f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
const TOP_DIRS = ['assets', 'shared', 'gv', 'vao', 'arena', 'games', 'backend-gas', ...SUBJECT_FOLDERS, 'khoi-\\d'].join('|');
const IGNORED = /^(?:[a-z][a-z0-9+.-]*:|\/\/|#|\?|$)/i;
const DYNAMIC = /\$\{|\{\{|<%/;
const ATTR_RE = /(?<![\w-])(?:src|href|poster|action)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi;
const CSS_URL_RE = /(?<![\w$.])url\(\s*(?:"([^"]*)"|'([^']*)'|([^)"'\s]+))\s*\)/g;
const CSS_IMPORT_RE = /@import\s+(?:"([^"]*)"|'([^']*)')/gi;
const SCRIPT_RE = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;
const JS_REL_RE = new RegExp('([\'"`])(\\.{1,2}/(?:\\.\\./)*(?:' + TOP_DIRS + ')/[^\'"`\\s]*)\\1', 'g');
const JS_ABS_RE = new RegExp('([\'"`])(/(?:' + TOP_DIRS + ')/[^\'"`\\s]*)\\1', 'g');
const NOTES = {
    missing: 'tệp không tồn tại',
    case: 'sai hoa/thường (Pages phân biệt, Windows thì không)',
    'dir-no-index': 'thư mục không có index.html',
    outside: 'trỏ ra ngoài thư mục gốc repo',
    'root-absolute': 'bắt đầu bằng "/" nên hỏng khi chạy dưới subpath GitHub Pages',
    'js-root-absolute': 'chuỗi bắt đầu bằng "/" nên hỏng khi chạy dưới subpath GitHub Pages',
    'js-relative': 'chuỗi tương đối, hiểu theo trang đang mở'
};
const blank = (s) => s.replace(/[^\n]/g, ' ');

function scan(root) {
    const dirCache = new Map();
    const listDir = (dir) => {
        if (!dirCache.has(dir)) {
            try { dirCache.set(dir, new Set(fs.readdirSync(dir))); } catch { dirCache.set(dir, null); }
        }
        return dirCache.get(dir);
    };

    // 'ok' | 'missing' | 'case' | 'dir-no-index' | 'outside'
    const resolveState = (target) => {
        const rel = path.relative(root, target);
        if (rel.startsWith('..') || path.isAbsolute(rel)) return 'outside';
        let cur = root;
        for (const seg of rel.split(path.sep).filter(Boolean)) {
            const names = listDir(cur);
            if (!names) return 'missing';
            if (!names.has(seg)) {
                const lower = seg.toLowerCase();
                for (const n of names) if (n.toLowerCase() === lower) return 'case';
                return 'missing';
            }
            cur = path.join(cur, seg);
        }
        if (fs.statSync(cur).isDirectory()) return listDir(cur)?.has('index.html') ? 'ok' : 'dir-no-index';
        return 'ok';
    };

    function* walk(dir) {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
            if (entry.name === '.git' || entry.name === 'node_modules') continue;
            const full = path.join(dir, entry.name);
            if (entry.isDirectory()) {
                if (!(dir === root && entry.name === 'tools')) yield* walk(full);
            } else if (/\.(?:html?|css|js)$/i.test(entry.name)) {
                yield full;
            }
        }
    }

    const issues = [];
    let fileCount = 0;
    for (const file of walk(root)) {
        fileCount++;
        const rel = path.relative(root, file).split(path.sep).join('/');
        const ext = path.extname(file).toLowerCase();
        const raw = fs.readFileSync(file, 'utf8');

        const lineStarts = [0];
        for (let i = raw.indexOf('\n'); i !== -1; i = raw.indexOf('\n', i + 1)) lineStarts.push(i + 1);
        const lineAt = (index) => {
            let lo = 0;
            let hi = lineStarts.length - 1;
            while (lo < hi) {
                const mid = (lo + hi + 1) >> 1;
                if (lineStarts[mid] <= index) lo = mid; else hi = mid - 1;
            }
            return lo + 1;
        };
        const add = (severity, kind, index, ref) => {
            issues.push({ severity, kind, file: rel, line: lineAt(index), ref, note: NOTES[kind] });
        };

        // null = bỏ qua (URL ngoài, chuỗi động, chỉ có query/hash)
        const stateOf = (ref) => {
            const v = String(ref || '').trim();
            if (!v || IGNORED.test(v) || DYNAMIC.test(v)) return null;
            if (v.startsWith('/')) return 'root-absolute';
            const clean = v.split('#')[0].split('?')[0];
            if (!clean) return null;
            let decoded = clean;
            try { decoded = decodeURIComponent(clean); } catch { /* giữ nguyên */ }
            return resolveState(path.resolve(path.dirname(file), decoded));
        };
        const checkRef = (index, value) => {
            const state = stateOf(value);
            if (state && state !== 'ok') add('error', state, index, String(value).trim());
        };

        if (ext === '.html' || ext === '.htm') {
            const text = raw.replace(/<!--[\s\S]*?-->/g, blank);
            for (const m of text.matchAll(ATTR_RE)) checkRef(m.index, m[1] ?? m[2]);
            for (const m of text.matchAll(CSS_URL_RE)) checkRef(m.index, m[1] ?? m[2] ?? m[3]);
            for (const s of text.matchAll(SCRIPT_RE)) {
                const bodyStart = s.index + s[0].indexOf('>') + 1;
                for (const m of s[1].matchAll(JS_REL_RE)) {
                    // Tiền tố thư mục (kết thúc bằng "/") chỉ cần thư mục tồn tại, không cần index.html
                    let state = stateOf(m[2]);
                    if (state === 'dir-no-index' && m[2].endsWith('/')) state = 'ok';
                    if (state && state !== 'ok') add('warn', state, bodyStart + m.index, m[2]);
                }
                for (const m of s[1].matchAll(JS_ABS_RE)) add('warn', 'js-root-absolute', bodyStart + m.index, m[2]);
            }
        } else if (ext === '.css') {
            const text = raw.replace(/\/\*[\s\S]*?\*\//g, blank);
            for (const m of text.matchAll(CSS_URL_RE)) checkRef(m.index, m[1] ?? m[2] ?? m[3]);
            for (const m of text.matchAll(CSS_IMPORT_RE)) checkRef(m.index, m[1] ?? m[2]);
        } else {
            for (const m of raw.matchAll(JS_REL_RE)) add('info', 'js-relative', m.index, m[2]);
            for (const m of raw.matchAll(JS_ABS_RE)) add('info', 'js-root-absolute', m.index, m[2]);
        }
    }

    const seen = new Set();
    const unique = issues.filter((i) => {
        const key = `${i.file}|${i.line}|${i.ref}`;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
    });
    return { fileCount, issues: unique };
}

const keyOf = (i) => [i.severity, i.kind, i.file, i.ref].join('|');

if (baselineRoot && !fs.existsSync(baselineRoot)) {
    console.error(`Không thấy thư mục chuẩn: ${baselineRoot}`);
    process.exit(2);
}

const current = scan(repoRoot);
let shown = current.issues;
let known = 0;
if (baselineRoot) {
    const counts = new Map();
    for (const i of scan(baselineRoot).issues) counts.set(keyOf(i), (counts.get(keyOf(i)) || 0) + 1);
    shown = current.issues.filter((i) => {
        const left = counts.get(keyOf(i)) || 0;
        if (left > 0) { counts.set(keyOf(i), left - 1); known++; return false; }
        return true;
    });
}

const pick = (severity) => shown.filter((i) => i.severity === severity);
const errors = pick('error');
const warnings = pick('warn');
const info = pick('info');

if (asJson) {
    console.log(JSON.stringify({ root: repoRoot, baseline: baselineRoot, files: current.fileCount, known, errors, warnings, info }, null, 2));
} else {
    const section = (title, list) => {
        if (!list.length) return;
        console.log(`\n${title} (${list.length})`);
        for (const i of list) console.log(`  ${i.file}:${i.line}  ${i.ref}  — ${i.note}`);
    };
    console.log(`Quét ${current.fileCount} tệp trong ${repoRoot}`);
    if (baselineRoot) console.log(`So với ${baselineRoot}: bỏ qua ${known} mục đã có sẵn, chỉ hiện mục MỚI.`);
    section('LỖI', errors);
    section('CẢNH BÁO (chuỗi trong <script> nội tuyến)', warnings);
    section('THAM KHẢO (chuỗi trong tệp .js, hiểu theo trang đang mở)', info);
    console.log(`\nTổng: ${errors.length} lỗi, ${warnings.length} cảnh báo, ${info.length} mục tham khảo`);
}
process.exitCode = errors.length ? 1 : 0;
