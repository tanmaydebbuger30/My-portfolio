// JiraBoard.tsx: visuals for the Jira Ticket Solver case study.
// 1) An animated board: an EXAMPLE ticket moves through the agents, with an agent log.
// 2) The architecture diagram, with a toggle for the auto-ship and human-review paths.
// The system is in design, so everything here is labelled as an example.
import { useEffect, useRef, useState } from "react";
import "./JiraBoard.css";

// ---------- 1. Animated board ----------
type Scenario = "low" | "ok" | "back";
type Step = { col: number; logs: string[]; waiting?: boolean };

const COLUMNS: [string, string][] = [
  ["To do", "Jira"],
  ["Triage", "Triage agent"],
  ["Context", "Context agent"],
  ["Fixing", "Fix agent"],
  ["Verifying", "Verify agent"],
  ["Review", "Human"],
  ["Done", "Jira + PR"],
];

const START: Step[] = [
  { col: 0, logs: ["webhook: PAY-142 created"] },
  { col: 1, logs: ["triage: bug · P2 · payments service"] },
  { col: 2, logs: ["context: found the refund handler, 2 related tickets, API docs"] },
  { col: 3, logs: ["fix: plan ready, patch adds a timeout and retry"] },
];
const VERIFY = "verify: tests run in a sandbox, all passing";
const GATE_HIGH = "risk gate: touches payments → needs a human";
const NOTIFY = "notify: message sent to the reviewer";
const APPROVED = "review: approved";
const DONE = "done: PR opened, ticket updated with summary and evidence";

const SCENARIOS: Record<Scenario, Step[]> = {
  low: [
    ...START,
    { col: 4, logs: [VERIFY, "risk gate: small change, high confidence → auto-ship"] },
    { col: 6, logs: [DONE] },
  ],
  ok: [
    ...START,
    { col: 4, logs: [VERIFY, GATE_HIGH] },
    { col: 5, logs: [NOTIFY], waiting: true },
    { col: 5, logs: [APPROVED] },
    { col: 6, logs: [DONE] },
  ],
  back: [
    ...START,
    { col: 4, logs: [VERIFY, GATE_HIGH] },
    { col: 5, logs: [NOTIFY], waiting: true },
    { col: 3, logs: ['review: sent back, "keep the old retry limit"'] },
    { col: 4, logs: ["verify: tests re-run with the reviewer's change, all passing"] },
    { col: 5, logs: [APPROVED] },
    { col: 6, logs: [DONE] },
  ],
};

const SCENARIO_LABEL: Record<Scenario, string> = {
  low: "Low risk: auto-ship",
  ok: "Risky: human approves",
  back: "Risky: sent back",
};

const STEP_MS = 1100;

// ---------- 2. Architecture diagram ----------
type Tone = "io" | "orch" | "agent" | "gate" | "ok" | "human" | "trace";
type ArchNode = { id: string; x: number; y: number; w: number; tone: Tone; title: string; sub: string };
type View = "all" | "low" | "high";

const AH = 56; // box height
const ARCH_NODES: ArchNode[] = [
  { id: "jira", x: 40, y: 30, w: 150, tone: "io", title: "Jira ticket", sub: "Webhook event" },
  { id: "orch", x: 265, y: 30, w: 150, tone: "orch", title: "Orchestrator", sub: "LangGraph state" },
  { id: "tri", x: 490, y: 30, w: 150, tone: "agent", title: "Triage agent", sub: "Type, priority, scope" },
  { id: "ctx", x: 40, y: 130, w: 150, tone: "agent", title: "Context agent", sub: "Repo, docs, history" },
  { id: "fix", x: 265, y: 130, w: 150, tone: "agent", title: "Fix agent", sub: "Plan and patch" },
  { id: "ver", x: 490, y: 130, w: 150, tone: "agent", title: "Verify agent", sub: "Tests in sandbox" },
  { id: "gate", x: 250, y: 230, w: 180, tone: "gate", title: "Risk gate", sub: "Confidence, blast radius" },
  { id: "auto", x: 40, y: 330, w: 150, tone: "ok", title: "Auto-ship", sub: "Low risk, tests pass" },
  { id: "hum", x: 490, y: 330, w: 150, tone: "human", title: "Human review", sub: "Approve or send back" },
  { id: "upd", x: 250, y: 430, w: 180, tone: "io", title: "Update Jira, open PR", sub: "Summary and evidence" },
  { id: "lf", x: 490, y: 430, w: 150, tone: "trace", title: "Langfuse", sub: "Every step traced" },
];

const ARCH_EDGES: { id: string; d: string }[] = [
  { id: "e1", d: "M190 58 L263 58" },
  { id: "e2", d: "M415 58 L488 58" },
  { id: "e3", d: "M565 86 L565 108 L115 108 L115 128" },
  { id: "e4", d: "M190 158 L263 158" },
  { id: "e5", d: "M415 158 L488 158" },
  { id: "e6", d: "M565 186 L565 208 L340 208 L340 228" },
  { id: "e7", d: "M250 258 L115 258 L115 328" },
  { id: "e8", d: "M430 258 L565 258 L565 328" },
  { id: "e9", d: "M115 386 L115 458 L248 458" },
  { id: "e10", d: "M565 386 L565 408 L340 408 L340 428" },
];

