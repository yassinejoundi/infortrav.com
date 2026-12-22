import { cookies } from "next/headers";
import { adminCookie, authenticateAdmin, createAdminSession, isAdminConfigured } from "@/lib/admin-auth";

export async function POST(request: Request) {
  if (!isAdminConfigured()) {
    return Response.json({ message: "La connexion privée n’est pas configurée." }, { status: 503 });
  }
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return Response.json({ message: "Format de connexion invalide." }, { status: 415 });
  }

  const body = await request.json().catch(() => null) as { email?: unknown; password?: unknown } | null;
  if (!body || typeof body.email !== "string" || typeof body.password !== "string" ||
      body.email.length > 120 || body.password.length > 128 ||
      !authenticateAdmin(body.email, body.password)) {
    return Response.json({ message: "Adresse e-mail ou mot de passe incorrect." }, { status: 401 });
  }

  (await cookies()).set(adminCookie.name, createAdminSession(body.email.trim().toLowerCase()), adminCookie);
  return Response.json({ ok: true });
}

export async function DELETE() {
  (await cookies()).set(adminCookie.name, "", { ...adminCookie, maxAge: 0 });
  return new Response(null, { status: 204 });
}
