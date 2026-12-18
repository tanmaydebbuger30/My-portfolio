// StreamingHeadline.tsx: the hero headline "streams in" token by token, like an LLM reply,
// with a small status line underneath: "streaming · 8 tokens" → "✓ done · 13 tokens".
// Any click or key skips it; reduced-motion visitors see it instantly.
// The full text is always in the page (hidden tokens are just transparent), so SEO is unaffected.
import { useEffect, useMemo, useState } from "react";

// ---------- Settings ----------
const PLAY_ONCE_PER_VISIT = false; // true = only the first page load of a visit plays it
const KEEP_STATUS = true;          // true = "✓ done · 13 tokens" stays under the headline
const START_MS = 500;              // pause before the first token
const TOKEN_MS = 160;              // time between tokens (higher = slower)
const HOLD_MS = 600;               // pause after the last token before the rest of the hero appears

const KEY = "tp-intro-played";

function shouldStream(): boolean {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (!PLAY_ONCE_PER_VISIT) return true;
  try {
    return sessionStorage.getItem(KEY) !== "1";
  } catch {
    return true;
  }
}

type Props = { text: string; className?: string };

export default function StreamingHeadline({ text, className }: Props) {
  // Word-like tokens, punctuation as its own token: "builds", ",", " scales"...
  const tokens = useMemo(() => text.match(/\s*[^\s,.!?]+|[,.!?]/g) ?? [text], [text]);

  const [animate] = useState(shouldStream);
  const [shown, setShown] = useState(animate ? 0 : tokens.length);
  const [showMeta, setShowMeta] = useState(animate);
  const done = shown >= tokens.length;

  // Reveal one token every TOKEN_MS
  useEffect(() => {
    if (!animate) return;
    let i = 0;
    let timer = 0;
    const start = window.setTimeout(() => {
      timer = window.setInterval(() => {
        i += 1;
        setShown((prev) => Math.max(prev, i)); // never go backwards after a skip
        if (i >= tokens.length) window.clearInterval(timer);
      }, TOKEN_MS);
    }, START_MS);

    // Any click or key press skips to the full headline
    const skip = () => setShown(tokens.length);
    window.addEventListener("pointerdown", skip, { once: true });
    window.addEventListener("keydown", skip, { once: true });

    return () => {
      window.clearTimeout(start);
      window.clearInterval(timer);
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
    };
  }, [animate, tokens.length]);

  // When finished: remember it played, and hide the status line unless KEEP_STATUS
  useEffect(() => {
    if (!done || !animate) return;
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      // storage blocked: fine
    }
    if (KEEP_STATUS) return;
    const t = window.setTimeout(() => setShowMeta(false), HOLD_MS);
    return () => window.clearTimeout(t);
  }, [done, animate]);

  // The status line is drawn by CSS from data-meta, so it's never part of the headline text
  const meta = done ? `✓ done · ${tokens.length} tokens` : `streaming · ${shown} tokens`;

  return (
    <h1
      className={[
        className,
        "stream",
        showMeta ? "stream--meta" : "",
        animate && !done ? "stream--running" : "",
      ].join(" ")}
      aria-label={text}
      data-meta={meta}
      // Tells useReveal how long to wait before fading in the rest of the hero
      data-stream-ms={animate ? START_MS + tokens.length * TOKEN_MS + HOLD_MS : 0}
    >
      {tokens.map((token, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={[
            "tok",
            i < shown ? "tok--in" : "",
            animate && !done && i === shown - 1 ? "tok--new" : "",
          ].join(" ")}
        >
          {token}
        </span>
      ))}
    </h1>
  );
}