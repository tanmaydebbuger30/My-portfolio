// content.ts
// The single source of truth for everything the site says.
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

export type Highlight = {
  label: string; // bold line, e.g. "Real-time"
  sub: string;   // small muted line, e.g. "Mid-call notes"
};

export type CaseStudy = {
  lead: string;                                    // opening paragraph
  note?: string;                                   // optional confidentiality box
  sections: { heading: string; body: string[] }[]; // each body item = one paragraph
};

export type Project = {
  id: string;                 // also the case study URL: /work/<id>
  category: string;           // accent label above the title, e.g. "Retrieval · RAG"
  title: string;
  tags: string[];             // tech pills: only tools you actually used
  summary: string;            // the 2-3 line description in the middle column
  highlights: Highlight[];    // 2 highlights; status is added as the last one automatically
  status: Status;
  statusNote: string;         // small line under the status, e.g. "Governed rollout"
  featured?: boolean;         // true = shown in the Live Demo showcase card
  liveUrl?: string;           // "Open the live demo" appears once it starts with http
  writeupUrl?: string;        // old field: delete once LiveDemo.tsx uses caseStudy (step B8)
  links: { label: string; href: string }[];
  demoDescription?: string;   // longer text for the showcase card
  screenshot?: string;        // must match the file in /public exactly
  caseStudy?: CaseStudy;      // if present, the row becomes clickable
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
  headline: "I'm a tech guy who builds, scales and sells AI systems.",
  subheadline:
    "Applied AI engineer working with real customers, from the first requirements call to deployment.",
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

// ---------- 01 SYSTEMS ----------
export const projects: Project[] = [
  {
    id: "complianceguard",
    category: "Retrieval · RAG",
    title: "ComplianceGuard AI",
    tags: ["{LLM}", "{vector store}", "{framework}", "Python"],
    summary:
      "{2-3 lines: who it helps, what it answers, and how it stays grounded in the source documents}",
    highlights: [
      { label: "Compliance", sub: "{which regulations or documents}" },
      { label: "{highlight}", sub: "{detail}" },
    ],
    status: "Live",
    statusNote: "Publicly deployed",
    featured: true,
    liveUrl: "https://complianceguard-ai-l4aq.onrender.com",
    links: [{ label: "Code", href: "https://github.com/tanmaydebbuger30/Rag_agent" }],
    demoDescription:
      "{3-4 lines: what you can do in the demo, e.g. 'Ask a compliance question and watch it retrieve the relevant policy passages and answer with citations.' Then the stack in plain words.}",
    screenshot: "/demo/complianceguard.jpg", // check: must match public/demo/complianceguard.jpg
    caseStudy: {
      lead: "{One sentence: what you built, for whom, and what it does.}",
      sections: [
        { heading: "The problem", body: ["{Who struggles with what, and why it matters.}"] },
        { heading: "What I did, end to end", body: ["{Scoping, building, and deploying it on Render.}"] },
        {
          heading: "What broke and how I fixed it",
          body: [
            "{What actually went wrong, specific enough for an outsider to follow.}",
            "{How you found the root cause, including fixes that didn't work.}",
            "{What you changed.}",
          ],
        },
        { heading: "How I measured it", body: ["{Evals, tests or numbers. Or say plainly what isn't measured yet.}"] },
        { heading: "What I'd do differently", body: ["{One or two honest lessons.}"] },
      ],
    },
  },
  {
    id: "lexitalk",
    category: "Multilingual RAG · Voice",
    title: "LexiTalk",
    tags: ["LegalBERT", "LoRA", "RAG", "TypeScript", "React"],
    summary:
      "Explains changes in US law to non-English speakers, answering in their own language by voice or text, grounded in retrieved legal passages.",
    highlights: [
      { label: "Multilingual", sub: "24+ languages" },
      { label: "Voice + text", sub: "Audio and text answers" },
    ],
    status: "Under Maintenance",
    statusNote: "v2 rebuild in progress",
    links: [{ label: "Code", href: "https://github.com/tanmaydebbuger30/Lexis-Talk" }],
    caseStudy: {
      lead:
        "LexiTalk helps people who don't read English legal text understand what actually changed in US law, answering in their own language by voice or text.",
      sections: [
        {
          heading: "The problem",
          body: [
            "Families affected by US law changes, like Marathi-speaking parents in India whose children work in the US, often can't follow official legal text. Translation alone isn't enough; they need a plain explanation grounded in the actual law.",
          ],
        },
        {
          heading: "What I did, end to end",
          body: [
            "I set the product rules first: answer in the user's language with an English toggle; a voice question gets audio and text back, a typed question gets text.",
            "For legal QA I fine-tuned LegalBERT with LoRA on about 2,500 labelled legal passages, with retrieval so answers come from real legal sources.",
            "I'm now rebuilding it as v2 with a TypeScript and React frontend for a public deployment.",
          ],
        },
        {
          heading: "How I measured it",
          body: [
            "{How the hallucination reduction was measured: question set size, baseline, who judged correctness.}",
            "Next: an eval rubric with LLM-as-judge and human review, traced in Langfuse.",
          ],
        },
        { heading: "What broke and how I fixed it", body: ["{A real problem from building LexiTalk, and how you fixed it.}"] },
      ],
    },
  },
  {
    id: "data-discovery",
    category: "Forward deployed · Data",
    title: "Enterprise Data Discovery",
    tags: ["ML classification", "AWS Glue", "Redshift"],
    summary:
      "Gathered a bank client's business requirements and supported the setup of ML-based metadata classification to find sensitive data at Ardent Privacy.",
    highlights: [
      { label: "Bank client", sub: "Requirements to rollout" },
      { label: "Compliance", sub: "HIPAA · GDPR" },
    ],
    status: "Confidential",
    statusNote: "Client work under NDA",
    links: [],
    caseStudy: {
      lead:
        "At Ardent Privacy I worked on the client side of a data discovery engagement with a large bank: gathering its business requirements and supporting the setup of tools that find sensitive data across its systems.",
      note:
        "This is a deliberately high-level account of client work under NDA: the problem, my role and the approach. It contains no client data, internal systems, figures or architecture.",
      sections: [
        {
          heading: "The problem",
          body: [
            "Banks hold sensitive data across many systems, and regulations like GDPR require them to know where it lives. Finding it by hand doesn't scale.",
          ],
        },
        {
          heading: "What I did, end to end",
          body: [
            "I gathered the bank's business requirements, then supported the deployment of Ardent's data discovery tools, including a crawler that classifies metadata with machine learning.",
            "{Add: what the setup involved, who you worked with, and any demos or walkthroughs you ran.}",
          ],
        },
        {
          heading: "What it demonstrates",
          body: [
            "Working directly with an enterprise client: turning business requirements into a working deployment inside their environment.",
          ],
        },
      ],
    },
  },
  {
    id: "frontline",
    category: "Agents · Evals",
    title: "Frontline",
    tags: ["LangGraph", "LLM-as-judge", "Langfuse", "Python"],
    summary:
      "A support agent built to be measured: LLM-as-judge scoring, human-in-the-loop review and Langfuse tracing on every run.",
    highlights: [
      { label: "Agentic", sub: "Support workflows" },
      { label: "Evaluated", sub: "Judge + human review" },
    ],
    status: "POC",
    statusNote: "Proof of concept",
    links: [],
    caseStudy: {
      lead:
        "Frontline is a customer-support agent built to be measured from day one: every answer is scored, reviewable by a human, and traced.",
      sections: [
        {
          heading: "The problem",
          body: [
            "Support agents are easy to demo and hard to trust. Without evaluation, you can't tell whether a change made answers better or worse.",
          ],
        },
        {
          heading: "What I did, end to end",
          body: [
            "I built the agent in LangGraph around a real-work support scenario, with an LLM-as-judge that scores responses, a human-in-the-loop review step, and Langfuse tracing on every run.",
            "{Add: what the scenario was, and what the judge scores.}",
          ],
        },
        { heading: "Status", body: ["A proof of concept. {What works today, and what's next.}"] },
      ],
    },
  },
  {
    id: "gibf",
    category: "Data engineering · Client analytics",
    title: "Client Analytics at GIBF",
    tags: ["Redshift", "SQL", "Star schema"],
    summary:
      "Built a Redshift star schema over 10M+ rows serving 50+ financial-services clients across African and Asian markets, and led a team of four interns.",
    highlights: [
      { label: "50+ clients", sub: "Financial services" },
      { label: "10M+ rows", sub: "Star schema" },
    ],
    status: "Client engagement",
    statusNote: "2022 – 2024",
    links: [],
    caseStudy: {
      lead:
        "As Senior Data Analyst at GIBF Associates, I built the analytics foundation behind 50+ financial-services client accounts and led a team of four interns.",
      note: "Client names and figures are omitted. This describes the work and my role only.",
      sections: [
        {
          heading: "The problem",
          body: [
            "{What clients needed, e.g. one reliable source of truth across financial services and supply chain data in African and Asian markets.}",
          ],
        },
        {
          heading: "What I did, end to end",
          body: [
            "I designed a Redshift star schema over 10M+ rows serving analytics for 50+ client accounts, and led four interns through delivery.",
            "{Add: what reports or decisions it powered, and how you worked with clients.}",
          ],
        },
        {
          heading: "What it demonstrates",
          body: ["Owning client-facing data work end to end, and leading a small team while doing it."],
        },
      ],
    },
  },
];

// ---------- 02 WHAT I WORK ON ----------
// icon = which Lucide icon to show (mapped in WhatIWorkOn.tsx)
export type FocusArea = {
  icon: "agents" | "retrieval" | "evals" | "data" | "clients" | "team";
  title: string;
  detail: string;
};

export const focusAreas: FocusArea[] = [
  {
    icon: "agents",
    title: "Agentic AI",
    detail:
      "Multi-step LangGraph agents with tool calling, shipped with CI/CD and evaluation harnesses so they can be trusted.",
  },
  {
    icon: "retrieval",
    title: "Retrieval & RAG",
    detail:
      "Answers grounded in real source documents, from US law in 24+ languages to compliance policies.",
  },
  {
    icon: "evals",
    title: "LLM Evaluation",
    detail:
      "LLM-as-judge scoring, human-in-the-loop review, hallucination checks and Langfuse tracing for systems that aren't deterministic.",
  },
  {
    icon: "data",
    title: "Data Engineering",
    detail: "AWS Glue ETL, Bronze/Silver/Gold layers and Redshift star schemas over 10M+ rows.",
  },
  {
    icon: "clients",
    title: "Client Delivery",
    detail:
      "Turning an enterprise client's requirements into a supported deployment, with demos and walkthroughs for their stakeholders.",
  },
  {
    icon: "team",
    title: "Team Leadership",
    detail: "Led a team of four interns delivering analytics for 50+ financial-services client accounts.",
  },
];

// ---------- 03 HOW I WORK ----------
export const workSteps = [
  { step: "Discover", detail: "Client calls and requirements" },
  { step: "Build", detail: "Agents, retrieval and evals" },
  { step: "Deploy", detail: "Supported rollouts in client environments" },
  { step: "Explain", detail: "Demos and walkthroughs for stakeholders" },
  { step: "Post Deployment", detail: "Monitoring, fixes and help after launch" },
];

// ---------- 04 SKILLS & TOOLING ----------
// Every skill points at the project that proves it (proofId = a project id).
// Only list a skill if that project really used it.
export type SkillGroup = {
  group: string;
  skills: { name: string; proofId: string }[];
};

export const skillGroups: SkillGroup[] = [
  {
    group: "AI engineering",
    skills: [
      { name: "RAG", proofId: "complianceguard" },
      { name: "LangGraph agents", proofId: "frontline" },
      { name: "LLM-as-judge evals", proofId: "frontline" },
      { name: "LoRA fine-tuning", proofId: "lexitalk" },
    ],
  },
  {
    group: "Data engineering",
    skills: [
      { name: "AWS Glue ETL", proofId: "data-discovery" },
      { name: "Redshift", proofId: "gibf" },
      { name: "SQL", proofId: "gibf" },
    ],
  },
  {
    group: "Client delivery",
    skills: [
      { name: "Requirements gathering", proofId: "data-discovery" },
      { name: "Technical demos", proofId: "data-discovery" },
      { name: "Team leadership", proofId: "gibf" },
    ],
  },
  {
    group: "Frontend",
    skills: [
      { name: "TypeScript", proofId: "lexitalk" },
      { name: "React", proofId: "lexitalk" },
    ],
  },
];
// ---------- CERTIFICATIONS ----------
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

// ---------- ABOUT: experience + key facts ----------
export const experience: Job[] = [
  { company: "NAN Technology", role: "QA/QC Analyst", dates: "2026 – Present" },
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
    detail: "LLM-as-judge scoring against a question set, with human review and Langfuse tracing.",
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