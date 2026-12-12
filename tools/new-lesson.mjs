#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_ROOT = path.resolve(SCRIPT_DIR, '..');

export const SUBJECTS = Object.freeze({
    cn: Object.freeze({ id: 'cong-nghe', name: 'Công nghệ', folder: 'cn', keyPrefix: 'CN', csvPrefix: 'CongNghe', lab: false }),
    'cong-nghe': Object.freeze({ id: 'cong-nghe', name: 'Công nghệ', folder: 'cn', keyPrefix: 'CN', csvPrefix: 'CongNghe', lab: false }),
    th: Object.freeze({ id: 'tin-hoc', name: 'Tin học', folder: '', keyPrefix: '', csvPrefix: 'TinHoc', lab: true }),
    'tin-hoc': Object.freeze({ id: 'tin-hoc', name: 'Tin học', folder: '', keyPrefix: '', csvPrefix: 'TinHoc', lab: true })
});

export const GRADE_CSS = Object.freeze({
    1: 'khoi-1/shared/style.css',
    2: 'khoi-2/theme/style.css',
    3: 'khoi-3/shared/style.css',
    4: 'khoi-4/theme/style.css',
    5: 'khoi-5/shared/style.css'
});

export function parseArgs(argv) {
    const args = { _: [] };
    for (let i = 0; i < argv.length; i++) {
        const part = argv[i];
        if (part === '--dry-run' || part === '--force') {
            args[part.slice(2)] = true;
        } else if (part === '--help' || part === '-h') {
            args.help = true;
        } else if (part.startsWith('--')) {
            const name = part.slice(2);
            args[name] = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : true;
        } else {
            args._.push(part);
        }
    }
    return args;
}

function normalizeSubject(raw) {
    const key = String(raw || 'cn').trim().toLowerCase();
    return SUBJECTS[key] || null;
}

function pad2(value) {
    return String(value).replace(/\D/g, '').padStart(2, '0');
}

function normalizeClassDefault(grade) {
    return ({ 1: '1_6', 2: '2_2', 3: '3_2', 4: '4_1', 5: '5_1' })[grade] || `${grade}_1`;
}

function escCatalogValue(value) {
    return JSON.stringify(String(value));
}

function transformTemplate(template, config) {
    let html = template;

    html = html.replace(/href="\.\.\/shared\//g, 'href="../../../shared/');
    html = html.replace(/src="\.\.\/shared\//g, 'src="../../../shared/');
    html = html.replace(/src="\.\.\/assets\//g, 'src="../../../assets/');
    html = html.replace(/href="\.\.\/assets\//g, 'href="../../../assets/');

    const gradeCss = GRADE_CSS[config.grade];
    const coreCssLine = '  <link rel="stylesheet" href="../../../shared/css/core.css">';
    if (html.includes(coreCssLine)) {
        html = html.replace(coreCssLine, `${coreCssLine}\n  <link rel=\"stylesheet\" href=\"../../../${gradeCss}\">`);
    } else if (!html.includes('../../../khoi-')) {
        html = html.replace(
            '</head>',
            `  <link rel=\"stylesheet\" href=\"../../../${gradeCss}\">\n</head>`
        );
    }

    html = html.replace(
        /<title[^>]*>[\s\S]*?<\/title>/i,
        `<title>${config.subject.name} - Tiết ${config.lesson}: ${config.title}</title>`
    );

    html = html.replace(
        /<lesson-setup\s*\n?\s*heading="[^"]*"[^]*?>/i,
        match => {
            const attrs = [
                '  <lesson-setup',
                `    heading="${config.subject.name.toUpperCase()} · BÀI ..."`,
                '    description="TÊN BÀI HỌC (TIẾT ...)"',
                `    default-class="${config.defaultClass}"`,
                '    default-teams="4">'
            ].join('\n');
            return attrs;
        }
    );

    html = html.replace(
        /<div class="nb-subject"[^>]*>[\s\S]*?<\/div>/i,
        `<div class="nb-subject" data-subject-name>${config.subject.name}</div>`
    );
    html = html.replace(
        /<h1 class="nb-title">[\s\S]*?<\/h1>/i,
        `<h1 class="nb-title">BÀI ${config.lesson}: ${config.title.toUpperCase()} (TIẾT 1)</h1>`
    );

    const lessonMetaBlock = `    const LESSON_META = {
      subjectId: ${JSON.stringify(config.subject.id)},
      subjectName: ${JSON.stringify(config.subject.name)},
      grade: ${config.grade},
      lesson: ${JSON.stringify(config.lesson)},
      key: ${JSON.stringify(config.key)}
    };
`;
    html = html.replace(
        /    const LESSON_META = \{[\s\S]*?\n    \};/,
        lessonMetaBlock.trimEnd()
    );

    html = html.replace(
        /const state = \{\r?\n\s*classId:\s*'[^']+'/,
        `const state = {\n      classId: '${config.defaultClass}'`
    );
    html = html.replace(
        /state\.classId = classEl \? classEl\.value : '[^']+';/,
        `state.classId = classEl ? classEl.value : '${config.defaultClass}';`
    );
    html = html.replace(
        /window\.getClassStudents\(state\.classId,\s*'[^']+'\)/,
        `window.getClassStudents(state.classId, '${config.defaultClass}')`
    );

    html = html.replace(
        /const LESSON_STORAGE_PREFIX = LESSON_META\.subjectId === 'tin-hoc'\r?\n\s*\? `[^`]*`\r?\n\s*: `[^`]*`;/,
        `const LESSON_STORAGE_PREFIX = ${JSON.stringify(config.storagePrefix)};`
    );

    html = html.replace(
        /storagePrefix: LESSON_META\.subjectId === 'tin-hoc'[\s\S]*?\n\s*\}\);/,
        `storagePrefix: LESSON_STORAGE_PREFIX\n        });`
    );

    html = html.replace(
        /storagePrefix: `bgtieu_hoc_k\$\{LESSON_META\.grade\}_tiet_\$\{LESSON_META\.lesson\}_`,/,
        'storagePrefix: LESSON_STORAGE_PREFIX,'
    );
    html = html.replace(
        /const storagePrefix = `bgtieu_hoc_k\$\{LESSON_META\.grade\}_tiet_\$\{LESSON_META\.lesson\}_`;/,
        'const storagePrefix = LESSON_STORAGE_PREFIX;'
    );

    html = html.replace(
        /<script src="\.\.\/\.\.\/\.\.\/shared\/js\/ui-components\.js"><\/script>/,
        '<script src="../../../shared/js/ui-components.js"></script>\n  <script src="quests.js"></script>'
    );
    if (!html.includes('<script src="quests.js"></script>')) {
        html = html.replace(
            /<\/head>/i,
            '  <script src="quests.js"></script>\n</head>'
        );
    }

    return html;
}

