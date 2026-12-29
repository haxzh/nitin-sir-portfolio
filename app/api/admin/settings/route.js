import { requireAdmin } from "../../../../src/lib/admin-auth";
import { getPool } from "../../../../src/lib/blog-db";

export const runtime = "nodejs";

export async function PUT(request) {
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;

  let settings;
  try {
    settings = await request.json();
  } catch {
    return Response.json({ error: "A valid JSON request body is required." }, { status: 400 });
  }

  try {
    const pool = await getPool();
    await pool.execute(
      "INSERT INTO blog_settings (id, settings_json) VALUES (1, ?) ON DUPLICATE KEY UPDATE settings_json = VALUES(settings_json)",
      [JSON.stringify(settings)],
    );
    return Response.json(settings);
  } catch (error) {
    console.error("Could not save blog settings:", error);
    return Response.json({ error: "Could not save blog settings." }, { status: 500 });
  }
}
