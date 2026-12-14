# Product experience report

**14 December 2026 · Windows · Code0 2.3.2 · HTTPX 0.28.1**

I chose [HTTPX](https://github.com/encode/httpx/tree/26d48e0634e6ee9cdc0533996db289ce4b430177), a public Python HTTP client with parallel sync and async paths, replaceable transports and dedicated behavioral tests. It supports a compact investigation with several meaningful branches. A single repository at a fixed release cannot establish how Code0 performs on a large polyglot workspace.

## Scenario and method

A contributor is preparing a redirect behavior change. They need to locate the public entry points, distinguish the request loop from the transport boundary, find async parity and select the tests to run. I used the shipped extension and VS Code for the setup attempt, checked the product guides for intended capabilities, and inspected the pinned source and CI configuration for the reference answer.

## What I observed in Code0

- **What worked.** After Workspace Trust and Frigga sign-in, the extension opened its investigation workspace. Graph exposed Modules and Files views and a **Verify inferred edges** control. Chat showed the local workspace label, the selected provider and an approval indicator. Its failed request gave a concrete diagnostic about the Copilot CLI.
- **Repository detection.** VS Code warned that Git was unavailable. Code0’s Git Tree described the checkout as a non-repository and offered **Make it one**. A scoped add through Files rejected the same checkout. The shell independently recognised a valid Git worktree and the pinned release tag. The error collapses two distinct cases and points toward an unnecessary operation.
- **Index and scope.** Graph showed zero nodes and edges. The Files sidebar reported no connected repositories, while Graph’s generic empty state discussed possible indexing. The indexing-status command opened a prompt describing a scope that included other checked-out repositories. Files offered a picker for the individual HTTPX checkout, which is the route I attempted.
- **Investigation.** Functions fell back to the non-repository screen. I sent a read-only Code0 Chat question about the redirect path and test coverage. The selected Copilot provider reported that its CLI was unavailable or missing from PATH. A process-scoped Git PATH retry also surfaced a Frigga session fetch error, so I returned to the regular desktop launch.

These are observed outcomes for this setup. The authenticated extension exposed the entry points, but there was no indexed HTTPX output to compare against the source. [Usage reflection](07-usage-reflection.md) · [Setup guide](https://www.frigga.cloud/docs/code0/install-and-connect)

## Independent repository walkthrough

| Question | What the checkout establishes |
|---|---|
| Where do I start? | `httpx/` is the library, `tests/` holds behavior checks, `docs/` holds documentation, and `scripts/` and `.github/workflows/` define contributor automation. The top-level convenience API and the long-lived clients give different entry points. [Repository tree](https://github.com/encode/httpx/tree/0.28.1) |
| Where is redirect behavior decided? | `Client.request` builds a request and calls `send`. The auth wrapper delegates to `_send_handling_redirects`, which sends a request, tracks history, and builds the next request when appropriate. The parallel async path awaits the transport step. `BaseClient._build_redirect_request` assembles the next URL, method, headers and stream. [Client source](https://github.com/encode/httpx/blob/26d48e0634e6ee9cdc0533996db289ce4b430177/httpx/_client.py#L879-L1028) |
| What crosses a module boundary? | The single-request method selects a transport via `_transport_for_url`. Selection can depend on URL mounts or the supplied transport. The default `HTTPTransport` uses an httpcore pool. Tests can supply `MockTransport`, which delegates to a handler. [Default transport](https://github.com/encode/httpx/blob/26d48e0634e6ee9cdc0533996db289ce4b430177/httpx/_transports/default.py#L230) · [Mock transport](https://github.com/encode/httpx/blob/26d48e0634e6ee9cdc0533996db289ce4b430177/httpx/_transports/mock.py#L15) |
| How would I validate a change? | Start with the redirect suite and inspect the hook tests if callback order changes. Include async parity where relevant. CI installs dependencies, checks lint, builds package/docs, tests and enforces coverage. The redirect suite uses pytest and mock transport. This assessment inspected the tests and CI scripts without executing them. [Redirect suite](https://github.com/encode/httpx/blob/26d48e0634e6ee9cdc0533996db289ce4b430177/tests/client/test_redirects.py#L116) · [CI](https://github.com/encode/httpx/blob/0.28.1/.github/workflows/test-suite.yml) |

## Product takeaway

A path view becomes useful for change planning when it makes its claims inspectable. In HTTPX a direct call to the redirect builder and runtime selection of a concrete transport deserve different labels. A trace showing a single concrete transport without its selection condition could send a contributor to the wrong implementation. Code0 already surfaces inferred-edge verification, so discovery should audit that capability before building Trace Evidence. The strongest observed friction was the prerequisite diagnosis, especially the mismatch between the valid checkout and the non-repository error.
