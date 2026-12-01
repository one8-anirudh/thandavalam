const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;
const DB_FILE = path.join(__dirname, "users.json");
const ADMIN_KEY = "thandavalam-admin-2026"; // Change this to your own private password

if (!fs.existsSync(DB_FILE)) {
  fs.writeFileSync(DB_FILE, "[]", "utf8");
}

const MIME_TYPES = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "application/javascript",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg"
};

const server = http.createServer((req, res) => {
  const parsedUrl = new URL(req.url, `http://localhost:${PORT}`);
  const pathname = parsedUrl.pathname;

  // 1. SAVE LOGIN TO DATABASE (POST /api/login)
  if (req.method === "POST" && pathname === "/api/login") {
    let body = "";
    req.on("data", chunk => (body += chunk));
    req.on("end", () => {
      try {
        const { name, phone, email } = JSON.parse(body);
        if (!phone && !email) {
          res.writeHead(400, { "Content-Type": "application/json" });
          return res.end(JSON.stringify({ error: "Phone or email required" }));
        }

        const users = JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
        const record = {
          id: "USR-" + Date.now(),
          name: name || "Passenger",
          phone: phone || "-",
          email: email || "-",
          loggedInAt: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })
        };

        users.push(record);
        fs.writeFileSync(DB_FILE, JSON.stringify(users, null, 2), "utf8");

        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ success: true, user: record }));
      } catch (err) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Invalid request data" }));
      }
    });
    return;
  }

  // 2. ADMIN-ONLY READ ROUTE (GET /api/users?key=YOUR_SECRET_KEY)
  if (req.method === "GET" && pathname === "/api/users") {
    const key = parsedUrl.searchParams.get("key");
    if (key !== ADMIN_KEY) {
      res.writeHead(403, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ error: "Unauthorized: Invalid admin key" }));
    }
    const users = fs.readFileSync(DB_FILE, "utf8");
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(users);
  }

  // 3. BLOCK DIRECT ACCESS TO SENSITIVE FILES
  const blockedFiles = ["/users.json", "/orders.json", "/server.js", "/.env", "/.gitignore"];
  if (blockedFiles.includes(pathname.toLowerCase())) {
    res.writeHead(403, { "Content-Type": "text/plain" });
    return res.end("403 Forbidden");
  }

  // 4. SERVE PUBLIC FRONTEND FILES ONLY
  let filePath = path.join(__dirname, pathname === "/" ? "index.html" : pathname);
  const ext = path.extname(filePath).toLowerCase();

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404);
      return res.end("Not found");
    }
    res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
    res.end(content);
  });
});

server.listen(PORT, () => {
  console.log(`Thandavalam running at http://localhost:${PORT}`);
});