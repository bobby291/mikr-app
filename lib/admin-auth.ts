
import "server-only";

import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const COOKIE_NAME = "bv_admin_session";
const SESSION_DURATION = 8 * 60 * 60;

function getSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET;

  if (!secret || new TextEncoder().encode(secret).length < 32) {
    throw new Error(
      "ADMIN_SESSION_SECRET must contain at least 32 characters."
    );
  }

  return new TextEncoder().encode(secret);
}

export async function verifyAdminCredentials(
  email: string,
  password: string
) {
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminEmail || !adminPassword) {
    throw new Error("Administrator credentials are not configured.");
  }

  const emailMatches =
    email.trim().toLowerCase() === adminEmail.trim().toLowerCase();

  const passwordBuffer = Buffer.from(password);
  const expectedBuffer = Buffer.from(adminPassword);

  const passwordMatches =
    passwordBuffer.length === expectedBuffer.length &&
    require("node:crypto").timingSafeEqual(
      passwordBuffer,
      expectedBuffer
    );

  return emailMatches && passwordMatches;
}

export async function createAdminSession() {
  const token = await new SignJWT({
    role: "admin",
    application: "blockchain-vault",
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject("blockchain-vault-admin")
    .setIssuedAt()
    .setExpirationTime("8h")
    .sign(getSecret());

  const cookieStore = await cookies();

  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_DURATION,
  });
}

export async function getAdminSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;

  if (!token) {
    return false;
  }

  try {
    const { payload } = await jwtVerify(token, getSecret(), {
      algorithms: ["HS256"],
      subject: "blockchain-vault-admin",
    });

    return (
      payload.role === "admin" &&
      payload.application === "blockchain-vault"
    );
  } catch {
    return false;
  }
}

export async function destroyAdminSession() {
  const cookieStore = await cookies();

  cookieStore.set(COOKIE_NAME, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 0,
  });
}
