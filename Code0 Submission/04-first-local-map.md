# Proposal 2 · First Local Map

**Problem.** A first-time developer cannot distinguish an editor prerequisite, an account issue and an indexing delay. In the HTTPX trial, Code0 treated an existing Git checkout as a non-repository while VS Code reported Git was unavailable. That conflates an environment prerequisite with the state of the folder.

**Target users.** First-time evaluators and new contributors starting with a single public or local project.

**Solution.** Offer a read-only local import map beside the sign-in path, with a checklist for Git resolution, repository detection, session connectivity and index state. If Git cannot execute, show the failed prerequisite before offering repository initialisation. Preview the selected repository and data scope before indexing. The map uses explicit workspace file selection and shows skipped files. An account can unlock the existing connected workflow when the user is ready.

**Workflow.** Open Code0, inspect the checklist, choose a supported folder in a trusted workspace, preview file scope and generate a local import map. Jump to a source import and then continue with Frigga sign-in if needed.

**Expected benefit.** A developer can answer one real code question before configuring team integrations. Track time to first source jump and the share of first sessions that reach that event. Track restricted-mode and sign-in exits separately.

**Technical considerations.** Spike local parser reuse, entitlement boundaries and packaging cost. Cap input size, use VS Code file APIs, honour exclusions and avoid network calls for the local map. Respect Workspace Trust and show instructions when blocked. Prototype a Git-independent import map with Python and TypeScript. If a local parser cannot ship, release the prerequisite checklist and measure blocked-session recovery first.
