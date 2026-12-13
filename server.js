import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const PORT = process.env.PORT || 3000;
const ROOT = fileURLToPath(new URL(".", import.meta.url));

const types = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8"
};

// Only the site files are served: index.html, style.css and everything in /js.
// server.js, package.json, .git/ and the rest return 404.
const isPublic = pathname =>
    pathname === "/index.html" ||
    pathname === "/style.css" ||
    (pathname.startsWith("/js/") && extname(pathname) === ".js");

const securityHeaders = {
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "no-referrer"
};

function send(res, status, type, body) {
    res.writeHead(status, { "Content-Type": type, ...securityHeaders });
    res.end(body);
}

const server = createServer(async (req, res) => {

    if (req.method !== "GET" && req.method !== "HEAD") {
        return send(res, 405, "text/plain", "405 - Method Not Allowed");
    }

    let pathname;

    try {
        pathname = decodeURIComponent(
            new URL(req.url, `http://${req.headers.host || "localhost"}`).pathname
        );
    } catch {
        return send(res, 400, "text/plain", "400 - Bad Request");
    }

    if (pathname === "/") pathname = "/index.html";

    const safePath = normalize(pathname);

    if (safePath.includes("..") || !isPublic(safePath)) {
        return send(res, 404, "text/plain", "404 - File Not Found");
    }

    try {
        const content = await readFile(join(ROOT, safePath));
        send(res, 200, types[extname(safePath)], req.method === "HEAD" ? "" : content);
    } catch {
        send(res, 404, "text/plain", "404 - File Not Found");
    }
});

server.listen(PORT, () => {
    console.log("--------------------------------");
    console.log("ClimateSense Nepal is running!");
    console.log(`http://localhost:${PORT}`);
    console.log("--------------------------------");
});
