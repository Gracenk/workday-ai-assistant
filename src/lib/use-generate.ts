import { useRef, useState } from "react";
import type { AiRequest } from "./prompts";

export function useGenerate() {
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const ctrl = useRef<AbortController | null>(null);

  async function run(req: AiRequest) {
    setLoading(true);
    setError(null);
    setOutput("");
    ctrl.current = new AbortController();
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(req),
        signal: ctrl.current.signal,
      });
      if (!res.ok || !res.body) {
        setError((await res.text()) || "Something went wrong. Please try again.");
        return;
      }
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = dec.decode(value, { stream: true });
        setOutput((o) => o + chunk);
      }
    } catch (e) {
      if (!(e instanceof DOMException && e.name === "AbortError")) setError("Couldn't reach the AI service. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }
  const stop = () => ctrl.current?.abort();
  return { output, setOutput, loading, error, run, stop };
}
