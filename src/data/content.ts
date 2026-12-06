// content.ts
// The single source of truth for everything the homepage says.
// Rule: only real, verifiable facts. Anything unconfirmed stays in {braces}.

// ---------- TYPES ----------
// A "type" describes the shape of an object. TypeScript will warn you
// if you forget a field or misspell one.

export type Status =
  | "Live"
  | "Prototype"
  | "POC"
  | "Under Maintenance"
  | "Confidential"
  | "Client engagement";

  export type Project = {
    id: string;            // short slug, also used for the case study URL
    title: string;
    typeLabel: string;     // e.g. "multilingual RAG agent"
    status: Status;        // the badge shown on the card
    summary: string;       // one line, plain language
    metric: string;        // one measured result, or "{not yet measured}"
    links: { label: string; href: string }[]; // [] if none yet
    featured?: boolean;    // true = shown as the big flagship card
    liveUrl?: string;      // public demo URL; the button appears once it starts with http
    writeupUrl?: string;   // case study page; we'll set this in Step 12
  };

export type Certification = {
  issuer: string;
  name: string;
  date: string;          // e.g. "Nov 2026"
  verifyUrl: string;
  appliedIn?: string;    // the "?" means optional
};

export type Job = {
  company: string;
  role: string;
  dates: string;
};

// ---------- SITE-WIDE INFO ----------
export const profile = {
  name: "Tanmay Pendharkar",
  eyebrow: "Applied AI · Forward Deployed",
  headline: "I am a Tech guy who Build, Scale and Sell AI systems.",
subheadline: "Applied AI engineer working with real customers, from the first requirements call to deployment.",
  location: "{location}",
  email: "tpendharkar1@gmail.com",
  github: "https://github.com/tanmaydebbuger30",
  linkedin: "https://www.linkedin.com/in/tanmaypendharkar",
  resumeUrl: "/resume.pdf",
  now: "{one line: what you're building right now}",
  bio: [
    "I started in client analytics at GIBF Associates, building Redshift pipelines for 50+ financial-services clients and leading a team of four interns.",
    "At Worldient I built LangGraph agents with CI/CD and evaluation harnesses. At Ardent Privacy I worked with enterprise clients on data discovery and compliance, gathering requirements and supporting their deployments.",
    "Today I build agents, retrieval systems and evals, and I care most about the part where they meet real customers.",
  ],
};

// Stat chips under the hero. Keep them defensible.
export const heroStats: string[] = [
  "3+ yrs data & AI",
  "50+ client accounts",
  "Agents · RAG · Evals",
];

// ---------- 01 SELECTED WORK ----------
export const projects: Project[] = [
  {
    id: "lexitalk",
    title: "LexiTalk",
    typeLabel: "multilingual RAG agent",
    status: "Under Maintenance", // change to "Live" once the public deploy is up
    summary:
      "Explains changes in US law to non-English speakers, answering in their own language by voice or text.",
    metric: "{e.g. hallucination reduction + how it was measured}",
    links: [{ label: "Code", href: "https://github.com/tanmaydebbuger30/Lexis-Talk" }],
  },
  {
    id: "data-discovery",
    title: "Enterprise data discovery",
    typeLabel: "client engagement",
    status: "Confidential",
    // Honest wording: you SUPPORTED the environment setup, not owned it.
    summary:
      "Gathered a bank client's requirements and supported setup of ML-based data discovery at Ardent Privacy.",
    metric: "{outcome you can share}",
    links: [],
  },
  {
    id: "complianceguard",
    title: "ComplianceGuard AI",
    typeLabel: "RAG agent",
    status: "Live",
    summary: "{one line: who it helps and what it answers}",
    metric: "{metric}",
    links: [{ label: "Code", href: "https://github.com/tanmaydebbuger30/Rag_agent" }],
  },
  {
    id: "frontline",
    title: "Frontline",
    typeLabel: "agent + evals",
    status: "POC",
    summary: "Support agent tested with LLM-as-judge, human review and Langfuse tracing.",
    metric: "{not yet measured}",
    links: [],
  },
  {
    id: "gibf",
    title: "Client analytics, GIBF Associates",
    typeLabel: "data engineering",
    status: "Client engagement",
    summary:
      "Redshift star schema over 10M+ rows serving 50+ financial-services clients; led 4 interns.",
    metric: "{metric}",
    links: [],
  },
];

