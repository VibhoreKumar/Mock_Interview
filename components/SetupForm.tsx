"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { BANK, getQuestions } from "@/lib/providers/questions";
import { saveSession } from "@/lib/session";

export default function SetupForm() {
  const router = useRouter();
  const [topics, setTopics] = useState<string[]>([]);
  const [count, setCount] = useState(3);
  const [error, setError] = useState("");

  const toggle = (topic: string) =>
    setTopics((list) => (list.includes(topic) ? list.filter((t) => t !== topic) : [...list, topic]));

  const start = () => {
    const id = Date.now().toString(36);
    if (!saveSession({ id, questions: getQuestions(topics, count), answers: [] }))
      return setError("Browser storage is blocked. Allow it and try again.");
    router.push(`/interview/${id}`);
  };

  return (
    <div className="card">
      <b>Choose topics</b>
      <div className="my-3 flex flex-wrap gap-2">
        {Object.keys(BANK).map((t) => (
          <label key={t} className="cursor-pointer rounded-full border border-sand px-4 py-2">
            <input type="checkbox" checked={topics.includes(t)} onChange={() => toggle(t)} /> {t}
          </label>
        ))}
      </div>
      <select
        aria-label="Number of questions"
        className="w-full rounded-2xl border border-sand p-3"
        value={count}
        onChange={(e) => setCount(Number(e.target.value))}
      >
        {[3, 5].map((n) => (
          <option key={n} value={n}>{n} questions</option>
        ))}
      </select>
      <p className="my-4">
        {topics.length
          ? `Topics: ${topics.join(", ")}. ${getQuestions(topics, count).length} questions.`
          : "Select at least one topic."}
      </p>
      {error && <p role="alert">{error}</p>}
      <button className="btn btn-primary" disabled={!topics.length} onClick={start}>Start interview</button>
    </div>
  );
}
