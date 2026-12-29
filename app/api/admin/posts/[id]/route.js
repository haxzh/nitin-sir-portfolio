import { requireAdmin } from "../../../../../src/lib/admin-auth";
import { getPool, mapPost, normalizePostSections, normalizePostSlug, POST_SECTIONS } from "../../../../../src/lib/blog-db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function PUT(request, { params }) {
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

  const { id } = await params;
  const slug = normalizePostSlug(post);
  try {
    const pool = await getPool();
    await pool.execute(
      `UPDATE blog_posts SET slug = ?, title = ?, category = ?, section = ?, sections = ?, publish_date = ?, excerpt = ?, recognition_text = ?, gallery_images = ?, image = ?,
       content = ?, author = ?, tags = ?, featured = ?, status = ? WHERE id = ?`,
      [slug, post.title.trim(), post.category || "Insights", section, JSON.stringify(sections), post.date || "", post.excerpt || "", post.recognitionText || "", JSON.stringify(galleryImages), post.image || "", post.content || "", post.author || "ONEXNEWS Desk", post.tags || "", post.featured ? 1 : 0, post.status || "Draft", id],
    );
    const [rows] = await pool.execute("SELECT * FROM blog_posts WHERE id = ?", [id]);
    return Response.json(rows.length ? mapPost(rows[0]) : null);
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return Response.json({ error: "This URL slug is already used." }, { status: 400 });
    }
    console.error("Could not update post:", error);
    return Response.json({ error: "Could not update post." }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;

  const { id } = await params;
  try {
    const pool = await getPool();
    await pool.execute("DELETE FROM blog_posts WHERE id = ?", [id]);
    return new Response(null, { status: 204 });
  } catch (error) {
    console.error("Could not delete post:", error);
    return Response.json({ error: "Could not delete post." }, { status: 500 });
  }
}
