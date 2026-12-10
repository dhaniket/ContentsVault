import { useEffect, useState } from "react";
import { request, post, docPath, errorText } from "../api";
import type { Overview } from "../api";
import { Header, Icon, ErrorNotice } from "../components/ui";
export function Settings({
  cloud,
  onChange,
}: {
  cloud: boolean;
  onChange: () => void;
}) {
  const [code, setCode] = useState(""),
    [err, error] = useState(""),
    [busy, setBusy] = useState(false),
    [cleanup, setCleanup] = useState<Overview["cleanup"]>([]),
    [notice, setNotice] = useState("");
  async function load() {
    try {
      const data = await request<Overview>("/api/overview");
      setCleanup(data.cleanup);
    } catch (e) {
      error(errorText(e));
    }
  }
  useEffect(() => {
    void load();
  }, []);
  async function generate() {
    if (
      !window.confirm(
        "Generate a new one-time recovery code? Any previous code will be invalidated.",
      )
    )
      return;
    setBusy(true);
    error("");
    try {
      setCode((await post<{ code: string }>("/api/recovery-code")).code);
    } catch (e) {
      error(errorText(e));
    } finally {
      setBusy(false);
    }
  }
  async function retry(id: string, version: number) {
    setBusy(true);
    error("");
    try {
      await post(docPath(id) + "/delete", { version });
      setNotice("File cleanup completed.");
      await load();
      onChange();
    } catch (e) {
      error(errorText(e));
      await load();
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <Header
        eyebrow="ACCOUNT / SETTINGS"
        title="Workspace settings"
        description="Manage account recovery and vault data."
      />
      <div className="settings-grid">
        <section className="panel">
          <span className="stat-icon">
            <Icon name="shield" />
          </span>
          <h2>Account recovery</h2>
          <p>
            Generate a single-use recovery code while signed in to a registered
            account. Save it in a password manager; the server only stores a
            hash. It can reset your password without email delivery.
          </p>
          <button className="primary" disabled={busy} onClick={generate}>
            Generate recovery code
          </button>
          {code && (
            <div className="recovery-code">
              <strong>Save this code now</strong>
              <code>{code}</code>
              <button
                className="secondary"
                onClick={() => {
                  navigator.clipboard
                    ?.writeText(code)
                    .then(() => setNotice("Copied."))
                    .catch(() =>
                      setNotice("Select and copy the code manually."),
                    );
                }}
              >
                Copy code
              </button>
            </div>
          )}
        </section>
        <section className="panel">
          <span className="stat-icon">
            <Icon name="documents" />
          </span>
          <h2>Storage and retrieval</h2>
          <p>
            {cloud
              ? "Cloud workspace: MongoDB Atlas, private Azure Blob Storage and Azure AI services."
              : "Local workspace: files and records are stored in your configured local data directory."}
          </p>
          <div className="mode-tag">
            <Icon name="shield" size={16} />
            {cloud ? "Cloud mode" : "Local mode"}
          </div>
          <p>
            Session expiration: 12 hours. Verified edits keep the ten most
            recent previous revisions.
          </p>
        </section>
        <section className="panel">
          <h2>Pending file cleanup</h2>
          <p>
            Deleted documents are hidden from search and listings before their
            originals are removed. Retry here if cleanup previously failed.
          </p>
          {cleanup.length ? (
            cleanup.map((c) => (
              <div className="cleanup-row" key={c.id}>
                <span>{c.filename}</span>
                <button
                  disabled={busy}
                  className="secondary"
                  onClick={() => retry(c.id, c.version)}
                >
                  Retry deletion
                </button>
              </div>
            ))
          ) : (
            <p>No pending cleanup.</p>
          )}
        </section>
      </div>
      <ErrorNotice message={err} />
      {notice && (
        <div role="status" className="success-notice">
          {notice}
        </div>
      )}
    </>
  );
}
