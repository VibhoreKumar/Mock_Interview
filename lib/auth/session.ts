import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { db } from "@/lib/db";

const COOKIE = "auth";
const MAX_AGE = 60 * 60 * 24 * 7;
const sha = (token: string) => createHash("sha256").update(token).digest("hex");

export async function createAuthSession(userId: string) {
  const token = randomBytes(32).toString("hex");
  await db().query(
    "INSERT INTO auth_sessions (token_hash, user_id, expires_at) VALUES ($1, $2, now() + make_interval(secs => $3))",
    [sha(token), userId, MAX_AGE],
  );
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function getUser(): Promise<{ id: string; name: string } | null> {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  const { rows } = await db().query(
    `SELECT u.id, u.name FROM auth_sessions s JOIN users u ON u.id = s.user_id
     WHERE s.token_hash = $1 AND s.expires_at > now()`,
    [sha(token)],
  );
  return rows[0] ?? null;
}

export async function destroyAuthSession() {
  const store = await cookies();
  const token = store.get(COOKIE)?.value;
  if (token) await db().query("DELETE FROM auth_sessions WHERE token_hash = $1", [sha(token)]);
  store.delete(COOKIE);
}
