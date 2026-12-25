import { verifyPassword } from "@/lib/auth/password";
import { createAuthSession } from "@/lib/auth/session";
import { loginSchema } from "@/lib/auth/validation";
import { db } from "@/lib/db";

export async function POST(request: Request) {
  const input = loginSchema.safeParse(await request.json().catch(() => null));
  if (!input.success) return Response.json({ error: input.error.issues[0].message }, { status: 400 });

  try {
    const { rows } = await db().query("SELECT id, password_hash FROM users WHERE email = $1", [input.data.email]);
    if (!rows[0] || !(await verifyPassword(input.data.password, rows[0].password_hash)))
      return Response.json({ error: "Wrong email or password." }, { status: 401 });
    await createAuthSession(rows[0].id);
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Login failed", error);
    return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
