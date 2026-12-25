"use client";

export default function SignOutButton() {
  async function signOut() {
    const res = await fetch("/api/auth/logout", { method: "POST" }).catch(() => null);
    if (res?.ok) window.location.assign("/login");
    else alert("Could not sign out. Please try again.");
  }
  return <button className="btn ml-2" onClick={signOut}>Sign out</button>;
}
