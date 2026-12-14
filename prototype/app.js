const syncEdges = [
  { from: "Client.request", to: "Client.send", line: 825, call: "Send the prepared request", reason: "The public request method builds a Request and calls send with its authentication and follow_redirects options." },
  { from: "Client.send", to: "_send_handling_auth", line: 914, call: "Apply authentication", reason: "send sets up authentication and delegates to the auth wrapper with the redirect option." },
  { from: "_send_handling_auth", to: "_send_handling_redirects", line: 942, call: "Enter the redirect loop", reason: "For each request supplied by the authentication flow, the wrapper invokes redirect handling." },
  { from: "_send_handling_redirects", to: "_send_single_request", line: 979, call: "Dispatch one request", reason: "Each redirect-loop iteration sends one request. When the response has a redirect location, the loop builds a new request or leaves it on response.next_request." },
  { from: "_send_single_request", to: "Selected transport", line: 1014, call: "Dispatch to the selected transport", reason: "The call site is known. The concrete transport depends on URL mounts or the transport supplied to Client. The default transport and a configured MockTransport can both implement this call.", conditional: true }
];

const asyncEdges = syncEdges.map((edge, index) => ({
  ...edge,
  from: edge.from.replace("Client.", "AsyncClient."),
  to: edge.to.replace("Client.", "AsyncClient."),
  line: [1540, 1629, 1657, 1694, 1730][index],
  reason: index === 4
    ? "The async call site awaits handle_async_request on the selected transport. URL mounts or AsyncClient configuration can change the concrete target."
    : edge.reason
}));

const redirectBranch = {
  from: "_send_handling_redirects", to: "_build_redirect_request",
  call: "Build the next redirect request",
  reason: "When the response has a redirect location, the client builds the next request. It follows that request when follow_redirects is enabled or stores it on response.next_request.",
  conditional: true
};

const byId = (id) => document.getElementById(id);
const trace = byId("trace");
const viewer = byId("viewer");
const openSource = byId("open-source");
const sourcePath = "httpx/_client.py";
const sha = "26d48e0634e6ee9cdc0533996db289ce4b430177";
const indexedBlob = "2249231f8c3b912c731ff160344d3672e2f11738";
const localInput = byId("local-file");
const hasSnapshot = typeof snapshots !== "undefined";
let edges;
let selected;
let localState = "none";
let comparison = 0;

function appendNode(name) {
  const item = document.createElement("li");
  const node = document.createElement("code");
  node.className = "node";
  node.textContent = name;
  item.append(node);
  trace.append(item);
}

function showEvidence(index) {
  selected = index;
  const edge = edges[index];
  trace.querySelectorAll("button").forEach((button, position) => {
    button.setAttribute("aria-pressed", String(position === index));
  });
  const status = byId("status");
  status.textContent = edge.conditional ? "Conditional" : "Static";
  status.classList.toggle("conditional", Boolean(edge.conditional));
  byId("edge-title").textContent = edge.from + " → " + edge.to;
  byId("explanation").textContent = edge.reason;
  byId("location").textContent = sourcePath + ":" + edge.line;
}

function appendEdge(edge, index) {
  const item = document.createElement("li");
  const button = document.createElement("button");
  button.type = "button";
  button.className = "edge";
  button.setAttribute("aria-label", edge.call + " from " + edge.from + " to " + edge.to);
  const label = document.createElement("span");
  label.textContent = "↓  " + edge.call;
  const badge = document.createElement("span");
  badge.className = edge.conditional ? "badge conditional" : "badge";
  badge.textContent = edge.conditional ? "Conditional" : "Static";
  button.append(label, badge);
  button.addEventListener("click", () => showEvidence(index));
  item.append(button);
  trace.append(item);
}

