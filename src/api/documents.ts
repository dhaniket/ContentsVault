import { createHash, randomUUID } from "node:crypto";
import { blank, clean } from "../domain.ts";
import type { Receipt } from "../domain.ts";
import { extract, embed, embeddingText } from "../ai.ts";
import type { storage } from "../store.ts";
import { fail, log } from "./http.ts";
export function visible(r: Receipt) {
  const { owner, vector, sha256, deletedAt, ...safe } = r;
  return safe;
}
export function summary(r: Receipt) {
  const { source, history, ...safe } = visible(r);
  return safe;
}
export function fileType(bytes: Buffer) {
  const mime =
    bytes.subarray(0, 5).toString() === "%PDF-"
      ? "application/pdf"
      : bytes.subarray(0, 8).toString("hex") === "89504e470d0a1a0a"
        ? "image/png"
        : bytes.subarray(0, 3).toString("hex") === "ffd8ff"
          ? "image/jpeg"
          : "";
  if (!mime) fail(415, "Upload a PDF, PNG, or JPEG.");
  return mime;
}
export class Documents {
  private db: Awaited<ReturnType<typeof storage>>;
  private cloud: boolean;
  constructor(db: Awaited<ReturnType<typeof storage>>, cloud: boolean) {
    this.db = db;
    this.cloud = cloud;
  }
  async ingest(
    owner: string,
    bytes: Buffer,
    filename: string,
    kind: string,
  ): Promise<Receipt> {
    const mime = fileType(bytes),
      sha256 = createHash("sha256").update(bytes).digest("hex"),
      id = randomUUID();
    if (await this.db.duplicate(owner, sha256))
      fail(
        409,
        "This file already exists in your vault (or is pending deletion).",
      );
    let analysis;
    try {
      analysis = await extract(bytes, kind);
    } catch {
      log("extraction_fallback");
      analysis = {
        fields: blank(),
        pages: 1,
        method: "Automatic reading unavailable · enter fields manually",
      };
    }
    const r: Receipt = {
      ...analysis.fields,
      source: structuredClone(analysis.fields),
      owner,
      id,
      filename,
      mime,
      created: new Date().toISOString(),
      status: "draft",
      method: analysis.method,
      pages: analysis.pages,
      version: 1,
      sha256,
    };
    await this.db.put(id, bytes);
    try {
      await this.db.insert(r);
    } catch (e) {
      if ((e as { code?: number })?.code === 11000) {
        await this.db.remove(id);
        fail(409, "This file already exists in your vault.");
      }
      throw e;
    }
    return r;
  }
  async save(r: Receipt, raw: any, editing: boolean) {
    if (
      !raw ||
      raw.version !== r.version ||
      r.status !== (editing ? "confirmed" : "draft")
    )
      fail(409, "This document changed. Reopen it.");
    let fields;
    try {
      fields = clean(raw, r);
    } catch (e) {
      fail(400, (e as Error).message);
    }
    const history = editing
      ? [
          ...(r.history || []),
          {
            version: r.version,
            savedAt: r.updatedAt || r.created,
            fields: {
              merchant: r.merchant,
              number: r.number,
              date: r.date,
              currency: r.currency,
              items: r.items,
            },
          },
        ].slice(-10)
      : r.history;
    const next: Receipt = {
      ...r,
      ...fields,
      status: "confirmed",
      version: r.version + 1,
      updatedAt: new Date().toISOString(),
      history,
    };
    if (this.cloud) next.vector = await embed(embeddingText(next));
    if (!(await this.db.replace(next, r.version)))
      fail(409, "Another session changed this document. Reopen it.");
    return next;
  }
  async delete(owner: string, id: string, version: number) {
    const r = await this.db.getAny(owner, id);
    if (!r) fail(404, "Document unavailable.");
    if (r.version !== version) fail(409, "This document changed. Reopen it.");
    if (!r.deletedAt) {
      const next = {
        ...r,
        deletedAt: new Date().toISOString(),
        version: r.version + 1,
      };
      delete next.vector;
      if (!(await this.db.replace(next, r.version)))
        fail(409, "Another session changed this document.");
    }
    // Hide the document before deleting its blob; failed cleanup can be retried from Settings.
    try {
      await this.db.remove(id);
      await this.db.erase(owner, id);
    } catch {
      log("deletion_cleanup_pending");
      fail(503, "Document is hidden. Retry file cleanup in Settings.");
    }
  }
}
