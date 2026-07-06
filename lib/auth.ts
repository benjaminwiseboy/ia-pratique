import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "admin_session";

function secret(): string {
  return process.env.ADMIN_SECRET || "dev-insecure-secret-change-me";
}

/**
 * Jeton de session déterministe : dépend du mot de passe ET du secret.
 * Changer l'un ou l'autre invalide toutes les sessions existantes.
 */
export function sessionToken(): string {
  const password = process.env.ADMIN_PASSWORD || "";
  return createHmac("sha256", secret()).update(`admin:${password}`).digest("hex");
}

export function verifyPassword(candidate: string): boolean {
  const expected = process.env.ADMIN_PASSWORD || "";
  if (!expected) return false;
  const a = Buffer.from(candidate);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function verifyToken(token: string | undefined): boolean {
  if (!token) return false;
  const expected = sessionToken();
  const a = Buffer.from(token);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

/** À utiliser dans les Server Components / route handlers pour vérifier l'accès admin. */
export function isAuthenticated(): boolean {
  const token = cookies().get(ADMIN_COOKIE)?.value;
  return verifyToken(token);
}
