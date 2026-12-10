import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { once } from "node:events";
import { normalize, search } from "../src/ai.ts";

let app, base, dir;
async function start() {
  app = spawn(process.execPath, ["src/server.ts"], {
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
  const [msg] = await once(app.stdout, "data");
  base = msg.toString().trim().split(" ").pop();
}
async function stop() {
  if (app.exitCode === null) {
    const done = once(app, "exit");
    app.kill();
    await done;
  }
}
before(async () => {
  dir = await mkdtemp(join(tmpdir(), "contentsvault-test-"));
  await start();
});
after(async () => {
  await stop();
  await rm(dir, { recursive: true, force: true });
});
function req(path, token = "", data = undefined) {
  return fetch(base + "/api/" + path, {
    method: data === undefined ? "GET" : "POST",
    headers: {
      Origin: base,
      Cookie: token,
      "Content-Type": "application/json",
    },
    body: data === undefined ? undefined : JSON.stringify(data),
  });
}
const token = (res) => res.headers.get("set-cookie").split(";")[0];
test("authentication, review, retrieval, tenant isolation and persistent originals", async () => {
  const credentials = {
    email: "owner@example.test",
    password: "vault-demo-password",
  };
  const r = await req("register", "", credentials);
  assert.equal(r.status, 200);
  const owner = token(r);
  const other = token(
    await req("register", "", { ...credentials, email: "other@example.test" }),
  );
  assert.equal(
    (await req("login", "", { ...credentials, password: "incorrect-password" }))
      .status,
    401,
  );
  assert.equal((await req("documents")).status, 401);
  const bytes = await readFile("examples/desk.pdf");
  const up = await fetch(base + "/api/documents?kind=invoice&name=sample.pdf", {
    method: "POST",
    headers: { Origin: base, Cookie: owner },
    body: bytes,
  });
  assert.equal(up.status, 201);
  const draft = await up.json();
  assert.equal(draft.status, "draft");
  assert.equal(draft.items.length, 3);
  assert.deepEqual(
    (await (await req("search", owner, { q: "desk screen" })).json()).hits,
    [],
  );
  assert.equal(
    (await req("documents/" + draft.id + "/original", other)).status,
    404,
  );
  assert.equal(
    (await req("documents/" + draft.id + "/confirm", other, draft)).status,
    404,
  );
  const edit = {
    ...draft,
    items: [
      {
        ...draft.items[0],
        name: "27-inch QHD display, silver",
        sourceIndex: 0,
      },
      { ...draft.items[2], sourceIndex: 2 },
    ],
  };
  const pair = await Promise.all([
    req("documents/" + draft.id + "/confirm", owner, edit),
    req("documents/" + draft.id + "/confirm", owner, edit),
  ]);
  assert.deepEqual(pair.map((x) => x.status).sort(), [200, 409]);
  const saved = await pair.find((x) => x.status === 200).json();
  assert.match(saved.items[1].evidence, /dock/);
  assert.equal(saved.source.items[0].name, "27-inch QHD display");
  const results = await (
    await req("search", owner, { q: "screen for my desk" })
  ).json();
  assert.equal(results.hits[0].name, "27-inch QHD display, silver");
  assert.equal(results.hits[0].page, 1);
  assert.deepEqual(
    (await (await req("search", other, { q: "NL-1042" })).json()).hits,
    [],
  );
  assert.equal(
    (await (await req("search", owner, { q: "NL-1042" })).json()).hits.length,
    2,
  );
  assert.deepEqual(
    (await (await req("search", owner, { q: "snowboard" })).json()).hits,
    [],
  );
  await stop();
  await start();
  const session = token(await req("login", "", credentials));
  assert.deepEqual(
    Buffer.from(
      await (
        await req("documents/" + draft.id + "/original", session)
      ).arrayBuffer(),
    ),
    bytes,
  );
  assert.equal(
    (await (await req("documents", session)).json())[0].status,
    "confirmed",
  );
  await req("logout", session, {});
  assert.equal((await req("documents", session)).status, 401);
});
test("sample workspace, file type and browser origin controls", async () => {
  const session = token(await req("demo", "", {}));
  assert.equal((await (await req("documents", session)).json()).length, 3);
  const bad = await fetch(base + "/api/documents", {
    method: "POST",
    headers: { Cookie: session, Origin: base },
    body: "<html>not an invoice</html>",
  });
  assert.equal(bad.status, 415);
  assert.equal(
    (
      await fetch(base + "/api/logout", {
        method: "POST",
        headers: { Origin: "https://elsewhere.invalid", Cookie: session },
      })
    ).status,
    403,
  );
});
test("Azure receipt and invoice field mapping keeps amounts and pages", () => {
  for (const kind of ["receipt", "invoice"]) {
    const rec = kind === "receipt";
    const result = normalize({
      fields: {
        [rec ? "MerchantName" : "VendorName"]: { valueString: "Northline" },
        [rec ? "Total" : "InvoiceTotal"]: {
          valueCurrency: { currencyCode: "INR" },
        },
        Items: {
          valueArray: [
            {
              content: "One mouse    599",
              boundingRegions: [{ pageNumber: 2 }],
              valueObject: {
                Description: { valueString: "One mouse" },
                [rec ? "TotalPrice" : "Amount"]: rec
                  ? { valueNumber: 599 }
                  : { valueCurrency: { amount: 599 } },
                Quantity: { valueNumber: 1 },
              },
            },
          ],
        },
      },
    });
    assert.equal(result.items[0].amount, "599");
    assert.equal(result.items[0].page, 2);
    assert.equal(result.currency, "INR");
    assert.equal(result.items[0].serial, "");
  }
});
test("cloud retrieval requests tenant-scoped candidates and rejects invented citation keys", async () => {
  const previousFetch = globalThis.fetch,
    previous = { ...process.env };
  Object.assign(process.env, {
    VAULT_MODE: "cloud",
    AI_ENDPOINT: "https://example.invalid",
    AI_KEY: "test",
    CHAT_DEPLOYMENT: "chat",
    EMBED_DEPLOYMENT: "embed",
  });
  const doc = {
    id: "r",
    merchant: "Northline",
    status: "confirmed",
    number: "N-1",
    items: [{ name: "Display", amount: "90", page: 1, evidence: "Display 90" }],
  };
  let bad = false;
  const store = {
    keyword: async (owner) => {
      assert.equal(owner, "alice");
      return [doc];
    },
    vector: async (owner, v) => {
      assert.equal(owner, "alice");
      assert.equal(v.length, 1536);
      return [doc];
    },
  };
  globalThis.fetch = async (url, opts) =>
    Response.json(
      url.endsWith("/embeddings")
        ? { data: [{ embedding: Array(1536).fill(0.1) }] }
        : {
            choices: [
              {
                message: {
                  content: JSON.stringify({
                    answer: "Matched one display.",
                    keys: [bad ? "wrong-key" : "r#0"],
                  }),
                },
              },
            ],
          },
    );
  try {
    assert.equal((await search(store, "alice", "screen")).hits[0].key, "r#0");
    bad = true;
    assert.equal((await search(store, "alice", "screen")).hits.length, 0);
  } finally {
    globalThis.fetch = previousFetch;
    for (const key of [
      "VAULT_MODE",
      "AI_ENDPOINT",
      "AI_KEY",
      "CHAT_DEPLOYMENT",
      "EMBED_DEPLOYMENT",
    ]) {
      if (previous[key] === undefined) delete process.env[key];
      else process.env[key] = previous[key];
    }
  }
});
