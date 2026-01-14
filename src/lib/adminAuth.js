import bcrypt from "bcrypt";
import crypto from "crypto";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";

const COOKIE_NAME = "euinterreg_admin_session";
const SESSION_TTL_DAYS = 7;

function stripWrappingQuotes(value) {
  const v = String(value ?? "").trim();
  if (
    (v.startsWith('"') && v.endsWith('"') && v.length >= 2) ||
    (v.startsWith("'") && v.endsWith("'") && v.length >= 2)
  ) {
    return v.slice(1, -1).trim();
  }
  return v;
}

function requireAuthSecret() {
  const secret = process.env.AUTH_SECRET;
  if (!secret) {
    throw new Error("AUTH_SECRET is not set");
  }
  return secret;
}

function hashToken(token) {
  const secret = requireAuthSecret();
  return crypto.createHmac("sha256", secret).update(token).digest("hex");
}

function requireAdminEnv() {
  const email = process.env.ADMIN_EMAIL;
  const passwordHashRaw = process.env.ADMIN_PASSWORD_HASH;
  if (!email || !passwordHashRaw) {
    throw new Error("ADMIN_EMAIL or ADMIN_PASSWORD_HASH is not set");
  }
  const passwordHash = String(passwordHashRaw)
    .trim()
    .replace(/\\\$/g, "$");

  return { email, passwordHash };
}

export async function verifyAdminCredentials(email, password) {
  const env = requireAdminEnv();
  const normalizedEmail = stripWrappingQuotes(email).toLowerCase();
  const normalizedPassword = stripWrappingQuotes(password);
  if (normalizedEmail !== env.email.trim().toLowerCase()) return false;
  return bcrypt.compare(normalizedPassword, env.passwordHash);
}

export async function createAdminSession() {
  const token = crypto.randomBytes(32).toString("hex");
  const tokenHash = hashToken(token);

  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + SESSION_TTL_DAYS);

  await prisma.adminSession.create({
    data: {
      tokenHash,
      expiresAt,
    },
  });

  const cookieStore = cookies();
  cookieStore.set({
    name: COOKIE_NAME,
    value: token,
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: expiresAt,
  });
}

export async function destroyAdminSession() {
  const cookieStore = cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;

  if (token) {
    const tokenHash = hashToken(token);
    await prisma.adminSession.deleteMany({ where: { tokenHash } });
  }

  cookieStore.set({
    name: COOKIE_NAME,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: new Date(0),
  });
}

export async function isAdminAuthenticated() {
  const cookieStore = cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return false;

  const tokenHash = hashToken(token);
  const session = await prisma.adminSession.findUnique({ where: { tokenHash } });

  if (!session) return false;
  if (session.expiresAt < new Date()) {
    await prisma.adminSession.delete({ where: { id: session.id } });
    return false;
  }

  return true;
}
