import { chunks, score, clean } from "../../src/domain.ts";
import type { Receipt, Fields } from "../../src/domain.ts";
import { samples } from "./seed.ts";
export type { DocumentSummary, Overview, Page, Answer } from "../api.ts";
export const pathFor = (page: string, id?: string) =>
  "#/" + page + (id ? "/" + id : "");
export const go = (page: string, id?: string) => {
  location.hash = pathFor(page, id);
};
export const docPath = (id: string) => "/api/documents/" + id;
export const errorText = (e: unknown) =>
  e instanceof Error ? e.message : String(e);
export const money = (x: string, c: string) => {
  if (!x) return "Unrecorded";
  if (!c) return x;
  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: c,
    }).format(Number(x));
  } catch {
    return x + " " + c;
  }
};
let records: Receipt[] = [];
const originals = new Map<string, string>();
function make(key: string, id: string, status: Receipt["status"]): Receipt {
  const fields = structuredClone(samples[key]);
  if (!fields) throw Error("Unknown sample.");
  originals.set(id, key);
  return {
    ...fields,
    id,
    owner: "demo",
    filename: key + ".pdf",
    mime: "application/pdf",
    created: fields.date + "T12:00:00Z",
    status,
    method: "Synthetic sample transcription (no AI call)",
    pages: 1,
    version: 1,
    source: structuredClone(fields),
    history: [],
  };
}
export function resetDemo() {
  originals.clear();
  records = Object.keys(samples).map((k) => make(k, k, "confirmed"));
}
resetDemo();
export function addSample(key: string) {
  const id = crypto.randomUUID();
  records.unshift({
    ...make(key, id, "draft"),
    created: new Date().toISOString(),
  });
  return id;
}
export function original(id: string, page?: number | null) {
  const key = originals.get(id);
  if (!key) throw Error("Original not available.");
  return new URL(
    "examples/" + key + ".pdf" + (page ? "#page=" + page : ""),
    document.baseURI,
  ).href;
}
export async function request<T = any>(
  url: string,
  options?: RequestInit,
): Promise<T> {
  const u = new URL(url, "https://demo.invalid");
  const p = u.searchParams;
  const method = options?.method ?? "GET";
  const confirmed = records.filter((r) => r.status === "confirmed");
  const hits = confirmed.flatMap(chunks);
  let result: unknown;
  if (method === "GET" && u.pathname === "/api/overview") {
    const recent = [...records].sort((a, b) =>
      b.created.localeCompare(a.created),
    );
    const drafts = records.filter((r) => r.status === "draft");
    result = {
      documents: records.length,
      drafts: drafts.length,
      purchases: hits.length,
      recent: recent.slice(0, 5),
      pending: drafts[0] ?? null,
      cleanup: [],
    };
  } else if (
    method === "GET" &&
    ["/api/documents", "/api/purchases"].includes(u.pathname)
  ) {
    const q = (p.get("q") ?? "").toLowerCase(),
      from = p.get("from") ?? "",
      to = p.get("to") ?? "",
      status = p.get("status") ?? "all",
      sort = p.get("sort") ?? "recent";
    const filtered = records.filter(
      (r) =>
        (status === "all" || r.status === status) &&
        (!from || r.date >= from) &&
        (!to || r.date <= to),
    );
    filtered.sort((a, b) =>
      sort === "merchant"
        ? a.merchant.localeCompare(b.merchant)
        : sort === "oldest"
          ? a.created.localeCompare(b.created)
          : b.created.localeCompare(a.created),
    );
    const rows = u.pathname.endsWith("/purchases")
      ? filtered
          .filter((r) => r.status === "confirmed")
          .flatMap(chunks)
          .filter(
            (h) =>
              !q ||
              [h.name, h.merchant, h.number, h.serial]
                .join(" ")
                .toLowerCase()
                .includes(q) ||
              score(q, h) > 0,
          )
      : filtered.filter(
          (r) =>
            !q ||
            [r.filename, r.merchant, r.number, ...r.items.map((x) => x.name)]
              .join(" ")
              .toLowerCase()
              .includes(q) ||
            chunks(r).some((h) => score(q, h) > 0),
        );
    const page = Math.max(1, Number(p.get("page")) || 1),
      size = Math.max(1, Number(p.get("size")) || 12);
    result = {
      items: rows.slice((page - 1) * size, page * size),
      total: rows.length,
      page,
      size,
    };
  } else if (method === "POST" && u.pathname === "/api/search") {
    const q = String(JSON.parse(String(options?.body ?? "{}")).q ?? "");
    const matches = hits
      .map((h) => ({ h, n: score(q, h) }))
      .filter((x) => x.n > 0)
      .sort((a, b) => b.n - a.n)
      .slice(0, 5)
      .map((x) => x.h);
    result = {
      hits: matches,
      mode: "Static demo · keyword and synonym matching",
      answer: matches.length
        ? matches
            .map(
              (h) =>
                `${h.name}: ${money(h.amount, h.currency)} (${h.merchant}, ${h.date}).`,
            )
            .join(" ")
        : "No matching evidence in the sample vault.",
    };
  } else {
    const match =
      /^\/api\/documents\/([^/]+)(?:\/(confirm|edit|delete))?$/.exec(
        u.pathname,
      );
    if (!match)
      throw Error("This action requires the full Docker application.");
    const r = records.find((x) => x.id === match[1]);
    if (!r) throw Error("Sample record not found.");
    if (method === "GET" && !match[2]) result = r;
    else if (method === "POST" && match[2]) {
      const body = JSON.parse(String(options?.body ?? "{}"));
      if (body.version !== r.version)
        throw Error("Record changed. Reopen it first.");
      if (match[2] === "delete") {
        records = records.filter((x) => x.id !== r.id);
        result = { ok: true };
      } else {
        const fields = clean(body, r);
        const old: Fields = {
          merchant: r.merchant,
          number: r.number,
          date: r.date,
          currency: r.currency,
          items: r.items,
        };
        const next: Receipt = {
          ...r,
          ...fields,
          status: "confirmed",
          version: r.version + 1,
          history: [
            ...(r.history ?? []),
            {
              version: r.version,
              savedAt: new Date().toISOString(),
              fields: old,
            },
          ].slice(-10),
        };
        records = records.map((x) => (x.id === r.id ? next : x));
        result = next;
      }
    } else throw Error("Unsupported demo action.");
  }
  return structuredClone(result) as T;
}
export const post = <T = any>(url: string, value: unknown = {}) =>
  request<T>(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(value),
  });
