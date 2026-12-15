const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;

// Only these files are ever served. Everything else (server.js, package.json,
// .git/, etc.) returns 404.
const publicFiles = {
    "/index.html": "text/html; charset=utf-8",
    "/style.css": "text/css; charset=utf-8",
    "/script.js": "text/javascript; charset=utf-8",
    "/charts.js": "text/javascript; charset=utf-8"
};

const securityHeaders = {
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "no-referrer"
};

function send(res, status, type, body) {
    res.writeHead(status, { "Content-Type": type, ...securityHeaders });
    res.end(body);
}

const server = http.createServer((req, res) => {

    if (req.method !== "GET" && req.method !== "HEAD") {
        return send(res, 405, "text/plain", "405 - Method Not Allowed");
    }

    let pathname;

    try {
        pathname = decodeURIComponent(
            new URL(req.url, `http://${req.headers.host || "localhost"}`).pathname
        );
    } catch (error) {
        // Malformed URL encoding (e.g. /%E0%A4%A) - don't crash
        return send(res, 400, "text/plain", "400 - Bad Request");
    }

    if (pathname === "/") {
        pathname = "/index.html";
    }

    const contentType = publicFiles[pathname];

    if (!contentType) {
        return send(res, 404, "text/plain", "404 - File Not Found");
    }

    const filePath = path.join(__dirname, pathname);

    fs.readFile(filePath, (error, content) => {

        if (error) {
            return send(res, 404, "text/plain", "404 - File Not Found");
        }

        send(res, 200, contentType, req.method === "HEAD" ? "" : content);

    });

});

server.listen(PORT, () => {

    console.log("--------------------------------");
    console.log("ClimateSense Nepal is running!");
    console.log(`http://localhost:${PORT}`);
    console.log("--------------------------------");

});
