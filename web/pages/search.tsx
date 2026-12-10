import { useEffect, useRef, useState } from "react";
import { post, go, original, money, errorText } from "../api";
import type { Answer } from "../api";
import { Header, Icon, Empty, ErrorNotice, Loading } from "../components/ui";
export function Search({
  cloud,
  initial,
  history,
  onHistory,
}: {
  cloud: boolean;
  initial: string;
  history: string[];
  onHistory: (q: string) => void;
}) {
  const [q, setQ] = useState(initial),
    [result, setResult] = useState<Answer>(),
    [busy, working] = useState(false),
    [err, error] = useState("");
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    if (initial) void ask(initial);
    return () => {
      alive.current = false;
    };
  }, []);
  async function ask(question: string) {
    question = question.trim();
    if (!question || busy) return;
    setQ(question);
    working(true);
    error("");
    setResult(undefined);
    try {
      const answer = await post<Answer>("/api/search", { q: question });
      if (alive.current) {
        setResult(answer);
        onHistory(question);
      }
    } catch (e) {
      if (alive.current) error(errorText(e));
    } finally {
      if (alive.current) working(false);
    }
  }
  return (
    <>
      <Header
        eyebrow={cloud ? "RETRIEVAL / AI SEARCH" : "RETRIEVAL / LOCAL SEARCH"}
        title="Ask your vault"
        description="Search confirmed purchases and open the original evidence. Draft documents are never included."
      />
      <div className="search-layout">
        <section>
          <div className="search-hero">
            <div className="hero-label">
              <Icon name="spark" />
              {cloud
                ? "SOURCE-GROUNDED ANSWERS"
                : "KEYWORD AND SYNONYM MATCHING"}
            </div>
            <form
              className="hero-form"
              onSubmit={(e) => {
                e.preventDefault();
                void ask(q);
              }}
            >
              <Icon name="search" />
              <input
                value={q}
                maxLength={500}
                aria-label="Purchase question"
                placeholder="Where is my monitor receipt?"
                onChange={(e) => setQ(e.target.value)}
              />
              <button className="primary" disabled={!q.trim() || busy}>
                {busy ? "Searching…" : "Search"} <Icon name="arrow" size={17} />
              </button>
            </form>
            <div className="search-suggestions">
              {[
                "Find my headphones",
                "Find invoice NL-1042",
                "Where is my camera lens?",
              ].map((s) => (
                <button disabled={busy} key={s} onClick={() => ask(s)}>
                  {s}
                </button>
              ))}
            </div>
          </div>
          <ErrorNotice message={err} />
          {busy ? (
            <Loading />
          ) : result ? (
            <section className="results" aria-live="polite">
              <div className="answer-panel">
                <span className="answer-label">
                  <Icon name="spark" size={17} />
                  {result.mode}
                </span>
                <h2>{result.answer}</h2>
                <p>
                  {result.hits.length} source item
                  {result.hits.length !== 1 ? "s" : ""} found
                </p>
              </div>
              {result.hits.map((hit, i) => (
                <article className="result-card" key={hit.key}>
                  <div className="card-top">
                    <span className="source-number">
                      SOURCE {String(i + 1).padStart(2, "0")}
                    </span>
                    <strong>{money(hit.amount, hit.currency)}</strong>
                  </div>
                  <h3>{hit.name}</h3>
                  <p>
                    {hit.merchant} · {hit.number || "No invoice number"} ·{" "}
                    {hit.date || "No date"}
                  </p>
                  {hit.source && <blockquote>{hit.source}</blockquote>}
                  <div className="card-bottom">
                    <button
                      className="text-button"
                      onClick={() => go("document", hit.receipt)}
                    >
                      View purchase <Icon name="chevron" size={16} />
                    </button>
                    <a
                      href={original(hit.receipt, hit.page)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Original{hit.page ? " · page " + hit.page : ""}{" "}
                      <Icon name="external" size={16} />
                    </a>
                  </div>
                </article>
              ))}
              {!result.hits.length && (
                <Empty
                  title="No source matches"
                  detail="Try a merchant name, item description or invoice number."
                />
              )}
            </section>
          ) : (
            <section className="panel">
              <Empty
                title="Search your verified records"
                detail="Start with a question above. Results will link back to the receipt or invoice."
              />
            </section>
          )}
        </section>
        <aside className="search-side panel">
          <h2>Recent searches</h2>
          <p>Available for this signed-in session.</p>
          {history.length ? (
            history.map((s) => (
              <button
                disabled={busy}
                className="history-link"
                key={s}
                onClick={() => ask(s)}
              >
                <Icon name="clock" size={16} />
                <span>{s}</span>
                <Icon name="chevron" size={14} />
              </button>
            ))
          ) : (
            <p className="tiny">Your recent questions will appear here.</p>
          )}
          <div className="hint-box">
            <Icon name="shield" />
            <span>
              Only your verified records can be retrieved. Always verify
              generated answers against the original.
            </span>
          </div>
        </aside>
      </div>
    </>
  );
}