// ---------- 02 HOW I WORK ----------
export const workSteps = [
  { step: "Discover", detail: "Client calls and requirements" },
  { step: "Build", detail: "Agents, retrieval and evals" },
  { step: "Deploy", detail: "Supported rollouts in client environments" },
  { step: "Explain", detail: "Demos and walkthroughs for stakeholders" },
  { step: "Post Deployment", detail: "Monitoring, fixes and help after launch" },
];

// ---------- 03 CAPABILITIES (each points at the project that proves it) ----------
export const capabilities = [
  { name: "LangGraph agents", proofId: "frontline" },
  { name: "RAG", proofId: "lexitalk" },
  { name: "Evals", proofId: "frontline" },
  { name: "AWS data pipelines", proofId: "data-discovery" },
  { name: "Client demos", proofId: "data-discovery" },
];

// ---------- 05 CERTIFICATIONS ----------
export const certifications: Certification[] = [
  {
    issuer: "Anthropic · CodePath",
    name: "AI Fluency for Builders",
    date: "Nov 2026",
    verifyUrl: "{verify link}",
    appliedIn: "Prompt Coach, Clinic Wait",
  },
  {
    issuer: "Anthropic",
    name: "AI Fluency: Framework & Foundations",
    date: "Nov 2026",
    verifyUrl: "{verify link}",
  },
  {
    issuer: "Anthropic",
    name: "AI Fluency: Capabilities & Limitations",
    date: "Nov 2026",
    verifyUrl: "{verify link}",
  },
];

// ---------- 06 ABOUT: experience + key facts ----------
export const experience: Job[] = [
  { company: "NAN Technology", role: "QA/ QC Analyst", dates: "2026 – Present" },
  { company: "Ardent Privacy", role: "Forward Deployed Engineer", dates: "Jun 2025 – Nov 2026" },
  { company: "Worldient LLC", role: "Agentic AI Engineer Intern", dates: "Jun 2025 – Nov 2025" },
  { company: "GIBF Associates", role: "Senior Data Analyst", dates: "Dec 2022 – Jul 2024" },
];

export const keyFacts = [
  { label: "Based in", value: "{location}" },
  { label: "Role", value: "{current title}" },
  { label: "Education", value: "MS Data Science, UMBC, 2026" },
  { label: "Focus", value: "Agents, RAG, evals" },
];

// ---------- LEXITALK SYSTEM DIAGRAM (hero) ----------
export type PipelineNode = {
  id: string;
  label: string;     // short name shown in the box
  title: string;     // heading shown when the step is selected
  detail: string;    // one or two sentences of explanation
  planned?: boolean; // true = not built yet, shows a "planned" tag
};

export const lexitalkPipeline: PipelineNode[] = [
  {
    id: "input",
    label: "Ask",
    title: "Voice or text question",
    detail: "A user asks about a US law in more than 24 languages, by speaking or typing.",
  },
  {
    id: "understand",
    label: "Understand",
    title: "Language detection and transcription",
    detail:
      "The system detects the language and turns speech into text, so every question follows the same path.",
  },
  {
    id: "retrieve",
    label: "Retrieve",
    title: "Legal retrieval (RAG)",
    detail:
      "Finds the passages of US law that actually answer the question, so the answer is grounded in sources.",
  },
  {
    id: "answer",
    label: "Answer",
    title: "Grounded legal QA",
    detail:
      "A LegalBERT model fine-tuned with LoRA on about 2,500 labelled legal passages drafts the answer from the retrieved text.",
  },
  {
    id: "evaluate",
    label: "Evaluate",
    title: "Evals and review",
    detail:
      "LLM-as-judge scoring against a question set, with human review and Langfuse tracing.",
    planned: true,
  },
  {
    id: "respond",
    label: "Respond",
    title: "Answer in the user's language",
    detail:
      "Voice questions get audio plus text back; typed questions get text. An English toggle is always one tap away.",
  },
];