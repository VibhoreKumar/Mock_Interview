"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { loadSession, type Session } from "@/lib/session";

export default function Report({ id }: { id: string }) {
  const [session, setSession] = useState<Session | null>();

  useEffect(() => setSession(loadSession(id)), [id]);

  if (session === undefined) return <p>Loading…</p>;
  if (session === null) return <p>Session not found. <Link href="/" className="underline">Start again</Link></p>;

  return (
    <>
      <h2 className="text-3xl font-black">Your answers</h2>
      <p>This demo does not score answers.</p>
      {session.questions.map((q, i) => (
        <div key={q} className="card">
          <b>{q}</b>
          <p className="mt-2">{session.answers[i] ?? "Not answered"}</p>
        </div>
      ))}
      <Link href="/" className="btn btn-primary inline-block">Practise again</Link>
    </>
  );
}
