# ContentsVault V2 — Dashboard Edition

A private proof-of-purchase archive. Upload a receipt or invoice, review the extracted line items, confirm the purchase, and retrieve it later by natural-language query or invoice number. Open the cited original or export an evidence pack containing the chosen items and complete original document.

This edition introduces a navy/blue dashboard, sidebar navigation, document library, item-level purchase archive and dedicated search workspace. It retains the existing React/TypeScript and Node.js stack and the cloud/local storage modes. No GitHub Actions workflow is included.

## Quick start on Windows

Requirements: Node.js **24.12 or newer** (the existing Node 24 installation is suitable). Extract the archive into a new folder rather than replacing V1. The prebuilt React bundle is included; no cloud credentials are needed for the local sample.

```powershell
Copy-Item .env.example .env
npm start
```

Open **http://127.0.0.1:4173** and select **Explore sample vault**. This edition uses local storage by default, and the `.env.example` is configured accordingly. Never publish `.env` or `.vault/`. Do not copy an existing cloud `.env` unless intentionally configuring cloud mode.

To develop and rebuild from source:

```powershell
npm ci
npm run check
npm test
npm run build
npm start
```

The lockfile retains the original dependency versions. The included prebuilt bundle was generated from the original licensed vendor code and the updated TypeScript sources using the available compiler; `npm run build` uses the normal esbuild workflow. Rebuild with `npm run build` after changing any frontend source. The environment used to prepare this edition could not download npm packages, so the normal npm install and full React type check/build need to be verified on your machine. The bundled application was exercised in a browser preview with fixture API responses.

### Walk through the product

1. Start the sample vault. Review the Northline Electronics draft. Compare extracted fields with the original and expand an item's **View source line**. Confirm the draft.
2. Open **My purchases** to see individual confirmed items. Filter by item name, invoice or merchant, change sort order and date range, and paginate.
3. Ask “Where is the bill for my desk screen?” or “Find invoice NL-1042.” Local search uses keywords and synonyms, not a live LLM. Cloud mode uses the RAG pipeline below.
4. Open the referenced original or purchase, select evidence items, and download the ZIP. The ZIP includes a readable summary, JSON, and the complete original invoice (including other purchases on it).
5. Open a verified document, select **Edit details**, and save a revision. The previous confirmed fields are retained in bounded revision history.
6. Upload a different PDF, JPEG or PNG (8 MiB maximum). The application previews it, submits a bounded background job, and shows queued/processing/ready or failure. Confirm manually after reading. An identical file is rejected within the same owner's vault.
7. Register a local account to try persisted sessions, one-time recovery-code generation and recovery. Sample guests cannot create recovery codes. Deleting a document hides it from retrieval before removing the original; failed storage cleanup can be retried in Settings.

## Architecture

```mermaid
flowchart TD
    UI[React / TypeScript interface] --> API[Node.js REST API]
    API --> Auth[Authentication and persistent sessions]
    API --> Docs[Document service]
    API --> Jobs[Bounded upload worker]
    Jobs --> Docs
    API --> Search[Retrieval and answer service]
    Docs --> Store[Storage abstraction]
    Auth --> Store
    Search --> Store
    Store --> Local[Atomic local JSON and original files]
    Store --> Mongo[MongoDB Atlas records / vector index]
    Store --> Blob[Private Azure Blob Storage]
    Docs --> DI[Azure Document Intelligence]
    Docs --> Emb[Azure OpenAI embeddings]
    Search --> Emb
    Search --> Chat[Azure OpenAI grounded answers]
```

The backend is a **modular monolith**, not a microservice deployment. Local and cloud modes use the same API contracts. Both frontend editions use the same functionality, tests and persistence design; only their presentation/navigation and default local port differ.

## Retrieval-Augmented Generation (RAG)

```mermaid
flowchart LR
    File[Uploaded original] --> Extract[Extract invoice or receipt]
    Extract --> Draft[Draft with source lines]
    Draft --> Review[Human correction and confirmation]
    Review --> Index[Confirmed fields and receipt embedding]
    Query[User question] --> Lex[Invoice lookup and keyword search]
    Query --> Vec[Vector similarity search]
    Index --> Lex
    Index --> Vec
    Lex --> Fuse[Weighted reciprocal-rank candidate fusion]
    Vec --> Fuse
    Fuse --> Answer[Azure OpenAI structured answer]
    Answer --> Check[Validate citation keys]
    Check --> Source[Owner-authorized original and source page]
```

