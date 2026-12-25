import { redirect } from "next/navigation";
import { Suspense } from "react";
import { getUser } from "@/lib/auth/session";
import SignOutButton from "@/components/SignOutButton";

async function Gate({ children }: { children: React.ReactNode }) {
  const user = await getUser();
  if (!user) redirect("/login");
  return (
    <>
      <p className="text-right">Hi, {user.name} <SignOutButton /></p>
      {children}
    </>
  );
}

export default function RequireUser({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <Gate>{children}</Gate>
    </Suspense>
  );
}
