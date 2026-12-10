import http from "node:http";
import { randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import { storage, required } from "./store.ts";
import { search } from "./ai.ts";
import { Auth, RateLimit } from "./api/auth.ts";
import { UploadJobs } from "./api/jobs.ts";
import { Documents, visible, summary, fileType } from "./api/documents.ts";
import {
  Problem,
  fail,
  body,
  json,
  send,
  pagination,
  log,
} from "./api/http.ts";
const cloud = process.env.VAULT_MODE === "cloud";
if (
  process.env.VAULT_MODE &&
  !["local", "cloud"].includes(process.env.VAULT_MODE)
)
  throw Error("Unknown VAULT_MODE.");
if (cloud)
  for (const key of [
    "APP_ORIGIN",
    "DOCUMENT_ENDPOINT",
    "DOCUMENT_KEY",
    "AI_ENDPOINT",
    "AI_KEY",
    "EMBED_DEPLOYMENT",
    "CHAT_DEPLOYMENT",
  ])
    required(key);
const origin = process.env.APP_ORIGIN;
if (cloud && new URL(origin!).protocol !== "https:")
  throw Error("Cloud mode needs a public HTTPS origin.");
const db = await storage(),
  auth = new Auth(db, cloud),
  rate = new RateLimit(),
  jobs = new UploadJobs(),
  documents = new Documents(db, cloud);
const server = http.createServer(async (req, res) => {
  const requestId = randomUUID(),
    started = Date.now();
  let route = "unknown";
  res.setHeader("X-Request-Id", requestId);
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader(
    "Content-Security-Policy",
    "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; frame-src 'self' blob:; object-src 'none'; base-uri 'none'; frame-ancestors 'self'",
  );
  res.on("finish", () =>
    log("request", {
      requestId,
      route,
      method: req.method,
      status: res.statusCode,
      durationMs: Date.now() - started,
    }),
  );
  const reply = (value: unknown, status = 200) => send(res, value, status);
  try {
    const url = new URL(req.url || "/", "http://localhost"),
      p = url.pathname,
      m = req.method;
    route = p.match(
      /^\/api\/(documents|uploads)\/[a-f0-9-]{36}(?:\/(original|confirm|edit|delete))?$/,
    )
      ? p.replace(/[a-f0-9-]{36}/g, ":id")
      : [
            "/",
            "/app.js",
            "/styles.css",
            "/third-party.txt",
            "/healthz",
            "/readyz",
            "/api/session",
            "/api/logout",
            "/api/demo",
            "/api/register",
            "/api/login",
            "/api/recover",
            "/api/recovery-code",
            "/api/overview",
            "/api/purchases",
            "/api/documents",
            "/api/uploads",
            "/api/search",
          ].includes(p)
        ? p
        : "unknown";
    if (
      m === "GET" &&
      ["/", "/app.js", "/styles.css", "/third-party.txt"].includes(p)
    ) {
      const name = p === "/" ? "index.html" : p.slice(1),
        data = await readFile(new URL("../public/" + name, import.meta.url));
      res.writeHead(200, {
        "Content-Type":
          p === "/"
            ? "text/html;charset=utf-8"
            : p.endsWith(".js")
              ? "text/javascript"
              : p.endsWith(".css")
                ? "text/css"
                : "text/plain",
      });
      res.end(data);
      return;
    }
    if (m === "GET" && p === "/healthz") return reply({ status: "ok" });
    if (m === "GET" && p === "/readyz") {
      await db.ready();
      return reply({ status: "ready" });
    }
    if (
      m !== "GET" &&
      req.headers.origin !== (origin || "http://" + req.headers.host)
    )
      fail(403, "Unrecognized request origin.");
    const owner = await auth.owner(req),
      ip = req.socket.remoteAddress || "unknown";
    if (p === "/api/session" && m === "GET")
      return reply({ signedIn: !!owner, cloud });
    if (p === "/api/logout" && m === "POST") {
      await auth.logout(req, res);
      return reply({ ok: true });
    }
    if (p === "/api/demo" && m === "POST" && !cloud) {
      rate.check("demo:" + ip, 20);
      const guest = randomUUID();
      for (const slug of ["camera", "audio", "desk"]) {
        const r = await documents.ingest(
          guest,
          await readFile(
            new URL("../examples/" + slug + ".pdf", import.meta.url),
          ),
          slug + ".pdf",
          "invoice",
        );
        if (slug !== "desk")
          await db.replace({ ...r, status: "confirmed", version: 2 }, 1);
      }
      await auth.issue(res, guest);
      return reply({ ok: true });
    }
    if (["/api/register", "/api/login"].includes(p) && m === "POST") {
      rate.check("auth:" + ip, 40);
      await auth.account(
        p.endsWith("/register") ? "register" : "login",
        await json(req),
        res,
      );
      return reply({ ok: true });
    }
    if (p === "/api/recover" && m === "POST") {
      rate.check("recover:" + ip, 8);
      await auth.recover(await json(req));
      return reply({ ok: true });
    }
    if (!owner) fail(401, "Sign in to your vault.");
    if (p === "/api/recovery-code" && m === "POST") {
      rate.check("recovery-code:" + owner, 5);
      return reply({ code: await auth.recoveryCode(owner) });
    }
    if (p === "/api/overview" && m === "GET") {
      const o = await db.overview(owner);
      return reply({
        ...o,
        recent: o.recent.map(summary),
        pending: o.pending ? summary(o.pending) : null,
      });
    }
    if (p === "/api/purchases" && m === "GET")
      return reply(await db.purchases(owner, pagination(url)));
    if (p === "/api/documents" && m === "GET") {
      if (url.searchParams.has("page")) {
        const result = await db.page(owner, pagination(url));
        return reply({ ...result, items: result.items.map(summary) });
      }
      // Compatibility for the original client and tests. New client uses pagination.
      return reply((await db.list(owner)).map(visible));
    }
    if (["/api/documents", "/api/uploads"].includes(p) && m === "POST") {
      rate.check("upload:" + owner, 40);
      const kind = url.searchParams.get("kind") || "invoice";
      if (!["receipt", "invoice"].includes(kind))
        fail(400, "Choose receipt or invoice.");
      const bytes = await body(req, 8 * 1024 * 1024),
        filename = (url.searchParams.get("name") || "document").slice(0, 180);
      fileType(bytes);
      if (p === "/api/uploads") {
        const id = jobs.add(owner, () =>
          documents.ingest(owner, bytes, filename, kind),
        );
        return reply({ id, state: "queued" }, 202);
      }
      return reply(
        visible(await documents.ingest(owner, bytes, filename, kind)),
        201,
      );
    }
    const jobMatch = p.match(/^\/api\/uploads\/([a-f0-9-]{36})$/);
    if (jobMatch && m === "GET") {
      const job = jobs.get(owner, jobMatch[1]);
      const record = job.result
        ? await db.get(owner, job.result.id)
        : undefined;
      if (job.state === "ready" && !record)
        fail(404, "Uploaded document is no longer available.");
      return reply({
        id: job.id,
        state: job.state,
        error: job.error,
        document: record ? visible(record) : undefined,
      });
    }
    if (p === "/api/search" && m === "POST") {
      const a = await json(req);
      if (typeof a?.q !== "string" || !a.q.trim() || a.q.length > 500)
        fail(400, "Ask a question under 500 characters.");
      rate.check("search:" + owner, 90);
      return reply(await search(db, owner, a.q.trim()));
    }
    const match = p.match(
      /^\/api\/documents\/([a-f0-9-]{36})(?:\/(original|confirm|edit|delete))?$/,
    );
    if (match) {
      const id = match[1],
        action = match[2];
      if (m === "POST" && action === "delete") {
        const raw = await json(req);
        await documents.delete(owner, id, raw?.version);
        return reply({ ok: true });
      }
      const r = await db.get(owner, id);
      if (!r) fail(404, "Document unavailable.");
      if (m === "GET" && !action) return reply(visible(r));
      if (m === "GET" && action === "original") {
        const bytes = await db.read(r.id);
        res.setHeader(
          "Content-Security-Policy",
          "sandbox; frame-ancestors 'self'",
        );
        res.writeHead(200, {
          "Content-Type": r.mime,
          "Content-Disposition":
            'inline; filename="original.' +
            (r.mime === "application/pdf"
              ? "pdf"
              : r.mime === "image/png"
                ? "png"
                : "jpg") +
            '"',
        });
        res.end(bytes);
        return;
      }
      if (m === "POST" && (action === "confirm" || action === "edit"))
        return reply(
          visible(await documents.save(r, await json(req), action === "edit")),
        );
    }
    fail(404, "Page unavailable.");
  } catch (e) {
    const status = e instanceof Problem ? e.status : 503;
    if (status >= 500)
      log("request_failed", {
        requestId,
        route,
        errorType: e instanceof Error ? e.name : "Unknown",
      });
    if (!res.headersSent)
      reply(
        {
          error:
            e instanceof Problem
              ? e.message
              : "Service unavailable. Check your connection or cloud configuration and retry.",
          requestId,
        },
        status,
      );
    else res.end();
  }
});
const port = Number(process.env.PORT || 4173),
  host = process.env.HOST || "127.0.0.1";
server.listen(port, host, () =>
  console.log(
    "ContentsVault ready on http://" +
      host +
      ":" +
      (server.address() as { port: number }).port,
  ),
);
