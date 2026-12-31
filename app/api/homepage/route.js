import { getHomepageContent } from "../../_lib/blog-db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    return Response.json(await getHomepageContent());
  } catch (error) {
    console.error("Could not load homepage content:", error);
    return Response.json({ error: "Could not load homepage content." }, { status: 500 });
  }
}
