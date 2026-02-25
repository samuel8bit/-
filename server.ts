import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import crypto from "crypto";

const db = new Database("game.db");
db.exec(`
  CREATE TABLE IF NOT EXISTS draws (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    device_hash TEXT UNIQUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);
try {
  db.exec(`ALTER TABLE draws ADD COLUMN prize TEXT`);
} catch (e) {
  // Ignore if column already exists
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  app.post("/api/check-draw", (req, res) => {
    const { deviceId } = req.body;
    const ua = req.headers["user-agent"] || "unknown";
    const ip =
      req.headers["x-forwarded-for"] || req.socket.remoteAddress || "unknown";
    const hash = crypto
      .createHash("sha256")
      .update(`${ua}-${ip}-${deviceId}`)
      .digest("hex");

    const row = db
      .prepare("SELECT * FROM draws WHERE device_hash = ?")
      .get(hash) as any;
    if (row) {
      res.json({
        drawn: true,
        prize: row.prize ? JSON.parse(row.prize) : null,
      });
    } else {
      res.json({ drawn: false });
    }
  });

  app.post("/api/record-draw", (req, res) => {
    const { deviceId, prize } = req.body;
    const ua = req.headers["user-agent"] || "unknown";
    const ip =
      req.headers["x-forwarded-for"] || req.socket.remoteAddress || "unknown";
    const hash = crypto
      .createHash("sha256")
      .update(`${ua}-${ip}-${deviceId}`)
      .digest("hex");

    try {
      db.prepare("INSERT INTO draws (device_hash, prize) VALUES (?, ?)").run(
        hash,
        prize ? JSON.stringify(prize) : null,
      );
      res.json({ success: true });
    } catch (e) {
      res.json({ success: false, error: "Already drawn" });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static("dist"));
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
