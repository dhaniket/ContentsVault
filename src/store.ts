import fs from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { createRequire } from "node:module";
import { chunks } from "./domain.ts";
import type { Receipt } from "./domain.ts";
import type { Filters } from "./api/http.ts";
const requireCloud = createRequire(
  new URL("../cloud/package.json", import.meta.url),
);
export function required(name: string) {
  const v = process.env[name];
  if (!v) throw Error("Missing setting: " + name);
  return v;
}
export type Session = { id: string; owner: string; expires: number };
const escaped = (q: string) => q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function localFilter(rows: Receipt[], f: Filters) {
  const q = f.q.toLowerCase();
  return rows
    .filter(
      (r) =>
        (f.status === "all" || r.status === f.status) &&
        (!f.from || r.date >= f.from) &&
        (!f.to || (!!r.date && r.date <= f.to)) &&
        (!q ||
          [
            r.merchant,
            r.number,
            r.filename,
            ...r.items.flatMap((i) => [i.name, i.serial]),
          ].some((s) => s.toLowerCase().includes(q))),
    )
    .sort((a, b) =>
      f.sort === "merchant"
        ? a.merchant.localeCompare(b.merchant)
        : f.sort === "oldest"
          ? a.created.localeCompare(b.created)
          : b.created.localeCompare(a.created),
    );
}
const window = <T>(rows: T[], f: Filters) => ({
  items: rows.slice((f.page - 1) * f.size, f.page * f.size),
  total: rows.length,
  page: f.page,
  size: f.size,
});
const safeProjection = { vector: 0, sha256: 0, history: 0, source: 0 };
export async function storage() {
  if (process.env.VAULT_MODE === "cloud") {
    const { MongoClient } = requireCloud("mongodb"),
      { BlobServiceClient } = requireCloud("@azure/storage-blob");
    const client = new MongoClient(required("MONGODB_URI"), {
      serverSelectionTimeoutMS: 12000,
    });
    const db = client.db(process.env.MONGODB_DATABASE || "contentsvault"),
      receipts = db.collection("receipts"),
      users = db.collection("users"),
      sessions = db.collection("sessions");
    const container = BlobServiceClient.fromConnectionString(
      required("AZURE_STORAGE_CONNECTION_STRING"),
    ).getContainerClient(process.env.BLOB_CONTAINER || "originals");
    await container.createIfNotExists();
    if ((await container.getProperties()).blobPublicAccess)
      throw Error("Configure a private blob container.");
    await users.createIndex({ email: 1 }, { unique: true });
    await users.createIndex({ id: 1 }, { unique: true });
    await receipts.createIndex({ owner: 1, status: 1, number: 1 });
    await receipts.createIndex({
      owner: 1,
      status: 1,
      merchant: "text",
      "items.name": "text",
      "items.serial": "text",
    });
    await receipts.createIndex({ owner: 1, created: -1 });
    await receipts.createIndex(
      { owner: 1, sha256: 1 },
      {
        unique: true,
        partialFilterExpression: { sha256: { $type: "string" } },
      },
    );
    await sessions.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
    await sessions.createIndex({ owner: 1 });
    const scope = (owner: string) => ({ owner, deletedAt: { $exists: false } });
    const filters = (owner: string, f: Filters) => {
      const where: any = scope(owner);
      if (f.status !== "all") where.status = f.status;
      if (f.from || f.to)
        where.date = {
          ...(f.from ? { $gte: f.from } : {}),
          ...(f.to ? { $lte: f.to, $gt: "" } : {}),
        };
      if (f.q) {
        const re = { $regex: escaped(f.q), $options: "i" };
        where.$or = [
          "merchant",
          "number",
          "filename",
          "items.name",
          "items.serial",
        ].map((k) => ({ [k]: re }));
      }
      return where;
    };
    const order = (f: Filters) =>
      f.sort === "merchant"
        ? { merchant: 1, created: -1, _id: 1 }
        : f.sort === "oldest"
          ? { created: 1, _id: 1 }
          : { created: -1, _id: 1 };
    return {
      ready: async () => {
        await db.command({ ping: 1 });
        await container.getProperties();
      },
      keyword: async (owner: string, q: string) => {
        const terms = q
          .split(/\s+/)
          .map((w) => w.replace(/^[^a-z0-9]+|[^a-z0-9]+$/gi, ""))
          .filter(Boolean);
        const exact = await receipts
          .find(
            {
              ...scope(owner),
              status: "confirmed",
              number: { $in: [q, ...terms] },
            },
            { projection: { vector: 0 } },
          )
          .collation({ locale: "en", strength: 2 })
          .limit(12)
          .toArray();
        const lexical = await receipts
          .find(
            { ...scope(owner), status: "confirmed", $text: { $search: q } },
            { projection: { vector: 0 } },
          )
          .sort({ rank: { $meta: "textScore" } })
          .limit(12)
          .toArray();
        return [...exact, ...lexical];
      },
      addUser: async (u: any) => {
        try {
          await users.insertOne(u);
          return true;
        } catch (e: any) {
          if (e.code === 11000) return false;
          throw e;
        }
      },
      user: (email: string) => users.findOne({ email }),
      addSession: async (s: Session) => {
        await sessions.insertOne({
          ...s,
          _id: s.id,
          expiresAt: new Date(s.expires),
        });
      },
      session: (id: string) =>
        sessions.findOne({ _id: id, expires: { $gt: Date.now() } }),
      dropSession: async (id: string) => {
        await sessions.deleteOne({ _id: id });
      },
      setRecovery: async (owner: string, code: string) =>
        (await users.updateOne({ id: owner }, { $set: { recovery: code } }))
          .matchedCount === 1,
      recover: async (
        email: string,
        code: string,
        salt: string,
        digest: string,
      ) => {
        const u = await users.findOne({ email, recovery: code });
        if (!u) return false;
        const result = await users.updateOne(
          { email, recovery: code },
          { $set: { salt, digest }, $unset: { recovery: "" } },
        );
        if (!result.modifiedCount) return false;
        await sessions.deleteMany({ owner: u.id });
        return true;
      },
      insert: (r: Receipt) => receipts.insertOne({ ...r, _id: r.id }),
      duplicate: (owner: string, sha256: string) =>
        receipts.findOne({ owner, sha256 }),
      get: (owner: string, id: string) =>
        receipts.findOne({ ...scope(owner), _id: id }),
      getAny: (owner: string, id: string) =>
        receipts.findOne({ owner, _id: id }),
      list: (owner: string) =>
        receipts
          .find(scope(owner), { projection: { vector: 0 } })
          .sort({ created: -1 })
          .toArray(),
      page: async (owner: string, f: Filters) => {
        const where = filters(owner, f);
        const [items, total] = await Promise.all([
          receipts
            .find(where, { projection: safeProjection })
            .sort(order(f))
            .skip((f.page - 1) * f.size)
            .limit(f.size)
            .toArray(),
          receipts.countDocuments(where),
        ]);
        return { items, total, page: f.page, size: f.size };
      },
      purchases: async (owner: string, f: Filters) => {
        const where = filters(owner, { ...f, q: "", status: "confirmed" });
        const stages: any[] = [
          { $match: where },
          { $unwind: { path: "$items", includeArrayIndex: "itemIndex" } },
        ];
        if (f.q) {
          const re = { $regex: escaped(f.q), $options: "i" };
          stages.push({
            $match: {
              $or: [
                "items.name",
                "items.serial",
                "merchant",
                "number",
                "filename",
              ].map((k) => ({ [k]: re })),
            },
          });
        }
        const [result] = await receipts
          .aggregate([
            ...stages,
            { $sort: { ...order(f), itemIndex: 1 } },
            {
              $facet: {
                items: [
                  { $skip: (f.page - 1) * f.size },
                  { $limit: f.size },
                  {
                    $project: {
                      _id: 0,
                      key: {
                        $concat: ["$id", "#", { $toString: "$itemIndex" }],
                      },
                      receipt: "$id",
                      name: "$items.name",
                      merchant: 1,
                      number: 1,
                      date: 1,
                      amount: "$items.amount",
                      currency: 1,
                      serial: "$items.serial",
                      quantity: "$items.quantity",
                      page: "$items.page",
                      source: "$items.evidence",
                      item: "$itemIndex",
                    },
                  },
                ],
                count: [{ $count: "n" }],
              },
            },
          ])
          .toArray();
        return {
          items: result?.items || [],
          total: result?.count[0]?.n || 0,
          page: f.page,
          size: f.size,
        };
      },
      overview: async (owner: string) => {
        const where = scope(owner);
        const [result] = await receipts
          .aggregate([
            { $match: where },
            {
              $facet: {
                stats: [
                  {
                    $group: {
                      _id: null,
                      documents: { $sum: 1 },
                      drafts: {
                        $sum: { $cond: [{ $eq: ["$status", "draft"] }, 1, 0] },
                      },
                      purchases: {
                        $sum: {
                          $cond: [
                            { $eq: ["$status", "confirmed"] },
                            { $size: "$items" },
                            0,
                          ],
                        },
                      },
                    },
                  },
                ],
                recent: [
                  { $sort: { created: -1 } },
                  { $limit: 5 },
                  { $project: safeProjection },
                ],
                pending: [
                  { $match: { status: "draft" } },
                  { $sort: { created: -1 } },
                  { $limit: 1 },
                  { $project: safeProjection },
                ],
              },
            },
          ])
          .toArray();
        const cleanup = await receipts
          .find(
            { owner, deletedAt: { $exists: true } },
            { projection: { id: 1, filename: 1, version: 1, _id: 0 } },
          )
          .limit(20)
          .toArray();
        return {
          ...(result?.stats[0] || { documents: 0, drafts: 0, purchases: 0 }),
          recent: result?.recent || [],
          pending: result?.pending[0] || null,
          cleanup,
        };
      },
      replace: async (r: Receipt, v: number) =>
        (
          await receipts.replaceOne(
            { _id: r.id, owner: r.owner, version: v },
            { ...r, _id: r.id },
          )
        ).modifiedCount === 1,
      erase: async (owner: string, id: string) => {
        await receipts.deleteOne({
          owner,
          _id: id,
          deletedAt: { $exists: true },
        });
      },
      vector: async (owner: string, queryVector: number[]) =>
        receipts
          .aggregate([
            {
              $vectorSearch: {
                index: "receipt_vector",
                path: "vector",
                queryVector,
                numCandidates: 120,
                limit: 6,
                filter: { owner, status: "confirmed" },
              },
            },
            { $match: scope(owner) },
            { $project: { vector: 0 } },
          ])
          .toArray(),
      put: (key: string, data: Buffer) =>
        container
          .getBlockBlobClient(key)
          .uploadData(data, { conditions: { ifNoneMatch: "*" } }),
      read: (key: string) =>
        container.getBlockBlobClient(key).downloadToBuffer(),
      remove: (key: string) =>
        container
          .getBlockBlobClient(key)
          .deleteIfExists({ deleteSnapshots: "include" }),
    };
  }
  const dir = path.resolve(process.env.VAULT_DATA || ".vault");
  fs.mkdirSync(path.join(dir, "originals"), { recursive: true, mode: 0o700 });
  const file = path.join(dir, "records.json");
  const state = fs.existsSync(file)
    ? JSON.parse(fs.readFileSync(file, "utf8"))
    : { users: [], receipts: [], sessions: [] };
  state.sessions ??= [];
  function commit(next: any) {
    const temp = file + "." + randomUUID();
    fs.writeFileSync(temp, JSON.stringify(next), { mode: 0o600 });
    fs.renameSync(temp, file);
    Object.assign(state, next);
  }
  const live = (owner: string): Receipt[] =>
    state.receipts
      .filter((r: Receipt) => r.owner === owner && !r.deletedAt)
      .toReversed();
  return {
    ready: async () => {
      fs.accessSync(dir, fs.constants.R_OK | fs.constants.W_OK);
    },
    addUser: async (u: any) => {
      if (state.users.some((x: any) => x.email === u.email)) return false;
      commit({ ...state, users: [...state.users, u] });
      return true;
    },
    user: async (email: string) =>
      state.users.find((x: any) => x.email === email),
    addSession: async (s: Session) =>
      commit({
        ...state,
        sessions: [
          ...state.sessions.filter((x: Session) => x.expires > Date.now()),
          s,
        ],
      }),
    session: async (id: string) =>
      state.sessions.find(
        (s: Session) => s.id === id && s.expires > Date.now(),
      ),
    dropSession: async (id: string) =>
      commit({
        ...state,
        sessions: state.sessions.filter((s: Session) => s.id !== id),
      }),
    setRecovery: async (owner: string, code: string) => {
      if (!state.users.some((u: any) => u.id === owner)) return false;
      commit({
        ...state,
        users: state.users.map((u: any) =>
          u.id === owner ? { ...u, recovery: code } : u,
        ),
      });
      return true;
    },
    recover: async (
      email: string,
      code: string,
      salt: string,
      digest: string,
    ) => {
      const u = state.users.find(
        (x: any) => x.email === email && x.recovery === code,
      );
      if (!u) return false;
      commit({
        ...state,
        users: state.users.map((x: any) =>
          x.id === u.id ? { ...x, salt, digest, recovery: undefined } : x,
        ),
        sessions: state.sessions.filter((s: Session) => s.owner !== u.id),
      });
      return true;
    },
    insert: async (r: Receipt) => {
      if (
        r.sha256 &&
        state.receipts.some(
          (x: Receipt) => x.owner === r.owner && x.sha256 === r.sha256,
        )
      )
        throw Object.assign(Error("Duplicate document"), { code: 11000 });
      commit({ ...state, receipts: [...state.receipts, r] });
    },
    duplicate: async (owner: string, sha256: string) =>
      state.receipts.find(
        (r: Receipt) => r.owner === owner && r.sha256 === sha256,
      ),
    get: async (owner: string, id: string) =>
      live(owner).find((r) => r.id === id),
    getAny: async (owner: string, id: string) =>
      state.receipts.find((r: Receipt) => r.owner === owner && r.id === id),
    list: async (owner: string) => live(owner),
    page: async (owner: string, f: Filters) =>
      window(localFilter(live(owner), f), f),
    purchases: async (owner: string, f: Filters) => {
      const q = f.q.toLowerCase();
      return window(
        localFilter(live(owner), { ...f, status: "confirmed", q: "" }).flatMap(
          (r) =>
            chunks(r).filter(
              (i) =>
                !q ||
                [i.name, i.serial, i.merchant, i.number, r.filename].some((s) =>
                  s.toLowerCase().includes(q),
                ),
            ),
        ),
        f,
      );
    },
    overview: async (owner: string) => {
      const rows = live(owner);
      return {
        documents: rows.length,
        drafts: rows.filter((r) => r.status === "draft").length,
        purchases: rows
          .filter((r) => r.status === "confirmed")
          .reduce((n, r) => n + r.items.length, 0),
        recent: rows.slice(0, 5),
        pending: rows.find((r) => r.status === "draft") || null,
        cleanup: state.receipts
          .filter((r: Receipt) => r.owner === owner && r.deletedAt)
          .map((r: Receipt) => ({
            id: r.id,
            filename: r.filename,
            version: r.version,
          }))
          .slice(0, 20),
      };
    },
    replace: async (r: Receipt, v: number) => {
      const index = state.receipts.findIndex(
        (s: Receipt) => s.owner === r.owner && s.id === r.id && s.version === v,
      );
      if (index < 0) return false;
      const rows = [...state.receipts];
      rows[index] = r;
      commit({ ...state, receipts: rows });
      return true;
    },
    erase: async (owner: string, id: string) =>
      commit({
        ...state,
        receipts: state.receipts.filter(
          (r: Receipt) => !(r.owner === owner && r.id === id && r.deletedAt),
        ),
      }),
    vector: async () => [],
    put: async (key: string, data: Buffer) =>
      fs.writeFileSync(path.join(dir, "originals", key), data, {
        flag: "wx",
        mode: 0o600,
      }),
    read: async (key: string) =>
      fs.readFileSync(path.join(dir, "originals", key)),
    remove: async (key: string) =>
      fs.rmSync(path.join(dir, "originals", key), { force: true }),
  };
}
