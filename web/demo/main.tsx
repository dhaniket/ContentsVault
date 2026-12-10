import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { go, pathFor, addSample, resetDemo } from "./api.ts";
import { samples } from "./seed.ts";
import { edition } from "../theme";
import { Icon, Logo, Header } from "../components/ui";
import type { IconName } from "../components/ui";
import { Dashboard, Library } from "../pages/library";
import { Review } from "../pages/review";
import { Search } from "../pages/search";
const nav: { page: string; label: string; icon: IconName }[] = [
  { page: "overview", label: "Overview", icon: "overview" },
  { page: "documents", label: "Documents", icon: "documents" },
  { page: "purchases", label: "My purchases", icon: "purchases" },
  { page: "search", label: "Ask your vault", icon: "search" },
];
function route() {
  const [page, id] = location.hash.replace(/^#\/?/, "").split("/");
  return {
    page:
      nav.some((n) => n.page === page) || ["upload", "document"].includes(page)
        ? page
        : "overview",
    id,
  };
}
function App() {
  const [current, setRoute] = useState(route),
    [query, setQuery] = useState(""),
    [history, setHistory] = useState<string[]>([]),
    [revision, setRevision] = useState(0);
  useEffect(() => {
    document.documentElement.dataset.edition = edition;
    const update = () => {
      setRoute(route());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  const refresh = () => setRevision((x) => x + 1);
  const active = ["upload", "document"].includes(current.page)
    ? "documents"
    : current.page;
  return (
    <div className={"shell " + edition}>
      <aside className="app-nav">
        <a
          className="brand-link"
          href={pathFor("overview")}
          aria-label="ContentsVault home"
        >
          <Logo />
        </a>
        <div className="nav-caption">SAMPLE WORKSPACE</div>
        <nav aria-label="Main navigation">
          {nav.map((n) => (
            <a
              key={n.page}
              href={pathFor(n.page)}
              aria-current={active === n.page ? "page" : undefined}
              onClick={() => {
                if (n.page === "search") setQuery("");
              }}
            >
              <Icon name={n.icon} size={19} />
              <span>{n.label}</span>
            </a>
          ))}
        </nav>
        <div className="nav-bottom">
          <span className="mode-tag">
            <span className="mode-dot" /> Static demo
          </span>
          <button
            className="signout"
            onClick={() => {
              resetDemo();
              setHistory([]);
              setQuery("");
              refresh();
              go("overview");
            }}
          >
            <Icon name="clock" size={18} />
            <span>Reset sample vault</span>
          </button>
          <a
            className="signout"
            href="https://github.com/dhaniket/ContentsVault"
          >
            View source
          </a>
        </div>
      </aside>
      <main className="workspace">
        <div className="workspace-top">
          <span>
            <Icon name="shield" size={16} /> Public sample vault
          </span>
          <span>Browser-only demo</span>
        </div>
        <div className="demo-notice" role="note">
          <strong>Interactive sample vault</strong> · Synthetic invoices only.
          Search and extraction use local sample data, not Azure AI. Changes
          reset on reload. No personal uploads or sign-in.
        </div>
        {current.page === "upload" ? (
          <>
            <Header
              eyebrow="DEMO / NEW DOCUMENT"
              title="Try a sample invoice"
              description="Choose a synthetic invoice to simulate the extraction and review workflow. No file is uploaded."
            />
            <section className="panel">
              {Object.entries(samples).map(([key, s]) => (
                <div className="demo-sample" key={key}>
                  <div>
                    <strong>{s.merchant}</strong>
                    <p>
                      {s.number} · {s.items.length} items
                    </p>
                  </div>
                  <button
                    className="primary"
                    onClick={() => {
                      const id = addSample(key);
                      refresh();
                      go("document", id);
                    }}
                  >
                    Review sample
                  </button>
                </div>
              ))}
            </section>
          </>
        ) : current.page === "document" && current.id ? (
          <Review
            key={current.id + revision}
            id={current.id}
            onChange={refresh}
          />
        ) : current.page === "documents" ? (
          <Library key={"docs" + revision} />
        ) : current.page === "purchases" ? (
          <Library key={"purchases" + revision} purchases />
        ) : current.page === "search" ? (
          <Search
            key={"search" + query + revision}
            cloud={false}
            initial={query}
            history={history}
            onHistory={(q) =>
              setHistory((old) =>
                [q, ...old.filter((s) => s !== q)].slice(0, 8),
              )
            }
          />
        ) : (
          <Dashboard
            key={"overview" + revision}
            cloud={false}
            onSearch={(q) => {
              setQuery(q);
              go("search");
            }}
          />
        )}
      </main>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
