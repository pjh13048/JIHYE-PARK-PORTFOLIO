import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";
import multer from "multer";
import fs from "fs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const db = new Database("portfolio.db");

// Ensure uploads directory exists
const uploadDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// Configure multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    year TEXT NOT NULL,
    thumbnail TEXT NOT NULL,
    images TEXT, -- JSON array of image paths
    description TEXT,
    concept TEXT,
    role TEXT,
    tools TEXT,
    outcome TEXT,
    is_featured INTEGER DEFAULT 0
  );
`);

// Check if images column exists, if not add it (for migration)
try {
  db.prepare("SELECT images FROM projects LIMIT 1").get();
} catch (e) {
  db.exec("ALTER TABLE projects ADD COLUMN images TEXT");
}

db.exec(`
  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    project_type TEXT,
    budget TEXT,
    message TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Seed initial data if empty
const projectCount = db.prepare("SELECT COUNT(*) as count FROM projects").get() as { count: number };
if (projectCount.count === 0) {
  const insert = db.prepare(`
    INSERT INTO projects (title, category, year, thumbnail, description, concept, role, tools, outcome, is_featured)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  
  insert.run(
    "AI Visual Campaign", 
    "AI Design", 
    "2025", 
    "https://picsum.photos/seed/ai-visual/800/600",
    "A comprehensive visual campaign using generative AI tools.",
    "Exploring the intersection of human creativity and machine intelligence.",
    "Lead Designer",
    "Midjourney, Photoshop",
    "Increased brand engagement by 40%.",
    1
  );
  
  insert.run(
    "Brand Motion Design", 
    "Motion Graphics", 
    "2024", 
    "https://picsum.photos/seed/motion/800/600",
    "Dynamic motion branding for a tech startup.",
    "Visualizing speed and connectivity through fluid motion.",
    "Motion Designer",
    "After Effects, Illustrator",
    "Successfully launched at a major tech conference.",
    1
  );
  
  insert.run(
    "3D + AI Graphic", 
    "Visual Design", 
    "2024", 
    "https://picsum.photos/seed/3d-ai/800/600",
    "Experimental 3D graphics enhanced with AI textures.",
    "Creating surreal landscapes that challenge perception.",
    "3D Artist",
    "Blender, Stable Diffusion",
    "Featured in several design galleries.",
    1
  );
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use("/uploads", express.static(uploadDir));

  // API Routes
  app.post("/api/upload", upload.array("files"), (req, res) => {
    const files = req.files as Express.Multer.File[];
    const paths = files.map(file => `/uploads/${file.filename}`);
    res.json({ paths });
  });

  app.get("/api/projects", (req, res) => {
    const projects = db.prepare("SELECT * FROM projects ORDER BY id DESC").all();
    // Parse images JSON
    const parsedProjects = projects.map((p: any) => ({
      ...p,
      images: p.images ? JSON.parse(p.images) : []
    }));
    res.json(parsedProjects);
  });

  app.post("/api/projects", (req, res) => {
    const { title, category, year, thumbnail, images, description, concept, role, tools, outcome, is_featured } = req.body;
    const info = db.prepare(`
      INSERT INTO projects (title, category, year, thumbnail, images, description, concept, role, tools, outcome, is_featured)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(title, category, year, thumbnail, JSON.stringify(images || []), description, concept, role, tools, outcome, is_featured ? 1 : 0);
    res.json({ id: info.lastInsertRowid });
  });

  app.put("/api/projects/:id", (req, res) => {
    const { id } = req.params;
    const { title, category, year, thumbnail, images, description, concept, role, tools, outcome, is_featured } = req.body;
    db.prepare(`
      UPDATE projects 
      SET title = ?, category = ?, year = ?, thumbnail = ?, images = ?, description = ?, concept = ?, role = ?, tools = ?, outcome = ?, is_featured = ?
      WHERE id = ?
    `).run(title, category, year, thumbnail, JSON.stringify(images || []), description, concept, role, tools, outcome, is_featured ? 1 : 0, id);
    res.json({ success: true });
  });

  app.delete("/api/projects/:id", (req, res) => {
    const { id } = req.params;
    db.prepare("DELETE FROM projects WHERE id = ?").run(id);
    res.json({ success: true });
  });

  app.post("/api/contact", (req, res) => {
    const { name, email, project_type, budget, message } = req.body;
    db.prepare(`
      INSERT INTO messages (name, email, project_type, budget, message)
      VALUES (?, ?, ?, ?, ?)
    `).run(name, email, project_type, budget, message);
    res.json({ success: true });
  });

  app.get("/api/messages", (req, res) => {
    const messages = db.prepare("SELECT * FROM messages ORDER BY created_at DESC").all();
    res.json(messages);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
