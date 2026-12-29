import { createAdminToken } from "../../../../src/lib/admin-auth";

export async function POST(request) {
  const adminPassword = process.env.ADMIN_PASSWORD || "";
  if (!adminPassword) {
    return Response.json({ error: "ADMIN_PASSWORD is not configured." }, { status: 503 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "A valid JSON request body is required." }, { status: 400 });
  }

  if (body?.password !== adminPassword) {
    return Response.json({ error: "Incorrect admin password." }, { status: 401 });
  }
  return Response.json({ token: createAdminToken() });
}
