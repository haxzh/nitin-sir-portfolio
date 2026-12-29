import { requireAdmin } from "../../../../src/lib/admin-auth";
import { getPool, mapPost, normalizePostSections, normalizePostSlug, POST_SECTIONS } from "../../../../src/lib/blog-db";
import { randomUUID } from "node:crypto";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request) {
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;

  try {
    const pool = await getPool();
    const [rows] = await pool.execute(
      "SELECT * FROM blog_posts ORDER BY sort_order ASC, created_at DESC",
    );
    return Response.json(rows.map(mapPost));
  } catch (error) {
    console.error("Could not load admin posts:", error);
    return Response.json({ error: "Could not load admin posts." }, { status: 500 });
  }
}

export async function POST(request) {
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;

  let post;
  try {
    post = await request.json();
  } catch {
    return Response.json({ error: "A valid JSON request body is required." }, { status: 400 });
  }
  if (!post.title?.trim()) {
    return Response.json({ error: "Title is required." }, { status: 400 });
  }
  const sections = normalizePostSections(post);
  if (!sections.length || sections.some((section) => !POST_SECTIONS.includes(section))) {
    return Response.json({ error: "Choose at least one valid content section." }, { status: 400 });
  }
  const section = sections[0];
  const galleryImages = Array.isArray(post.galleryImages)
    ? post.galleryImages
    : post.image && sections.some((item) => item === "Gallery" || item === "Reward")
      ? [post.image]
      : [];
  if (galleryImages.some((image) => typeof image !== "string")) {
    return Response.json({ error: "Gallery images must be valid image values." }, { status: 400 });
  }
  if (sections.includes("Gallery") && post.status === "Published" && galleryImages.length === 0) {
    return Response.json({ error: "Add at least one image to this gallery before publishing." }, { status: 400 });
  }

  const id = String(post.id || randomUUID());
  const slug = normalizePostSlug(post);
  try {
    const pool = await getPool();
    await pool.execute(
      `INSERT INTO blog_posts
        (id, slug, title, category, section, sections, publish_date, excerpt, recognition_text, gallery_images, image, content, author, tags, featured, status, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, slug, post.title.trim(), post.category || "Insights", section, JSON.stringify(sections), post.date || "", post.excerpt || "", post.recognitionText || "", JSON.stringify(galleryImages), post.image || "", post.content || "", post.author || "ONEXNEWS Desk", post.tags || "", post.featured ? 1 : 0, post.status || "Draft", 0],
    );
    const [rows] = await pool.execute("SELECT * FROM blog_posts WHERE id = ?", [id]);
    return Response.json(mapPost(rows[0]), { status: 201 });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return Response.json({ error: "This URL slug is already used." }, { status: 400 });
    }
    console.error("Could not create post:", error);
    return Response.json({ error: "Could not create post." }, { status: 500 });
  }
}
