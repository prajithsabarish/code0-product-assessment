# PRD · Trace Evidence

**Status:** Proposed for discovery and pilot  
**Surface:** Code0 Feature Mapping in VS Code  
**Decision:** Ship a read-only Python pilot for a single indexed Git repository behind a feature flag.

## 1. Problem and objectives

Before editing unfamiliar code, a developer needs to establish where a feature path comes from, when it applies and whether it matches the code in the editor. In HTTPX a direct call and a runtime-selected transport can both appear in a feature narrative. Confusing the two changes which implementation the developer inspects. The live study found a library-level import map and a visible difference between the indexed commit and local checkout. The pilot still needs to measure how often that revision difference or an ambiguous target leads to an incorrect explanation.

- Let developers verify a critical relationship at its original source and revision in two actions or fewer from the trace.
- Make conditional or missing information visible at the point a developer would otherwise infer a connection.
- Reduce time to a correct explanation of a feature path on unfamiliar tasks.

**Scope for launch:** Python structural relationships in one indexed Git repository. Existing feature search and trace generation remain the entry point. Cross-repository evidence, dynamic instrumentation, test selection, automated changes and a new indexer are outside pilot scope.

## 2. Personas and stories

| Persona | User story | Job is done when |
|---|---|---|
| New contributor | When tracing a first change, I want to open the exact call site behind an edge so I can check how a request moves through the code. | I can cite the call and describe the condition under which it reaches a target. |
| Maintainer reviewing a plan | When a plan cites an edge, I want the commit and resolution status so I can assess whether it applies to my branch. | I can recognise an outdated or ambiguous claim before approving the plan. |
| Developer investigating behavior | When the trace runs out of evidence, I want to see what the system could resolve so I can continue investigation manually. | I can find the last verified call site and explain why the next target is unknown. |

## 3. Journey

| Stage | Developer action | System response | Failure recovery |
|---|---|---|---|
| Orient | Search Feature Mapping for redirect handling | Shows a path and the indexed revision | If the index is unavailable, show status and return to the existing index workflow |
| Inspect | Select the transport transition | Drawer shows the call site, evidence type and target uncertainty | Keep the last known call site visible when there is no target |
| Verify | Open the source | Jump to the source span in the matching file or offer the indexed snapshot | If the current file differs, show the mismatch before opening |
| Apply | Return to the trace and inspect sibling edges | Preserve trace position and selected edge | Permit query again after a successful index refresh |

```mermaid
flowchart TD
  A[Open Feature Mapping] --> B{Index available?}
  B -- No --> C[Show index status and recovery]
  B -- Yes --> D[Search for redirect handling]
  D --> E[Select a relationship]
  E --> F{Target resolved?}
  F -- Yes --> G[Show relationship and source evidence]
  F -- Partly or no --> H[Show uncertainty and last known call site]
  G --> I[Open source]
  H --> I
  I --> J{Local file matches indexed blob?}
  J -- Yes --> K[Jump to source span]
  J -- No --> L[Open indexed revision or refresh index]
  K --> M[Return to highlighted edge]
  L --> M
```

## 4. Wireframes

**A. Trace list and evidence drawer**

```text
 Feature Mapping                                      HTTPX · 26d48e0
 [ redirect handling                             ]    [Find]

 REQUEST PATH                       EVIDENCE
 Client.request                     _send_single_request → transport
   ↓  Call                          Conditional target
 Client.send                        Source: httpx/_client.py:1001+
   ↓  Call                          Evidence: call on selected transport
 _send_handling_auth                Why conditional
   ↓  Call                          URL mounts or client configuration
 _send_handling_redirects           determine which transport is selected.
   ↓  Call
 _send_single_request               Indexed commit 26d48e0
   ↓  Conditional  [selected]      [Open call site]   [Close]
 Selected transport
```

**B. Revision mismatch after selecting Open call site**

```text
 Source differs from the indexed revision
 Indexed 26d48e0 · editor file has changes

 Open the indexed call site at its original location.
 [Open indexed source]    [Show index status]    [Back to trace]
```

## 5. Functional requirements and acceptance criteria

