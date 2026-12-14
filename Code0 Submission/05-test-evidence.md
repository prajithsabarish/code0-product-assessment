# Proposal 3 · Test Evidence

**Problem.** Navigating to the implementation still leaves contributors wondering what covers it, which behavior the test asserts and how to run a small regression check. A nearby file with a similar name may exercise a different path.

**Target users.** Contributors preparing small behavior changes and reviewers checking validation plans.

**Solution.** Add a Tests section to Feature Mapping. Rank candidates by direct references, fixture or transport wiring, and lexical proximity in descending evidence strength. Display the reason and assertion source, and expose a copyable selector. Missing runtime coverage remains unknown.

**Workflow.** Open HTTPX redirect handling, inspect suggested redirect and hook tests, confirm the relevant assertion and copy a selector such as `python -m pytest tests/client/test_redirects.py -k relative_redirect` for use in an environment with the repo dependencies installed.

**Expected benefit.** Less time finding relevant tests and fewer plans that overlook async or edge cases. Compare first relevant test selection and top-three precision against text search on labeled tasks.

**Technical considerations.** Start with pytest discovery patterns, imports, AST references and static fixture hints. Reuse source spans and revision identity from Trace Evidence. Expose dynamic fixtures and parametrisation as limits. Treat test documents as data, avoid executing commands automatically, and omit command generation when the test runner is unknown.
