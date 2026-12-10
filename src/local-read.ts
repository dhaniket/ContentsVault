// Optional native tools for local extraction. Keep original page references and
// leave ambiguous values blank for review. No shell or user-provided paths.
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { mkdtemp, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { blank, blankItem } from "./domain.ts";
const run = promisify(execFile);
export async function localRead(bytes: Buffer) {
  const dir = await mkdtemp(join(tmpdir(), "cv-read-"));
  try {
    const file = join(dir, "original");
    await writeFile(file, bytes, { mode: 0o600 });
    const pdf = bytes.subarray(0, 5).toString() === "%PDF-";
    const options = { timeout: 12000, maxBuffer: 512000, windowsHide: true };
    const { stdout } = pdf
      ? await run(
          "pdftotext",
          ["-layout", "-f", "1", "-l", "12", file, "-"],
          options,
        )
      : await run("tesseract", [file, "stdout", "-l", "eng"], options);
    const pages = stdout.trimEnd().split("\f");
    if (!stdout.trim()) return null;
    const fields = blank(),
      lines = stdout
        .split(/\r?\n/)
        .map((x) => x.trim())
        .filter(Boolean);
    fields.merchant = lines[0]?.slice(0, 180) || "";
    fields.number =
      stdout.match(
        /(?:invoice|receipt)\s*(?:no\.?|number|#|:)\s*[:#]?\s*([\w-]+)/i,
      )?.[1] || "";
    fields.date = stdout.match(/\b\d{4}-\d{2}-\d{2}\b/)?.[0] || "";
    fields.currency = stdout.match(/\b(INR|USD|GBP|EUR|CAD|AUD)\b/)?.[0] || "";
    fields.items = [];
    for (const [i, page] of pages.entries())
      for (const line of page.split(/\r?\n/)) {
        const match = line
          .trim()
          .match(/^(.+?)\s{2,}(?:(\d{1,4})\s+)?(?:[₹$£€]\s*)?([\d,]+\.\d{2})$/);
        if (
          !match ||
          /\b(?:total|subtotal|tax|discount|balance|paid|payment|change)\b/i.test(
            match[1],
          )
        )
          continue;
        fields.items.push({
          ...blankItem(),
          name: match[1].trim().slice(0, 220),
          quantity: match[2] ? Number(match[2]) : null,
          amount: match[3].replaceAll(",", ""),
          page: i + 1,
          evidence: line.trim().slice(0, 1200),
        });
        if (fields.items.length >= 100) break;
      }
    fields.items = fields.items.slice(0, 100);
    if (!fields.items.length) fields.items = [blankItem()];
    return {
      fields,
      pages: pages.length,
      method: pdf
        ? "Local PDF text · verify detected fields"
        : "Local image OCR · verify detected fields",
    };
  } catch {
    return null;
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}
