"use client";

import { useState, useEffect } from "react";

export function TypingEffect({
  text,
  speed = 30,
  deleteSpeed = 20,
  holdMs = 2000,
  className = "",
  cursor = "|",
}: {
  text: string;
  speed?: number;
  deleteSpeed?: number;
  holdMs?: number;
  className?: string;
  cursor?: string;
}) {
  const [displayed, setDisplayed] = useState("");
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"typing" | "hold" | "deleting">("typing");

  useEffect(() => {
    if (phase === "typing") {
      if (index >= text.length) {
        setPhase("hold");
        return;
      }
      const timer = setTimeout(() => {
        setDisplayed((prev) => prev + text[index]);
        setIndex((i) => i + 1);
      }, speed);
      return () => clearTimeout(timer);
    }
  }, [phase, index, text, speed]);

  useEffect(() => {
    if (phase === "hold") {
      const timer = setTimeout(() => setPhase("deleting"), holdMs);
      return () => clearTimeout(timer);
    }
  }, [phase, holdMs]);

  useEffect(() => {
    if (phase === "deleting") {
      if (displayed.length === 0) {
        setPhase("typing");
        setIndex(0);
        return;
      }
      const timer = setTimeout(() => setDisplayed((prev) => prev.slice(0, -1)), deleteSpeed);
      return () => clearTimeout(timer);
    }
  }, [phase, displayed, deleteSpeed]);

  const showCursor = phase === "typing" || phase === "deleting";

  return (
    <span className={className}>
      {displayed}
      {showCursor && (
        <span className="animate-pulse" aria-hidden>
          {cursor}
        </span>
      )}
    </span>
  );
}
