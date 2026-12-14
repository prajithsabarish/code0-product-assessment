# Code0 Product Challenge

Read the [submission index](Code0%20Submission/README.md) for the experience report, opportunity ranking, three proposals, PRD, and usage reflection.

## Run the Trace Evidence prototype

Clone or download this repository. Open `prototype/index.html` from the local checkout in a desktop browser. The offline demo requires no dependencies or accounts.

To serve it over HTTP, run this command from the repository root with Node.js installed.

```sh
node prototype/server.mjs
```

Then open [http://127.0.0.1:4173](http://127.0.0.1:4173).

1. Select **Dispatch to the selected transport** to see why the transport target is conditional.
2. Choose **Open call site** to inspect the pinned source at commit `26d48e0`.
3. Enable **Simulate an edited local file**, then choose **Open call site → Open indexed source** to try the revision-mismatch recovery.

The prototype uses a curated redirect trace and real source excerpts from [HTTPX 0.28.1](https://github.com/encode/httpx/tree/26d48e0634e6ee9cdc0533996db289ce4b430177). The editor mismatch is simulated. See the [Trace Evidence PRD](Code0%20Submission/06-prd.md) for the proposed Code0 integration.
