#!/usr/bin/env node
/**
 * Máy chủ tĩnh mô phỏng GitHub Pages: phục vụ thư mục dưới tiền tố /th/ (tên repo trên Pages) nên đường dẫn
 * tuyệt đối dạng "/assets/..." bị 404 ngay khi thử cục bộ, giống khi chạy trên Pages.
 *
 *   node tools/serve.mjs [thư mục] [cổng] [tiền tố]
 *   node tools/serve.mjs            thư mục gốc repo, cổng 8080, tiền tố th
 *
 * Mở: http://127.0.0.1:8080/th/gv/
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const [dirArg, portArg, prefixArg] = process.argv.slice(2);
const root = path.resolve(dirArg || path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
const port = Number(portArg) || 8080;
const PREFIX = '/' + String(prefixArg || 'th').replace(/^\/+|\/+$/g, '');
const TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.mjs': 'text/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.csv': 'text/csv; charset=utf-8',
    '.md': 'text/markdown; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.woff2': 'font/woff2'
};

http.createServer((req, res) => {
    const notFound = () => { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); res.end('404 Not Found'); };
    const url = new URL(req.url, 'http://localhost');
    let pathname;
    try { pathname = decodeURIComponent(url.pathname); } catch { return notFound(); }
    if (pathname !== PREFIX && !pathname.startsWith(PREFIX + '/')) return notFound();

    let file = path.join(root, pathname.slice(PREFIX.length));
    if (file !== root && !file.startsWith(root + path.sep)) return notFound();
    try {
        if (fs.statSync(file).isDirectory()) {
            if (!pathname.endsWith('/')) {
                res.writeHead(301, { Location: url.pathname + '/' + url.search });
                return res.end();
            }
            file = path.join(file, 'index.html');
        }
        const body = fs.readFileSync(file);
        res.writeHead(200, {
            'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream',
            'Cache-Control': 'no-store'
        });
        res.end(body);
    } catch {
        notFound();
    }
}).listen(port, '127.0.0.1', () => {
    console.log(`Đang phục vụ ${root} tại http://127.0.0.1:${port}${PREFIX}/`);
});
