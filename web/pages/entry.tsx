import { useState } from "react";
import { post, errorText } from "../api";
import { Logo, Icon, ErrorNotice } from "../components/ui";
import { edition } from "../theme";
export function Entry({
  cloud,
  onEnter,
}: {
  cloud: boolean;
  onEnter: () => void;
}) {
  const [mode, setMode] = useState("welcome"),
    [err, error] = useState(""),
    [busy, setBusy] = useState(false),
    [notice, setNotice] = useState("");
  async function submit(path: string, body?: unknown) {
    setBusy(true);
    error("");
    try {
      await post("/api/" + path, body);
      if (path === "recover") {
        setNotice("Password reset. Sign in with your new password.");
        setMode("login");
      } else onEnter();
    } catch (e) {
      error(errorText(e));
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="entry">
      <header className="entry-header">
        <Logo />
        <span className="mode-tag">
          <Icon name="shield" size={15} />
          {cloud ? "Private cloud workspace" : "Local workspace"}
        </span>
      </header>
      <main className="landing">
        <section className="entry-copy">
          <div className="eyebrow">
            {edition === "studio"
              ? "A LIBRARY FOR EVERYTHING YOU BUY"
              : "YOUR PURCHASES. ORGANIZED."}
          </div>
          <h1>
            {edition === "studio" ? (
              <>
                Every purchase.
                <br />
                <em>A story worth keeping.</em>
              </>
            ) : (
              <>
                Find any receipt.
                <br />
                <em>In your own words.</em>
              </>
            )}
          </h1>
          <p className="intro">
            Save the original, verify the details, and retrieve proof of
            purchase whenever you need it.
          </p>
          {mode === "welcome" ? (
            <div className="entry-actions">
              {!cloud && (
                <button
                  className="primary"
                  disabled={busy}
                  onClick={() => submit("demo")}
                >
                  {busy ? "Opening…" : "Explore sample vault"}
                  <Icon name="arrow" />
                </button>
              )}
              <button
                className={cloud ? "primary" : "secondary"}
                onClick={() => setMode("register")}
              >
                Create account
              </button>
              <button className="text-button" onClick={() => setMode("login")}>
                Sign in
              </button>
            </div>
          ) : (
            <form
              className="auth"
              onSubmit={(e) => {
                e.preventDefault();
                submit(mode, Object.fromEntries(new FormData(e.currentTarget)));
              }}
            >
              <h2>
                {mode === "register"
                  ? "Create an account"
                  : mode === "recover"
                    ? "Recover account"
                    : "Welcome back"}
              </h2>
              {notice && <p role="status">{notice}</p>}
              <label>
                Email address
                <input
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                />
              </label>
              {mode === "recover" && (
                <label>
                  Saved recovery code
                  <input
                    name="code"
                    required
                    autoComplete="off"
                    minLength={48}
                    maxLength={48}
                  />
                </label>
              )}
              <label>
                {mode === "recover" ? "New password" : "Password"}
                <input
                  name="password"
                  type="password"
                  required
                  minLength={10}
                  maxLength={256}
                  autoComplete={
                    mode === "login" ? "current-password" : "new-password"
                  }
                  placeholder="At least 10 characters"
                />
              </label>
              <div className="actions">
                <button className="primary" disabled={busy}>
                  {busy
                    ? "Please wait…"
                    : mode === "recover"
                      ? "Reset password"
                      : "Continue"}
                </button>
                <button
                  type="button"
                  className="text-button"
                  onClick={() => {
                    setMode("welcome");
                    error("");
                  }}
                >
                  Back
                </button>
              </div>
              {mode === "login" && (
                <button
                  className="text-button"
                  type="button"
                  onClick={() => setMode("recover")}
                >
                  Use a recovery code
                </button>
              )}
            </form>
          )}
          <ErrorNotice message={err} />
          <div className="entry-benefits">
            <span>
              <Icon name="shield" size={16} /> Private by design
            </span>
            <span>
              <Icon name="check" size={16} /> Human-verified details
            </span>
          </div>
        </section>
        <section
          className="landing-visual"
          aria-label="Illustration of receipt search"
        >
          <div className="visual-top">
            <span>YOUR PURCHASE LIBRARY</span>
            <span>01 / 03</span>
          </div>
          <div className="mock-receipt">
            <div className="receipt-top">
              <span className="receipt-emblem">
                <Icon name="file" size={25} />
              </span>
              <span>
                ORIGINAL INVOICE
                <br />
                <strong>NL-1042</strong>
              </span>
            </div>
            <h2>Northline Electronics</h2>
            <p>18 September 2026</p>
            <div className="receipt-lines">
              <div>
                27-inch QHD display <b>₹18,500</b>
              </div>
              <div>
                Wireless keyboard <b>₹2,850</b>
              </div>
              <div>
                USB-C travel dock <b>₹4,250</b>
              </div>
            </div>
            <div className="receipt-total">
              Total <strong>₹25,600</strong>
            </div>
            <div className="barcode" />
          </div>
          <div className="mock-answer">
            <span className="spark">
              <Icon name="spark" />
            </span>
            <div>
              <small>ASK YOUR VAULT</small>
              <strong>Where is my desk screen receipt?</strong>
              <p>Found: Northline Electronics · NL-1042</p>
            </div>
          </div>
          <div className="visual-bottom">
            <Icon name="check" size={18} /> Your original. Your evidence. Always
            linked.
          </div>
        </section>
      </main>
      <footer className="entry-footer">
        ContentsVault <span>·</span> Receipt archive and evidence retrieval
      </footer>
    </div>
  );
}
