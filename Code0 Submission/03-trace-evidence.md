# Proposal 1 · Trace Evidence

**Problem.** Developers need to decide how far to trust a feature trace before making a change. A call site can be clear while its runtime target depends on configuration. A source link alone can also be misleading when the graph and editor refer to different revisions.

**Target users.** Developers making a first change in an unfamiliar module and reviewers checking a proposed blast radius.

**Solution.** Add an evidence drawer to Feature Mapping. Each edge opens its underlying call or import location, relationship type, indexed commit and target-resolution status. Conditional, inferred and unresolved transitions remain visible inline. A workspace mismatch prompts a refresh or opens the indexed snapshot.

**Workflow.** Locate the redirect feature, select the transition from the single-request function to the transport, inspect the call site and see that the concrete target depends on the selected transport. Open the pinned source, then follow the shared redirect builder or inspect the async sibling.

**Expected benefit.** Faster verification and fewer unqualified claims in change plans. Measure correct path explanations and time to verify critical edges against the same tasks in the existing view.

**Technical considerations.** Requires revision identity, parser spans, a stable edge ID and graph/version consistency. Start with Python in one Git repository. Report unsupported dispatch as unresolved. The API must enforce repository entitlements, and the UI must handle stale or missing source. Graph already exposes Verify inferred edges, and Functions distinguishes source imports from inferred relationships. The pilot should reuse those signals and add call-site verification and a clear comparison between the indexed commit and the local checkout. Existing edge-schema capacity is unverified. [Complete PRD](06-prd.md)
