import express from "express";
import fs from "fs";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Support large base64 image payloads
  app.use(express.json({ limit: "50mb" }));

  // API endpoint to save user uploaded images and data directly to src/data/defaultData.ts
  app.post("/api/save-default-data", (req, res) => {
    try {
      const data = req.body;
      if (!data || typeof data !== "object") {
        return res.status(400).json({ error: "Invalid app data object provided" });
      }

      const filePath = path.join(process.cwd(), "src", "data", "defaultData.ts");
      const fileContent = `import { AppData } from '../types';\n\nexport const initialAppData: AppData = ${JSON.stringify(data, null, 2)};\n`;

      fs.writeFileSync(filePath, fileContent, "utf-8");
      console.log("[STORAGE] Successfully persisted custom app state & images to src/data/defaultData.ts");
      return res.json({ success: true, message: "Saved permanently to defaultData.ts" });
    } catch (err) {
      console.error("[STORAGE] Failed to write to defaultData.ts:", err);
      return res.status(500).json({ error: "Failed to persist to workspace source file" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
