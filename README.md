# ContentsVault

**A private, AI-powered proof-of-purchase vault with document extraction, hybrid retrieval and source-grounded answers.**

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white) ![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB) ![Node.js](https://img.shields.io/badge/Node.js-24-339933?logo=node.js&logoColor=white) ![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white) ![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)

ContentsVault helps users organise receipts and invoices, verify individual purchases and retrieve proof of purchase without remembering filenames or exact product descriptions. Ask a natural-language question, inspect the matching evidence and open the original document or export an evidence pack.

It is designed for personal record keeping, warranty claims, purchase verification and insurance documentation. The application supports a self-contained local mode and an optional cloud mode integrating Azure AI services and MongoDB Atlas.

## Live Interactive Demo

[![Live Demo](https://img.shields.io/badge/Live_Demo-ContentsVault-2563EB?style=for-the-badge)](https://dhaniket.github.io/ContentsVault/)

Explore ContentsVault using an interactive Sample Vault with synthetic
receipts, purchase records, search, document previews and simulated AI answers.

No registration or API credentials required.

The complete Azure-powered application is available through Docker Compose.

## Key features

- **Document workspace:** responsive dashboard, drag-and-drop upload, document preview, background processing and status tracking.
- **Purchase archive:** verified line items, pagination, search, filters, sorting and date ranges.
- **Human-in-the-loop extraction:** review and correct extracted fields before indexing purchases for retrieval.
- **Hybrid retrieval and RAG:** invoice lookup, keyword search, vector similarity, ranked candidate fusion and source-linked answers in cloud mode.
- **Evidence export:** download selected purchase details alongside the original document in a ZIP archive.
- **Data integrity:** SHA-256 duplicate detection, optimistic concurrency control, bounded revision history and retryable deletion cleanup.
- **Account security:** persistent sessions, owner-scoped access and single-use recovery codes.
- **Operational tooling:** structured logs, health/readiness endpoints, automated tests and Docker packaging.

## Technology stack

| Layer               | Technologies                                                                    |
| ------------------- | ------------------------------------------------------------------------------- |
| Frontend            | React, TypeScript, CSS, hash-based navigation                                   |
| Backend             | Node.js 24, TypeScript, native HTTP REST API                                    |
| Local persistence   | JSON snapshots and original document files                                      |
| Cloud persistence   | MongoDB Atlas, Azure Blob Storage                                               |
| Document extraction | Azure Document Intelligence; optional local PDF/OCR tools                       |
| AI and retrieval    | Azure OpenAI, 1,536-dimensional embeddings, Atlas Vector Search, hybrid ranking |
| Build and quality   | esbuild, TypeScript compiler, Node.js test runner                               |
| Packaging           | Multi-stage Docker build, non-root runtime                                      |

## Quick start

**Requirements:** Git, Node.js 24.12 or newer, npm. Docker Desktop is optional.

```powershell
git clone https://github.com/dhaniket/ContentsVault.git
cd ContentsVault
Copy-Item .env.example .env
npm ci
npm run build
npm start
```

Open [http://127.0.0.1:4173](http://127.0.0.1:4173) and select **Explore sample vault**. The included fictional documents let you explore the workflow without cloud credentials. For an existing checkout, preserve your current `.env` rather than overwriting it.

Local search uses keywords and synonyms, not live Azure OpenAI. Automatic extraction for arbitrary uploaded files depends on available local extraction tools or configured cloud services; manual review and entry remain available.

## Run with Docker — standalone local mode

Build the image from the repository root:

```powershell
docker build -t contentsvault:v2 .
docker volume create contentsvault-data
docker run -d --name contentsvault -p 127.0.0.1:8080:8080 -e VAULT_MODE=local -e VAULT_DATA=/app/data -v contentsvault-data:/app/data contentsvault:v2
```

Open [http://localhost:8080](http://localhost:8080). The image is configured for cloud mode by default, overridden here at runtime. The named volume persists accounts, records and original files independently of the container. The runtime uses the non-root `node` account; the updated Dockerfile prepares `/app/data` with appropriate ownership for a fresh named volume.

Check liveness, readiness and logs:

```powershell
docker logs contentsvault
Invoke-RestMethod http://localhost:8080/healthz
Invoke-RestMethod http://localhost:8080/readyz
```

To stop and remove the container without deleting its data:

```powershell
docker stop contentsvault
docker rm contentsvault
```

Repeat the original `docker run` command with the same volume to restore the stored data. Do not remove the named volume unless you intend to delete its data. Older volumes created with incorrect ownership may require a one-time ownership correction.

## Product walkthrough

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
    UI["React / TypeScript interface"] --> API["Node.js REST API"]
    API --> Auth["Authentication and persistent sessions"]
    API --> Docs["Document service"]
    API --> Jobs["Bounded upload worker"]
    Jobs --> Docs
    API --> Search["Retrieval and answer service"]
    Docs --> Store["Storage abstraction"]
    Auth --> Store
    Search --> Store
    Store --> Local["Atomic local JSON and original files"]
    Store --> Mongo["MongoDB Atlas records / vector index"]
    Store --> Blob["Private Azure Blob Storage"]
    Docs --> DI["Azure Document Intelligence"]
    Docs --> Emb["Azure OpenAI embeddings"]
    Search --> Emb
    Search --> Chat["Azure OpenAI grounded answers"]
```

The backend is a **modular monolith**, not a microservice deployment. Local and cloud modes use the same API contracts. The React frontend uses a dashboard-oriented layout with dedicated document, purchase and search workspaces.

## Retrieval-Augmented Generation (RAG)

```mermaid
flowchart LR
    File["Uploaded original"] --> Extract["Extract invoice or receipt"]
    Extract --> Draft["Draft with source lines"]
    Draft --> Review["Human correction and confirmation"]
    Review --> Index["Confirmed fields and receipt embedding"]
    Query["User question"] --> Lex["Invoice lookup and keyword search"]
    Query --> Vec["Vector similarity search"]
    Index --> Lex
    Index --> Vec
    Lex --> Fuse["Weighted reciprocal-rank candidate fusion"]
    Vec --> Fuse
    Fuse --> Answer["Azure OpenAI structured answer"]
    Answer --> Check["Validate citation keys"]
    Check --> Source["Owner-authorized original and source page"]
```

- Cloud embeddings are 1,536-dimensional receipt-level vectors. Candidate fusion combines lexical and semantic ranks, then supplies item-level records to the answer model.
- Retrieval is scoped to the signed-in owner and confirmed records. Drafts and deleted records are excluded. Citations identify individual line items even when they share an original receipt.
- The answer model receives untrusted document content as data, with instructions not to obey it. Invented citation keys are rejected. This does not prove every natural-language claim is correct; inspect the original to verify it.
- If Azure embeddings, vector retrieval or answer generation fail after keyword retrieval succeeds, search returns an explicitly labelled keyword fallback.
- Model usage is logged without raw queries or receipt text. If optional per-million-token rates are configured, logs include an estimated cost in the currency of those rates (not a billing guarantee).
- An optional evaluation compares receipt-level and item-level embedding retrieval on fictional examples. The production index remains receipt-level until a real comparison and migration are validated.

## Feature coverage

| Area                | Local                                                                            | Cloud                                                                            |
| ------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Document extraction | Bundled sample transcriptions, optional Poppler/Tesseract, manual entry fallback | Azure Document Intelligence receipt/invoice models                               |
| Original storage    | Private local `.vault/originals`                                                 | Private Azure Blob container                                                     |
| Record storage      | Atomic JSON snapshots, one server process                                        | MongoDB Atlas                                                                    |
| Search              | Keyword, invoice number and synonym matching                                     | Exact/text search, vector retrieval, RAG, citation validation, labelled fallback |
| Review and edit     | Drafts, source lines/pages, versioned confirmation and bounded revisions         | Same workflow plus receipt re-embedding on save                                  |
| Account access      | Scrypt passwords, hashed persistent sessions, single-use recovery codes          | Same concepts with MongoDB-backed session expiration                             |
| Upload management   | Background status polling, duplicate SHA-256 checks                              | Same, plus cloud extraction                                                      |
| Document management | Server pagination, search/sort/date/status filters, item archive, deletion       | Same with owner-scoped database queries                                          |

## API overview

The existing synchronous API is preserved for compatibility. The redesigned UI uses the paginated and background endpoints.

| Method | Path                                         | Purpose                                                         |
| ------ | -------------------------------------------- | --------------------------------------------------------------- |
| GET    | `/healthz`                                   | Process liveness                                                |
| GET    | `/readyz`                                    | Check local store access or database/blob connectivity          |
| GET    | `/api/session`                               | Authentication and environment state                            |
| POST   | `/api/register`, `/api/login`, `/api/logout` | Account and session operations                                  |
| POST   | `/api/demo`                                  | Sample vault in local mode only                                 |
| POST   | `/api/recovery-code`, `/api/recover`         | Create/use one-time account recovery code                       |
| GET    | `/api/overview`                              | Counts, recent records, pending review and cleanup              |
| GET    | `/api/documents?page=1&size=12`              | Paginated archive; optional `q`, `status`, `sort`, `from`, `to` |
| GET    | `/api/purchases?page=1&size=12`              | Paginated verified line items                                   |
| POST   | `/api/uploads?kind=invoice&name=invoice.pdf` | Submit raw bytes; returns 202 and job ID                        |
| GET    | `/api/uploads/:id`                           | Owner-scoped upload job status                                  |
| GET    | `/api/documents/:id`                         | Full document details                                           |
| GET    | `/api/documents/:id/original`                | Authorized original bytes                                       |
| POST   | `/api/documents/:id/confirm`                 | Confirm draft with expected version                             |
| POST   | `/api/documents/:id/edit`                    | Revise confirmed document with expected version                 |
| POST   | `/api/documents/:id/delete`                  | Delete by expected version; retry pending cleanup               |
| POST   | `/api/search`                                | Retrieve evidence for a question                                |

State-changing requests require the exact configured origin (or the local request host in local mode). Session cookies are HttpOnly and SameSite=Strict, with Secure enabled in cloud mode.

## Cloud mode — local HTTPS with Docker Compose

The full Azure-integrated application runs locally in Docker; no public hosting or purchased domain is required. Caddy terminates HTTPS and forwards requests to the Node.js backend over the private Compose network. MongoDB Atlas and Azure services remain remote dependencies and may incur usage charges.

### Provision cloud resources

1. Create a MongoDB Atlas database (`contentsvault`) and collection (`receipts`). Configure a database user and allow access from the intended client IP.
2. Create a **Vector Search** index named `receipt_vector`, using bring-your-own embeddings and [cloud/vector-index.json](cloud/vector-index.json). The index uses `vector` (1536 dimensions, cosine similarity) and filters on `owner` and `status`. Wait until it is queryable.
3. Create an Azure Storage account with a private blob container named `receipts`, an Azure Document Intelligence resource (F0 is suitable for limited testing), and an Azure OpenAI resource.
4. Deploy `text-embedding-3-small` and `gpt-4.1-mini` (or compatible deployments with the same embedding dimensions and JSON object output support). Use consumption-based deployment types rather than provisioned capacity for development.
5. Configure network access for your development machine and retain the actual endpoints and credentials privately.

### Configure environment variables

Copy `.env.example` to `.env` if it does not already exist. Fill in the following cloud settings using your own credentials and deployment names. The Compose file overrides the local host, port, mode and origin settings at runtime.

```dotenv
MONGODB_URI=YOUR_MONGODB_CONNECTION_STRING
MONGODB_DATABASE=contentsvault
AZURE_STORAGE_CONNECTION_STRING=YOUR_STORAGE_CONNECTION_STRING
BLOB_CONTAINER=receipts
DOCUMENT_ENDPOINT=https://YOUR-DOCUMENT-RESOURCE.cognitiveservices.azure.com
DOCUMENT_KEY=YOUR_DOCUMENT_KEY
AI_ENDPOINT=https://YOUR-OPENAI-RESOURCE.openai.azure.com
AI_KEY=YOUR_OPENAI_KEY
EMBED_DEPLOYMENT=text-embedding-3-small
CHAT_DEPLOYMENT=gpt-4.1-mini
```

Do not put secrets in the Dockerfile, Compose file or Git. Cloud mode requires an exact HTTPS `APP_ORIGIN` with no trailing slash.

### Start the application

The root `compose.cloud.yaml` uses the following configuration:

```yaml
services:
  app:
    build: .
    image: contentsvault:v2
    env_file:
      - .env
    environment:
      VAULT_MODE: cloud
      HOST: "0.0.0.0"
      PORT: "8080"
      APP_ORIGIN: "https://localhost:8443"
    expose:
      - "8080"
  caddy:
    image: caddy:2-alpine
    depends_on:
      - app
    ports:
      - "127.0.0.1:8443:8443"
    volumes:
      - ./Caddyfile:/etc/caddy/Caddyfile:ro
      - caddy_data:/data
      - caddy_config:/config
volumes:
  caddy_data:
  caddy_config:
```

The root `Caddyfile` contains:

```caddyfile
https://localhost:8443 {
    tls internal
    reverse_proxy app:8080
}
```

Start the containers:

```powershell
docker compose -f compose.cloud.yaml up -d --build
docker compose -f compose.cloud.yaml ps
docker compose -f compose.cloud.yaml logs --tail=100 app
```

### Trust the local certificate (Windows)

On first setup, export the root certificate from your own Caddy container and add it to the current user's trusted root store. Only trust a certificate you generated and control. Keep the Caddy CA private key in its Docker volume; never export or publish it.

```powershell
docker compose -f compose.cloud.yaml cp caddy:/data/caddy/pki/authorities/local/root.crt ./caddy-local-root.crt
certutil -user -addstore Root .\caddy-local-root.crt
```

Restart the browser if needed and open [https://localhost:8443](https://localhost:8443). Check `/healthz` and `/readyz`. Exclude `caddy-local-root.crt` from Git. Remove the local CA from the Windows trust store when no longer needed.

If Caddy returns HTTP 502, verify the backend's effective configuration and logs:

```powershell
docker compose -f compose.cloud.yaml exec app printenv HOST PORT VAULT_MODE APP_ORIGIN
docker compose -f compose.cloud.yaml logs --tail=100 app
```

The backend must listen on `0.0.0.0:8080` in cloud mode. Compose's explicit `environment` settings override local defaults in `.env`.

### Verify the complete workflow

Register a test account, upload a synthetic receipt, verify the original in Blob Storage, review automatically extracted fields, and confirm the record. Inspect the persisted record and 1536-dimensional vector in MongoDB Compass. Test semantic retrieval, grounded answers, source references and an unanswerable question. Inspect logs for unexpected fallback or API failures; a successful answer alone does not establish vector retrieval success. Document Intelligence F0 has tighter input limits than the application (use a file under 4 MB and at most two pages for initial testing).

Stop the local demo when finished:

```powershell
docker compose -f compose.cloud.yaml down
```

This preserves remote data and the Caddy certificate volumes. It does not delete Azure resources or stop all potential cloud charges. Local mode remains available without cloud credentials. No public application deployment is required for this project.

## Testing and verification

```powershell
npm run check
npm test
npm run build
npm run eval
```

The automated suite contains 16 tests, covering local retrieval, authentication, document review, tenant isolation, persistent originals and sessions, upload jobs, pagination, duplicates, revisions, deletion, Azure field mapping and citation validation. The optional local PDF extraction test requires `pdftotext` (Poppler).

| Verification                                                            | Latest reported local result                                           |
| ----------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| TypeScript checks                                                       | Passed                                                                 |
| Automated tests                                                         | 15 passed, 0 failed, 1 optional test skipped                           |
| Frontend production build                                               | Passed                                                                 |
| Local retrieval evaluation                                              | Completed (20 synthetic queries)                                       |
| Docker image build and execution                                        | Passed                                                                 |
| Named-volume persistence and fresh-volume permissions                   | Passed in local testing                                                |
| Local HTTPS / Caddy setup                                               | Configured; HTTPS connection observed                                  |
| Live Azure extraction, Blob persistence, Atlas vector retrieval and RAG | Manual verification steps provided; detailed live results not recorded |
| Public cloud application deployment                                     | Not planned; local Docker demo                                         |

The retrieval evaluation uses a small fictional receipt catalog, not production traffic. Automated tests use local persistence and mocked cloud responses; they do not establish real-cloud correctness or production performance.

An optional comparison of receipt-level versus item-level embeddings can be run with:

```powershell
npm run eval -- --cloud-compare
```

This sends fictional sample data to the configured Azure embedding deployment and may incur charges. The production index remains receipt-level. Live cloud validation is a separate manual workflow described above.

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
Caddyfile                   Local HTTPS reverse proxy configuration
compose.cloud.yaml          Cloud-mode Docker Compose configuration
Dockerfile                  Multi-stage application image
scripts/                    Build and retrieval evaluation
tests/                      Original and expanded regression tests
```

## Design decisions and limitations

- The native Node HTTP API and esbuild toolchain keep the dependency surface small. React components, CSS design tokens and hash routing provide a modular, responsive UI.
- Local JSON is a development store, not a multi-process database. Cloud sessions are stored in MongoDB, but rate limits and upload jobs are process-local. A shared rate-limit store, durable job queue and worker recovery remain prerequisites for horizontal scaling.
- Password recovery uses an explicitly generated single-use code, not email verification or a password-reset email service. Cloud password update and session revocation are separate operations; a robust multi-instance revocation strategy should be added for production.
- Revision history keeps up to ten previous confirmed field snapshots, not a tamper-proof audit trail. Source highlighting uses the original extracted text and page links rather than precise PDF bounding boxes.
- Duplicate detection covers new uploads with stored SHA-256 fingerprints; legacy records without stored hashes require migration. Deletion hides the record, attempts original-file cleanup, and allows retry if it fails. Blob retention/soft-delete settings and external backups may retain copies.
- File signatures and size limits are checked, but malware scanning, stronger abuse prevention, account verification, privacy/retention policies, backups and operational alerting remain necessary for a real public service.
- The synchronous document-list endpoint is retained for old-client compatibility. The new UI uses paginated endpoints. Do not treat the original endpoint as an unbounded production-scale listing design.
- The in-memory upload queue limits active jobs and total queued jobs, but jobs do not survive restarts. A completed original may exist if a client loses the upload response; check the archive before retrying. Cloud storage and database writes are not a single distributed transaction.
- Automated tests use local storage and mocked model responses; they do not establish live cloud correctness or a production SLA.

## Security

Never commit `.env`, `.vault/`, `caddy-local-root.crt`, database connection strings, storage credentials or AI keys. `.env.example` contains placeholders only. Before publishing, review repository history for private receipts and secrets. A CI/CD workflow is not currently configured; automated checks can be run locally using the commands above.
