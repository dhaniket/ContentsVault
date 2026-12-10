import type { Receipt, Hit } from "../src/domain.ts";
export type DocumentSummary = Omit<
  Receipt,
  "owner" | "vector" | "source" | "history" | "sha256" | "deletedAt"
>;
export type Overview = {
  documents: number;
  drafts: number;
  purchases: number;
  recent: DocumentSummary[];
  pending: DocumentSummary | null;
  cleanup: { id: string; filename: string; version: number }[];
};
export type Page<T> = { items: T[]; total: number; page: number; size: number };
export type Answer = { answer: string; mode: string; hits: Hit[] };
export async function request<T = any>(
  url: string,
  options?: RequestInit,
): Promise<T> {
  const res = await fetch(url, options);
  const value = await res.json();
  if (!res.ok) throw Error(value.error || "Request failed.");
  return value;
}
export const post = <T = any>(url: string, value: unknown = {}) =>
  request<T>(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(value),
  });
export const original = (id: string, page?: number | null) =>
  "/api/documents/" + id + "/original" + (page ? "#page=" + page : "");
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
export const errorText = (e: unknown) =>
  e instanceof Error ? e.message : String(e);
export const docPath = (id: string) => "/api/documents/" + id;
export function pathFor(page: string, id?: string) {
  return "#/" + page + (id ? "/" + id : "");
}
export const go = (page: string, id?: string) => {
  location.hash = pathFor(page, id);
};
