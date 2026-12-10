import type { IncomingMessage, ServerResponse } from "node:http";
export class Problem extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}
export function fail(status: number, message: string): never {
  throw new Problem(status, message);
}
export async function body(req: IncomingMessage, limit: number) {
  const parts: Buffer[] = [];
  let n = 0;
  for await (const p of req) {
    n += p.length;
    if (n > limit) fail(413, "File or request exceeds the size limit.");
    parts.push(p);
  }
  return Buffer.concat(parts);
}
export async function json(req: IncomingMessage) {
  const b = await body(req, 200000);
  try {
    return JSON.parse(b.toString());
  } catch {
    fail(400, "Invalid JSON.");
  }
}
export function send(res: ServerResponse, data: unknown, status = 200) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data));
}
export function pagination(url: URL) {
  const page = Number(url.searchParams.get("page") || 1),
    size = Number(url.searchParams.get("size") || 12);
  if (
    !Number.isSafeInteger(page) ||
    page < 1 ||
    page > 100000 ||
    !Number.isSafeInteger(size) ||
    size < 1 ||
    size > 100
  )
    fail(400, "Invalid pagination.");
  const q = (url.searchParams.get("q") || "").trim();
  if (q.length > 180) fail(400, "Search text is too long.");
  const status = url.searchParams.get("status") || "all",
    sort = url.searchParams.get("sort") || "recent";
  if (
    !["all", "draft", "confirmed"].includes(status) ||
    !["recent", "oldest", "merchant"].includes(sort)
  )
    fail(400, "Invalid filter.");
  const from = url.searchParams.get("from") || "",
    to = url.searchParams.get("to") || "";
  if (
    [from, to].some((s) => s && !/^\d{4}-\d{2}-\d{2}$/.test(s)) ||
    (from && to && from > to)
  )
    fail(400, "Invalid date range.");
  return { page, size, q, status, sort, from, to };
}
export type Filters = ReturnType<typeof pagination>;
export function log(event: string, fields: Record<string, unknown> = {}) {
  console.log(
    JSON.stringify({ time: new Date().toISOString(), event, ...fields }),
  );
}
