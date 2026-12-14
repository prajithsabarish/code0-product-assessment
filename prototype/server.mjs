import { createServer } from "node:http";
import { readFile } from "node:fs/promises";

const routes = new Map([
  ["/", ["index.html", "text/html; charset=utf-8"]],
  ["/styles.css", ["styles.css", "text/css; charset=utf-8"]],
  ["/app.js", ["app.js", "text/javascript; charset=utf-8"]],
  ["/snapshot.js", ["snapshot.js", "text/javascript; charset=utf-8"]]
]);

const server = createServer(async (request, response) => {
  const route = routes.get(request.url);
  if (!route || request.method !== "GET") {
    response.writeHead(404).end("Not found");
    return;
  }

  try {
    const [file, type] = route;
    const content = await readFile(new URL(file, import.meta.url));
    response.writeHead(200, { "Content-Type": type, "Cache-Control": "no-store" }).end(content);
  } catch {
    response.writeHead(500).end("Could not read prototype file");
  }
});

server.listen(4173, "127.0.0.1", () => {
  console.log("Trace Evidence prototype at http://127.0.0.1:4173");
});
