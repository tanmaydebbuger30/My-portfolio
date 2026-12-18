// SystemDiagram.tsx: animated LexiTalk system design ("live trace").
// A dot travels the real request -> response path and lights each step as it passes.
// Plays once when scrolled into view; buttons replay the voice, text or cache-hit path.
// Click any box for details. Reduced-motion visitors get the lit path without the moving dot.
import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./SystemDiagram.css";

type NodeId = "ask" | "gw" | "stt" | "ret" | "model" | "tr" | "tts" | "cache" | "ans";
type Tone = "io" | "core" | "model" | "cache";
type Mode = "voice" | "text" | "hit";
type Point = [number, number];

type DiagramNode = {
  id: NodeId;
  x: number;
  y: number;
  tone: Tone;
  title: string;
  sub: string;
  detail: string;
};

const W = 220; // box width
const H = 56;  // box height

// Request path goes down the left column, the answer comes back up the right
const NODES: DiagramNode[] = [
  { id: "ask", x: 60, y: 20, tone: "io", title: "Ask in any language", sub: "Voice or text, 24+ languages",
    detail: "A user asks about a US law by speaking or typing, in their own language." },
  { id: "gw", x: 60, y: 104, tone: "core", title: "API gateway", sub: "Checks the answer cache",
    detail: "Every question enters through one gateway, which first checks whether it was answered recently." },
  { id: "stt", x: 60, y: 188, tone: "core", title: "Understand", sub: "Whisper, language detect",
    detail: "Whisper turns speech into text and the language is detected, so voice and text questions follow the same path." },
  { id: "ret", x: 60, y: 272, tone: "core", title: "Retrieve", sub: "ChromaDB: US law",
    detail: "The retriever finds the passages of US law that actually answer the question, so the answer is grounded in sources." },
  { id: "model", x: 230, y: 356, tone: "model", title: "LegalBERT + LoRA", sub: "Answer from sources",
    detail: "LegalBERT, fine-tuned with LoRA on about 2,500 labelled legal passages, drafts the answer from the retrieved text." },
  { id: "tr", x: 400, y: 272, tone: "core", title: "Translate back", sub: "Into the user's language",
    detail: "The answer comes back in the user's language, with English one tap away." },
  { id: "tts", x: 400, y: 188, tone: "core", title: "Text to speech", sub: "Voice questions only",
    detail: "A voice question gets the answer spoken back as well as written. Typed questions skip this step." },
  { id: "cache", x: 400, y: 104, tone: "cache", title: "Answer cache", sub: "Voice: 8s to 5s",
    detail: "Answers to recent and frequent questions are cached. With Whisper tuning, this cut voice responses from about 8 seconds to about 5." },
  { id: "ans", x: 400, y: 20, tone: "io", title: "Answer", sub: "Text, audio, English toggle",
    detail: "A plain-language answer grounded in the law: text, audio for voice questions, and an English toggle." },
];

const NODE = Object.fromEntries(NODES.map((n) => [n.id, n])) as Record<NodeId, DiagramNode>;
const center = (id: NodeId): Point => [NODE[id].x + W / 2, NODE[id].y + H / 2];

// The dot's route: node centres plus the two corners around the model box
const CORNER_LEFT: Point = [170, 384];
const CORNER_RIGHT: Point = [510, 384];
const FULL_ROUTE: Array<NodeId | Point> = [
  "ask", "gw", "stt", "ret", CORNER_LEFT, "model", CORNER_RIGHT, "tr", "tts", "cache", "ans",
];
const ROUTES: Record<Mode, Array<NodeId | Point>> = {
  voice: FULL_ROUTE,
  text: FULL_ROUTE,
  hit: ["ask", "gw", "cache", "ans"],
};
const DURATION: Record<Mode, number> = { voice: 4200, text: 4200, hit: 1400 };
const LABEL: Record<Mode, string> = { voice: "Voice question", text: "Text question", hit: "Cache hit" };

const CAPTIONS: Record<NodeId, string> = {
  ask: "A question arrives, by voice or text, in the user's language",
  gw: "The gateway checks the answer cache first",
  stt: "Whisper turns speech into text and detects the language",
  ret: "The retriever finds the US-law passages that answer it",
  model: "LegalBERT, fine-tuned with LoRA, drafts the answer from those passages",
  tr: "The answer is translated back into the user's language",
  tts: "Voice questions get the answer spoken back",
  cache: "The answer is cached, so a repeat question comes back fast",
  ans: "Answer delivered: text, audio, and an English toggle",
};

function captionFor(mode: Mode, id: NodeId): string {
  if (mode === "text" && id === "tts") return "Text questions skip speech: the answer comes back as text";
  if (mode === "hit" && id === "cache") return "Cache hit: a recent question is answered without running the pipeline";
  return CAPTIONS[id];
}

// Arrows between boxes (SVG path data)
const EDGES = [
  "M170 76 L170 102",
  "M170 160 L170 186",
  "M170 244 L170 270",
  "M170 328 L170 384 L228 384",
  "M450 384 L510 384 L510 330",
  "M510 272 L510 246",
  "M510 188 L510 162",
  "M510 104 L510 78",
];
const CACHE_SHORTCUT = "M280 132 L398 132";

