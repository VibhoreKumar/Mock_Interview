import { hashPassword } from "@/lib/auth/password";
import { createAuthSession } from "@/lib/auth/session";
import { signupSchema } from "@/lib/auth/validation";
import { db } from "@/lib/db";

export async function POST(request: Request) {
  const input = signupSchema.safeParse(await request.json().catch(() => null));
  if (!input.success) return Response.json({ error: input.error.issues[0].message }, { status: 400 });
  const { name, email, password } = input.data;

  try {
    const { rows } = await db().query(
      "INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) ON CONFLICT (email) DO NOTHING RETURNING id",
      [name, email, await hashPassword(password)],
    );
    if (!rows[0]) return Response.json({ error: "This email is already registered." }, { status: 409 });
    await createAuthSession(rows[0].id);
    return Response.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("Signup failed", error);
    return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
