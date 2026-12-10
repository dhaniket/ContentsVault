import { zipSync, strToU8 } from "fflate";
import type { Receipt } from "../src/domain.ts";

export function evidencePack(
  receipt: Receipt,
  indexes: number[],
  original: Uint8Array,
) {
  const selectedItems = receipt.items.filter((_, i) => indexes.includes(i));
  const lines = [
    "ContentsVault | Proof of purchase",
    "",
    "Merchant: " + receipt.merchant,
    "Invoice: " + (receipt.number || "Unrecorded"),
    "Purchase date: " + (receipt.date || "Unrecorded"),
    "Original file: " + receipt.filename,
    "",
  ];
  for (const [i, item] of selectedItems.entries()) {
    lines.push(
      i + 1 + ". " + item.name,
      "   Quantity: " + (item.quantity ?? "Unrecorded"),
      "   Line amount: " +
        (item.amount
          ? [receipt.currency, item.amount].filter(Boolean).join(" ")
          : "Unrecorded"),
      "   Serial number: " + (item.serial || "Unrecorded"),
      "   Source page: " + (item.page ?? "Unrecorded"),
      "",
    );
  }
  const details = {
    merchant: receipt.merchant,
    invoiceNumber: receipt.number,
    purchaseDate: receipt.date,
    currency: receipt.currency,
    selectedItems,
    originalFilename: receipt.filename,
  };
  const extension =
    receipt.mime === "application/pdf"
      ? "pdf"
      : receipt.mime === "image/png"
        ? "png"
        : "jpg";
  return zipSync(
    {
      "purchase-summary.txt": strToU8(lines.join("\r\n")),
      "purchase-record.json": strToU8(JSON.stringify(details, null, 2)),
      ["original." + extension]: original,
    },
    { level: 0 },
  );
}
