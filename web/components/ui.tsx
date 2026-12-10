import type { ReactNode } from "react";
import { edition } from "../theme";
export type IconName =
  | "logo"
  | "overview"
  | "documents"
  | "purchases"
  | "search"
  | "settings"
  | "plus"
  | "arrow"
  | "check"
  | "clock"
  | "upload"
  | "file"
  | "logout"
  | "chevron"
  | "external"
  | "trash"
  | "shield"
  | "spark"
  | "close";
const paths: Record<IconName, ReactNode> = {
  logo: (
    <>
      <path d="M6 3h9l3 3v15H6z" />
      <path d="M14 3v4h4M9 11h6m-6 4h6m-6 3h4" />
    </>
  ),
  overview: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </>
  ),
  documents: (
    <>
      <path d="M5 3h10l4 4v14H5z" />
      <path d="M14 3v5h5M8 12h8m-8 4h8" />
    </>
  ),
  purchases: (
    <>
      <path d="m3 7 9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4m-9 4v10" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m16 16 5 5" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path
        d="m9 3 6 0 .7 2.4 2.2 1.2 2.4-.6 3 5.1-1.7 1.9v2.2l1.5 1.8-3 5-2.4-.6-2.2 1.2-.6 2H9l-.7-2.3-2-1.2-2.4.5-3-5 1.6-1.9v-2L1 10l3-5 2.4.5 2-1z"
        transform="translate(2 0) scale(.83)"
      />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
  check: <path d="m5 12 4 4L19 6" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  upload: (
    <>
      <path d="M12 16V3m-5 5 5-5 5 5M4 15v5h16v-5" />
    </>
  ),
  file: (
    <>
      <path d="M6 3h9l3 3v15H6zM14 3v5h4M9 12h6m-6 4h6" />
    </>
  ),
  logout: (
    <>
      <path d="M12 4H5v16h7m-2-8h11m-5-5 5 5-5 5" />
    </>
  ),
  chevron: <path d="m9 5 7 7-7 7" />,
  external: (
    <>
      <path d="M13 4h7v7M20 4l-10 10M10 4H4v16h16v-6" />
    </>
  ),
  trash: (
    <>
      <path d="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7" />
    </>
  ),
  shield: (
    <>
      <path d="m12 3 8 3v6c0 5-4 8-8 10-4-2-8-5-8-10V6z" />
      <path d="m8 12 3 3 5-6" />
    </>
  ),
  spark: (
    <>
      <path d="m12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z" />
    </>
  ),
  close: <path d="m6 6 12 12M18 6 6 18" />,
};
export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
export function Logo() {
  return (
    <div className="logo">
      <span className="logo-mark">
        <Icon name="logo" size={21} />
      </span>
      <span>
        Contents<span className="logo-tail">Vault</span>
        <small>
          {edition === "studio"
            ? "THE PURCHASE LIBRARY"
            : "PERSONAL PURCHASE VAULT"}
        </small>
      </span>
    </div>
  );
}
export function Header({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <header className="page-heading">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {action}
    </header>
  );
}
export function ErrorNotice({ message }: { message: string }) {
  return message ? (
    <div role="alert" className="error-notice">
      {message}
    </div>
  ) : null;
}
export function Loading() {
  return (
    <div className="skeleton-wrap" role="status" aria-label="Loading">
      <span />
      <span />
      <span />
    </div>
  );
}
export function Empty({
  title,
  detail,
  action,
}: {
  title: string;
  detail: string;
  action?: ReactNode;
}) {
  return (
    <div className="empty-state">
      <div className="empty-icon">
        <Icon name="documents" size={28} />
      </div>
      <h3>{title}</h3>
      <p>{detail}</p>
      {action}
    </div>
  );
}
export function Status({ status }: { status: string }) {
  return (
    <span className={"status " + status}>
      <Icon name={status === "confirmed" ? "check" : "clock"} size={13} />
      {status === "confirmed" ? "Verified" : "Needs review"}
    </span>
  );
}
export function Pager({
  page,
  total,
  size,
  onPage,
}: {
  page: number;
  total: number;
  size: number;
  onPage: (v: number) => void;
}) {
  const pages = Math.max(1, Math.ceil(total / size));
  return (
    <div className="pager">
      <span>
        {total
          ? `${(page - 1) * size + 1}–${Math.min(page * size, total)} of ${total}`
          : "0 results"}
      </span>
      <div>
        <button
          className="secondary"
          disabled={page <= 1}
          onClick={() => onPage(page - 1)}
        >
          Previous
        </button>
        <button
          className="secondary"
          disabled={page >= pages}
          onClick={() => onPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}
