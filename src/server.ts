import http from 'node:http';
import { randomBytes, randomUUID, scrypt as derive, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { storage, required } from './store.ts';
import { blank, clean } from './domain.ts';
import type { Receipt } from './domain.ts';
import { catalog, extract, embed, embeddingText, search } from './ai.ts';
const cloud = process.env.VAULT_MODE === 'cloud';
if (process.env.VAULT_MODE && !['local', 'cloud'].includes(process.env.VAULT_MODE))
    throw Error('Unknown VAULT_MODE.');
if (cloud)
    for (const key of ['APP_ORIGIN', 'DOCUMENT_ENDPOINT', 'DOCUMENT_KEY', 'AI_ENDPOINT', 'AI_KEY', 'EMBED_DEPLOYMENT', 'CHAT_DEPLOYMENT'])
        required(key);
const origin = process.env.APP_ORIGIN;
if (cloud && new URL(origin!).protocol !== 'https:')
    throw Error('Cloud mode needs a public HTTPS origin.');
const db = await storage(), scrypt = promisify(derive);
const sessions = new Map<string, {
    owner: string;
    expires: number;
}>();
const attempts = new Map<string, {
    count: number;
    until: number;
}>();
const HOUR = 3600000;
setInterval(() => { for (const [k, s] of sessions)
    if (s.expires < Date.now())
        sessions.delete(k); for (const [k, s] of attempts)
    if (s.until < Date.now())
        attempts.delete(k); }, 60000).unref();
class Problem extends Error {
    status: number;
    constructor(status: number, message: string) { super(message); this.status = status; }
}
const fail = (code: number, msg: string): never => { throw new Problem(code, msg); };
async function body(req: any, limit: number) {
    const parts: Buffer[] = [];
    let n = 0;
    for await (const p of req) {
        n += p.length;
        if (n > limit)
            fail(413, 'File or request exceeds the size limit.');
        parts.push(p);
    }
    return Buffer.concat(parts);
}
async function json(req: any) { const b = await body(req, 200000); try {
    return JSON.parse(b.toString());
}
catch {
    fail(400, 'Invalid JSON.');
} }
function visible(r: Receipt) { const { owner, vector, ...safe } = r; return safe; }
function issue(res: any, owner: string) { const token = randomBytes(32).toString('hex'); sessions.set(token, { owner, expires: Date.now() + 12 * HOUR }); cookie(res, token, 43200); }
function cookie(res: any, value: string, age: number) { res.setHeader('Set-Cookie', 'cv_session=' + value + '; HttpOnly; SameSite=Strict; Path=/; Max-Age=' + age + (cloud ? '; Secure' : '')); }
function limit(key: string, max: number) { const prev = attempts.get(key); if (!prev || prev.until < Date.now()) {
    attempts.set(key, { count: 1, until: Date.now() + 600000 });
    return;
} if (++prev.count > max)
    fail(429, 'Too many requests. Try again later.'); }
async function ingest(owner: string, bytes: Buffer, filename: string, kind: string) {
    const mime = bytes.subarray(0, 5).toString() === '%PDF-' ? 'application/pdf' : bytes.subarray(0, 8).toString('hex') === '89504e470d0a1a0a' ? 'image/png' : bytes.subarray(0, 3).toString('hex') === 'ffd8ff' ? 'image/jpeg' : '';
    if (!mime)
        fail(415, 'Upload a PDF, PNG, or JPEG.');
    const id = randomUUID();
    let analysis;
    try {
        analysis = await extract(bytes, kind);
    }
    catch {
        analysis = { fields: blank(), pages: 1, method: 'Automatic reading unavailable · enter fields manually' };
    }
    const r: Receipt = { ...analysis.fields, source: structuredClone(analysis.fields), owner, id, filename, mime, created: new Date().toISOString(), status: 'draft', method: analysis.method, pages: analysis.pages, version: 1 };
    await db.put(id, bytes);
    // A database timeout can follow a successful commit. Keep its original available.
    await db.insert(r);
    return r;
}
const server = http.createServer(async (req, res) => {
    const url = new URL(req.url || '/', 'http://localhost'), p = url.pathname, m = req.method;
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'no-referrer');
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Content-Security-Policy', "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; frame-src 'self' blob:; object-src 'none'; base-uri 'none'; frame-ancestors 'self'");
    const send = (data: any, status = 200) => { res.writeHead(status, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(data)); };
    try {
        if (m === 'GET' && ['/', '/app.js', '/styles.css', '/third-party.txt'].includes(p)) {
            const name = p === '/' ? 'index.html' : p.slice(1);
            const data = await readFile(new URL('../public/' + name, import.meta.url));
            res.writeHead(200, { 'Content-Type': p === '/' ? 'text/html;charset=utf-8' : p.endsWith('.js') ? 'text/javascript' : p.endsWith('.css') ? 'text/css' : 'text/plain' });
            res.end(data);
            return;
        }
        if (m !== 'GET' && req.headers.origin !== (origin || 'http://' + req.headers.host))
            fail(403, 'Unrecognized request origin.');
        const token = (req.headers.cookie || '').match(/(?:^|;\s*)cv_session=([a-f0-9]{64})(?:;|$)/)?.[1] || '';
        const s = sessions.get(token), owner = s && s.expires > Date.now() ? s.owner : '';
        if (p === '/api/session' && m === 'GET')
            return send({ signedIn: !!owner, cloud });
        if (p === '/api/logout' && m === 'POST') {
            sessions.delete(token);
            cookie(res, '', 0);
            return send({ ok: true });
        }
        if (p === '/api/demo' && m === 'POST' && !cloud) {
            limit('demo:' + req.socket.remoteAddress, 20);
            const guest = randomUUID();
            for (const slug of ['camera', 'audio', 'desk']) {
                const r = await ingest(guest, await readFile(new URL('../examples/' + slug + '.pdf', import.meta.url)), slug + '.pdf', 'invoice');
                if (slug !== 'desk')
                    await db.replace({ ...r, status: 'confirmed', version: 2 }, 1);
            }
            issue(res, guest);
            return send({ ok: true });
        }
        if (['/api/register', '/api/login'].includes(p) && m === 'POST') {
            limit('auth:' + req.socket.remoteAddress, 40);
            const a = await json(req);
            const email = String(a?.email || '').trim().toLowerCase(), pass = a?.password;
            if (email.length > 254 || !/^\S+@\S+\.\S+$/.test(email) || typeof pass !== 'string' || pass.length < 10 || pass.length > 256)
                fail(400, 'Enter an email and a password of 10–256 characters.');
            const existing = await db.user(email), salt = existing?.salt ?? randomBytes(16).toString('hex');
            const key = await scrypt(pass, salt, 64) as Buffer;
            if (p.endsWith('/register')) {
                const id = randomUUID();
                if (existing || !await db.addUser({ id, email, salt, digest: key.toString('hex') }))
                    fail(409, 'Unable to create this account. Try signing in.');
                issue(res, id);
            }
            else {
                if (!existing || !timingSafeEqual(key, Buffer.from(existing.digest, 'hex')))
                    fail(401, 'Email or password did not match.');
                issue(res, existing.id);
            }
            return send({ ok: true });
        }
        if (!owner)
            fail(401, 'Sign in to your vault.');
        if (p === '/api/documents' && m === 'GET')
            return send((await db.list(owner)).map(visible));
        if (p === '/api/documents' && m === 'POST') {
            limit('upload:' + owner, 40);
            const kind = url.searchParams.get('kind') || 'invoice';
            if (!['receipt', 'invoice'].includes(kind))
                fail(400, 'Choose receipt or invoice.');
            const r = await ingest(owner, await body(req, 8 * 1024 * 1024), (url.searchParams.get('name') || 'document').slice(0, 180), kind);
            return send(visible(r), 201);
        }
        if (p === '/api/search' && m === 'POST') {
            const a = await json(req);
            if (typeof a?.q !== 'string' || !a.q.trim() || a.q.length > 500)
                fail(400, 'Ask a question under 500 characters.');
            limit('search:' + owner, 90);
            return send(await search(db, owner, a.q.trim()));
        }
        const match = p.match(/^\/api\/documents\/([a-f0-9-]{36})\/(original|confirm)$/);
        if (match) {
            const r = await db.get(owner, match[1]);
            if (!r)
                fail(404, 'Document unavailable.');
            if (m === 'GET' && match[2] === 'original') {
                const bytes = await db.read(r.id);
                res.setHeader('Content-Security-Policy', "sandbox; frame-ancestors 'self'");
                res.writeHead(200, { 'Content-Type': r.mime, 'Content-Disposition': 'inline; filename="original.' + (r.mime === 'application/pdf' ? 'pdf' : r.mime === 'image/png' ? 'png' : 'jpg') + '"' });
                res.end(bytes);
                return;
            }
            if (m === 'POST' && match[2] === 'confirm') {
                const raw = await json(req);
                if (!raw || raw.version !== r.version || r.status !== 'draft')
                    fail(409, 'This draft changed. Reopen it.');
                let fields;
                try {
                    fields = clean(raw, r);
                }
                catch (e) {
                    fail(400, (e as Error).message);
                }
                const next = { ...r, ...fields, status: 'confirmed', version: r.version + 1 };
                if (cloud)
                    next.vector = await embed(embeddingText(next));
                if (!await db.replace(next, r.version))
                    fail(409, 'Another session confirmed this document.');
                return send(visible(next));
            }
        }
        fail(404, 'Page unavailable.');
    }
    catch (e) {
        const status = e instanceof Problem ? e.status : 503;
        send({ error: e instanceof Problem ? e.message : 'Service unavailable. Check your connection or cloud configuration and retry.' }, status);
    }
});
const port = Number(process.env.PORT || 4173), host = process.env.HOST || '127.0.0.1';
server.listen(port, host, () => console.log('ContentsVault ready on http://' + host + ':' + (server.address() as any).port));
