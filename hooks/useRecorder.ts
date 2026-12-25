"use client";
import { useCallback, useEffect, useRef, useState } from "react";

type Recognition = {
  lang: string;
  continuous: boolean;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
};

export function useRecorder(onText: (text: string) => void) {
  const [listening, setListening] = useState(false);
  const [error, setError] = useState("");
  const current = useRef<Recognition | null>(null);

  const abort = useCallback(() => {
    const r = current.current;
    if (!r) return;
    r.onresult = r.onerror = r.onend = null;
    r.abort();
    current.current = null;
    setListening(false);
  }, []);

  useEffect(() => abort, [abort]);

  const start = (existing: string) => {
    const w = window as unknown as Record<string, (new () => Recognition) | undefined>;
    const Api = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!Api) return setError("Voice input is not supported here. Please type your answer.");
    setError("");
    const r = new Api();
    r.lang = "en-IN";
    r.continuous = true;
    r.onresult = (e) =>
      onText(`${existing} ${Array.from(e.results, (x) => x[0].transcript).join(" ")}`.trim());
    r.onerror = () => setError("Microphone problem. Allow access or type your answer.");
    r.onend = () => {
      current.current = null;
      setListening(false);
    };
    r.start();
    current.current = r;
    setListening(true);
  };

  const stop = () => current.current?.stop();

  return { listening, error, start, stop, abort };
}