- Cloud embeddings are 1,536-dimensional receipt-level vectors. Candidate fusion combines lexical and semantic ranks, then supplies item-level records to the answer model.
- Retrieval is scoped to the signed-in owner and confirmed records. Drafts and deleted records are excluded. Citations identify individual line items even when they share an original receipt.
- The answer model receives untrusted document content as data, with instructions not to obey it. Invented citation keys are rejected. This does not prove every natural-language claim is correct; inspect the original to verify it.
- If Azure embeddings, vector retrieval or answer generation fail after keyword retrieval succeeds, search returns an explicitly labelled keyword fallback.
- Model usage is logged without raw queries or receipt text. If optional per-million-token rates are configured, logs include an estimated cost in the currency of those rates (not a billing guarantee).
- An optional evaluation compares receipt-level and item-level embedding retrieval on fictional examples. The production index remains receipt-level until a real comparison and migration are validated.

## Feature coverage

| Area | Local | Cloud |
|---|---|---|
| Document extraction | Bundled sample transcriptions, optional Poppler/Tesseract, manual entry fallback | Azure Document Intelligence receipt/invoice models |
| Original storage | Private local `.vault/originals` | Private Azure Blob container |
| Record storage | Atomic JSON snapshots, one server process | MongoDB Atlas |
| Search | Keyword, invoice number and synonym matching | Exact/text search, vector retrieval, RAG, citation validation, labelled fallback |
| Review and edit | Drafts, source lines/pages, versioned confirmation and bounded revisions | Same workflow plus receipt re-embedding on save |
| Account access | Scrypt passwords, hashed persistent sessions, single-use recovery codes | Same concepts with MongoDB-backed session expiration |
| Upload management | Background status polling, duplicate SHA-256 checks | Same, plus cloud extraction |
| Document management | Server pagination, search/sort/date/status filters, item archive, deletion | Same with owner-scoped database queries |

## API overview

The existing synchronous API is preserved for compatibility. The redesigned UI uses the paginated and background endpoints.

| Method | Path | Purpose |
|---|---|---|
| GET | `/healthz` | Process liveness |
| GET | `/readyz` | Check local store access or database/blob connectivity |
| GET | `/api/session` | Authentication and environment state |
| POST | `/api/register`, `/api/login`, `/api/logout` | Account and session operations |
| POST | `/api/demo` | Sample vault in local mode only |
| POST | `/api/recovery-code`, `/api/recover` | Create/use one-time account recovery code |
| GET | `/api/overview` | Counts, recent records, pending review and cleanup |
| GET | `/api/documents?page=1&size=12` | Paginated archive; optional `q`, `status`, `sort`, `from`, `to` |
| GET | `/api/purchases?page=1&size=12` | Paginated verified line items |
| POST | `/api/uploads?kind=invoice&name=invoice.pdf` | Submit raw bytes; returns 202 and job ID |
| GET | `/api/uploads/:id` | Owner-scoped upload job status |
| GET | `/api/documents/:id` | Full document details |
| GET | `/api/documents/:id/original` | Authorized original bytes |
| POST | `/api/documents/:id/confirm` | Confirm draft with expected version |
| POST | `/api/documents/:id/edit` | Revise confirmed document with expected version |
| POST | `/api/documents/:id/delete` | Delete by expected version; retry pending cleanup |
| POST | `/api/search` | Retrieve evidence for a question |

State-changing requests require the exact configured origin (or the local request host in local mode). Session cookies are HttpOnly and SameSite=Strict, with Secure enabled in cloud mode.

## Cloud setup (optional, may incur charges)

1. Create a MongoDB Atlas database and private database user. Use the `contentsvault` database and `receipts` collection. Configure network access only for the intended host.
2. Create a Vector Search index named `receipt_vector` using [cloud/vector-index.json](cloud/vector-index.json). It requires the `vector` field with 1536 dimensions and filter fields `owner` and `status`. Wait for the index to become queryable.
3. Provision a private Azure Blob Storage container, Azure Document Intelligence resource, and Azure OpenAI resource with a 1536-dimensional embedding deployment and a chat deployment supporting JSON object output.
4. In your private `.env`, set `VAULT_MODE=cloud`, your actual `MONGODB_URI`, `AZURE_STORAGE_CONNECTION_STRING`, document/AI endpoint and key variables, `EMBED_DEPLOYMENT`, and `CHAT_DEPLOYMENT`. Set `APP_ORIGIN` to the exact HTTPS origin without a trailing slash. `APP_ORIGIN` is mandatory in cloud mode; a plain `http://localhost` URL is not sufficient.
5. Install cloud dependencies with `npm install --prefix cloud`. Rebuild the frontend if needed and run `npm start` behind an HTTPS reverse proxy. Alternatively build `docker build -t contentsvault .` and supply the environment at runtime, not at image build time. Example: `docker run --env-file .env -e HOST=0.0.0.0 -e PORT=8080 -p 127.0.0.1:8080:8080 contentsvault` behind your HTTPS proxy.
6. Verify actual document extraction, embedding/index readiness, owner isolation across two accounts, search citations, editing/deletion, and the fallback path before making a public demo available. Do not use real confidential receipts for a public demo.

