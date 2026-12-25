"use client";
import Link from "next/link";
import { useState } from "react";

const input = "mt-1 mb-4 w-full rounded-2xl border border-sand p-3";

export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const signup = mode === "signup";
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))),
      });
      if (res.ok) return window.location.assign("/");
      setError((await res.json()).error);
    } catch {
      setError("Network problem. Please try again.");
    }
    setBusy(false);
  }

  return (
    <form className="card mx-auto mt-10 max-w-md" onSubmit={submit}>
      <h1 className="mb-5 text-3xl font-black">{signup ? "Create account" : "Sign in"}</h1>
      {signup && (
        <label className="block">Name
          <input className={input} name="name" autoComplete="name" required maxLength={60} />
        </label>
      )}
      <label className="block">Email
        <input className={input} name="email" type="email" autoComplete="email" required />
      </label>
      <label className="block">Password
        <input
          className={input}
          name="password"
          type="password"
          autoComplete={signup ? "new-password" : "current-password"}
          required
          minLength={signup ? 8 : undefined}
          maxLength={128}
        />
      </label>
      {error && <p role="alert" className="mb-3 text-red-700">{error}</p>}
      <button className="btn btn-primary w-full" disabled={busy}>
        {busy ? "Please wait…" : signup ? "Sign up" : "Sign in"}
      </button>
      <p className="mt-4 text-center">
        {signup ? "Already have an account? " : "New here? "}
        <Link className="underline" href={signup ? "/login" : "/signup"}>{signup ? "Sign in" : "Sign up"}</Link>
      </p>
    </form>
  );
}