export default function SystemDiagram() {
  const sectionRef = useRef<HTMLElement>(null);
  const dotRef = useRef<SVGGElement>(null);
  const rafRef = useRef(0);

  const [lit, setLit] = useState<Set<NodeId> | null>(null); // null = not played yet, nothing dimmed
  const [mode, setMode] = useState<Mode | null>(null);
  const [caption, setCaption] = useState("Press play to send a question through the system.");
  const [selected, setSelected] = useState<NodeId | null>(null);

  const play = useCallback((m: Mode) => {
    cancelAnimationFrame(rafRef.current);
    setMode(m);
    setLit(new Set());

    const route = ROUTES[m];
    const names = route.map((s) => (typeof s === "string" ? s : null));
    const pts = route.map((s) => (typeof s === "string" ? center(s) : s));

    const visited = new Set<NodeId>(); // steps already captioned
    const shown = new Set<NodeId>();   // steps lit up
    const light = (id: NodeId | null) => {
      if (!id || visited.has(id)) return;
      visited.add(id);
      setCaption(captionFor(m, id));
      if (m === "text" && id === "tts") return; // skipped step stays dim
      shown.add(id);
      setLit(new Set(shown));
    };

    const dot = dotRef.current;
    const move = (p: Point) => dot?.setAttribute("transform", `translate(${p[0]} ${p[1]})`);

    // Reduced motion: light the whole path at once, no moving dot
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      dot?.setAttribute("opacity", "0");
      names.forEach(light);
      return;
    }

    dot?.setAttribute("opacity", "1");
    const seg: number[] = [];
    let total = 0;
    for (let i = 1; i < pts.length; i++) {
      const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      seg.push(d);
      total += d;
    }

    const start = performance.now();
    light(names[0]);
    move(pts[0]);

    const step = (now: number) => {
      let d = Math.min(1, (now - start) / DURATION[m]) * total;
      let i = 0;
      while (i < seg.length && d > seg[i]) {
        d -= seg[i];
        light(names[i + 1]);
        i++;
      }
      if (i >= seg.length) {
        move(pts[pts.length - 1]);
        light(names[names.length - 1]);
        return;
      }
      const t = d / seg[i];
      move([pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t]);
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
  }, []);

  // Play the voice path once, the first time the diagram scrolls into view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          play("voice");
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafRef.current);
    };
  }, [play]);

  return (
    <section ref={sectionRef} className="sysd container" aria-labelledby="sysd-title">
      <div className="sysd__head">
        <div>
          <p className="eyebrow">System design · LexiTalk</p>
          <h2 id="sysd-title" className="sysd__title">How LexiTalk answers a question</h2>
        </div>
        <Link to="/work/lexitalk" className="sysd__link">See the project →</Link>
      </div>

      <div className="sysd__controls" role="group" aria-label="Trace a question">
        {(["voice", "text", "hit"] as Mode[]).map((m) => (
          <button
            key={m}
            type="button"
            className={`sysd__btn ${mode === m ? "sysd__btn--on" : ""}`}
            onClick={() => play(m)}
          >
            <span aria-hidden="true">▶</span> {LABEL[m]}
          </button>
        ))}
      </div>
      <p className="sysd__caption" aria-live="polite">{caption}</p>

      <div className="sysd__canvas">
        <svg viewBox="0 0 680 430" role="img" aria-label="LexiTalk architecture: the question goes down the left column, the answer comes back up the right">
          <defs>
            <marker id="sysd-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M1 1 L9 5 L1 9" className="sysd__arrowhead" />
            </marker>
            <marker id="sysd-arrow-pop" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M1 1 L9 5 L1 9" className="sysd__arrowhead sysd__arrowhead--pop" />
            </marker>
          </defs>

          {EDGES.map((d) => (
            <path key={d} d={d} className="sysd__edge" markerEnd="url(#sysd-arrow)" />
          ))}
          <path d={CACHE_SHORTCUT} className="sysd__edge sysd__edge--cache" markerEnd="url(#sysd-arrow-pop)" />

          {NODES.map((n) => (
            <g
              key={n.id}
              className={[
                "sysd-node",
                `sysd-node--${n.tone}`,
                lit && !lit.has(n.id) ? "sysd-node--dim" : "",
                selected === n.id ? "sysd-node--selected" : "",
              ].join(" ")}
              tabIndex={0}
              role="button"
              aria-label={`${n.title}: ${n.sub}`}
              onClick={() => setSelected(n.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelected(n.id);
                }
              }}
            >
              <rect x={n.x} y={n.y} width={W} height={H} rx={10} />
              <text x={n.x + W / 2} y={n.y + 20} textAnchor="middle" dominantBaseline="central" className="sysd-node__title">
                {n.title}
              </text>
              <text x={n.x + W / 2} y={n.y + 38} textAnchor="middle" dominantBaseline="central" className="sysd-node__sub">
                {n.sub}
              </text>
            </g>
          ))}

          {/* The moving dot */}
          <g ref={dotRef} opacity="0" transform="translate(170 48)">
            <circle r="12" className="sysd__dot-halo" />
            <circle r="6" className="sysd__dot-core" />
          </g>
        </svg>
      </div>

      <div className="sysd__detail">
        {selected ? (
          <>
            <strong>{NODE[selected].title}</strong>
            <span>{NODE[selected].detail}</span>
          </>
        ) : (
          <span>Click any box to see what it does.</span>
        )}
      </div>

      <div className="sysd__planned">
        <span className="sysd__planned-tag">Planned</span>
        Evals: LLM-as-judge scoring, human review and Langfuse traces
      </div>
    </section>
  );
}
