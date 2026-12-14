const edges = [
  { from: "Client.request", to: "Client.send", line: 825, call: "Send the prepared request", reason: "The public request method builds a Request and calls send with its authentication and follow_redirects options." },
  { from: "Client.send", to: "_send_handling_auth", line: 914, call: "Apply authentication", reason: "send sets up authentication and delegates to the auth wrapper with the redirect option." },
  { from: "_send_handling_auth", to: "_send_handling_redirects", line: 942, call: "Enter the redirect loop", reason: "For each request supplied by the authentication flow, the wrapper invokes redirect handling." },
  { from: "_send_handling_redirects", to: "_send_single_request", line: 979, call: "Dispatch one request", reason: "Each redirect-loop iteration sends one request. When the response has a redirect location, the loop builds a new request or leaves it on response.next_request." },
  { from: "_send_single_request", to: "Selected transport", line: 1014, call: "Dispatch to the selected transport", reason: "The call site is known. The concrete transport depends on URL mounts or the transport supplied to Client. The default transport and a configured MockTransport can both implement this call.", conditional: true }
];

const byId = (id) => document.getElementById(id);
const trace = byId("trace");
const viewer = byId("viewer");
const openSource = byId("open-source");
const sourcePath = "httpx/_client.py";
const sha = "26d48e0634e6ee9cdc0533996db289ce4b430177";
let selected = edges.length - 1;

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

appendNode(edges[0].from);
edges.forEach((edge, index) => {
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
  appendNode(edge.to);
});
showEvidence(selected);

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

openSource.addEventListener("click", () => {
  if (byId("modified").checked) {
    byId("viewer-title").textContent = "Source differs from the indexed revision";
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

openSource.disabled = false;
