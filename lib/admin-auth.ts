import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { io } from "next/cache";
import { cookies } from "next/headers";

const cookieName = "infortrav_admin";
const sessionSeconds = 60 * 60 * 24 * 7;

function digest(value: string) {
  return createHash("sha256").update(value).digest();
}

function equalText(left: string, right: string) {
  return timingSafeEqual(digest(left), digest(right));
}

function sign(payload: string) {
  const secret = process.env.SESSION_SECRET;
  if (!secret) throw new Error("SESSION_SECRET is not configured.");
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

export function isAdminConfigured() {
  return Boolean(
    process.env.ADMIN_EMAIL &&
    process.env.ADMIN_PASSWORD &&
    process.env.SESSION_SECRET &&
    process.env.SESSION_SECRET.length >= 32,
  );
}

export function authenticateAdmin(email: string, password: string) {
  const configuredEmail = process.env.ADMIN_EMAIL;
  const configuredPassword = process.env.ADMIN_PASSWORD;
  if (!isAdminConfigured() || !configuredEmail || !configuredPassword) return false;
  return equalText(email.trim().toLowerCase(), configuredEmail.trim().toLowerCase()) &&
    equalText(password, configuredPassword);
}

export function createAdminSession(email: string) {
  const payload = Buffer.from(JSON.stringify({ email, exp: Date.now() + sessionSeconds * 1000 })).toString("base64url");
  return payload + "." + sign(payload);
}

export async function getAdminSession() {
  await io();
  const token = (await cookies()).get(cookieName)?.value;
  if (!token) return null;
  const [payload, signature, extra] = token.split(".");
  if (!payload || !signature || extra || !isAdminConfigured()) return null;

  try {
    if (!equalText(signature, sign(payload))) return null;
    const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as { email?: unknown; exp?: unknown };
    if (session.email !== process.env.ADMIN_EMAIL?.trim().toLowerCase() ||
        typeof session.exp !== "number" || session.exp <= Date.now()) return null;
    return { email: session.email };
  } catch {
    return null;
  }
}

export const adminCookie = {
  name: cookieName,
  maxAge: sessionSeconds,
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
};
