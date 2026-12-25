"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useRecorder } from "@/hooks/useRecorder";
import { useSpeech } from "@/hooks/useSpeech";
import { loadSession, saveSession, type Session } from "@/lib/session";

export default function Interview({ id }: { id: string }) {
  const router = useRouter();
  const [session, setSession] = useState<Session | null>();
  const [text, setText] = useState("");
  const [saveError, setSaveError] = useState("");
  const { speaking, speak, stop: stopSpeech } = useSpeech();
  const recorder = useRecorder(setText);

  useEffect(() => setSession(loadSession(id)), [id]);

  const question = session?.questions[session.answers.length];
  const done = session && !question;

  useEffect(() => {
    if (question) speak(question);
    return stopSpeech;
  }, [question, speak, stopSpeech]);

  useEffect(() => {
    if (done) router.replace(`/report/${id}`);
  }, [done, id, router]);

  if (session === undefined) return <p>Loading…</p>;
  if (session === null) return <p>Session not found. <a href="/" className="underline">Start again</a></p>;
  if (!question) return <p>Loading…</p>;

  const next = (answer: string) => {
    const updated = { ...session, answers: [...session.answers, answer] };
    if (!saveSession(updated)) return setSaveError("Could not save. Please try again.");
    recorder.abort();
    setText("");
    setSession(updated);
  };

  const end = () => {
    recorder.abort();
    stopSpeech();
    router.push(`/report/${id}`);
  };

  const state = recorder.listening ? "Listening" : speaking ? "Speaking" : "Ready";

  return (
    <div className="card">
      <p>
        Question {session.answers.length + 1} of {session.questions.length}{" "}
        <span className="tag" aria-live="polite">{state}</span>
      </p>
      <h2 className="my-4 text-2xl font-bold">{question}</h2>
      <textarea
        aria-label="Your answer"
        className="min-h-32 w-full rounded-2xl border border-sand p-4"
        placeholder="Your answer appears here. You can also type it."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      {(recorder.error || saveError) && <p role="alert">{recorder.error || saveError}</p>}
      <div className="mt-3 flex flex-wrap justify-center gap-2">
        <button className="btn" onClick={() => { recorder.abort(); speak(question); }}>Repeat</button>
        <button
          className="btn"
          onClick={() => {
            if (recorder.listening) return recorder.stop();
            stopSpeech();
            recorder.start(text);
          }}
        >
          {recorder.listening ? "Stop" : "Start answer"}
        </button>
        <button className="btn btn-primary" disabled={!text.trim()} onClick={() => next(text.trim())}>Submit</button>
        <button className="btn" onClick={() => next("Skipped")}>Skip</button>
        <button className="btn" onClick={end}>End</button>
      </div>
    </div>
  );
}
