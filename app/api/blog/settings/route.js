import { demoSettings, getPool, mapSettings } from "../../../../src/lib/blog-db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const pool = await getPool();
    const [rows] = await pool.execute("SELECT settings_json FROM blog_settings WHERE id = 1");
    return Response.json(rows.length ? mapSettings(rows[0]) : demoSettings);
  } catch (error) {
    console.error("Could not load blog settings:", error);
    return Response.json({ error: "Could not load blog settings." }, { status: 500 });
  }
}
