import { test } from "node:test";
import assert from "node:assert/strict";
import { catalog, search } from "../src/ai.ts";
import { clean } from "../src/domain.ts";
import { localRead } from "../src/local-read.ts";
import { readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
const fixtures = Object.entries(catalog).map(([id, record]) => ({
  ...record,
  id,
  status: "confirmed",
  source: record,
}));
const prompts = [
  ["screen for my desk", "27-inch QHD display"],
  ["where is my mic", "Desktop microphone"],
  ["35mm lens", "35mm prime lens"],
  ["wireless keyboard", "Wireless keyboard"],
  ["travel hub", "USB-C travel dock"],
  ["headset", "Wireless over-ear headphones"],
  ["snowboard", null],
  ["NL-1042", "27-inch QHD display"],
];
for (const [question, expected] of prompts)
  test("offline retrieval | " + question, async () => {
    const answer = await search(
      { list: async () => fixtures },
      "owner",
      question,
    );
    assert.equal(answer.hits[0]?.name ?? null, expected);
  });
test("missing invoice data stays blank and a removed item keeps its own citation", () => {
  const original = fixtures[0],
    row = { ...original.items[1], serial: "", sourceIndex: 1 };
  const data = clean(
    { ...original, currency: "", number: "", date: "", items: [row] },
    original,
  );
  assert.equal(data.items[0].evidence, original.items[1].evidence);
  assert.equal(data.date, "");
  assert.equal(data.currency, "");
  assert.throws(() => clean({ ...original, date: "2026-02-31" }, original));
});
test(
  "optional local PDF reader extracts text independent of sample transcription",
  { skip: spawnSync("pdftotext", ["-v"]).status !== 0 },
  async () => {
    const result = await localRead(await readFile("examples/desk.pdf"));
    assert.equal(result.fields.number, "NL-1042");
    assert.equal(result.fields.items[0].name, "27-inch QHD display");
    assert.equal(result.fields.items[0].amount, "18500.00");
  },
);
