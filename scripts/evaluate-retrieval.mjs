import { catalog, search, embed, embeddingText } from "../src/ai.ts";
import { chunks } from "../src/domain.ts";
const cases = [
  ["screen for my desk", "27-inch QHD display"],
  ["monitor", "27-inch QHD display"],
  ["QHD display", "27-inch QHD display"],
  ["wireless keyboard", "Wireless keyboard"],
  ["keyboard for my desk", "Wireless keyboard"],
  ["USB-C travel dock", "USB-C travel dock"],
  ["travel hub", "USB-C travel dock"],
  ["dock", "USB-C travel dock"],
  ["NL-1042", "27-inch QHD display"],
  ["Northline Electronics", "27-inch QHD display"],
  ["35mm lens", "35mm prime lens"],
  ["prime lens", "35mm prime lens"],
  ["mirrorless camera body", "Mirrorless camera body"],
  ["camera body", "Mirrorless camera body"],
  ["headset", "Wireless over-ear headphones"],
  ["over-ear headphones", "Wireless over-ear headphones"],
  ["where is my mic", "Desktop microphone"],
  ["desktop microphone", "Desktop microphone"],
  ["snowboard", null],
  ["refrigerator", null],
];
const records = Object.entries(catalog).map(([id, r]) => ({
  ...r,
  id,
  status: "confirmed",
}));
const cloud = process.argv.includes("--cloud-compare");
const old = process.env.VAULT_MODE;
process.env.VAULT_MODE = "local";
let passed = 0;
for (const [q, expected] of cases) {
  const result = await search({ list: async () => records }, "sample-owner", q);
  const ok =
    expected === null
      ? result.hits.length === 0
      : result.hits.slice(0, 5).some((h) => h.name === expected);
  if (ok) passed++;
  console.log(ok ? "PASS" : "MISS", q);
}
console.log(
  `Local synthetic retrieval: ${passed}/${cases.length} expected outcomes (hit@5 for positive cases; no results for negative cases).`,
);
if (cloud) {
  console.log(
    "Cloud comparison uses your configured Azure embedding deployment and fictional sample records. Requests may incur charges.",
  );
  process.env.VAULT_MODE = "cloud";
  const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0),
    cos = (a, b) => dot(a, b) / Math.sqrt(dot(a, a) * dot(b, b));
  const receipts = [];
  for (const r of records)
    receipts.push({ record: r, vector: await embed(embeddingText(r)) });
  const items = [];
  for (const r of records)
    for (const h of chunks(r))
      items.push({
        hit: h,
        vector: await embed(
          [h.name, h.merchant, h.number, h.amount, h.currency, h.serial].join(
            " ",
          ),
        ),
      });
  let receiptHits = 0,
    itemHits = 0,
    positive = 0;
  for (const [q, expected] of cases) {
    if (expected === null) continue;
    positive++;
    const v = await embed(q);
    const rr = receipts
      .map((x) => ({ ...x, rank: cos(v, x.vector) }))
      .sort((a, b) => b.rank - a.rank)
      .slice(0, 1);
    const ii = items
      .map((x) => ({ ...x, rank: cos(v, x.vector) }))
      .sort((a, b) => b.rank - a.rank)
      .slice(0, 1);
    if (rr.some((x) => x.record.items.some((i) => i.name === expected)))
      receiptHits++;
    if (ii.some((x) => x.hit.name === expected)) itemHits++;
  }
  console.log({
    positiveCases: positive,
    receiptHitAt1: receiptHits,
    itemHitAt1: itemHits,
    note: "Small synthetic comparison; not a production benchmark. Receipt hit counts all items on the top receipt. Item hit uses the top line item.",
  });
}
if (old === undefined) delete process.env.VAULT_MODE;
else process.env.VAULT_MODE = old;
