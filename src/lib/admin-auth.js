import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

function sign(tokenId, secret) {
  return createHmac("sha256", secret).update(tokenId).digest("hex");
}

export function createAdminToken() {
  const secret = process.env.ADMIN_PASSWORD || "";
  const tokenId = randomBytes(32).toString("base64url");
  return `${tokenId}.${sign(tokenId, secret)}`;
}

export function requireAdmin(request) {
  const token = request.headers.get("x-admin-token");
  const secret = process.env.ADMIN_PASSWORD || "";
  const [tokenId, signature, extra] = token?.split(".") || [];
  if (secret && tokenId && signature && !extra) {
    const expected = Buffer.from(sign(tokenId, secret), "hex");
    const actual = Buffer.from(signature, "hex");
    if (expected.length === actual.length && timingSafeEqual(expected, actual)) return null;
  }
  return Response.json({ error: "Admin authentication required." }, { status: 401 });
}
