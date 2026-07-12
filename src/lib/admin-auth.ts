import { cookies } from "next/headers";
import { createHmac, timingSafeEqual } from "crypto";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

const COOKIE_NAME = "shiraz_admin_session";
const COOKIE_PATH = "/";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days

function getSecret(): string {
  const secret = process.env.ADMIN_SECRET;
  if (secret) return secret;
  if (process.env.NODE_ENV === "production") {
    throw new Error("ADMIN_SECRET is required in production");
  }
  return "shiraz-dev-secret";
}

function sign(payload: string): string {
  return createHmac("sha256", getSecret()).update(payload).digest("hex");
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export async function verifyAdminCredentials(
  email: string,
  password: string,
): Promise<boolean> {
  const normalized = normalizeEmail(email);
  const envEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const envPassword = process.env.ADMIN_PASSWORD;

  try {
    const user = await prisma.adminUser.findUnique({
      where: { email: normalized },
    });
    if (user) {
      return bcrypt.compare(password, user.passwordHash);
    }
  } catch {
    // DB unavailable — fall through to env check in development only
  }

  if (process.env.NODE_ENV === "production") {
    return false;
  }

  const fallbackEmail = envEmail ?? "admin@shiraz.co.il";
  const fallbackPassword = envPassword ?? "shiraz-admin-2026";
  return normalized === fallbackEmail && password === fallbackPassword;
}

export async function createAdminSession(email: string): Promise<void> {
  const expires = Date.now() + MAX_AGE * 1000;
  const payload = `${normalizeEmail(email)}:${expires}`;
  const token = `${payload}.${sign(payload)}`;
  const jar = await cookies();
  jar.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: MAX_AGE,
    path: COOKIE_PATH,
  });
}

export async function destroyAdminSession(): Promise<void> {
  const jar = await cookies();
  jar.set(COOKIE_NAME, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 0,
    path: COOKIE_PATH,
  });
}

export async function getAdminSession(): Promise<{ email: string } | null> {
  const jar = await cookies();
  const token = jar.get(COOKIE_NAME)?.value;
  if (!token) return null;

  const dotIndex = token.lastIndexOf(".");
  if (dotIndex === -1) return null;

  const payload = token.slice(0, dotIndex);
  const signature = token.slice(dotIndex + 1);

  const expected = sign(payload);
  try {
    const a = Buffer.from(signature);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  } catch {
    return null;
  }

  const colonIndex = payload.lastIndexOf(":");
  if (colonIndex === -1) return null;

  const email = payload.slice(0, colonIndex);
  const expiresStr = payload.slice(colonIndex + 1);
  if (!email || !expiresStr) return null;
  if (Date.now() > Number(expiresStr)) return null;

  return { email };
}

export async function requireAdmin(): Promise<{ email: string }> {
  const session = await getAdminSession();
  if (!session) throw new Error("UNAUTHORIZED");
  return session;
}

/** Guard for admin Server Actions — throws if not authenticated. */
export async function assertAdmin(): Promise<{ email: string }> {
  return requireAdmin();
}