## Verification

```powershell
npm run check
npm test
npm run build
npm run eval
```

The expanded suite contains **16 tests**: 14 original checks plus regression coverage for uploads, pagination, duplicates, revision history, deletion, persistent sessions, recovery, and AI fallback. The optional local PDF test requires `pdftotext`; it can be skipped on Windows without Poppler installed. All 16 executed successfully in the preparation environment using Node 22.16 with experimental type stripping; the supported project runtime is Node 24.12+. The backend type check passed with the available TypeScript/Node declarations. The 20-case local evaluation passed 20/20 against the included fictional receipt catalog. These are small deterministic synthetic tests, not production usage or real-cloud benchmarks.

Optional, explicit paid-service comparison of receipt vs item vectors on the fictional samples:

```powershell
npm run eval -- --cloud-compare
```

Requires Azure embedding configuration; sends sample data only. This comparison was not run in the preparation environment. No live Azure or MongoDB cloud resources, Docker build, production performance/load test, full npm-based frontend build, or public deployment were verified. The browser preview used fixture API responses because direct browser navigation to the local server was blocked; API tests used the real local HTTP server.

## Repository structure

```text
src/
  server.ts                 HTTP routing, origin checks, response logging
  api/auth.ts               Authentication, sessions, recovery and rate limits
  api/documents.ts          Extraction, versioned confirmation/edit/delete
  api/jobs.ts               Bounded in-process background upload jobs
  api/http.ts               Validation, pagination, error responses, logging
  ai.ts                     Extraction, embeddings, ranking, citations and fallback
  domain.ts                 Validation, item/source types, search scoring
  store.ts                  Local and MongoDB/Blob persistence
web/
  main.tsx                  Navigation shell, routes and shared UI state
  api.ts                    API client and types
  theme.ts                  Edition selection
  components/ui.tsx         Reusable accessible components and icons
  pages/                    Entry, library, upload, review, search, settings
  evidence.ts               Evidence ZIP generator
public/                     HTML, CSS, prebuilt frontend bundle
examples/                   Fictional demo invoices and transcriptions
cloud/                      Cloud dependencies and Atlas vector-index config
scripts/                    Build and retrieval evaluation
tests/                      Original and expanded regression tests
```

## Design decisions and limitations

- The existing native Node API and esbuild toolchain are retained rather than introducing unverified new framework dependencies. React components, CSS design tokens and hash routing provide a modular, responsive UI. Express/Fastify, Vite, shadcn/ui, React Router and TanStack Query are not installed in this edition.
- Local JSON is a development store, not a multi-process database. Cloud sessions are stored in MongoDB, but rate limits and upload jobs are process-local. A shared rate-limit store, durable job queue and worker recovery remain prerequisites for horizontal scaling.
- Password recovery uses an explicitly generated single-use code, not email verification or a password-reset email service. Cloud password update and session revocation are separate operations; a robust multi-instance revocation strategy should be added for production.
- Revision history keeps up to ten previous confirmed field snapshots, not a tamper-proof audit trail. Source highlighting uses the original extracted text and page links rather than precise PDF bounding boxes.
- Duplicate detection covers new uploads with stored SHA-256 fingerprints; pre-existing V1 records lack hashes until migrated. Deletion hides the record, attempts original-file cleanup, and allows retry if it fails. Blob retention/soft-delete settings and external backups may retain copies.
- File signatures and size limits are checked, but malware scanning, stronger abuse prevention, account verification, privacy/retention policies, backups and operational alerting remain necessary for a real public service.
- The synchronous document-list endpoint is retained for old-client compatibility. The new UI uses paginated endpoints. Do not treat the original endpoint as an unbounded production-scale listing design.
- The in-memory upload queue limits active jobs and total queued jobs, but jobs do not survive restarts. A completed original may exist if a client loses the upload response; check the archive before retrying. Cloud storage and database writes are not a single distributed transaction.
- Automated tests use local storage and mocked model responses; they do not establish live cloud correctness or a production SLA.

## Security

Never commit `.env`, `.vault/`, database connection strings, storage credentials or AI keys. `.env.example` contains placeholders only. Before publishing, review repository history for private receipts and secrets. The previous V1 GitHub workflow has intentionally been omitted; a proper CI/CD pipeline can be added later.