function catalogEntryLine(config) {
    return `        { key: ${escCatalogValue(config.key)}, code: ${escCatalogValue(config.code)}, subjectId: ${escCatalogValue(config.subject.id)}, subjectName: ${escCatalogValue(config.subject.name)}, grade: ${config.grade}, tiet: ${escCatalogValue(config.lesson)}, path: ${escCatalogValue(config.path)}, title: ${escCatalogValue(config.title)}, type: ${escCatalogValue(config.type)}, hasStudentPage: false, tvOnly: ${!config.subject.lab} },`;
}

function updateCatalog(catalogSource, config, force) {
    const marker = '].map(normalizedLesson);';
    const markerIndex = catalogSource.indexOf(marker);
    if (markerIndex < 0) {
        throw new Error('Không tìm thấy marker `].map(normalizedLesson);` trong lesson-catalog.js');
    }

    const keyPattern = new RegExp(`key:\\s*["']${escapeRegex(config.key)}["']`);
    const pathPattern = new RegExp(`path:\\s*["']${escapeRegex(config.path)}["']`);
    const existingKey = keyPattern.test(catalogSource);
    const existingPath = pathPattern.test(catalogSource);

    if (existingKey || existingPath) {
        if (!force) {
            throw new Error(`Catalog đã có tiết ${config.key} hoặc đường dẫn ${config.path}. Dùng --force để cập nhật.`);
        }
        const lines = catalogSource.split(/\r?\n/);
        const entry = catalogEntryLine(config).trim();
        let replaced = false;
        const nextLines = lines.map(line => {
            if (!replaced && (keyPattern.test(line) || pathPattern.test(line))) {
                replaced = true;
                return '        ' + entry.replace(/^\s*/, '').replace(/,$/, '');
            }
            return line;
        });
        if (!replaced) throw new Error('Không thay được dòng catalog đã tồn tại.');
        return nextLines.join('\n');
    }

    const prefix = catalogSource.slice(0, markerIndex);
    const suffix = catalogSource.slice(markerIndex);
    const needsComma = prefix.trimEnd().length > 0 && !prefix.trimEnd().endsWith(',');
    const separator = needsComma ? ',\n' : '\n';
    return `${prefix.trimEnd()}${separator}${catalogEntryLine(config)}\n    ${suffix}`;
}

