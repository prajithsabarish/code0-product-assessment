# Developer research and prioritisation

## What developers need to find out

Sillito, Murphy and De Volder observed developers doing change tasks and identified questions spanning initial entry points, related code, connected paths and implications of a change. Ko, DeLine and Venolia observed 17 developers and found that questions about design intent and behavior were often deferred. These studies provide evidence that the problems recur. They do not establish demand for any specific Code0 feature. [Sillito et al.](https://www.cs.ubc.ca/~murphy/papers/other/asking-answering-fse06.pdf) · [Ko et al.](https://www.cs.cmu.edu/~NatProg/papers/Ko2007InformationNeeds.pdf)

Code0 already documents graph navigation, feature mapping, repository indexing and agent context. The proposals extend those surfaces. Product gaps beyond the live setup observations are hypotheses to check against an authenticated build. [Code0 guides](https://www.frigga.cloud/docs/code0)

## Ranked opportunities

Impact and feasibility each use a 1–5 scale. Impact weighs how often the problem occurs and the cost of being wrong. Feasibility estimates incremental delivery using existing surfaces, with 5 easiest. Score = 2 × impact + feasibility. Ties favour prerequisites, then evidence strength. Scores are product judgments from one study and published research.

| Rank | Opportunity | Developer problem and proposed improvement | I | F | Score |
|---|---|---|---:|---:|---:|
| 1 | Trace Evidence | A plausible path can hide dynamic dispatch or a stale snapshot. Extend the observed inferred-edge verification control with revision-bound evidence and explicit gaps where the current implementation lacks them. HTTPX transport selection gives a concrete fixture. | 5 | 4 | 14 |
| 2 | First Local Map | A newcomer facing login, trust or indexing blockers has no useful output yet. Add immediate prerequisite diagnosis and a small local import map of explicitly selected workspace files. Git Tree and Files both rejected a valid checkout while VS Code reported Git unavailable. | 5 | 3 | 13 |
| 3 | Test Evidence | Contributors find implementation before they find a useful regression test. Attach test candidates to a trace with reasons, assertions and a reviewable pytest selector. HTTPX splits coverage across redirects and hooks. | 4 | 4 | 12 |
| 4 | Index coverage receipt | An empty result could mean no match, an unsupported file or incomplete indexing. Show indexed revision, supported files, skipped paths and retry actions for the query scope. | 4 | 4 | 12 |
| 5 | Diff-scoped impact view | Reviewers have to map changed symbols back to callers manually. Seed a bounded graph from a branch diff and distinguish changed nodes from upstream callers. | 5 | 2 | 12 |
| 6 | Explain a search match | A new contributor uses domain language before knowing symbol names. Explain why an existing topic result matched and offer a surrounding entry point or a more precise query. | 3 | 4 | 10 |
| 7 | Decision history at a symbol | Blame finds a commit but rationale can live in a PR or ADR. Show permission-filtered decision links with provenance and date at the point of inspection. | 4 | 2 | 10 |
| 8 | Scope an ambiguous handoff | An agent or teammate may investigate the wrong overload or repository. Copy a read-only investigation packet with selected symbols, immutable evidence and unresolved questions. | 3 | 4 | 10 |
| 9 | Sync/async parity hints | Parallel entry points are easy to miss when search results look nearly identical. Suggest sibling implementations with visible matching reasons and jump links. | 3 | 3 | 9 |
| 10 | Contributor task recipes | Developers reconstruct setup commands and operating-system assumptions from CI and scripts. Present source-linked commands by OS and preview what each does. | 3 | 3 | 9 |
| 11 | Contract boundary comparison | Cross-repo callers and providers can evolve independently. Compare relevant schema or endpoint snapshots and expose uncertain matches for human review. | 4 | 1 | 9 |
| 12 | Runtime trace overlay | Static relationships cannot show which configured implementation ran. Accept a local trace artifact and overlay observed calls on the existing feature path. | 4 | 1 | 9 |

**Sequence:** Start with Trace Evidence because it improves the product's core comprehension workflow and can ship as a bounded, read-only extension of Feature Mapping. Prototype First Local Map’s prerequisite diagnosis in parallel. This is the first low-cost change supported directly by the live session. Build Test Evidence after the edge evidence schema can communicate why a test was suggested. Validate index coverage demand early because index state is also an input to trustworthy evidence.
