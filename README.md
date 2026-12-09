# ContentsVault

A receipt archive for the moment you remember the purchase but have forgotten the invoice number. Upload a bill, check the extracted items against the original, then ask a question like “Where is the bill for my desk screen?” Open the cited page or download proof of purchase for the selected item.

## Run it in VS Code on Windows

1. Install Node.js 24.12 or later. Run `node --version` in a VS Code terminal to check.
2. Extract the ZIP. In VS Code choose **File → Open Folder** and select the **ContentsVault** folder containing `package.json` and `start.cmd`.
3. Open **Terminal → New Terminal**, run the command below, and leave that terminal open.

   ```powershell
   npm start
   ```

   On Windows you can also run `.\start.cmd`. The compiled React app is included. The local demo starts without cloud credentials, Docker, or a dependency installation.

4. Open [localhost:4173](http://localhost:4173) and choose **Explore sample vault**. Stop the app with Ctrl+C.

### First demo

1. Click **Review document** on **Northline Electronics**. Compare the display, keyboard, and dock on the original PDF with the extracted rows. Expand **Source line** under the display. Change its description to “27-inch QHD display, silver” and click **Confirm purchase**.
2. Open **Ask your vault** and type **Find the bill for my desk screen**. Open the result’s **Original · p. 1** link. Try **NL-1042** to retrieve all three confirmed lines of the same invoice.
3. Choose **View purchase**, select only the display, and click **Download evidence pack**. The ZIP contains a human-readable purchase summary, structured item data, and the full original bill. Other purchases printed on the original remain visible.
4. To try the upload flow separately, create a vault and upload `examples/desk.pdf` with **Add document**. A sample vault is disposable. A registered account can sign back in and retrieve saved records after a server restart.

## What runs in each mode

| Capability | Local demo | Cloud |
| --- | --- | --- |
| Review | Three fictional PDFs with bundled sample transcriptions | Azure Document Intelligence reads uploaded invoices and receipts |
| Other uploads | PDF text extraction with optional Poppler, image OCR with optional English Tesseract, otherwise manual entry | PDF, JPEG and PNG, one invoice or receipt per upload, up to 8 MiB |
| Storage | Local original files and atomic JSON snapshots in `.vault` | MongoDB Atlas for records and embeddings, private Azure Blob Storage for original files |
| Retrieval | Keywords, invoice numbers, and a small synonym map | Invoice and text matches plus Atlas vector search, followed by an Azure OpenAI answer with record citations |
| Accounts | Local accounts, plus a disposable sample workspace | Password sign-in, private vaults and secure session cookies |

The PDF text reader handles text-bearing PDFs. Scanned PDFs in local mode can require manual entry. Optional extraction tools must be on the server’s PATH. In either mode the user can add missing items, remove misread rows, leave unknown values blank, and confirm the draft before it appears in search.

## How RAG works here

1. Uploading creates a draft and saves the original bytes. Each extracted line keeps its source text and page when the extractor provides them.
2. Confirmation saves the corrected fields independently of the transcription. In cloud mode, the server embeds the confirmed receipt and saves its vector with the record. A version check prevents two sessions from confirming the same draft twice.
3. A question triggers invoice-number lookup, text search, and vector retrieval. The server filters by the signed-in owner and confirmed status during retrieval.
4. The server sends the selected item records to the answer model. It accepts citation keys only when they belong to the retrieved candidates. Each result links to the owner-authorized original. Unknown keys yield an insufficient-evidence response. Checking citations ensures the link resolves; a human can compare the answer against the source for accuracy.

A receipt-level embedding keeps the demo index compact. Result references identify individual line items so multiple purchases on the same bill can have separate citations.

## Enable the cloud stack

Use this after the local walkthrough. Cloud services require your own accounts and may incur usage charges.

1. Prepare a MongoDB Atlas database with Vector Search support and a database user with access to this database. Allow the app host to connect. Use database `contentsvault` and collection `receipts` (create the collection first if necessary).
2. In Atlas create a **Vector Search** index on that collection named **receipt_vector**. Use the exact JSON in [cloud/vector-index.json](cloud/vector-index.json). Its vector size is 1536 and its filter fields are `owner` and `status`. Wait for the index to be queryable.
3. Prepare a private Azure Blob container, an Azure Document Intelligence resource with the prebuilt invoice and receipt models, and an Azure OpenAI resource with a 1536-dimension embedding deployment (for example text-embedding-3-small) and a chat deployment supporting JSON object output.
4. Copy `.env.example` to `.env`. Set `VAULT_MODE=cloud`, the MongoDB URI, storage connection string, both Azure service endpoints and keys, and your actual model **deployment names**. Supply resource-root URLs for the endpoints. Set `APP_ORIGIN` to the exact public HTTPS origin with no trailing slash.
5. Run `npm install --prefix cloud` to install the MongoDB and Blob drivers. Run `npm start` behind an HTTPS reverse proxy. The included Dockerfile is an alternative: build with `docker build -t contentsvault .`, set `HOST=0.0.0.0` and `PORT=8080` in the container environment, then run it behind your HTTPS endpoint. For a local reverse proxy you can publish the container port only to loopback with `docker run --env-file .env -p 127.0.0.1:8080:8080 contentsvault`.
6. Create an account, upload the desk invoice and check that the review screen identifies **Azure Document Intelligence** as the extraction method. Confirm it. Search for “Which screen did I buy?” and check the amount, source page, and original. Sign into a second account in a private browser window and confirm that the first account’s document and original are inaccessible.

Local sample records and account data stay in the local store. Cloud mode starts with its own database. The app assumes one server process; sessions expire after 12 hours or a restart. A shared session store, account recovery, upload scanning, retention controls and operational backups are follow-up work for a public service handling real customer documents.

## Develop and verify

```sh
npm ci
npm run check
npm test
npm run build
npm start
```

The type checks cover both the React client and Node server. The tests exercise upload, confirmation, correction provenance, exact and synonym search, tenant boundaries, authorization of originals, stale writes, and data surviving a restart. The cloud answer contract is tested with mocked model responses, including an invented citation. The optional PDF parsing test runs when `pdftotext` is installed.

| Code | Responsibility |
| --- | --- |
| [web/main.tsx](web/main.tsx) | Archive, comparison with the original, confirmation, search, and account screens |
| [web/evidence.ts](web/evidence.ts) | Portable evidence ZIP from the selected items |
| [src/domain.ts](src/domain.ts) | Field validation, source references and search records |
| [src/server.ts](src/server.ts) | HTTP API, upload handling, authentication and session checks |
| [src/ai.ts](src/ai.ts) | Document extraction, embeddings, retrieval and grounded answers |
| [src/store.ts](src/store.ts) | Local and cloud persistence and owner-scoped queries |

**Résumé description after validating cloud mode:** Built a TypeScript receipt vault that extracts invoice line items for human review and combines MongoDB Atlas vector search with exact invoice lookup to answer purchase questions with links to the original documents.