function escapeRegex(value) {
    return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function createLesson(options = {}) {
    const root = path.resolve(options.root || DEFAULT_ROOT);
    const subject = normalizeSubject(options.subject);
    if (!subject) throw new Error('Subject không hợp lệ. Dùng cn (Công nghệ) hoặc th (Tin học).');

    const grade = Number(options.grade);
    if (!Number.isInteger(grade) || grade < 1 || grade > 5) {
        throw new Error('Khối phải là số nguyên từ 1 đến 5.');
    }
    const lesson = pad2(options.lesson || '01');
    const lessonNo = Number(lesson);
    if (!Number.isInteger(lessonNo) || lessonNo < 1 || lessonNo > 35) {
        throw new Error('Tiết phải là số từ 1 đến 35.');
    }

    const title = String(options.title || (subject.id === 'cong-nghe'
        ? `Tiết ${lesson}: Công nghệ`
        : `Tiết ${lesson}: Tin học`)).trim();
    const key = subject.id === 'tin-hoc'
        ? `K${grade}_T${lesson}`
        : `${subject.keyPrefix}_K${grade}_T${lesson}`;
    const code = subject.id === 'tin-hoc'
        ? `${grade}${lesson}`
        : `${subject.keyPrefix}${grade}${lesson}`;
    const pathInRepo = subject.folder
        ? `${subject.folder}/khoi-${grade}/tiet-${lesson}`
        : `khoi-${grade}/tiet-${lesson}`;
    const dir = path.join(root, ...pathInRepo.split('/'));
    const catalogPath = path.join(root, 'shared', 'js', 'lesson-catalog.js');
    const templatePath = path.join(root, 'shared', 'template.html');

    const config = {
        subject,
        grade,
        lesson,
        title,
        key,
        code,
        path: pathInRepo,
        type: String(options.type || 'quiz'),
        defaultClass: normalizeClassDefault(grade),
        storagePrefix: subject.id === 'tin-hoc'
            ? `bgtieu_hoc_k${grade}_tiet_${lesson}_`
            : `bgtieu_hoc_${subject.id}_k${grade}_tiet_${lesson}_`
    };

    if (!fs.existsSync(templatePath)) throw new Error(`Không thấy template: ${templatePath}`);
    if (!fs.existsSync(catalogPath)) throw new Error(`Không thấy catalog: ${catalogPath}`);

    if (fs.existsSync(dir) && !options.force) {
        throw new Error(`Thư mục đã tồn tại: ${pathInRepo}. Dùng force=true hoặc --force để ghi đè.`);
    }

    const templateSource = fs.readFileSync(templatePath, 'utf8');
    const indexHtml = transformTemplate(templateSource, config);
    const questsJs = [
        '// Ngân hàng câu hỏi/đề bài duy nhất của tiết.',
        '// Thêm object vào window.QUESTS_DATA hoặc dùng cho mốc quiz/trắc nghiệm.',
        'window.QUESTS_DATA = [];',
        '',
        `window.LESSON_QUESTS_META = ${JSON.stringify({
            subjectId: config.subject.id,
            key: config.key,
            grade: config.grade,
            lesson: config.lesson,
            title: config.title
        }, null, 2)};`,
        ''
    ].join('\n');

    const catalogSource = fs.readFileSync(catalogPath, 'utf8');
    const nextCatalog = updateCatalog(catalogSource, config, !!options.force);

    const plan = {
        created: !fs.existsSync(dir),
        overwritten: fs.existsSync(dir) && !!options.force,
        lessonDir: dir,
        path: pathInRepo,
        indexHtml,
        questsJs,
        catalogPath,
        catalogSource: nextCatalog,
        config
    };

    if (options.dryRun) return plan;

    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), indexHtml, 'utf8');
    fs.writeFileSync(path.join(dir, 'quests.js'), questsJs, 'utf8');
    fs.writeFileSync(catalogPath, nextCatalog, 'utf8');
    return plan;
}

function printHelp() {
    console.log(`Tạo tiết học mới\n
Cú pháp:
  node tools/new-lesson.mjs --subject cn --grade 4 --lesson 01 --title "Tên bài"
  node tools/new-lesson.mjs --subject th --grade 4 --lesson 01 --title "Tên bài" --force

Tuỳ chọn:
  --subject   cn/cong-nghe hoặc th/tin-hoc (mặc định cn)
  --grade     1-5
  --lesson    01-35
  --title     Tiêu đề bài học
  --type      mouse|typing|quiz|story|pptx|docx|paint (mặc định quiz)
  --root      thư mục gốc repo (mặc định thư mục hiện tại)
  --force     ghi đè thư mục và mục catalog đã có
  --dry-run   chỉ xem kế hoạch, không ghi file
  -h, --help  hiện hướng dẫn`);
}

async function main() {
    const args = parseArgs(process.argv.slice(2));
    if (args.help) {
        printHelp();
        return;
    }
    const subject = args.subject || args._[0] || 'cn';
    const grade = args.grade || args._[1];
    const lesson = args.lesson || args._[2];
    if (!grade || !lesson) {
        printHelp();
        process.exitCode = 2;
        return;
    }

    try {
        const plan = createLesson({
            root: args.root,
            subject,
            grade,
            lesson,
            title: args.title,
            type: args.type,
            force: !!args.force,
            dryRun: !!args['dry-run']
        });
        console.log(args['dry-run'] ? 'DRY-RUN — chưa ghi file.' : 'Đã tạo tiết học.');
        console.log(`- Thư mục: ${plan.path}`);
        console.log(`- Khóa: ${plan.config.key}`);
        console.log(`- Mã: ${plan.config.code}`);
        console.log(`- Storage: ${plan.config.storagePrefix}`);
        console.log(`- index.html: ${plan.created ? 'tạo mới' : 'ghi đè'}`);
        console.log(`- quests.js: ${plan.created ? 'tạo mới' : 'ghi đè'}`);
        console.log(`- lesson-catalog.js: cập nhật`);
    } catch (error) {
        console.error(`Lỗi: ${error.message}`);
        process.exitCode = 1;
    }
}

const invokedPath = process.argv[1] ? path.resolve(process.argv[1]) : '';
if (invokedPath === fileURLToPath(import.meta.url)) {
    main();
}
