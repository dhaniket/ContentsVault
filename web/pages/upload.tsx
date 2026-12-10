import { useEffect, useRef, useState } from "react";
import { request, go, errorText } from "../api";
import type { Receipt } from "../../src/domain.ts";
import { Header, Icon, ErrorNotice } from "../components/ui";
type Job = {
  id: string;
  state: "queued" | "processing" | "ready" | "failed";
  document?: Receipt;
  error?: string;
};
export function Upload({
  cloud,
  onDone,
}: {
  cloud: boolean;
  onDone: () => void;
}) {
  const [file, setFile] = useState<File>(),
    [kind, setKind] = useState("invoice"),
    [drag, setDrag] = useState(false),
    [err, error] = useState(""),
    [busy, setBusy] = useState(false),
    [job, setJob] = useState<Job>(),
    [preview, setPreview] = useState("");
  const alive = useRef(true),
    picker = useRef<HTMLInputElement>(null);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);
  useEffect(() => {
    if (!file) {
      setPreview("");
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);
  function choose(f?: File) {
    if (!f) return;
    error("");
    if (f.size > 8 * 1024 * 1024) {
      error("Choose a file under 8 MiB.");
      return;
    }
    if (!/\.(pdf|png|jpe?g)$/i.test(f.name)) {
      error("Choose a PDF, PNG or JPEG.");
      return;
    }
    setFile(f);
  }
  async function upload() {
    if (!file || busy) return;
    setBusy(true);
    error("");
    setJob(undefined);
    try {
      const p = new URLSearchParams({ kind, name: file.name });
      let current = await request<Job>("/api/uploads?" + p, {
        method: "POST",
        body: file,
      });
      while (alive.current) {
        setJob(current);
        if (current.state === "ready") {
          onDone();
          go("document", current.document!.id);
          return;
        }
        if (current.state === "failed")
          throw Error(current.error || "Document processing failed.");
        await new Promise((r) => setTimeout(r, 750));
        if (!alive.current) return;
        current = await request<Job>("/api/uploads/" + current.id);
      }
    } catch (e) {
      if (alive.current) error(errorText(e));
    } finally {
      if (alive.current) setBusy(false);
    }
  }
  return (
    <>
      <Header
        eyebrow="LIBRARY / NEW DOCUMENT"
        title="Upload a receipt or invoice"
        description="Keep the original safe. Review extracted information before confirming your purchases."
      />
      <div className="upload-layout">
        <section className="panel">
          <h2>1. Choose a document</h2>
          <p>One receipt or invoice per file, up to 8 MiB.</p>
          <input
            ref={picker}
            className="visually-hidden"
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            disabled={busy}
            onChange={(e) => choose(e.target.files?.[0])}
          />
          <button
            className={"drop-zone " + (drag ? "dragging" : "")}
            disabled={busy}
            onClick={() => picker.current?.click()}
            onDragOver={(e) => {
              e.preventDefault();
              if (!busy) setDrag(true);
            }}
            onDragLeave={() => setDrag(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDrag(false);
              if (!busy) choose(e.dataTransfer.files[0]);
            }}
          >
            <span className="upload-icon">
              <Icon name="upload" size={29} />
            </span>
            <strong>
              {file ? "Choose another file" : "Click to browse or drop a file"}
            </strong>
            <span>PDF, JPEG, PNG · 8 MiB maximum</span>
          </button>
          {file && (
            <div className="selected-file">
              <Icon name="file" />
              <span>
                <strong>{file.name}</strong>
                <small>{(file.size / 1024).toFixed(1)} KiB</small>
              </span>
              <button
                className="icon-button"
                aria-label="Remove selected file"
                disabled={busy}
                onClick={() => setFile(undefined)}
              >
                <Icon name="close" />
              </button>
            </div>
          )}
          <h2>2. Document type</h2>
          <label className="field">
            Type
            <select
              disabled={busy}
              value={kind}
              onChange={(e) => setKind(e.target.value)}
            >
              <option value="invoice">Invoice</option>
              <option value="receipt">Receipt</option>
            </select>
          </label>
          <ErrorNotice message={err} />
          {busy && (
            <div className="upload-progress" role="status">
              <span className="spinner" />
              <div>
                <strong>
                  {job?.state === "queued"
                    ? "Queued for processing"
                    : job?.state === "processing"
                      ? "Reading document"
                      : "Uploading file"}
                </strong>
                <p>Keep this tab open to continue to review.</p>
              </div>
            </div>
          )}
          <div className="actions">
            <button
              className="primary"
              disabled={!file || busy}
              onClick={upload}
            >
              {busy ? "Processing…" : "Upload and read"}{" "}
              <Icon name="arrow" size={17} />
            </button>
            <button
              className="secondary"
              disabled={busy}
              onClick={() => go("documents")}
            >
              Cancel
            </button>
          </div>
        </section>
        <section className="panel preview-panel">
          <h2>File preview</h2>
          {preview ? (
            /\.pdf$/i.test(file?.name || "") ? (
              <iframe title="Selected PDF preview" src={preview} />
            ) : (
              <img alt="Selected receipt preview" src={preview} />
            )
          ) : (
            <div className="preview-empty">
              <Icon name="documents" size={48} />
              <p>Your document preview will appear here.</p>
            </div>
          )}
          <div className="hint-box">
            <Icon name="shield" />
            <span>
              {cloud
                ? "Azure Document Intelligence reads the file. Your original is stored privately."
                : "Local mode uses sample transcriptions or optional installed extraction tools. Unreadable fields can be entered manually."}
            </span>
          </div>
        </section>
      </div>
    </>
  );
}
