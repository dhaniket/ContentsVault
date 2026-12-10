export type Item = {
  sourceIndex?: number | null;
  name: string;
  quantity: number | null;
  amount: string;
  serial: string;
  page: number | null;
  evidence: string;
};
export type Fields = {
  merchant: string;
  number: string;
  date: string;
  currency: string;
  items: Item[];
};
export type Receipt = Fields & {
  id: string;
  owner: string;
  filename: string;
  mime: string;
  created: string;
  status: "draft" | "confirmed";
  method: string;
  pages: number;
  version: number;
  source: Fields;
  vector?: number[];
  sha256?: string;
  deletedAt?: string;
  history?: { version: number; savedAt: string; fields: Fields }[];
  updatedAt?: string;
};
export const blankItem = (): Item => ({
  name: "",
  quantity: null,
  amount: "",
  serial: "",
  page: null,
  evidence: "",
});
export const blank = (): Fields => ({
  merchant: "",
  number: "",
  date: "",
  currency: "",
  items: [blankItem()],
});
export function clean(raw: any, original: Receipt): Fields {
  function str(x: unknown, limit: number) {
    if (typeof x !== "string" || x.length > limit)
      throw Error("A field is missing or too long.");
    return x.trim();
  }
  const merchant = str(raw.merchant, 180),
    number = str(raw.number, 100),
    date = str(raw.date, 10),
    currency = str(raw.currency, 3).toUpperCase();
  if (!merchant) throw Error("Enter the merchant before confirming.");
  if (
    date &&
    (!/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      !Number.isFinite(Date.parse(date)) ||
      new Date(date).toISOString().slice(0, 10) !== date)
  )
    throw Error("Enter a valid purchase date.");
  if (currency && !/^[A-Z]{3}$/.test(currency))
    throw Error("Use a three-letter currency code.");
  if (!Array.isArray(raw.items) || !raw.items.length || raw.items.length > 100)
    throw Error("Use 1–100 items per document.");
  const items = raw.items.map((r: any, i: number) => {
    const name = str(r.name, 220),
      amount = str(r.amount, 20),
      serial = str(r.serial, 160);
    if (!name) throw Error("Each item needs a description.");
    if (amount && !/^\d{1,12}(\.\d{1,2})?$/.test(amount))
      throw Error("Use a positive line amount with up to two decimal places.");
    if (
      r.quantity !== null &&
      (!Number.isInteger(r.quantity) || r.quantity < 1 || r.quantity > 100000)
    )
      throw Error("Quantity must be a positive integer or blank.");
    const index = r.sourceIndex === undefined ? i : r.sourceIndex;
    if (
      index !== null &&
      (!Number.isInteger(index) ||
        index < 0 ||
        index >= original.source.items.length)
    )
      throw Error("Invalid source line.");
    const source = index === null ? undefined : original.source.items[index];
    return {
      sourceIndex: index,
      name,
      amount,
      serial,
      quantity: r.quantity,
      page: source?.page ?? null,
      evidence: source?.evidence ?? "",
    };
  });
  return { merchant, number, date, currency, items };
}
export function chunks(r: Receipt) {
  return r.items.map((x, i) => ({
    key: r.id + "#" + i,
    receipt: r.id,
    item: i,
    name: x.name,
    merchant: r.merchant,
    number: r.number,
    date: r.date,
    amount: x.amount,
    currency: r.currency,
    serial: x.serial,
    quantity: x.quantity,
    page: x.page,
    source: x.evidence,
  }));
}
export type Hit = ReturnType<typeof chunks>[number];
const aliases: Record<string, string> = {
  monitor: "display",
  screen: "display",
  screens: "display",
  headset: "headphones",
  headphone: "headphones",
  mic: "microphone",
  photography: "camera",
  hub: "dock",
};
const stop = new Set(
  "a an the for from my can could you i me find show which did at on of it bill receipt document what how much pay bought cost was is and get purchase paid please desk to in do".split(
    " ",
  ),
);
export function tokens(s: string) {
  return [
    ...new Set(
      (s.toLowerCase().match(/[a-z0-9]+/g) || [])
        .filter((t) => !stop.has(t))
        .map((t) => aliases[t] || t),
    ),
  ];
}
export function score(q: string, h: Hit) {
  const exact = h.number && q.toLowerCase().includes(h.number.toLowerCase());
  const words = tokens(q),
    doc = new Set(
      tokens([h.name, h.number, h.merchant, h.serial, h.date].join(" ")),
    );
  return (exact ? 10 : 0) + words.filter((w) => doc.has(w)).length;
}
