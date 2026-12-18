// ChatWidget.tsx: "Ask about my work" assistant, on every page.
// Talks to /api/chat, which answers ONLY from this portfolio's content and returns its sources.
// Opens from the floating button, or from anywhere via: window.dispatchEvent(new Event("open-chat"))
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { MessageCircle, X, ArrowUp, CalendarDays } from "lucide-react";
import { profile } from "../data/content";
import "./ChatWidget.css";

type Source = { title: string; url: string };
type Message = { role: "user" | "assistant"; content: string; sources?: Source[]; covered?: boolean };

const SUGGESTIONS = [
  "What did he do at Ardent Privacy?",
  "Which of his projects are live?",
  "What is he building right now?",
  "What's his experience with RAG?",
];

const hasBooking = profile.bookingUrl.startsWith("http");

// Case-study links stay inside the app; "/#section" links do a normal jump
function SourceLink({ source }: { source: Source }) {
  return source.url.startsWith("/work/") ? (
    <Link to={source.url} className="chat__source">{source.title}</Link>
  ) : (
    <a href={source.url} className="chat__source">{source.title}</a>
  );
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  // Let other parts of the site open the chat
  useEffect(() => {
    const openChat = () => setOpen(true);
    window.addEventListener("open-chat", openChat);
    return () => window.removeEventListener("open-chat", openChat);
  }, []);

  // Focus the input when opening; Esc closes
  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Keep the newest message in view
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading]);

  async function send(text: string) {
    const question = text.trim();
    if (!question || loading) return;
    if (question.length > 600) {
      setError("Please keep questions under 600 characters.");
      return;
    }
    setError("");
    setInput("");
    const next: Message[] = [...messages, { role: "user", content: question }];
    setMessages(next);
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.map(({ role, content }) => ({ role, content })) }),
      });
      const data = await res.json().catch(() => ({}));
      // Server errors include a short code (e.g. "missing-or-invalid-key") to make problems easy to spot
      if (!res.ok) throw new Error((data.error || "The assistant is unavailable right now.") + (data.code ? ` (${data.code})` : ""));
      setMessages([...next, { role: "assistant", content: data.reply, sources: data.sources, covered: data.covered }]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "The assistant is unavailable right now.");
      setMessages(next);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {!open && (
        <button type="button" className="chat__launcher" onClick={() => setOpen(true)}>
          <MessageCircle size={18} aria-hidden="true" />
          Ask about my work
        </button>
      )}

      {open && (
        <div className="chat" role="dialog" aria-label="Ask about Tanmay's work">
          <header className="chat__head">
            <div>
              <p className="chat__title">Ask about Tanmay's work</p>
              <p className="chat__subtitle">Answers come only from this portfolio, with sources.</p>
            </div>
            <div className="chat__head-actions">
              {hasBooking && (
                <a href={profile.bookingUrl} target="_blank" rel="noreferrer" className="chat__book">
                  <CalendarDays size={15} aria-hidden="true" /> Let's talk
                </a>
              )}
              <button type="button" className="chat__close" onClick={() => setOpen(false)} aria-label="Close chat">
                <X size={18} />
              </button>
            </div>
          </header>

          <div className="chat__body" aria-live="polite">
            {messages.length === 0 && (
              <div className="chat__empty">
                <p>Try one of these:</p>
                <div className="chat__suggestions">
                  {SUGGESTIONS.map((s) => (
                    <button key={s} type="button" className="chat__suggestion" onClick={() => send(s)}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((m, i) => (
              <div key={i} className={`chat__msg chat__msg--${m.role}`}>
                <p>{m.content}</p>
                {m.sources && m.sources.length > 0 && (
                  <div className="chat__sources">
                    <span>Sources:</span>
                    {m.sources.map((s) => (
                      <SourceLink key={s.url + s.title} source={s} />
                    ))}
                  </div>
                )}
                {m.role === "assistant" && m.covered === false && (
                  <div className="chat__fallback">
                    <a href={`mailto:${profile.email}`}>Email Tanmay</a>
                    {hasBooking && (
                      <a href={profile.bookingUrl} target="_blank" rel="noreferrer">Book a call</a>
                    )}
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="chat__msg chat__msg--assistant chat__typing" aria-label="Thinking">
                <span /><span /><span />
              </div>
            )}
            <div ref={endRef} />
          </div>

          {error && <p className="chat__error" role="alert">{error}</p>}

          <form
            className="chat__form"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <textarea
              ref={inputRef}
              rows={1}
              value={input}
              placeholder="Ask about his experience, projects or skills"
              onChange={(e) => {
                setInput(e.target.value);
                if (error) setError("");
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send(input);
                }
              }}
            />
            <button type="submit" className="chat__send" aria-label="Send" disabled={loading}>
              <ArrowUp size={18} />
            </button>
          </form>
          <p className="chat__disclaimer">AI answers can be wrong. Check the sources.</p>
        </div>
      )}
    </>
  );
}
