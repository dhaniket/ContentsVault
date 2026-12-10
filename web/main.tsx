import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { request, post, go, errorText, pathFor } from "./api";
import { edition } from "./theme";
import { Icon, Logo, ErrorNotice, Loading } from "./components/ui";
import type { IconName } from "./components/ui";
import { Entry } from "./pages/entry";
import { Dashboard, Library } from "./pages/library";
import { Upload } from "./pages/upload";
import { Review } from "./pages/review";
import { Search } from "./pages/search";
import { Settings } from "./pages/settings";
const navItems: {
  page: string;
  label: string;
  studioLabel: string;
  icon: IconName;
}[] = [
  {
    page: "overview",
    label: "Overview",
    studioLabel: "Home",
    icon: "overview",
  },
  {
    page: "documents",
    label: "Documents",
    studioLabel: "Documents",
    icon: "documents",
  },
  {
    page: "purchases",
    label: "My purchases",
    studioLabel: "Purchases",
    icon: "purchases",
  },
  {
    page: "search",
    label: "Ask your vault",
    studioLabel: "Search",
    icon: "search",
  },
  {
    page: "settings",
    label: "Settings",
    studioLabel: "Settings",
    icon: "settings",
  },
];
function route() {
  const [page, id] = location.hash.replace(/^#\/?/, "").split("/");
  return {
    page:
      navItems.some((n) => n.page === page) ||
      ["upload", "document"].includes(page)
        ? page
        : "overview",
    id,
  };
}
function Vault({ cloud, onExit }: { cloud: boolean; onExit: () => void }) {
  const [current, setRoute] = useState(route),
    [query, setQuery] = useState(""),
    [history, setHistory] = useState<string[]>([]),
    [err, error] = useState(""),
    [revision, setRevision] = useState(0),
    [notice, setNotice] = useState("");
  useEffect(() => {
    const update = () => {
      setRoute(route());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(""), 4000);
    return () => clearTimeout(timer);
  }, [notice]);
  const refresh = () => setRevision((x) => x + 1);
  const markChanged = () => {
    refresh();
    setNotice("Vault updated successfully.");
  };
  function find(q: string) {
    setQuery(q);
    go("search");
  }
  async function logout() {
    try {
      await post("/api/logout");
      location.hash = "";
      onExit();
    } catch (e) {
      error(errorText(e));
    }
  }
  const active = ["upload", "document"].includes(current.page)
    ? "documents"
    : current.page;
  const navigation = (
    <nav aria-label="Main navigation">
      {navItems.map((n) => (
        <a
          key={n.page}
          href={pathFor(n.page)}
          aria-current={active === n.page ? "page" : undefined}
          onClick={() => {
            if (n.page === "search") setQuery("");
          }}
        >
          <Icon name={n.icon} size={19} />
          <span>{edition === "studio" ? n.studioLabel : n.label}</span>
        </a>
      ))}
    </nav>
  );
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
        <div className="nav-caption">
          {edition === "studio" ? "" : "WORKSPACE"}
        </div>
        {navigation}
        <div className="nav-bottom">
          <span className="mode-tag">
            <span className="mode-dot" />
            {cloud ? "Cloud workspace" : "Local workspace"}
          </span>
          <button className="signout" onClick={logout}>
            <Icon name="logout" size={18} /> <span>Sign out</span>
          </button>
        </div>
      </aside>
      <main className="workspace">
        <div className="workspace-top">
          <span>
            <Icon name="shield" size={16} /> Private purchase archive
          </span>
          <span>{cloud ? "Cloud mode" : "Local mode"}</span>
        </div>
        <ErrorNotice message={err} />
        {current.page === "upload" ? (
          <Upload cloud={cloud} onDone={markChanged} />
        ) : current.page === "document" && current.id ? (
          <Review id={current.id} onChange={markChanged} />
        ) : current.page === "documents" ? (
          <Library key={"docs" + revision} />
        ) : current.page === "purchases" ? (
          <Library key={"purchases" + revision} purchases />
        ) : current.page === "search" ? (
          <Search
            key={"search" + query}
            cloud={cloud}
            initial={query}
            history={history}
            onHistory={(q) =>
              setHistory((old) =>
                [q, ...old.filter((s) => s !== q)].slice(0, 8),
              )
            }
          />
        ) : current.page === "settings" ? (
          <Settings cloud={cloud} onChange={refresh} />
        ) : (
          <Dashboard
            key={"overview" + revision}
            cloud={cloud}
            onSearch={find}
          />
        )}
      </main>
      {notice && (
        <div className="toast" role="status">
          <Icon name="check" />
          {notice}
        </div>
      )}
    </div>
  );
}
function App() {
  const [session, setSession] = useState<{
      cloud: boolean;
      signedIn: boolean;
    }>(),
    [err, error] = useState("");
  useEffect(() => {
    document.documentElement.dataset.edition = edition;
    request("/api/session")
      .then(setSession)
      .catch((e) => error(errorText(e)));
  }, []);
  if (!session)
    return (
      <main className="boot">
        <Logo />
        {err ? <ErrorNotice message={err} /> : <Loading />}
      </main>
    );
  return session.signedIn ? (
    <Vault
      cloud={session.cloud}
      onExit={() => setSession({ ...session, signedIn: false })}
    />
  ) : (
    <Entry
      cloud={session.cloud}
      onEnter={() => {
        go("overview");
        setSession({ ...session, signedIn: true });
      }}
    />
  );
}
createRoot(document.getElementById("root")!).render(<App />);
