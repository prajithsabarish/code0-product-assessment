# Product experience report

**14 December 2026 · Windows · Code0 2.3.2 · HTTPX 0.28.1**

I chose [HTTPX](https://github.com/encode/httpx/tree/26d48e0634e6ee9cdc0533996db289ce4b430177), a public Python HTTP client with parallel sync and async paths, replaceable transports and dedicated behavioral tests. It supports a compact investigation with several meaningful branches. A single repository at a fixed release cannot establish how Code0 performs on a large polyglot workspace.

## Scenario and method

A contributor is preparing a redirect behavior change. They need to locate the public entry points, distinguish the request loop from the transport boundary, find async parity and select the tests to run. I used the shipped extension and VS Code for the setup attempt, checked the product guides for intended capabilities, and inspected the pinned source and CI configuration for the reference answer.

## What I observed in Code0

- **Indexing and onboarding.** The initial Git failure caused Code0 to describe a valid checkout as a non-repository and offer to initialise it. After installing Git for Windows, an extension log exposed malformed Git configuration inherited from a separate launch environment. Relaunching with Git on PATH and without that unrelated configuration resolved detection. I added only the public HTTPX checkout. The Files panel reported 101 indexed, and Code0 showed the index was up to date at the remote default-branch commit e347fb5.
- **Repository structure and relationships.** Graph’s Modules view surfaced the transports module. Files view exposed 23 nodes and 87 edges with the default filters. Selecting _client.py gave me a concrete starting point and its incoming and outgoing dependency lists. I verified the reported base and default transport imports directly in the indexed source.
- **Feature exploration.** Functions grouped the library and tests into separate candidates. The library map highlighted the client’s file-level imports and distinguished source imports from inferred edges in its legend. The tests map was empty even though the redirect suite imports httpx. The library map helped identify where to read next. I used source inspection to resolve the actual redirect loop, sync/async calls and runtime transport choice.
- **Development workflow.** Git Tree displayed the local 0.28.1 tag and the indexed commit. I opened the indexed commit’s publishing workflow in the integrated diff viewer and verified Python 3.13 and the install, build and publish steps. A shallow clone made that revision appear as a root with files shown as additions. From Code0 Files I could open the redirect regression suite directly from the local working tree.

The graph and local editor represented different revisions. I verified the graph against [the indexed snapshot](https://github.com/encode/httpx/tree/e347fb5e93b91f7cf63a575f595f33db8d90fe20), and local files against [the tagged checkout](https://github.com/encode/httpx/tree/0.28.1). The [usage reflection](07-usage-reflection.md) records the five live examples and independent checks.

## Independent repository walkthrough

| Question | What the checkout establishes |
|---|---|
| Where do I start? | `httpx/` is the library, `tests/` holds behavior checks, `docs/` holds documentation, and `scripts/` and `.github/workflows/` define contributor automation. The top-level convenience API and the long-lived clients give different entry points. [Repository tree](https://github.com/encode/httpx/tree/0.28.1) |
| Where is redirect behavior decided? | `Client.request` builds a request and calls `send`. The auth wrapper delegates to `_send_handling_redirects`, which sends a request, tracks history, and builds the next request when appropriate. The parallel async path awaits the transport step. `BaseClient._build_redirect_request` assembles the next URL, method, headers and stream. [Client source](https://github.com/encode/httpx/blob/26d48e0634e6ee9cdc0533996db289ce4b430177/httpx/_client.py#L879-L1028) |
| What crosses a module boundary? | The single-request method selects a transport via `_transport_for_url`. Selection can depend on URL mounts or the supplied transport. The default `HTTPTransport` uses an httpcore pool. Tests can supply `MockTransport`, which delegates to a handler. [Default transport](https://github.com/encode/httpx/blob/26d48e0634e6ee9cdc0533996db289ce4b430177/httpx/_transports/default.py#L230) · [Mock transport](https://github.com/encode/httpx/blob/26d48e0634e6ee9cdc0533996db289ce4b430177/httpx/_transports/mock.py#L15) |
| How would I validate a change? | Start with the redirect suite and inspect the hook tests if callback order changes. Include async parity where relevant. CI installs dependencies, checks lint, builds package/docs, tests and enforces coverage. The redirect suite uses pytest and mock transport. This assessment inspected the tests and CI scripts without executing them. [Redirect suite](https://github.com/encode/httpx/blob/26d48e0634e6ee9cdc0533996db289ce4b430177/tests/client/test_redirects.py#L116) · [CI](https://github.com/encode/httpx/blob/0.28.1/.github/workflows/test-suite.yml) |

## Product takeaway

A path view becomes useful for change planning when it makes its claims inspectable. In HTTPX a direct call to the redirect builder and runtime selection of a concrete transport deserve different labels. A trace showing a single concrete transport without its selection condition could send a contributor to the wrong implementation. Code0 already surfaces inferred-edge verification and an import map. The live evaluation gives Trace Evidence two concrete problems to address: the indexed revision can differ from the checkout, and a file-level import cannot establish the concrete transport chosen at runtime.
