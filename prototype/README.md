# Trace Evidence prototype

Open [index.html](index.html) in a desktop browser to run the demo offline. To serve it over HTTP, run `node prototype/server.mjs` from the repository root and open [the local prototype](http://127.0.0.1:4173).

Select a relationship to inspect its evidence. Open its call site, then enable **Simulate an edited local file** and open it again to try the revision-mismatch flow. The trace is curated for HTTPX 0.28.1. The bundled excerpts come from the pinned HTTPX source, and the revision mismatch is simulated in the browser.

[Source and license](https://github.com/encode/httpx/tree/26d48e0634e6ee9cdc0533996db289ce4b430177) · [Trace Evidence PRD](../Code0%20Submission/06-prd.md)
