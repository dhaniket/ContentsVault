import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { createRequire } from 'node:module';
import type { Receipt } from './domain.ts';
const requireCloud = createRequire(new URL('../cloud/package.json', import.meta.url));
export function required(name: string) { const v = process.env[name]; if (!v)
    throw Error('Missing setting: ' + name); return v; }
export async function storage() {
    if (process.env.VAULT_MODE === 'cloud') {
        const { MongoClient } = requireCloud('mongodb');
        const { BlobServiceClient } = requireCloud('@azure/storage-blob');
        const client = new MongoClient(required('MONGODB_URI'), { serverSelectionTimeoutMS: 12000 });
        const db = client.db(process.env.MONGODB_DATABASE || 'contentsvault');
        const receipts = db.collection('receipts'), users = db.collection('users');
        const container = BlobServiceClient.fromConnectionString(required('AZURE_STORAGE_CONNECTION_STRING')).getContainerClient(process.env.BLOB_CONTAINER || 'originals');
        await container.createIfNotExists();
        if ((await container.getProperties()).blobPublicAccess)
            throw Error('Configure a private blob container.');
        await users.createIndex({ email: 1 }, { unique: true });
        await receipts.createIndex({ owner: 1, status: 1, number: 1 });
        await receipts.createIndex({ owner: 1, status: 1, merchant: 'text', 'items.name': 'text', 'items.serial': 'text' });
        return {
            keyword: async (owner: string, q: string) => {
                const terms = q.split(/\s+/).map(w => w.replace(/^[^a-z0-9]+|[^a-z0-9]+$/gi, '')).filter(Boolean);
                const exact = await receipts.find({ owner, status: 'confirmed', number: { $in: [q, ...terms] } }, { projection: { vector: 0 } }).collation({ locale: 'en', strength: 2 }).limit(12).toArray();
                const lexical = await receipts.find({ owner, status: 'confirmed', $text: { $search: q } }, { projection: { vector: 0 } }).sort({ rank: { $meta: 'textScore' } }).limit(12).toArray();
                return [...exact, ...lexical];
            },
            addUser: async (u: any) => { try {
                await users.insertOne(u);
                return true;
            }
            catch (e: any) {
                if (e.code === 11000)
                    return false;
                throw e;
            } },
            user: (email: string) => users.findOne({ email }),
            insert: (r: Receipt) => receipts.insertOne({ ...r, _id: r.id }),
            get: (owner: string, id: string) => receipts.findOne({ owner, _id: id }),
            list: (owner: string) => receipts.find({ owner }, { projection: { vector: 0 } }).sort({ created: -1 }).toArray(),
            replace: async (r: Receipt, v: number) => (await receipts.replaceOne({ _id: r.id, owner: r.owner, version: v }, { ...r, _id: r.id })).modifiedCount === 1,
            vector: async (owner: string, queryVector: number[]) => receipts.aggregate([{ $vectorSearch: { index: 'receipt_vector', path: 'vector', queryVector, numCandidates: 120, limit: 6, filter: { owner, status: 'confirmed' } } }, { $project: { vector: 0 } }]).toArray(),
            put: (key: string, data: Buffer) => container.getBlockBlobClient(key).uploadData(data, { conditions: { ifNoneMatch: '*' } }),
            read: (key: string) => container.getBlockBlobClient(key).downloadToBuffer(),
            remove: (key: string) => container.getBlockBlobClient(key).deleteIfExists()
        };
    }
    const dir = path.resolve(process.env.VAULT_DATA || '.vault');
    fs.mkdirSync(path.join(dir, 'originals'), { recursive: true, mode: 0o700 });
    const file = path.join(dir, 'records.json');
    const state = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : { users: [], receipts: [] };
    function commit(next: any) { const temp = file + '.' + randomUUID(); fs.writeFileSync(temp, JSON.stringify(next), { mode: 0o600 }); fs.renameSync(temp, file); Object.assign(state, next); }
    return {
        addUser: async (u: any) => { if (state.users.some((x: any) => x.email === u.email))
            return false; commit({ ...state, users: [...state.users, u] }); return true; },
        user: async (email: string) => state.users.find((x: any) => x.email === email),
        insert: async (r: Receipt) => commit({ ...state, receipts: [...state.receipts, r] }),
        get: async (owner: string, id: string) => state.receipts.find((r: Receipt) => r.owner === owner && r.id === id),
        list: async (owner: string) => state.receipts.filter((r: Receipt) => r.owner === owner).toReversed(),
        replace: async (r: Receipt, v: number) => { const index = state.receipts.findIndex((s: Receipt) => s.owner === r.owner && s.id === r.id && s.version === v); if (index < 0)
            return false; const rows = [...state.receipts]; rows[index] = r; commit({ ...state, receipts: rows }); return true; },
        vector: async () => [],
        put: async (key: string, data: Buffer) => fs.writeFileSync(path.join(dir, 'originals', key), data, { flag: 'wx', mode: 0o600 }),
        read: async (key: string) => fs.readFileSync(path.join(dir, 'originals', key)),
        remove: async (key: string) => fs.rmSync(path.join(dir, 'originals', key), { force: true })
    };
}
