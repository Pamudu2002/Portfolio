// Server-only: single-password login for the admin panel.
import { createHash, createHmac, timingSafeEqual } from "crypto";

const COOKIE = "admin_session";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days, in seconds

const safeEqual = (a, b) => {
  const hash = (value) => createHash("sha256").update(String(value)).digest();
  return timingSafeEqual(hash(a), hash(b));
};

// Signed with the password, so changing the password logs everyone out.
const sign = (expires) =>
  createHmac("sha256", process.env.ADMIN_PASSWORD).update(`admin:${expires}`).digest("hex");

const cookie = (value, maxAge) =>
  `${COOKIE}=${value}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAge}` +
  (process.env.NODE_ENV === "production" ? "; Secure" : "");

export const checkPassword = (password) =>
  Boolean(process.env.ADMIN_PASSWORD) && safeEqual(password, process.env.ADMIN_PASSWORD);

export const startSession = (res) => {
  const expires = Date.now() + MAX_AGE * 1000;
  res.setHeader("Set-Cookie", cookie(`${expires}.${sign(expires)}`, MAX_AGE));
};

export const endSession = (res) => res.setHeader("Set-Cookie", cookie("", 0));

export const isAdmin = (req) => {
  if (!process.env.ADMIN_PASSWORD) return false;
  const [expires, signature] = (req.cookies[COOKIE] || "").split(".");
  return Number(expires) > Date.now() && safeEqual(signature, sign(expires));
};

// Wraps an API route so only the logged-in admin can call it.
export const adminOnly = (handler) => async (req, res) => {
  if (!isAdmin(req)) return res.status(401).json({ error: "Please log in again." });
  try {
    await handler(req, res);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong on the server. Please try again." });
  }
};
