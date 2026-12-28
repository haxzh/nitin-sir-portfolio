import "dotenv/config";
import express from "express";
import mysql from "mysql2/promise";
import crypto from "node:crypto";

const app = express();
app.use(express.json({ limit: "12mb" }));

const port = Number(process.env.API_PORT || 3001);
const adminPassword = process.env.ADMIN_PASSWORD || "";
const adminTokens = new Set();

const demoPosts = [
  { id: "1", slug: "the-dna-of-a-global-empire", title: "The DNA of a Global Empire", category: "Insights", publish_date: "May 10, 2026", excerpt: "Leadership, enterprise and the long view behind a global business ecosystem.", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85", content: "", author: "ONEXNEWS Desk", tags: "Leadership, Enterprise", featured: true, status: "Published" },
  { id: "2", slug: "real-estate-tokenization-the-2026-shift", title: "Real Estate Tokenization: The 2026 Shift", category: "Business", publish_date: "May 12, 2026", excerpt: "How real assets are becoming more accessible to global investors.", image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85", content: "", author: "ONEXNEWS Desk", tags: "Real Estate, Investment", featured: false, status: "Published" },
  { id: "3", slug: "education-equity-the-academys-mission", title: "Education Equity: The Academy's Mission", category: "Academy", publish_date: "May 15, 2026", excerpt: "Building learning opportunities that prepare the next generation.", image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1200&q=85", content: "", author: "ONEXNEWS Desk", tags: "Education, Academy", featured: false, status: "Published" },
  { id: "4", slug: "philanthropy-as-a-strategic-pillar", title: "Philanthropy as a Strategic Pillar", category: "Foundation", publish_date: "May 18, 2026", excerpt: "A practical approach to creating measurable community impact.", image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=85", content: "", author: "ONEXNEWS Desk", tags: "Foundation, Community", featured: false, status: "Published" },
  { id: "5", slug: "strategic-consulting-in-emerging-hubs", title: "Strategic Consulting in Emerging Hubs", category: "Services", publish_date: "May 20, 2026", excerpt: "The decisions and relationships that shape international expansion.", image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85", content: "", author: "ONEXNEWS Desk", tags: "Consulting, Business", featured: false, status: "Published" },
  { id: "6", slug: "the-art-of-visionary-patience", title: "The Art of Visionary Patience", category: "Leadership", publish_date: "May 22, 2026", excerpt: "Why durable leadership values conviction, timing and perspective.", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85", content: "", author: "ONEXNEWS Desk", tags: "Leadership, Strategy", featured: false, status: "Published" },
];

const demoSettings = {
  eyebrow: "Global Insights",
  title: "The Gazette",
  subtitle: "Business insight and leadership from Dr. Nittin K.A.",
  heroImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=90",
  featureTitle: "The DNA of a Global Empire",
  featureText: "Leadership, enterprise and the long view behind a global business ecosystem.",
  showHero: true,
  showFeature: true,
  showArchive: true,
  paper: "#ffffff",
  ink: "#191919",
  gold: "#a98232",
  layout: "grid",
};

const dbConfig = {
  host: process.env.DB_HOST || "127.0.0.1",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  multipleStatements: false,
};

let db;

async function initializeDatabase() {
  const bootstrap = await mysql.createConnection(dbConfig);
  const database = process.env.DB_NAME || "nitin_sir_portfolio";
  await bootstrap.query(
    `CREATE DATABASE IF NOT EXISTS \`${database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
  );
  await bootstrap.end();

  db = await mysql.createPool({ ...dbConfig, database, waitForConnections: true, connectionLimit: 10 });
  await db.execute(`
    CREATE TABLE IF NOT EXISTS blog_posts (
      id VARCHAR(64) PRIMARY KEY,
      slug VARCHAR(255) NOT NULL UNIQUE,
      title VARCHAR(255) NOT NULL,
      category VARCHAR(100) NOT NULL DEFAULT 'Insights',
      publish_date VARCHAR(100) NOT NULL DEFAULT '',
      excerpt TEXT,
      image TEXT,
      content MEDIUMTEXT,
      author VARCHAR(255) NOT NULL DEFAULT 'ONEXNEWS Desk',
      tags VARCHAR(500) DEFAULT '',
      featured TINYINT(1) NOT NULL DEFAULT 0,
      status VARCHAR(20) NOT NULL DEFAULT 'Draft',
      sort_order INT NOT NULL DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB
  `);
  await db.execute(`
    CREATE TABLE IF NOT EXISTS blog_settings (
      id TINYINT PRIMARY KEY,
      settings_json JSON NOT NULL,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB
  `);

  const [postRows] = await db.execute("SELECT COUNT(*) AS count FROM blog_posts");
  if (postRows[0].count === 0) {
    for (const [index, post] of demoPosts.entries()) {
      await db.execute(
        `INSERT INTO blog_posts
          (id, slug, title, category, publish_date, excerpt, image, content, author, tags, featured, status, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [post.id, post.slug, post.title, post.category, post.publish_date, post.excerpt, post.image, post.content, post.author, post.tags, post.featured ? 1 : 0, post.status, index],
      );
    }
  }

  const [settingsRows] = await db.execute("SELECT COUNT(*) AS count FROM blog_settings");
  if (settingsRows[0].count === 0) {
    await db.execute("INSERT INTO blog_settings (id, settings_json) VALUES (1, ?)", [JSON.stringify(demoSettings)]);
  }
}

function requireAdmin(req, res, next) {
  const token = req.get("x-admin-token");
  if (!token || !adminTokens.has(token)) {
    return res.status(401).json({ error: "Admin authentication required." });
  }
  next();
}

function mapPost(row) {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    category: row.category,
    date: row.publish_date,
    excerpt: row.excerpt || "",
    image: row.image || "",
    content: row.content || "",
    author: row.author || "ONEXNEWS Desk",
    tags: row.tags || "",
    featured: Boolean(row.featured),
    status: row.status,
  };
}

app.post("/api/admin/login", (req, res) => {
  if (!adminPassword) return res.status(503).json({ error: "ADMIN_PASSWORD is not configured." });
  if (req.body?.password !== adminPassword) return res.status(401).json({ error: "Incorrect admin password." });
  const token = crypto.randomBytes(32).toString("hex");
  adminTokens.add(token);
  res.json({ token });
});

app.get("/api/blog", async (_req, res) => {
  try {
    const [rows] = await db.execute(
      "SELECT * FROM blog_posts WHERE status = 'Published' ORDER BY sort_order ASC, created_at DESC LIMIT 6",
    );
    res.json(rows.map(mapPost));
  } catch {
    res.status(500).json({ error: "Could not load blog posts." });
  }
});

app.get("/api/blog/settings", async (_req, res) => {
  try {
    const [rows] = await db.execute("SELECT settings_json FROM blog_settings WHERE id = 1");
    res.json(rows.length ? rows[0].settings_json : demoSettings);
  } catch {
    res.status(500).json({ error: "Could not load blog settings." });
  }
});

app.get("/api/admin/posts", requireAdmin, async (_req, res) => {
  const [rows] = await db.execute("SELECT * FROM blog_posts ORDER BY sort_order ASC, created_at DESC LIMIT 6");
  res.json(rows.map(mapPost));
});

app.post("/api/admin/posts", requireAdmin, async (req, res) => {
  const post = req.body;
  if (!post.title?.trim()) return res.status(400).json({ error: "Title is required." });
  const id = String(post.id || crypto.randomUUID());
  const slug = post.slug || post.title.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  try {
    await db.execute(
      `INSERT INTO blog_posts
        (id, slug, title, category, publish_date, excerpt, image, content, author, tags, featured, status, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, slug, post.title.trim(), post.category || "Insights", post.date || "", post.excerpt || "", post.image || "", post.content || "", post.author || "ONEXNEWS Desk", post.tags || "", post.featured ? 1 : 0, post.status || "Draft", 0],
    );
    const [rows] = await db.execute("SELECT * FROM blog_posts WHERE id = ?", [id]);
    res.status(201).json(mapPost(rows[0]));
  } catch (error) {
    res.status(400).json({ error: error.code === "ER_DUP_ENTRY" ? "This URL slug is already used." : "Could not create post." });
  }
});

app.put("/api/admin/posts/:id", requireAdmin, async (req, res) => {
  const post = req.body;
  const slug = post.slug || post.title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  await db.execute(
    `UPDATE blog_posts SET slug = ?, title = ?, category = ?, publish_date = ?, excerpt = ?, image = ?,
     content = ?, author = ?, tags = ?, featured = ?, status = ? WHERE id = ?`,
    [slug, post.title, post.category || "Insights", post.date || "", post.excerpt || "", post.image || "", post.content || "", post.author || "ONEXNEWS Desk", post.tags || "", post.featured ? 1 : 0, post.status || "Draft", req.params.id],
  );
  const [rows] = await db.execute("SELECT * FROM blog_posts WHERE id = ?", [req.params.id]);
  res.json(rows.length ? mapPost(rows[0]) : null);
});

app.delete("/api/admin/posts/:id", requireAdmin, async (req, res) => {
  await db.execute("DELETE FROM blog_posts WHERE id = ?", [req.params.id]);
  res.status(204).end();
});

app.put("/api/admin/settings", requireAdmin, async (req, res) => {
  await db.execute(
    "INSERT INTO blog_settings (id, settings_json) VALUES (1, ?) ON DUPLICATE KEY UPDATE settings_json = VALUES(settings_json)",
    [JSON.stringify(req.body)],
  );
  res.json(req.body);
});

initializeDatabase()
  .then(() => {
    app.listen(port, "127.0.0.1", () => {
      console.log(`MySQL API listening on http://127.0.0.1:${port}`);
    });
  })
  .catch((error) => {
    console.error("Could not initialize MySQL:", error.message);
    process.exit(1);
  });
