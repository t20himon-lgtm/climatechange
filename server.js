
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;

const publicFiles = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8"
};

const server = http.createServer((req, res) => {

    const pathname = decodeURIComponent(
        new URL(req.url, `http://${req.headers.host || "localhost"}`).pathname
    );

    const requestedFile = pathname === "/"
        ? "index.html"
        : pathname.replace(/^\/+/, "");

    const filePath = path.resolve(__dirname, requestedFile);

    // Prevent access outside the project folder
    if (!filePath.startsWith(__dirname + path.sep) &&
        filePath !== path.join(__dirname, "index.html")) {

        res.writeHead(403);
        res.end("403 Forbidden");
        return;
    }

    fs.readFile(filePath, (error, content) => {

        if (error) {

            res.writeHead(404, {
                "Content-Type": "text/plain"
            });

            res.end("404 - File Not Found");

            return;

        }

        const extension = path.extname(filePath);

        res.writeHead(200, {
            "Content-Type":
                publicFiles[extension] || "application/octet-stream"
        });

        res.end(content);

    });

});

server.listen(PORT, () => {

    console.log("--------------------------------");

    console.log("ClimateSense Nepal is running!");

    console.log(`http://localhost:${PORT}`);

    console.log("--------------------------------");

});
