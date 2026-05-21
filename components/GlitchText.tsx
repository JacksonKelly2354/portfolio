"use client";

import { useEffect, useRef, useState } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$!%&*";

function randomChar() {
  return CHARS[Math.floor(Math.random() * CHARS.length)];
}

export default function GlitchText({
  text,
  className = "",
  style,
  duration = 1100,
  startDelay = 200,
}: {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  duration?: number;
  startDelay?: number;
}) {
  // Initialize with real text so server and client renders match (no hydration mismatch).
  // Rendered invisible until useEffect fires and scrambles — prevents flash of real text.
  const [chars, setChars] = useState<{ char: string; resolved: boolean }[]>(() =>
    text.split("").map((c) => ({ char: c, resolved: true }))
  );
  const [visible, setVisible] = useState(false);

  const resolvedRef = useRef<Set<number>>(
    new Set(text.split("").map((_, i) => i)) // all resolved initially
  );

  useEffect(() => {
    const original = text.split("");

    // Reset resolved set to only spaces (client-side scramble starting point)
    resolvedRef.current = new Set(
      original.map((_, i) => (original[i] === " " ? i : -1)).filter((i) => i !== -1)
    );

    // Scramble and make visible in the same React batch — user never sees real text
    setChars(original.map((c) => ({
      char: c === " " ? " " : randomChar(),
      resolved: c === " ",
    })));
    setVisible(true);

    const indices = original
      .map((_, i) => i)
      .filter((i) => original[i] !== " ")
      .sort(() => Math.random() - 0.5);

    const resolveInterval = duration / Math.max(indices.length, 1);

    const scramble = setInterval(() => {
      setChars((prev) =>
        prev.map((item, i) =>
          resolvedRef.current.has(i) ? item : { char: randomChar(), resolved: false }
        )
      );
    }, 40);

    const timeouts: ReturnType<typeof setTimeout>[] = [];

    const start = setTimeout(() => {
      indices.forEach((idx, order) => {
        const t = setTimeout(() => {
          resolvedRef.current.add(idx);
          setChars((prev) =>
            prev.map((item, i) =>
              i === idx ? { char: original[i], resolved: true } : item
            )
          );
        }, order * resolveInterval);
        timeouts.push(t);
      });
    }, startDelay);

    const stopScramble = setTimeout(() => {
      clearInterval(scramble);
      setChars(original.map((c) => ({ char: c, resolved: true })));
    }, startDelay + duration + 80);

    return () => {
      clearInterval(scramble);
      clearTimeout(start);
      clearTimeout(stopScramble);
      timeouts.forEach(clearTimeout);
    };
  }, [text, duration, startDelay]);

  return (
    <span
      className={`${className} transition-opacity duration-0`}
      style={{ ...style, opacity: visible ? undefined : 0 }}
    >
      {chars.map((item, i) => (
        <span key={i} className={item.resolved ? "" : "text-glow/50"}>
          {item.char}
        </span>
      ))}
    </span>
  );
}
