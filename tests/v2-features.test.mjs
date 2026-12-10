import { test } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { once } from "node:events";
import { search } from "../src/ai.ts";

test("new API: jobs, pagination, duplicate protection, revisions, tenant isolation, deletion and persistent sessions", async () => {
  const dir = await mkdtemp(join(tmpdir(), "cv-v2-"));
  let proc, base;
  async function start() {
    proc = spawn(process.execPath, ["src/server.ts"], {
      env: {
        ...process.env,
        HOST: "127.0.0.1",
        PORT: "0",
        APP_ORIGIN: "",
        VAULT_MODE: "local",
        VAULT_DATA: dir,
      },
      stdio: ["ignore", "pipe", "pipe"],
    });
    const [msg] = await once(proc.stdout, "data");
    base = msg.toString().trim().split(" ").pop();
  }
  async function stop() {
    if (proc && proc.exitCode === null) {
      const done = once(proc, "exit");
      proc.kill();
      await done;
    }
  }
  function req(p, cookie = "", body = undefined) {
    return fetch(base + p, {
      method: body === undefined ? "GET" : "POST",
      headers: {
        Origin: base,
        Cookie: cookie,
        "Content-Type": "application/json",
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  }
  const token = (r) => r.headers.get("set-cookie").split(";")[0];
  try {
    await start();
    assert.equal((await req("/healthz")).status, 200);
    assert.equal((await req("/readyz")).status, 200);
    const credentials = {
      email: "v2@example.test",
      password: "safe-test-password",
    };
    const owner = token(await req("/api/register", "", credentials)),
      other = token(
        await req("/api/register", "", {
          ...credentials,
          email: "other-v2@example.test",
        }),
      );
    const bytes = await readFile("examples/desk.pdf");
    async function upload() {
      return fetch(base + "/api/uploads?kind=invoice&name=desk.pdf", {
        method: "POST",
        headers: { Origin: base, Cookie: owner },
        body: bytes,
      });
    }
    async function poll(id) {
      for (let i = 0; i < 100; i++) {
        const job = await (await req("/api/uploads/" + id, owner)).json();
        if (["ready", "failed"].includes(job.state)) return job;
        await new Promise((r) => setTimeout(r, 20));
      }
      throw Error("Job timed out");
    }
    const queued = await upload();
    assert.equal(queued.status, 202);
    const id = (await queued.json()).id;
    assert.equal((await req("/api/uploads/" + id, other)).status, 404);
    const job = await poll(id);
    assert.equal(job.state, "ready");
    const draft = job.document;
    const dupe = await poll((await (await upload()).json()).id);
    assert.equal(dupe.state, "failed");
    assert.match(dupe.error, /already exists/);
    const paged = await (
      await req("/api/documents?page=1&size=1&status=draft", owner)
    ).json();
    assert.equal(paged.total, 1);
    assert.equal(paged.items[0].id, draft.id);
    assert.equal(paged.items[0].source, undefined);
    assert.equal(
      (await (await req("/api/documents?page=1", other)).json()).total,
      0,
    );
    assert.equal((await req("/api/documents?page=0", owner)).status, 400);
    assert.equal((await req("/api/documents/" + draft.id, other)).status, 404);
    const confirmed = await (
      await req("/api/documents/" + draft.id + "/confirm", owner, draft)
    ).json();
    assert.equal(confirmed.status, "confirmed");
    const changed = { ...confirmed, merchant: "Revised merchant" };
    const revision = await (
      await req("/api/documents/" + draft.id + "/edit", owner, changed)
    ).json();
    assert.equal(revision.version, 3);
    assert.equal(revision.history.length, 1);
    assert.equal(revision.history[0].fields.merchant, confirmed.merchant);
    assert.equal(
      (await req("/api/documents/" + draft.id + "/edit", owner, changed))
        .status,
      409,
    );
    assert.equal(
      (
        await (
          await req("/api/purchases?page=1&size=1&q=keyboard", owner)
        ).json()
      ).total,
      1,
    );
    assert.equal(
      (await (await req("/api/overview", owner)).json()).purchases,
      3,
    );
    await stop();
    await start();
    assert.equal((await req("/api/session", owner)).status, 200);
    assert.equal(
      (await (await req("/api/session", owner)).json()).signedIn,
      true,
    );
    assert.equal(
      (
        await req("/api/documents/" + draft.id + "/delete", other, {
          version: 3,
        })
      ).status,
      404,
    );
    assert.equal(
      (
        await req("/api/documents/" + draft.id + "/delete", owner, {
          version: 2,
        })
      ).status,
      409,
    );
    assert.equal(
      (
        await req("/api/documents/" + draft.id + "/delete", owner, {
          version: 3,
        })
      ).status,
      200,
    );
    assert.equal(
      (await req("/api/documents/" + draft.id + "/original", owner)).status,
      404,
    );
    assert.equal(
      (await (await req("/api/overview", owner)).json()).documents,
      0,
    );
    assert.equal(
      (await (await req("/api/search", owner, { q: "desk screen" })).json())
        .hits.length,
      0,
    );
    const code = (await (await req("/api/recovery-code", owner, {})).json())
      .code;
    assert.match(code, /^[a-f0-9]{48}$/);
    assert.equal(
      (
        await req("/api/recover", "", {
          email: credentials.email,
          code,
          password: "replacement-password",
        })
      ).status,
      200,
    );
    assert.equal(
      (await (await req("/api/session", owner)).json()).signedIn,
      false,
    );
    assert.equal(
      (
        await req("/api/recover", "", {
          email: credentials.email,
          code,
          password: "another-password",
        })
      ).status,
      400,
    );
    assert.equal(
      (
        await req("/api/login", "", {
          ...credentials,
          password: "replacement-password",
        })
      ).status,
      200,
    );
  } finally {
    await stop();
    await rm(dir, { recursive: true, force: true });
  }
});
test("cloud search degrades to keyword matches if embeddings are unavailable", async () => {
  const old = process.env.VAULT_MODE;
  process.env.VAULT_MODE = "cloud";
  const original = globalThis.fetch;
  globalThis.fetch = async () => {
    throw Error("mock outage");
  };
  try {
    const doc = {
      id: "r",
      merchant: "Northline",
      status: "confirmed",
      number: "N-1",
      items: [
        { name: "Display", amount: "90", page: 1, evidence: "Display 90" },
      ],
    };
    const answer = await search(
      { keyword: async () => [doc], vector: async () => [] },
      "owner",
      "display",
    );
    assert.equal(answer.mode, "Keyword fallback");
    assert.equal(answer.hits.length, 1);
  } finally {
    globalThis.fetch = original;
    if (old === undefined) delete process.env.VAULT_MODE;
    else process.env.VAULT_MODE = old;
  }
});
