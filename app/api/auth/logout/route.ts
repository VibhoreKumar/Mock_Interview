import { destroyAuthSession } from "@/lib/auth/session";

export async function POST() {
  await destroyAuthSession();
  return Response.json({ ok: true });
}
