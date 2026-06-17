const http = require("http");
const fs = require("fs");
const path = require("path");

const root = __dirname;
const host = process.env.HOST || "127.0.0.1";
const port = Number(process.env.PORT || 3000);

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp"
};

function send(res, status, body, type = "text/plain; charset=utf-8") {
  res.writeHead(status, {
    "Content-Type": type,
    "Cache-Control": "no-store"
  });
  res.end(body);
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  let filePath = decodeURIComponent(url.pathname);

  if (filePath === "/api/health") {
    send(res, 200, JSON.stringify({ ok: true, app: "World Photo Auto Poster" }), types[".json"]);
    return;
  }

  if (filePath === "/") {
    filePath = "/index.html";
  }

  const fullPath = path.normalize(path.join(root, filePath));
  if (!fullPath.startsWith(root)) {
    send(res, 403, "Forbidden");
    return;
  }

  fs.readFile(fullPath, (error, data) => {
    if (error) {
      send(res, 404, "Not found");
      return;
    }

    const ext = path.extname(fullPath).toLowerCase();
    send(res, 200, data, types[ext] || "application/octet-stream");
  });
});

server.listen(port, host, () => {
  console.log(`World Photo Auto Poster running at http://${host}:${port}`);
});