function renderTrace() {
  const isAsync = byId("client").value === "async";
  const mainPath = isAsync ? asyncEdges : syncEdges;
  edges = [...mainPath, { ...redirectBranch, line: isAsync ? 1704 : 988 }];
  byId("client-label").textContent = isAsync ? "Async client" : "Sync client";
  trace.replaceChildren();
  appendNode(mainPath[0].from);
  mainPath.forEach((edge, index) => {
    appendEdge(edge, index);
    appendNode(edge.to);
  });
  const branchLabel = document.createElement("li");
  branchLabel.className = "branch-label";
  branchLabel.textContent = "Redirect response branch";
  trace.append(branchLabel);
  appendEdge(edges.at(-1), edges.length - 1);
  showEvidence(mainPath.length - 1);
}

function showSource(pinned) {
  const edge = edges[selected];
  byId("viewer-title").textContent = pinned ? "Indexed source" : "Call site";
  byId("mismatch").hidden = true;
  byId("source").hidden = false;
  byId("source-context").textContent = sourcePath + ":" + edge.line + " · 26d48e0";
  byId("github-source").href = "https://github.com/encode/httpx/blob/" + sha + "/" + sourcePath + "#L" + edge.line;
  const lines = snapshots[edge.line].map(({ number, text }) => {
    const row = document.createElement("span");
    row.className = number === edge.line ? "line current" : "line";
    const gutter = document.createElement("span");
    gutter.className = "number";
    gutter.setAttribute("aria-hidden", "true");
    gutter.textContent = number;
    row.append(gutter, text || " ");
    return row;
  });
  byId("source-lines").replaceChildren(...lines);
}

async function gitBlobHash(file) {
  const bytes = new Uint8Array(await file.arrayBuffer());
  const header = new TextEncoder().encode("blob " + bytes.length + "\0");
  const blob = new Uint8Array(header.length + bytes.length);
  blob.set(header);
  blob.set(bytes, header.length);
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-1", blob));
  return Array.from(digest, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function updateLocalState(state, message) {
  localState = state;
  byId("file-status").textContent = message;
  openSource.disabled = !hasSnapshot || state === "pending";
}

localInput.addEventListener("change", async () => {
  const file = localInput.files[0];
  const request = ++comparison;
  byId("clear-local").hidden = !file;
  if (!file) {
    updateLocalState("none", "No local file selected.");
    return;
  }
  if (file.size > 1024 * 1024) {
    updateLocalState("unverified", "Choose a Python file under 1 MB to verify its content.");
    return;
  }
  updateLocalState("pending", "Checking " + file.name + "…");
  try {
    const matches = await gitBlobHash(file) === indexedBlob;
    if (request !== comparison) return;
    updateLocalState(matches ? "match" : "different", file.name + (matches
      ? " matches the indexed Git blob."
      : " differs from the indexed Git blob. This check compares exact bytes, including line endings."));
  } catch {
    if (request !== comparison) return;
    updateLocalState("unverified", "This browser could not verify the local file. Indexed source is available.");
  }
});
byId("clear-local").addEventListener("click", () => {
  comparison++;
  localInput.value = "";
  byId("clear-local").hidden = true;
  updateLocalState("none", "No local file selected.");
  localInput.focus();
});

openSource.addEventListener("click", () => {
  const simulated = byId("modified").checked;
  if (simulated || localState === "different" || localState === "unverified") {
    byId("viewer-title").textContent = "Source differs from the indexed revision";
    byId("mismatch-description").textContent = simulated
      ? "The simulated editor buffer differs from the indexed snapshot. Open indexed source to verify the original call site."
      : localState === "different"
        ? "The selected file differs from the indexed Git blob. Open indexed source to verify the original call site."
        : "The selected file could not be verified. Open indexed source to inspect the original call site.";
    if (!simulated && localState === "unverified") {
      byId("viewer-title").textContent = "Local source could not be verified";
    }
    byId("mismatch").hidden = false;
    byId("source").hidden = true;
  } else {
    showSource(false);
  }
  viewer.showModal();
});
byId("open-indexed").addEventListener("click", () => {
  showSource(true);
  byId("source").querySelector("pre").focus();
});
viewer.addEventListener("close", () => openSource.focus());

byId("client").addEventListener("change", renderTrace);
renderTrace();
openSource.disabled = !hasSnapshot;
if (!hasSnapshot) byId("load-error").textContent = "The source snapshot could not load. Reload this page to retry.";