const CORE = ["jira", "orch", "tri", "ctx", "fix", "ver", "gate", "upd", "lf", "e1", "e2", "e3", "e4", "e5", "e6"];
const VIEWS: Record<View, string[] | null> = {
  all: null, // null = nothing dimmed
  low: [...CORE, "auto", "e7", "e9"],
  high: [...CORE, "hum", "e8", "e10"],
};
const VIEW_LABEL: Record<View, string> = {
  all: "Everything",
  low: "Low risk: auto-ship",
  high: "Risky: human review",
};

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// compact = board only (homepage); full = board + architecture (case study page)
export default function JiraBoard({ compact = false }: { compact?: boolean }) {
  const boardRef = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState<{ scenario: Scenario; id: number } | null>(null);
  const [stepIndex, setStepIndex] = useState(-1);
  const [view, setView] = useState<View>("all");

  // Start the "human approves" example once, when the board scrolls into view
  useEffect(() => {
    const el = boardRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRun({ scenario: "ok", id: Date.now() });
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Step through the chosen scenario
  useEffect(() => {
    if (!run) return;
    const steps = SCENARIOS[run.scenario];
    if (prefersReducedMotion()) {
      setStepIndex(steps.length - 1);
      return;
    }
    setStepIndex(0);
    const timers = steps.slice(1).map((_, i) => window.setTimeout(() => setStepIndex(i + 1), (i + 1) * STEP_MS));
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [run]);

  const steps = run ? SCENARIOS[run.scenario] : [];
  const current = stepIndex >= 0 ? steps[stepIndex] : undefined;
  const log = steps.slice(0, stepIndex + 1).flatMap((s) => s.logs);
  const visible = VIEWS[view];
  const dim = (id: string) => (visible && !visible.includes(id) ? " jb-dim" : "");

  return (
    <section className={`jb${compact ? " jb--compact" : ""}`} aria-label="How the Jira ticket solver will work">
      {/* ---------- Board ---------- */}
      <div className="jb__head">
        {!compact && <h2 className="jb__title">How a ticket moves</h2>}
        <span className="jb__example">Example ticket · system in design</span>
      </div>

      <div className="jb__controls" role="group" aria-label="Play an outcome">
        {(Object.keys(SCENARIO_LABEL) as Scenario[]).map((s) => (
          <button
            key={s}
            type="button"
            className={`jb__btn${run?.scenario === s ? " jb__btn--on" : ""}`}
            onClick={() => setRun({ scenario: s, id: Date.now() })}
          >
            <span aria-hidden="true">▶</span> {SCENARIO_LABEL[s]}
          </button>
        ))}
      </div>

      <div className="jb__board" ref={boardRef}>
        {COLUMNS.map(([name, agent], i) => (
          <div key={name} className={`jb__col${current?.col === i ? " jb__col--on" : ""}`}>
            <div className="jb__colname">{name}</div>
            <div className="jb__agent">{agent}</div>
            {current?.col === i && (
              <div className="jb__card" key={`${run?.id}-${stepIndex}`}>
                <span className="jb__key">PAY-142</span>
                <span>Refund button times out</span>
                {current.waiting && <span className="jb__waiting">Waiting for approval</span>}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="jb__log" aria-live="polite">
        {log.length === 0 ? (
          <span className="jb__log-empty">Press an outcome to play the example.</span>
        ) : (
          log.map((line, i) => (
            <div key={`${run?.id}-${i}`} className="jb__line">› {line}</div>
          ))
        )}
      </div>

      {!compact && (
        <>
      {/* ---------- Architecture ---------- */}
      <div className="jb__head jb__head--arch">
        <h2 className="jb__title">Architecture</h2>
      </div>
      <div className="jb__controls" role="group" aria-label="Highlight a path">
        {(Object.keys(VIEW_LABEL) as View[]).map((v) => (
          <button
            key={v}
            type="button"
            className={`jb__btn${view === v ? " jb__btn--on" : ""}`}
            onClick={() => setView(v)}
          >
            {VIEW_LABEL[v]}
          </button>
        ))}
      </div>

      <div className="jb__canvas">
        <svg viewBox="0 0 680 500" role="img" aria-label="Jira ticket to orchestrator, triage, context, fix and verify agents, then a risk gate that auto-ships or asks a human reviewer, then Jira is updated and a PR opened. Every step is traced in Langfuse.">
          <defs>
            <marker id="jb-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M1 1 L9 5 L1 9" className="jb__arrowhead" />
            </marker>
          </defs>

          {ARCH_EDGES.map((e) => (
            <path key={e.id} d={e.d} className={`jb__edge${dim(e.id)}`} markerEnd="url(#jb-arrow)" />
          ))}

          {ARCH_NODES.map((n) => (
            <g key={n.id} className={`jb-node jb-node--${n.tone}${dim(n.id)}`}>
              <rect x={n.x} y={n.y} width={n.w} height={AH} rx={10} />
              <text x={n.x + n.w / 2} y={n.y + 20} textAnchor="middle" dominantBaseline="central" className="jb-node__title">
                {n.title}
              </text>
              <text x={n.x + n.w / 2} y={n.y + 38} textAnchor="middle" dominantBaseline="central" className="jb-node__sub">
                {n.sub}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <p className="jb__note">
        Sent back by the reviewer? The ticket returns to the fix agent with their notes, then goes through verification again.
      </p>
        </>
      )}
    </section>
  );
}
