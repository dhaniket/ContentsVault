import { useEffect, useState } from "react";
import { request, post, original, docPath, go, errorText } from "../api";
import type { Receipt } from "../../src/domain.ts";
import { blankItem } from "../../src/domain.ts";
import { evidencePack } from "../evidence";
import { Header, Icon, ErrorNotice, Loading, Status } from "../components/ui";
export function Review({ id, onChange }: { id: string; onChange: () => void }) {
  const [doc, setDoc] = useState<Receipt>(),
    [err, error] = useState(""),
    [revision, setRevision] = useState(0);
  useEffect(() => {
    let active = true;
    setDoc(undefined);
    error("");
    request<Receipt>(docPath(id))
      .then((d) => {
        if (active) setDoc(d);
      })
      .catch((e) => {
        if (active) error(errorText(e));
      });
    return () => {
      active = false;
    };
  }, [id, revision]);
  return (
    <>
      <button className="text-button back" onClick={() => go("documents")}>
        ← Back to documents
      </button>
      <ErrorNotice message={err} />
      {doc ? (
        <Editor
          key={doc.id + ":" + doc.version}
          doc={doc}
          onReload={() => {
            setRevision((v) => v + 1);
            onChange();
          }}
          onDelete={() => {
            onChange();
            go("documents");
          }}
        />
      ) : (
        !err && <Loading />
      )}
    </>
  );
}
function Editor({
  doc,
  onReload,
  onDelete,
}: {
  doc: Receipt;
  onReload: () => void;
  onDelete: () => void;
}) {
  const [d, set] = useState<Receipt>(() => ({
      ...structuredClone(doc),
      items: doc.items.map((x, i) => ({
        ...x,
        sourceIndex: x.sourceIndex === undefined ? i : x.sourceIndex,
      })),
    })),
    [err, error] = useState(""),
    [busy, working] = useState(false),
    [editing, setEditing] = useState(false),
    [sel, select] = useState<number[]>(doc.items.map((_, i) => i)),
    [deleting, setDeleting] = useState(false),
    [sourcePage, setSourcePage] = useState<number | null>(null);
  const draft = doc.status === "draft",
    mutable = draft || editing;
  const field = (
    k: "merchant" | "number" | "date" | "currency",
    title: string,
  ) => (
    <label key={k}>
      {title}
      <input
        disabled={!mutable || busy}
        type={k === "date" ? "date" : "text"}
        value={d[k]}
        onChange={(e) => set({ ...d, [k]: e.target.value })}
      />
      {mutable && !d[k] && (
        <small className="field-hint">
          {k === "merchant" ? "Required" : "Not extracted — optional"}
        </small>
      )}
    </label>
  );
  async function commit() {
    working(true);
    error("");
    try {
      await post(docPath(d.id) + (draft ? "/confirm" : "/edit"), d);
      onReload();
    } catch (e) {
      error(errorText(e));
    } finally {
      working(false);
    }
  }
  async function pack() {
    working(true);
    error("");
    try {
      const res = await fetch(original(d.id));
      if (!res.ok) throw Error("Original could not be downloaded.");
      const bytes = evidencePack(
        d,
        sel,
        new Uint8Array(await res.arrayBuffer()),
      );
      const url = URL.createObjectURL(
          new Blob([new Uint8Array(bytes)], { type: "application/zip" }),
        ),
        a = document.createElement("a");
      a.href = url;
      a.download = "ContentsVault-" + d.id.slice(0, 8) + ".zip";
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
    } catch (e) {
      error(errorText(e));
    } finally {
      working(false);
    }
  }
  async function remove() {
    working(true);
    error("");
    try {
      await post(docPath(d.id) + "/delete", { version: d.version });
      onDelete();
    } catch (e) {
      error(errorText(e));
    } finally {
      working(false);
    }
  }
  return (
    <>
      <Header
        eyebrow={draft ? "DOCUMENT / REVIEW" : "DOCUMENT / VERIFIED"}
        title={doc.merchant || doc.filename}
        description={doc.filename + " · version " + doc.version}
        action={<Status status={doc.status} />}
      />
      <div className="review-layout">
        <section className="panel source-panel">
          <div className="section-heading">
            <div>
              <h2>Original document</h2>
              <small>{d.filename}</small>
            </div>
            <a
              className="text-button"
              href={original(d.id, sourcePage)}
              target="_blank"
              rel="noreferrer"
            >
              Open original <Icon name="external" size={16} />
            </a>
          </div>
          {d.mime === "application/pdf" ? (
            <iframe
              key={sourcePage ?? 0}
              title="Original PDF"
              src={original(d.id, sourcePage)}
            />
          ) : (
            <img alt="Uploaded original receipt" src={original(d.id)} />
          )}
          <div className="hint-box">
            <Icon name="file" />
            <span>
              {d.method}. {d.pages} page{d.pages !== 1 ? "s" : ""} detected.
            </span>
          </div>
        </section>
        <section className="panel review-fields">
          <div className="section-heading">
            <div>
              <h2>{mutable ? "Check purchase details" : "Purchase details"}</h2>
              <p>
                {mutable
                  ? "Correct the extracted fields against the source."
                  : "Verified records can be edited with revision history."}
              </p>
            </div>
            {!mutable && (
              <button className="secondary" onClick={() => setEditing(true)}>
                Edit details
              </button>
            )}
          </div>
          <div className="fields">
            {field("merchant", "Merchant")}
            {field("number", "Invoice number")}
            {field("date", "Purchase date")}
            {field("currency", "Currency code")}
          </div>
          <div className="section-heading item-heading">
            <h2>
              Items <span className="count-pill">{d.items.length}</span>
            </h2>
            {mutable && (
              <button
                disabled={busy || d.items.length >= 100}
                className="text-button"
                onClick={() =>
                  set({
                    ...d,
                    items: [...d.items, { ...blankItem(), sourceIndex: null }],
                  })
                }
              >
                <Icon name="plus" size={16} /> Add item
              </button>
            )}
          </div>
          {d.items.map((it, i) => (
            <div className="item" key={i}>
              <div className="item-top">
                <strong>Item {String(i + 1).padStart(2, "0")}</strong>
                {mutable && d.items.length > 1 && (
                  <button
                    className="icon-button danger"
                    aria-label={"Remove item " + (i + 1)}
                    disabled={busy}
                    onClick={() =>
                      set({ ...d, items: d.items.filter((_, j) => j !== i) })
                    }
                  >
                    <Icon name="trash" size={17} />
                  </button>
                )}
              </div>
              {!mutable && (
                <label className="check">
                  <input
                    type="checkbox"
                    checked={sel.includes(i)}
                    onChange={(e) =>
                      select(
                        e.target.checked
                          ? [...sel, i]
                          : sel.filter((j) => j !== i),
                      )
                    }
                  />{" "}
                  Include in evidence pack
                </label>
              )}
              <div className="fields">
                {(["name", "quantity", "amount", "serial"] as const).map(
                  (k) => (
                    <label key={k}>
                      {
                        {
                          name: "Item description",
                          quantity: "Quantity",
                          amount: "Line amount",
                          serial: "Serial number",
                        }[k]
                      }
                      <input
                        disabled={!mutable || busy}
                        value={it[k] ?? ""}
                        placeholder="Unrecorded"
                        type={k === "quantity" ? "number" : "text"}
                        onChange={(e) =>
                          set({
                            ...d,
                            items: d.items.map((x, j) =>
                              j === i
                                ? {
                                    ...x,
                                    [k]:
                                      k === "quantity"
                                        ? e.target.value
                                          ? Number(e.target.value)
                                          : null
                                        : e.target.value,
                                  }
                                : x,
                            ),
                          })
                        }
                      />
                    </label>
                  ),
                )}
              </div>
              {it.evidence ? (
                <details className="source-evidence">
                  <summary>
                    View source line{it.page ? " · page " + it.page : ""}
                  </summary>
                  <blockquote>{it.evidence}</blockquote>
                  {it.page && (
                    <button
                      className="text-button"
                      onClick={() => setSourcePage(it.page)}
                    >
                      Go to source page <Icon name="arrow" size={15} />
                    </button>
                  )}
                </details>
              ) : (
                <small className="field-hint">
                  No extracted source line; confirm against original.
                </small>
              )}
            </div>
          ))}
          <ErrorNotice message={err} />
          {mutable ? (
            <div className="actions">
              <button className="primary" disabled={busy} onClick={commit}>
                {busy
                  ? "Saving…"
                  : draft
                    ? "Confirm purchase"
                    : "Save revision"}{" "}
                <Icon name="check" size={17} />
              </button>
              {editing && (
                <button
                  className="secondary"
                  disabled={busy}
                  onClick={() => {
                    setEditing(false);
                    set(structuredClone(doc));
                    error("");
                  }}
                >
                  Cancel editing
                </button>
              )}
            </div>
          ) : (
            <>
              <p className="tiny">
                The evidence ZIP contains selected item records, a readable
                summary and the complete original invoice (including its other
                items).
              </p>
              <button
                className="primary"
                disabled={!sel.length || busy}
                onClick={pack}
              >
                Download evidence pack <Icon name="arrow" size={17} />
              </button>
              {doc.history?.length ? (
                <details className="history">
                  <summary>Revision history ({doc.history.length})</summary>
                  {doc.history
                    .slice()
                    .reverse()
                    .map((h) => (
                      <div key={h.version}>
                        <strong>Version {h.version}</strong>
                        <small>{new Date(h.savedAt).toLocaleString()}</small>
                        <p>
                          {h.fields.merchant} ·{" "}
                          {h.fields.number || "No invoice number"}
                        </p>
                        <ul>
                          {h.fields.items.map((item, i) => (
                            <li key={i}>
                              {item.name} · {item.amount || "Unrecorded"}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                </details>
              ) : null}
            </>
          )}
          <div className="danger-zone">
            {deleting ? (
              <>
                <strong>Delete this document and its original file?</strong>
                <p>
                  This removes the record from your vault and search. It cannot
                  be undone in the application.
                </p>
                <div className="actions">
                  <button
                    className="danger-button"
                    disabled={busy}
                    onClick={remove}
                  >
                    Delete permanently
                  </button>
                  <button
                    className="secondary"
                    disabled={busy}
                    onClick={() => setDeleting(false)}
                  >
                    Keep document
                  </button>
                </div>
              </>
            ) : (
              <button
                className="text-button danger"
                disabled={busy}
                onClick={() => setDeleting(true)}
              >
                <Icon name="trash" size={16} /> Delete document
              </button>
            )}
          </div>
        </section>
      </div>
    </>
  );
}
