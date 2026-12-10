import { useEffect, useState } from "react";
import type { Hit } from "../../src/domain.ts";
import { request, go, money, errorText } from "../api";
import type { Page, DocumentSummary, Overview } from "../api";
import {
  Header,
  Icon,
  Status,
  Pager,
  Loading,
  ErrorNotice,
  Empty,
} from "../components/ui";
import { edition } from "../theme";
export function UploadButton() {
  return (
    <button className="primary" onClick={() => go("upload")}>
      <Icon name="plus" /> Upload document
    </button>
  );
}
function DocumentRow({ doc }: { doc: DocumentSummary }) {
  return (
    <button className="document-row" onClick={() => go("document", doc.id)}>
      <span className="doc-icon">
        <Icon name="file" size={22} />
      </span>
      <span className="row-main">
        <strong>{doc.merchant || doc.filename}</strong>
        <small>
          {doc.number || doc.filename} · {doc.items.length} item
          {doc.items.length === 1 ? "" : "s"}
        </small>
      </span>
      <span className="row-date">{doc.date || "No date"}</span>
      <Status status={doc.status} />
      <Icon name="chevron" size={16} />
    </button>
  );
}
function DocumentCard({ doc }: { doc: DocumentSummary }) {
  return (
    <button className="document-card" onClick={() => go("document", doc.id)}>
      <div className="card-top">
        <span className="doc-icon">
          <Icon name="file" size={23} />
        </span>
        <Status status={doc.status} />
      </div>
      <div className="doc-card-body">
        <small>{doc.number || "DOCUMENT"}</small>
        <h3>{doc.merchant || doc.filename}</h3>
        <p>
          {doc.date || "Date unrecorded"} · {doc.items.length} items
        </p>
      </div>
      <div className="card-bottom">
        Open document <Icon name="arrow" size={17} />
      </div>
    </button>
  );
}
export function DocumentsView({
  docs,
  cards = false,
}: {
  docs: DocumentSummary[];
  cards?: boolean;
}) {
  return (
    <div className={cards ? "document-cards" : "document-table"}>
      {docs.map((doc) =>
        cards ? (
          <DocumentCard key={doc.id} doc={doc} />
        ) : (
          <DocumentRow key={doc.id} doc={doc} />
        ),
      )}
    </div>
  );
}
export function Dashboard({
  cloud,
  onSearch,
}: {
  cloud: boolean;
  onSearch: (q: string) => void;
}) {
  const [data, setData] = useState<Overview>(),
    [err, error] = useState(""),
    [q, setQ] = useState("");
  useEffect(() => {
    request<Overview>("/api/overview")
      .then(setData)
      .catch((e) => error(errorText(e)));
  }, []);
  const studio = edition === "studio";
  const search = (
    <section className="search-hero">
      <div className="hero-label">
        <Icon name="spark" size={17} />
        {cloud ? "AI-POWERED RETRIEVAL" : "LOCAL PURCHASE SEARCH"}
      </div>
      <h2>{studio ? "What are you looking for?" : "Ask your vault"}</h2>
      <p>Find a purchase by its description, merchant or invoice number.</p>
      <form
        className="hero-form"
        onSubmit={(e) => {
          e.preventDefault();
          if (q.trim()) onSearch(q.trim());
        }}
      >
        <Icon name="search" />
        <input
          aria-label="Search your vault"
          placeholder="Where is the bill for my desk screen?"
          maxLength={500}
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <button className="primary" disabled={!q.trim()}>
          Search <Icon name="arrow" size={17} />
        </button>
      </form>
      <div className="search-suggestions">
        {[
          "Find my headphones",
          "Find invoice NL-1042",
          "Find my camera lens",
        ].map((s) => (
          <button key={s} onClick={() => onSearch(s)}>
            {s}
          </button>
        ))}
      </div>
    </section>
  );
  return (
    <>
      <Header
        eyebrow={studio ? "YOUR LIBRARY" : "WORKSPACE / OVERVIEW"}
        title={studio ? "Everything you own." : "Your purchase vault"}
        description={
          studio
            ? "A thoughtful home for your receipts, invoices and proof of purchase."
            : "Manage documents, verify purchases and find your original receipts."
        }
        action={<UploadButton />}
      />
      <ErrorNotice message={err} />
      {studio && search}
      {!data && !err ? (
        <Loading />
      ) : (
        data && (
          <>
            <div className="stats-grid">
              {[
                {
                  label: "Documents",
                  value: data.documents,
                  icon: "documents" as const,
                  route: "documents",
                },
                {
                  label: "Verified purchases",
                  value: data.purchases,
                  icon: "purchases" as const,
                  route: "purchases",
                },
                {
                  label: "Awaiting review",
                  value: data.drafts,
                  icon: "clock" as const,
                  route: "documents",
                },
              ].map((s) => (
                <button
                  className="stat-card"
                  key={s.label}
                  onClick={() => go(s.route)}
                >
                  <span className="stat-icon">
                    <Icon name={s.icon} />
                  </span>
                  <span className="stat-label">{s.label}</span>
                  <strong>{s.value}</strong>
                  <Icon name="chevron" size={16} />
                </button>
              ))}
            </div>
            {!studio && search}
            {data.pending && (
              <section className="review-banner">
                <span className="review-icon">
                  <Icon name="clock" size={24} />
                </span>
                <div>
                  <small>READY FOR REVIEW</small>
                  <h3>{data.pending.merchant || data.pending.filename}</h3>
                  <p>
                    Check extracted details against the original before making
                    the purchase searchable.
                  </p>
                </div>
                <button
                  className="secondary"
                  onClick={() => go("document", data.pending!.id)}
                >
                  Review document <Icon name="arrow" size={17} />
                </button>
              </section>
            )}
            <section className="section-block">
              <div className="section-heading">
                <div>
                  <h2>Recent documents</h2>
                  <p>The latest additions to your archive.</p>
                </div>
                <button className="text-button" onClick={() => go("documents")}>
                  View all <Icon name="arrow" size={16} />
                </button>
              </div>
              {data.recent.length ? (
                <DocumentsView docs={data.recent} cards={studio} />
              ) : (
                <Empty
                  title="Your vault is empty"
                  detail="Upload an invoice or receipt to get started."
                  action={<UploadButton />}
                />
              )}
            </section>
          </>
        )
      )}
    </>
  );
}
export function Library({ purchases = false }: { purchases?: boolean }) {
  const [q, setQ] = useState(""),
    [query, setQuery] = useState(""),
    [status, setStatus] = useState("all"),
    [sort, setSort] = useState("recent"),
    [from, setFrom] = useState(""),
    [to, setTo] = useState(""),
    [page, setPage] = useState(1),
    [data, setData] = useState<Page<DocumentSummary | Hit>>(),
    [err, error] = useState(""),
    [view, setView] = useState(edition === "studio" ? "grid" : "list");
  useEffect(() => {
    const timer = setTimeout(() => {
      setQuery(q);
      setPage(1);
    }, 260);
    return () => clearTimeout(timer);
  }, [q]);
  useEffect(() => {
    let current = true;
    setData(undefined);
    error("");
    const params = new URLSearchParams({
      page: String(page),
      size: "12",
      q: query,
      status,
      sort,
      from,
      to,
    });
    request<Page<DocumentSummary | Hit>>(
      "/api/" + (purchases ? "purchases" : "documents") + "?" + params,
    )
      .then((d) => {
        if (current) setData(d);
      })
      .catch((e) => {
        if (current) error(errorText(e));
      });
    return () => {
      current = false;
    };
  }, [purchases, page, query, status, sort, from, to]);
  function reset() {
    setQ("");
    setQuery("");
    setStatus("all");
    setSort("recent");
    setFrom("");
    setTo("");
    setPage(1);
  }
  return (
    <>
      <Header
        eyebrow={purchases ? "LIBRARY / ITEMS" : "LIBRARY / DOCUMENTS"}
        title={purchases ? "My purchases" : "Document library"}
        description={
          purchases
            ? "Explore every verified line item across your invoices."
            : "Browse, filter and manage your original purchase records."
        }
        action={<UploadButton />}
      />
      <section className="filter-panel">
        <div className="filter-top">
          <label className="search-field">
            <Icon name="search" />
            <input
              aria-label={purchases ? "Filter purchases" : "Filter documents"}
              placeholder={
                purchases
                  ? "Search items, merchants or invoice numbers"
                  : "Search documents, merchants or items"
              }
              value={q}
              maxLength={180}
              onChange={(e) => setQ(e.target.value)}
            />
          </label>
          <label className="sort-field">
            <span>Sort by</span>
            <select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value);
                setPage(1);
              }}
            >
              <option value="recent">Recently added</option>
              <option value="oldest">Oldest first</option>
              <option value="merchant">Merchant A–Z</option>
            </select>
          </label>
        </div>
        <div className="filter-bottom">
          {!purchases && (
            <div className="segmented" aria-label="Document status">
              {["all", "confirmed", "draft"].map((s) => (
                <button
                  key={s}
                  aria-pressed={status === s}
                  onClick={() => {
                    setStatus(s);
                    setPage(1);
                  }}
                >
                  {s === "all"
                    ? "All"
                    : s === "confirmed"
                      ? "Verified"
                      : "Needs review"}
                </button>
              ))}
            </div>
          )}
          <div className="date-filters">
            <label>
              From{" "}
              <input
                aria-label="From date"
                type="date"
                value={from}
                onChange={(e) => {
                  setFrom(e.target.value);
                  setPage(1);
                }}
              />
            </label>
            <label>
              To{" "}
              <input
                aria-label="To date"
                type="date"
                value={to}
                onChange={(e) => {
                  setTo(e.target.value);
                  setPage(1);
                }}
              />
            </label>
            <button className="text-button" onClick={reset}>
              Reset
            </button>
          </div>
        </div>
      </section>
      <ErrorNotice message={err} />
      {!data && !err ? (
        <Loading />
      ) : (
        data && (
          <section className="section-block">
            <div className="section-heading">
              <h2>
                {data.total} {purchases ? "purchases" : "documents"}
              </h2>
              {!purchases && (
                <div className="segmented">
                  <button
                    aria-pressed={view === "list"}
                    onClick={() => setView("list")}
                  >
                    List
                  </button>
                  <button
                    aria-pressed={view === "grid"}
                    onClick={() => setView("grid")}
                  >
                    Grid
                  </button>
                </div>
              )}
            </div>
            {data.items.length ? (
              purchases ? (
                <div className="purchase-grid">
                  {(data.items as Hit[]).map((item) => (
                    <article className="purchase-card" key={item.key}>
                      <div className="card-top">
                        <span className="doc-icon">
                          <Icon name="purchases" size={21} />
                        </span>
                        <span className="status confirmed">
                          <Icon name="check" size={13} /> Verified
                        </span>
                      </div>
                      <h3>{item.name}</h3>
                      <p>
                        {item.merchant} · {item.number || "No invoice number"}
                      </p>
                      <div className="purchase-meta">
                        <strong>{money(item.amount, item.currency)}</strong>
                        <span>{item.date || "Date unrecorded"}</span>
                      </div>
                      <div className="card-bottom">
                        <button
                          className="text-button"
                          onClick={() => go("document", item.receipt)}
                        >
                          View purchase
                        </button>
                        <a
                          href={
                            "/api/documents/" +
                            item.receipt +
                            "/original" +
                            (item.page ? "#page=" + item.page : "")
                          }
                          target="_blank"
                          rel="noreferrer"
                        >
                          Original <Icon name="external" size={14} />
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <DocumentsView
                  docs={data.items as DocumentSummary[]}
                  cards={view === "grid"}
                />
              )
            ) : (
              <Empty
                title="Nothing matches this view"
                detail="Try adjusting your search or filters."
                action={
                  <button className="secondary" onClick={reset}>
                    Clear filters
                  </button>
                }
              />
            )}
            <Pager
              page={data.page}
              size={data.size}
              total={data.total}
              onPage={setPage}
            />
          </section>
        )
      )}
    </>
  );
}
