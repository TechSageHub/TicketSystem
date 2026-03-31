import crypto from "node:crypto";
import { cookies } from "next/headers";
import { query } from "./db";

const COOKIE_NAME = "ticket_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 12;

function getSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret) {
    throw new Error("ADMIN_SESSION_SECRET is not configured.");
  }

  return secret;
}

function hashPassword(password, salt) {
  return crypto.scryptSync(password, salt, 64).toString("hex");
}

export function verifyPassword(password, salt, expectedHash) {
  const calculated = hashPassword(password, salt);
  return crypto.timingSafeEqual(
    Buffer.from(calculated, "hex"),
    Buffer.from(expectedHash, "hex")
  );
}

function signPayload(payload) {
  return crypto.createHmac("sha256", getSecret()).update(payload).digest("hex");
}

export function createSessionValue(admin) {
  const expiresAt = Date.now() + SESSION_TTL_SECONDS * 1000;
  const payload = JSON.stringify({
    id: admin.id,
    email: admin.email,
    name: admin.name,
    expiresAt
  });
  const encodedPayload = Buffer.from(payload).toString("base64url");
  const signature = signPayload(encodedPayload);
  return `${encodedPayload}.${signature}`;
}

export function parseSessionValue(value) {
  if (!value?.includes(".")) {
    return null;
  }

  const [encodedPayload, signature] = value.split(".");
  const expected = signPayload(encodedPayload);

  if (signature.length !== expected.length) {
    return null;
  }

  if (!crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) {
    return null;
  }

  const payload = JSON.parse(Buffer.from(encodedPayload, "base64url").toString("utf8"));
  if (payload.expiresAt < Date.now()) {
    return null;
  }

  return payload;
}

export async function getSession() {
  const store = await cookies();
  return parseSessionValue(store.get(COOKIE_NAME)?.value);
}

export async function setSessionCookie(admin) {
  const store = await cookies();
  store.set(COOKIE_NAME, createSessionValue(admin), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS
  });
}

export async function clearSessionCookie() {
  const store = await cookies();
  store.set(COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0
  });
}

export async function authenticateAdmin(email, password) {
  const rows = await query(
    "SELECT id, name, email, password_hash, password_salt FROM admins WHERE email = ? LIMIT 1",
    [email]
  );
  const admin = rows[0];

  if (!admin) {
    return null;
  }

  const valid = verifyPassword(password, admin.password_salt, admin.password_hash);
  if (!valid) {
    return null;
  }

  return {
    id: admin.id,
    name: admin.name,
    email: admin.email
  };
}
