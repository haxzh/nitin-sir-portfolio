import { getPool, mapPost } from "../../../src/lib/blog-db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const pool = await getPool();
    const [rows] = await pool.execute(
      "SELECT * FROM blog_posts WHERE status = 'Published' ORDER BY sort_order ASC, created_at DESC",
    );
    return Response.json(rows.map(mapPost));
  } catch (error) {
    console.error("Could not load blog posts:", error);
    return Response.json({ error: "Could not load blog posts." }, { status: 500 });
  }
}
