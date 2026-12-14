# Trace Evidence prototype

Open [index.html](index.html) in a desktop browser to run the demo offline. To serve it over HTTP, run `node prototype/server.mjs` from the repository root and open [the local prototype](http://127.0.0.1:4173).

Switch between sync and async redirect traces and select a relationship to inspect its evidence. Choose a local `httpx/_client.py` to compare its Git blob hash, or enable **Simulate an edited local file** to try recovery without a checkout. The bundled excerpts come from the pinned HTTPX 0.28.1 source.

[Source and license](https://github.com/encode/httpx/tree/26d48e0634e6ee9cdc0533996db289ce4b430177) · [Trace Evidence PRD](../Code0%20Submission/06-prd.md)
