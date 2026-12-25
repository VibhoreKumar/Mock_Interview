"use client";
import { useCallback, useState } from "react";

export function useSpeech() {
  const [speaking, setSpeaking] = useState(false);

  const stop = useCallback(() => {
    window.speechSynthesis?.cancel();
    setSpeaking(false);
  }, []);

  const speak = useCallback((text: string) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const voice = new SpeechSynthesisUtterance(text);
    voice.onstart = () => setSpeaking(true);
    voice.onend = voice.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(voice);
  }, []);

  return { speaking, speak, stop };
}
