import mysql from "mysql2/promise";
import { defaultHomepageContent } from "./homepage-content";

export const POST_SECTIONS = ["Blog", "Article", "News", "Gallery", "Reward"];

export const demoPosts = [
  { id: "1", slug: "the-dna-of-a-global-empire", title: "The DNA of a Global Empire", category: "Insights", section: "Blog", publish_date: "May 10, 2026", excerpt: "Leadership, enterprise and the long view behind a global business ecosystem.", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85", content: "", author: "ONEXNEWS Desk", tags: "Leadership, Enterprise", featured: true, status: "Published" },
  { id: "2", slug: "real-estate-tokenization-the-2026-shift", title: "Real Estate Tokenization: The 2026 Shift", category: "Business", section: "Blog", publish_date: "May 12, 2026", excerpt: "How real assets are becoming more accessible to global investors.", image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85", content: "", author: "ONEXNEWS Desk", tags: "Real Estate, Investment", featured: false, status: "Published" },
  { id: "3", slug: "education-equity-the-academys-mission", title: "Education Equity: The Academy's Mission", category: "Academy", section: "Blog", publish_date: "May 15, 2026", excerpt: "Building learning opportunities that prepare the next generation.", image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1200&q=85", content: "", author: "ONEXNEWS Desk", tags: "Education, Academy", featured: false, status: "Published" },
  { id: "4", slug: "philanthropy-as-a-strategic-pillar", title: "Philanthropy as a Strategic Pillar", category: "Foundation", section: "Blog", publish_date: "May 18, 2026", excerpt: "A practical approach to creating measurable community impact.", image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=85", content: "", author: "ONEXNEWS Desk", tags: "Foundation, Community", featured: false, status: "Published" },
  { id: "5", slug: "strategic-consulting-in-emerging-hubs", title: "Strategic Consulting in Emerging Hubs", category: "Services", section: "Blog", publish_date: "May 20, 2026", excerpt: "The decisions and relationships that shape international expansion.", image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85", content: "", author: "ONEXNEWS Desk", tags: "Consulting, Business", featured: false, status: "Published" },
  { id: "6", slug: "the-art-of-visionary-patience", title: "The Art of Visionary Patience", category: "Leadership", section: "Blog", publish_date: "May 22, 2026", excerpt: "Why durable leadership values conviction, timing and perspective.", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85", content: "", author: "ONEXNEWS Desk", tags: "Leadership, Strategy", featured: false, status: "Published" },
];

export const demoSettings = {
  eyebrow: "Global Insights",
  title: "The Gazette",
  subtitle: "Business insight and leadership from Dr. Nittin K.A.",
  heroImage: "/videos/videolatest.mp4",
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

let pool;
let initialization;

async function initializeDatabase() {
  const requiredVariables = ["DB_HOST", "DB_NAME", "DB_USER", "DB_PASSWORD"];
  const missingVariables = requiredVariables.filter((name) => !process.env[name]);
  if (missingVariables.length) {
    throw new Error(`Missing required database environment variables: ${missingVariables.join(", ")}`);
  }

  const database = process.env.DB_NAME;
  if (!/^[A-Za-z0-9_]+$/.test(database)) {
    throw new Error("DB_NAME may contain only letters, numbers, and underscores.");
  }
  const config = {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    multipleStatements: false,
  };

  const connection = await mysql.createConnection({ ...config, database });
  await connection.end();

  pool = mysql.createPool({ ...config, database, waitForConnections: true, connectionLimit: 10 });
  await pool.execute(`
    CREATE TABLE IF NOT EXISTS blog_posts (
      id VARCHAR(64) PRIMARY KEY,
      slug VARCHAR(255) NOT NULL UNIQUE,
      title VARCHAR(255) NOT NULL,
      category VARCHAR(100) NOT NULL DEFAULT 'Insights',
      section VARCHAR(32) NOT NULL DEFAULT 'Blog',
      sections TEXT,
      publish_date VARCHAR(100) NOT NULL DEFAULT '',
      excerpt TEXT,
      recognition_text TEXT,
      gallery_images LONGTEXT,
      image MEDIUMTEXT,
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
  await pool.execute(`
    CREATE TABLE IF NOT EXISTS blog_settings (
      id TINYINT PRIMARY KEY,
      settings_json JSON NOT NULL,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB
  `);
  await pool.execute(`
    CREATE TABLE IF NOT EXISTS homepage_settings (
      id TINYINT PRIMARY KEY,
      settings_json JSON NOT NULL,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB
  `);

  const [columns] = await pool.execute(
    `SELECT COLUMN_NAME, DATA_TYPE
     FROM INFORMATION_SCHEMA.COLUMNS
     WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'blog_posts'
       AND COLUMN_NAME IN ('section', 'sections', 'image', 'recognition_text', 'gallery_images')`,
  );
  if (!columns.some((column) => column.COLUMN_NAME === "section")) {
    await pool.execute(
      "ALTER TABLE blog_posts ADD COLUMN section VARCHAR(32) NOT NULL DEFAULT 'Blog' AFTER category",
    );
  }
  if (!columns.some((column) => column.COLUMN_NAME === "recognition_text")) {
    await pool.execute(
      "ALTER TABLE blog_posts ADD COLUMN recognition_text TEXT AFTER excerpt",
    );
  }
  if (!columns.some((column) => column.COLUMN_NAME === "sections")) {
    await pool.execute(
      "ALTER TABLE blog_posts ADD COLUMN sections TEXT AFTER section",
    );
  }
  if (!columns.some((column) => column.COLUMN_NAME === "gallery_images")) {
    await pool.execute(
      "ALTER TABLE blog_posts ADD COLUMN gallery_images LONGTEXT AFTER recognition_text",
    );
  } else {
    const galleryImagesColumn = columns.find((column) => column.COLUMN_NAME === "gallery_images");
    if (galleryImagesColumn?.DATA_TYPE !== "longtext") {
      await pool.execute("ALTER TABLE blog_posts MODIFY gallery_images LONGTEXT");
    }
  }
  const imageColumn = columns.find((column) => column.COLUMN_NAME === "image");
  if (imageColumn?.DATA_TYPE === "text") {
    await pool.execute("ALTER TABLE blog_posts MODIFY image MEDIUMTEXT");
  }

  const [postRows] = await pool.execute("SELECT COUNT(*) AS count FROM blog_posts");
  if (Number(postRows[0].count) === 0) {
    for (const [index, post] of demoPosts.entries()) {
      await pool.execute(
        `INSERT INTO blog_posts
          (id, slug, title, category, publish_date, excerpt, image, content, author, tags, featured, status, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [post.id, post.slug, post.title, post.category, post.publish_date, post.excerpt, post.image, post.content, post.author, post.tags, post.featured ? 1 : 0, post.status, index],
      );
    }
  }

  const [settingsRows] = await pool.execute("SELECT COUNT(*) AS count FROM blog_settings");
  if (Number(settingsRows[0].count) === 0) {
    await pool.execute("INSERT INTO blog_settings (id, settings_json) VALUES (1, ?)", [JSON.stringify(demoSettings)]);
  }
  const [homepageRows] = await pool.execute("SELECT COUNT(*) AS count FROM homepage_settings");
  if (Number(homepageRows[0].count) === 0) {
    await pool.execute(
      "INSERT INTO homepage_settings (id, settings_json) VALUES (1, ?)",
      [JSON.stringify(defaultHomepageContent)],
    );
  }
  return pool;
}

export function getPool() {
  if (!initialization) {
    initialization = initializeDatabase().catch((error) => {
      initialization = undefined;
      throw error;
    });
  }
  return initialization;
}

export async function getHomepageContent() {
  const pool = await getPool();
  const [rows] = await pool.execute("SELECT settings_json FROM homepage_settings WHERE id = 1");
  if (!rows.length) return defaultHomepageContent;
  const storedContent = typeof rows[0].settings_json === "string"
    ? JSON.parse(rows[0].settings_json)
    : rows[0].settings_json;
  if (!storedContent || typeof storedContent !== "object" || Array.isArray(storedContent)) {
    throw new Error("Stored homepage settings must be a JSON object.");
  }
  const storedChairman = storedContent.chairman;
  if (
    storedChairman !== undefined
    && (!storedChairman || typeof storedChairman !== "object" || Array.isArray(storedChairman))
  ) {
    throw new Error("Stored chairman portrait settings must be a JSON object.");
  }
  return {
    ...defaultHomepageContent,
    ...storedContent,
    chairman: {
      ...defaultHomepageContent.chairman,
      ...(storedChairman || {}),
    },
  };
}

export async function saveHomepageContent(content) {
  const pool = await getPool();
  await pool.execute(
    "INSERT INTO homepage_settings (id, settings_json) VALUES (1, ?) ON DUPLICATE KEY UPDATE settings_json = VALUES(settings_json)",
    [JSON.stringify(content)],
  );
}

export function mapPost(row) {
  let sections;
  try {
    sections = typeof row.sections === "string" ? JSON.parse(row.sections) : row.sections;
  } catch {
    sections = null;
  }
  if (!Array.isArray(sections) || sections.length === 0 || sections.some((section) => !POST_SECTIONS.includes(section))) {
    sections = [row.section || "Blog"];
  }

  let galleryImages;
  try {
    galleryImages = typeof row.gallery_images === "string" ? JSON.parse(row.gallery_images) : row.gallery_images;
  } catch {
    galleryImages = null;
  }
  if (!Array.isArray(galleryImages) || galleryImages.some((image) => typeof image !== "string")) {
    galleryImages = [];
  }
  if (galleryImages.length === 0 && sections.some((section) => section === "Gallery" || section === "Reward") && row.image) {
    galleryImages = [row.image];
  }

  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    category: row.category,
    section: sections[0],
    sections,
    date: row.publish_date,
    excerpt: row.excerpt || "",
    recognitionText: row.recognition_text || "",
    galleryImages,
    image: row.image || "",
    content: row.content || "",
    author: row.author || "ONEXNEWS Desk",
    tags: row.tags || "",
    featured: Boolean(row.featured),
    status: row.status,
  };
}

export function normalizePostSections(post) {
  if (post.sections === undefined) return [post.section || "Blog"];
  if (!Array.isArray(post.sections)) return [];
  return [...new Set(post.sections)];
}

export function normalizePostSlug(post) {
  return post.slug || post.title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function mapSettings(row) {
  if (!row) return demoSettings;
  return typeof row.settings_json === "string" ? JSON.parse(row.settings_json) : row.settings_json;
}