| ID | Requirement | Acceptance criteria |
|---|---|---|
| F1 | Display snapshot identity and indexing state at trace level. | Successful traces show the indexed short SHA with accessible full SHA. An index refresh invalidates an older request, and delayed results cannot overwrite a newer revision view. |
| F2 | Return evidence for supported edges. An edge record carries repository ID, commit, edge ID, type, source path and line range, resolution status, and optional target, blob ID and explanation. | A Python fixture with a direct call opens its source span. A record with no defensible span displays evidence unavailable and offers no exact-line action. |
| F3 | Present resolution as Static, Conditional, Inferred or Unresolved using a text label and explanation. Static means a supported source relationship was resolved at index time. | A configured-transport fixture shows Conditional if alternatives or a selection signal were found, or Unresolved if the parser cannot establish that context. Neither renders a single unconditional concrete target. Inferred edges identify their origin. |
| F4 | Open the exact source in a local editor when the file and editor buffer match the indexed content. Offer an immutable snapshot otherwise. | Changing branches, moving lines with an unsaved edit, or renaming the file cannot yield a misleading jump to the old location in the current editor. Missing snapshots produce a recoverable message and a return to the same trace. |
| F5 | Handle loading, partial results, denied access and unavailable index with distinct states. | A fixture with two grounded edges and one unresolved edge shows all three. A permission error displays recovery guidance with no restricted metadata. On reindex, the user can rerun the original query. |
| F6 | Preserve navigation and expose actions to keyboard and assistive technology. | A keyboard-only user can select an edge, open evidence, navigate to source and return to the originating selection. A screen reader announces the edge status and revision mismatch. |

## 6. Technical and non-functional requirements

- **Data model.** Join spans and evidence to the graph with repository identity, immutable commit and edge ID. Resolve path within the repository. Use VS Code document state to account for unsaved edits, and fetch the pinned blob on demand from an allowed local Git object or existing authorised source service.
- **Partial coverage.** For dynamic dispatch, dependency injection or missing language support, retain the last evidenced relationship and label the gap. Permit independent evidence per edge. Cap a pilot trace at 100 displayed edges and show when the view is truncated.
- **Latency.** Target p95 under 300 ms for a cached drawer open and under 2 s for a fetched evidence record, measured on a pilot fixture up to 100 edges. Fetch asynchronously, cancel abandoned requests and show a recoverable timeout.
- **Privacy and access.** Enforce existing repository entitlements on evidence and snapshot reads. Reject invalid paths and revisions. Pilot telemetry contains event type, timing, outcome and coarse status only. Exclude paths, symbols, prompts and file text.
- **Accessibility.** Support full keyboard navigation, readable focus and text labels for every state. Use VS Code theme tokens and test high contrast. Restore focus when the drawer closes.
- **Dependencies.** Graph/query owners confirm edge identity and parser spans. The extension team owns editor navigation and revision checks. Snapshot access needs a supported retrieval route and entitlement checks. If spans are unavailable, ship evidence only for parser edges with defensible locations and explicitly mark the remainder.

## 7. Milestones and launch gates

| Milestone | Time box | Exit evidence |
|---|---|---|
| Discovery and baseline | Week 1 | Inspect authenticated Feature Mapping, inventory existing citations and graph fields, and test the current workflow with 5 developers. If equivalent evidence already exists, focus the pilot on the highest observed verification gap. |
| Schema and parser spike | Week 2 | Direct call, ambiguous dispatch, incomplete index and changed snapshot fixtures pass in Python. Confirm reliable repo-scoped snapshot access. |
| VS Code pilot | Weeks 3–4 | Deliver drawer, statuses, navigation and keyboard path under a feature flag. Meet all functional criteria on the fixtures. |
| Controlled pilot | Weeks 5–6 | Run a counterbalanced evaluation with at least 12 developers and two unfamiliar Python tasks each. Review performance and accuracy before expanding. |

**Rollback:** Disable the drawer and evidence fetch under the flag if access isolation fails or the published latency budget regresses. Existing Feature Mapping remains available.

## 8. Success metrics

All thresholds are pilot targets. Establish baselines with the same tasks in the current authenticated experience. Use blind scoring against source-verified paths, accounting for order by alternating task and treatment.

| Metric | Definition and pilot target |
|---|---|
| Primary · time to a correct evidence-backed explanation | Median active seconds from opening the trace to identifying and citing the key call site plus its resolution status. Aim for a 25% reduction. Treat incorrect or unfinished attempts as failures and report completion alongside time. |
| Explanation accuracy | Percentage of attempts that correctly identify the source call site, target uncertainty and indexed scope. Aim for at least 80% and at least 10 percentage points above baseline. |
| Snapshot correctness | At least 95% of available source-link opens in the labeled fixture set land on the intended span. Zero incorrect local jumps on known stale-file fixtures. |
| Guardrails | p95 latency meets the drawer budget. Zero unauthorized source exposures in beta and entitlement tests. Record render and snapshot errors per evidence attempt. |

**Research decision:** Expand language coverage only after the pilot improves verification without weakening the accuracy or access guardrails. If verification remains slow, review observed task recordings to identify whether discovery, evidence inspection or source navigation is the limiting step.
