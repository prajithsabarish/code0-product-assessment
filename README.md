# Code0 Product Challenge

Read the [submission index](Code0%20Submission/README.md) for the experience report, opportunity ranking, three proposals, PRD, and usage reflection.

## Run the Trace Evidence prototype

Clone or download this repository. Open `prototype/index.html` from the local checkout in a desktop browser. The offline demo requires no dependencies or accounts.

To serve it over HTTP, run this command from the repository root with Node.js installed.

```sh
node prototype/server.mjs
```

Keep that terminal open and paste `http://127.0.0.1:4173/` into the desktop browser's address bar. The server and browser must be on the same machine. The URL ends with a slash. If localhost is unavailable, open `prototype/index.html` directly.

1. Select **Dispatch to the selected transport** to see why the transport target is conditional.
2. Choose **Open call site** to inspect the pinned source at commit `26d48e0`.
3. Switch to **Async** or select **Build the next redirect request** to inspect another path.
4. Under **Compare a local file**, select `httpx/_client.py` from a checkout. The demo checks its Git blob hash without uploading the file. You can also enable **Simulate an edited local file** to try **Open call site → Open indexed source** without a checkout.

The prototype uses curated traces and real source excerpts from [HTTPX 0.28.1](https://github.com/encode/httpx/tree/26d48e0634e6ee9cdc0533996db289ce4b430177). Local file comparison checks exact bytes, including line endings. See the [Trace Evidence PRD](Code0%20Submission/06-prd.md) for the proposed Code0 integration.
