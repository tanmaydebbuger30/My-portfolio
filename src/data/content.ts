// content.ts
// The single source of truth for everything the site says.
// Rule: only real, verifiable facts. Anything unconfirmed stays in {braces}.

// ---------- TYPES ----------
export type Status =
  | "Live"
  | "Prototype"
  | "POC"
  | "Under Maintenance"
  | "Confidential"
  | "Client engagement"
  | "Designing";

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
  kind?: "work";              // "work" = job case study: reached from Experience, hidden from Projects
  category: string;           // accent label above the title
  title: string;
  tags: string[];             // tech pills: only tools actually used
  summary: string;            // the 2-3 line description in the middle column
  highlights: Highlight[];    // 2 highlights; status is added as the last one automatically
  status: Status;
  statusNote: string;         // small line under the status
  featured?: boolean;         // true = shown in the Live Demo showcase card
  liveUrl?: string;           // "Open the live demo" appears once it starts with http
  links: { label: string; href: string }[];
  demoDescription?: string;   // longer text for the showcase card
  screenshot?: string;        // must match the file in /public exactly
  caseStudy?: CaseStudy;      // if present, the row becomes clickable
  metrics?: { value: string; label: string }[]; // up to 2 headline numbers, shown as cards
  visual?: "jira-board";     // extra animated visual on the case study page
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
  location: string;
  bullets: string[];       // 2-4 things you actually did
  tags: string[];          // tools used in THIS job
  caseStudyId?: string;    // id of a work case study in `projects`, if any
  metrics?: { value: string; label: string }[]; // up to 2 headline numbers
  openByDefault?: boolean;  // true = this row starts expanded
};

// ---------- SITE-WIDE INFO ----------
export const profile = {
  name: "Tanmay Pendharkar",
  eyebrow: "Applied AI · Forward Deployed",
  headline: "I'm a tech guy who builds, scales and sells AI systems.",
  subheadline:
    "Applied AI engineer working with real customers, from the first requirements call to deployment.",
  location: "New York, NY or San Francisco, CA",
  email: "tpendharkar1@gmail.com",
  github: "https://github.com/tanmaydebbuger30",
  linkedin: "https://www.linkedin.com/in/tanmaypendharkar",
  resumeUrl: "/resume.pdf",
  bookingUrl: "",  // your Calendly or Cal.com link; the "Let's talk" buttons appear once it starts with http
  photo:"/headshot.jpeg",
  now: "Designing a multi-agent Jira ticket solver: agents pick up a ticket, work out the fix, and loop in a human reviewer before anything risky ships.",
  bio: [
    "I'm a forward deployed engineer who turns customer problems into production ML and LLM systems, from the first discovery call to deployment.",
    "At Ardent Privacy I built evaluation and data integrations for three enterprise clients. At Worldient I put a RAG pipeline into production. On my own, I've shipped two live RAG products as the sole engineer.",
    "Before that, at GIBF Associates in Pune, I led India and Africa trade analytics across 50+ client accounts and mentored four interns.",
  ],
};

// Stat chips under the hero. Keep them defensible.
export const heroStats: string[] = [
  "3+ yrs data & AI",
  "50+ client accounts",
  "Agents · RAG · Evals",
];

// ---------- 01 EXPERIENCE (newest first, matches the résumé) ----------
export const experience: Job[] = [
  {
    company: "NAN Technologies Inc.",
    role: "Laboratory IT & Data Analyst",
    dates: "Sep 2026 – Present",
    location: "Baltimore, MD",
    bullets: [
      "Keep regulated test data audit-ready for EPA and TNI submissions by cross-checking records across 3 LIMS stages.",
    ],
    tags: ["LIMS", "Data QA", "EPA · TNI"],
    metrics: [
      { value: "3", label: "LIMS stages cross-checked" },
      { value: "EPA · TNI", label: "Audit-ready submissions" },
    ],
  },
  {
    company: "Ardent Privacy",
    role: "Forward Deployed Engineer Intern",
    dates: "Jun 2025 – Oct 2026",
    location: "Baltimore, MD",
    bullets: [
      "Caught 25% more faulty LLM outputs across 10,000+ records by owning the LLM evaluation pipeline end to end: A/B tests with semantic similarity scoring and schema validation guardrails on structured outputs.",
      "Integrated the evaluation pipeline with enterprise data sources across 3 client engagements, building REST API connectors, supporting each deployment and resolving failures in customer infrastructure.",
      "Built AWS Glue ETL pipelines in a medallion design feeding a Redshift warehouse for HIPAA, GDPR and SOC reporting.",
      "Owned ML metadata classification requirements while onboarding a leading bank, and supported the crawler deployment.",
      "Presented compliance automation architecture to enterprise prospects through 3 technical demo decks and video walkthroughs.",
    ],
    tags: ["LLM evaluation", "REST APIs", "AWS Glue", "Redshift", "Python"],
    metrics: [
      { value: "25%", label: "More faulty LLM outputs caught" },
      { value: "10,000+", label: "Records evaluated" },
    ],
    caseStudyId: "data-discovery",
    openByDefault: true,
  },
  {
    company: "Worldient LLC",
    role: "Agentic AI Engineer Intern",
    dates: "Jun 2025 – Nov 2025",
    location: "Herndon, VA",
    bullets: [
      "Reduced manual processing 40% across 1,000+ enterprise document workflows by owning a RAG pipeline end to end, from PaddleOCR ingestion and LangGraph agents through production deployment via GitHub Actions CI/CD.",
      "Scoped 5+ production use cases with customers, defining requirements, data models, evaluation criteria and sign-off.",
      "Hardened releases by turning recurring failures traced through logs into pytest regression tests, and built evaluation harnesses that checked LangGraph agent outputs in CI before each deployment.",
      "Rolled out 2 recurring automations to 10–15 teammates, including calendar reminders for key dates found in documents.",
    ],
    tags: ["RAG", "LangGraph", "PaddleOCR", "pytest", "GitHub Actions"],
    metrics: [
      { value: "40%", label: "Less manual processing" },
      { value: "1,000+", label: "Document workflows" },
    ],
  },
  {
    company: "GIBF Associates",
    role: "Senior Data Analyst, Analytics Engineering",
    dates: "Dec 2022 – Jul 2024",
    location: "Pune, India",
    bullets: [
      "Accelerated queries 45% across 10M+ rows by redesigning SQL joins, indexes and data models.",
      "Generated $100K+ in incremental revenue and held 80% client retention across 50+ accounts by leading India and Africa trade analytics strategy with business owners and government stakeholders.",
      "Mentored 4 interns to independent delivery by reviewing their technical work and setting team standards.",
    ],
    tags: ["SQL", "Data modeling", "Analytics", "Stakeholder management"],
    metrics: [
      { value: "$100K+", label: "Incremental revenue" },
      { value: "80%", label: "Client retention, 50+ accounts" },
    ],
    caseStudyId: "gibf",
  },
];

// The 4 headline numbers shown in a strip above the Experience rows
export const impactStrip = [
  { value: "25%", label: "More faulty LLM outputs caught", company: "Ardent Privacy" },
  { value: "40%", label: "Less manual processing", company: "Worldient LLC" },
  { value: "$100K+", label: "Incremental revenue", company: "GIBF Associates" },
  { value: "80%", label: "Client retention, 50+ accounts", company: "GIBF Associates" },
];
// Tanmay's own pick of his top 3 achievements (the chatbot repeats these, in this order).
// Wording comes straight from the Experience bullets.
export const topAchievements: { where: string; text: string }[] = [
  {
    where: "GIBF Associates",
    text: "$100K+ incremental revenue and 80% client retention across 50+ accounts, leading India and Africa trade analytics.",
  },
  {
    where: "Worldient LLC",
    text: "40% less manual processing across 1,000+ enterprise document workflows, owning a RAG pipeline end to end into production.",
  },
  {
    where: "Ardent Privacy",
    text: "25% more faulty LLM outputs caught across 10,000+ records, owning the LLM evaluation pipeline end to end.",
  },
];

// ---------- 02 PROJECTS (+ work case studies, marked kind: "work") ----------
export const projects: Project[] = [
  {
    id: "complianceguard",
    category: "Retrieval · Compliance",
    title: "ComplianceGuard AI",
    tags: ["LangGraph", "Claude", "BM25 + RRF retrieval", "FastAPI", "React"],
    summary:
      "Evidence-based HIPAA Security Rule gap analysis, not a PDF chatbot: it checks an organization's policies against the regulation, quotes the evidence behind every finding and routes uncertain ones to a human reviewer.",
    highlights: [
      { label: "HIPAA", sub: "9 Security Rule requirements" },
      { label: "72% top-1", sub: "Retrieval on 50 test questions" },
    ],
    status: "Live",
    statusNote: "Publicly deployed on Render",
    featured: true,
    liveUrl: "https://complianceguard-ai-l4aq.onrender.com",
    links: [{ label: "Code", href: "https://github.com/tanmaydebbuger30/Rag_agent" }],
    demoDescription:
      "Run an assessment on a fictional sample clinic, or upload your own policies. For each HIPAA control it finds the evidence, quotes it, verifies the quote word for word, and marks it met, partially met, not met or insufficient evidence. Anything uncertain waits for a human reviewer, and you can download the gap analysis as a report.",
    screenshot: "/demo/complianceguard.jpg",
    caseStudy: {
      lead:
        "ComplianceGuard checks an organization's security policies against nine HIPAA Security Rule requirements. Every finding quotes the exact evidence sentence, every quote is verified against the source, and uncertain findings go to a human reviewer. It does not make legal determinations of compliance.",
      sections: [
        {
          heading: "The problem",
          body: [
            "Compliance readiness reviews mean reading policies against dense regulation line by line. A chatbot over PDFs can't be trusted for this: it can invent quotes, and it blurs 'no evidence found' with 'requirement not met'.",
            "V1 covers Access Control (§164.312(a)) plus three administrative standards: the assigned security official, security incident procedures and periodic evaluation (§164.308).",
          ],
        },
        {
          heading: "What I did, end to end",
          body: [
            "I wrote the foundations myself: an eCFR XML parser that rebuilds the regulation's hierarchy (standard to implementation specification) using a stack of paragraph markers; the reviewed control catalog with its tests; and heading detection for the HHS guidance PDF based on font size and weight.",
            "I built the rest with Claude Code at my direction: section and table-row chunking, keyword retrieval with citation and jargon boosts merged by rank, the LangGraph workflow (plan → retrieve → assess → verify → route → report), the rule-based and Claude assessors, citation checks, human review, the report, the FastAPI backend, the React UI, the evaluation sets, and the Docker deployment on Render. I ran, tested and debugged it, and shipped it.",
          ],
        },
        {
          heading: "Key design decisions",
          body: [
            "Binding law is looked up, not retrieved: the requirements have known IDs, so similarity search could only add error. Retrieval is used where the question is fuzzy.",
            "Code controls the flow: the workflow decides which controls exist and what goes to review, and every quote must appear verbatim in its source before anyone sees it.",
            "Absence of evidence is not 'not met': 'insufficient evidence' and 'not met' are separate statuses.",
          ],
        },
        {
          heading: "What broke and how I fixed it",
          body: [
            "The evaluation caught a feature that did nothing. A jargon map, so that 'break-glass' finds the emergency access requirement, had no measurable effect because it only appended words to the search query. I turned it into a ranked list of its own, merged with the others, and first-place hits rose from 0.711 to 0.737.",
            "Control ranking was biased toward Access Control. Summing chunk scores rewarded controls that simply had more chunks, so I ranked each control by its single best chunk instead.",
            "The parser produced a wrong ID, 164.312(a)(2)(b), because of an and/or precedence bug in my own code. Parentheses fixed it, and a test now guards it. Extending the parser to §164.308 surfaced two more: untitled paragraphs crashed it, and a requirement without a 'Standard:' label attached to the wrong parent. A parent now has to share the requirement's top-level letter.",
            "Deployment failed first on Hugging Face, where Docker Spaces now need a paid plan, so I moved it to Render's free plan.",
          ],
        },
        {
          heading: "How I measured it",
          body: [
            "Retrieval: the right requirement ranks first 72% of the time on 50 test questions (MRR 0.783), but only 33% of the time for plain-language questions, which is the clearest weakness.",
            "Assessment: the rule-based assessor is 85% accurate on 27 cases, with 37 automated tests protecting every release.",
            "The caveat: I wrote the labels myself and they haven't been independently reviewed, and some patterns were fixed using the same cases they're scored on. I treat these numbers as a regression baseline, not a final result.",
          ],
        },
        {
          heading: "What I'd do differently",
          body: [
            "Keep a held-out test set from day one, so fixes are never scored on the cases that prompted them, and get the labels reviewed by someone else.",
            "Close the plain-language gap next: evaluate dense retrieval and the Claude assessor, which aren't measured yet.",
          ],
        },
      ],
    },
  },
  {
    id: "lexitalk",
    category: "Multilingual RAG · Voice",
    title: "LexiTalk",
    tags: ["LegalBERT", "LoRA", "RAG", "ChromaDB", "Gradio"],
    summary:
      "Explains changes in US law to non-English speakers, answering in their own language by voice or text, grounded in retrieved legal passages.",
    highlights: [
      { label: "Multilingual", sub: "24+ languages" },
      { label: "Voice + text", sub: "Audio and text answers" },
    ],
    status: "Under Maintenance",
    statusNote: "v2 rebuild in progress",
    links: [{ label: "Code", href: "https://github.com/tanmaydebbuger30/Lexis-Talk" }],
    metrics: [
      { value: "8s → 5s", label: "Voice response time" },
      { value: "2,500", label: "Labelled legal passages for fine-tuning" },
    ],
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
        {
          heading: "What broke and how I fixed it",
          body: [
            "Voice answers were too slow: about 8 seconds from question to spoken reply. I cached answers to recent and frequently asked questions and tuned the Whisper speech-to-text step, which brought it down to about 5 seconds.",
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
    id: "research-writer",
    category: "Agents · Multi-agent",
    title: "Multi-Agent Research Writer",
    tags: ["LangGraph", "LangChain", "OpenAI", "Pydantic"],
    summary:
      "A LangGraph pipeline where a researcher, a writer and a critic agent hand work to each other to produce a reviewed article.",
    highlights: [
      { label: "Multi-agent", sub: "Research → write → critique" },
      { label: "Typed state", sub: "Pydantic models" },
    ],
    status: "Prototype",
    statusNote: "Open source",
    links: [{ label: "Code", href: "https://github.com/tanmaydebbuger30/multi-agent-research-writer" }],
  },
  {
    id: "clinic-wait",
    category: "Product · Full stack",
    title: "Clinic Wait Tracker",
    tags: ["Flask", "SQLite", "Twilio", "pytest"],
    summary:
      "Patients check a clinic's estimated wait from any phone, even without JavaScript, and can book or reschedule; desk staff update the queue in one click. English and Spanish.",
    highlights: [
      { label: "Any phone", sub: "No-JavaScript pages" },
      { label: "Tested", sub: "19 acceptance tests" },
    ],
    status: "Prototype",
    statusNote: "Built for real users",
    links: [{ label: "Code", href: "https://github.com/tanmaydebbuger30/clinic-wait" }],
    // Projected impact (estimates, not measured yet): labels say so
    metrics: [
      { value: "30–45 min", label: "Projected wait saved per visit" },
      { value: "100+", label: "Urgent care clinics it could serve (projected)" },
    ],
  },

  {
    id: "jira-solver",
    category: "Agents · Human-in-the-loop",
    title: "Jira Ticket Solver",
    tags: ["LangGraph", "Multi-agent", "Jira API", "Slack", "Langfuse"],
    summary:
      "A multi-agent system that picks up a Jira ticket, finds the context, proposes and tests a fix, and asks a human reviewer before anything risky ships.",
    highlights: [
      { label: "Multi-agent", sub: "Triage, context, fix, verify" },
      { label: "Risk gate", sub: "Human review when it matters" },
    ],
    status: "Designing",
    statusNote: "Architecture in progress",
    links: [],
    visual: "jira-board",
    caseStudy: {
      lead:
        "I'm designing a system where AI agents work Jira tickets end to end, with a human reviewer in the loop for anything risky. This page shows the design; the build comes next.",
      note:
        "This project is in design. The board below plays an example ticket to show how it will work; it is not output from a running system.",
      sections: [
        {
          heading: "The problem",
          body: [
            "Engineering teams lose hours to tickets that are well understood but slow to do: reproduce the issue, find the code, write the fix, run the tests, update the ticket. An AI that does all of that unsupervised is risky; one that needs a human at every step saves nothing.",
          ],
        },
        {
          heading: "The design",
          body: [
            "A LangGraph orchestrator holds the ticket's state and hands it to specialist agents: triage (type, priority, scope), context (code, docs and related tickets), fix (plan and patch) and verify (tests in a sandbox).",
            "Every step is traced in Langfuse, so any decision can be replayed and inspected.",
          ],
        },
        {
          heading: "The risk gate",
          body: [
            "Before anything ships, a risk gate weighs the agents' confidence and the change's blast radius. Small, well-tested changes ship on their own; anything touching sensitive areas goes to a human reviewer, who gets a notification.",
            "The reviewer can approve, or send it back with notes. A ticket that is sent back returns to the fix agent with those notes and goes through verification again.",
          ],
        },
        {
          heading: "How I'll measure it",
          body: [
            "Share of tickets resolved without rework, how often reviewers agree with the risk gate, time from ticket to merged fix, and cost per ticket. I'll publish these once it runs on real tickets.",
          ],
        },
      ],
    },
  },

  // ----- Work case studies (shown under Experience, not Projects) -----
  {
    id: "data-discovery",
    kind: "work",
    category: "Forward deployed Intern · Data",
    title: "Enterprise Data Discovery",
    tags: ["ML classification", "AWS Glue", "Redshift"],
    summary:
      "Gathered a bank client's business requirements and supported the setup of ML-based metadata classification to find sensitive data at Ardent Privacy.",
    highlights: [
      { label: "Leading bank", sub: "Owned classification requirements" },
      { label: "Compliance", sub: "HIPAA · GDPR · SOC" },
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
            "While onboarding a leading bank, I owned the requirements for ML-based metadata classification and supported the deployment of the crawler that applies it across the bank's systems.",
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
    id: "gibf",
    kind: "work",
    category: "Analytics engineering · Client strategy",
    title: "Trade Analytics at GIBF",
    tags: ["SQL", "Data modeling", "Analytics"],
    summary:
      "Led India and Africa trade analytics across 50+ client accounts, sped up queries 45% over 10M+ rows, and mentored four interns.",
    highlights: [
      { label: "$100K+", sub: "Incremental revenue" },
      { label: "80%", sub: "Client retention, 50+ accounts" },
    ],
    status: "Client engagement",
    statusNote: "2022 – 2024",
    links: [],
    caseStudy: {
      lead:
        "As Senior Data Analyst at GIBF Associates in Pune, I led India and Africa trade analytics strategy across 50+ client accounts, working with business owners and government stakeholders in each market.",
      note: "Client names and figures beyond those on my Resume are omitted. This describes the work and my role only.",
      sections: [
        {
          heading: "The problem",
          body: [
            "{What clients and stakeholders needed from the trade analytics, in 1-2 sentences.}",
          ],
        },
        {
          heading: "What I did, end to end",
          body: [
            "I redesigned SQL joins, indexes and data models, which made queries 45% faster across 10M+ rows.",
            "I led trade analytics strategy with business owners and government stakeholders in India and Africa to grow bilateral trade, generating $100K+ in incremental revenue while holding 80% client retention across 50+ accounts.",
            "I mentored four interns to independent delivery by reviewing their technical work and setting team standards.",
          ],
        },
        {
          heading: "What it demonstrates",
          body: [
            "Owning client-facing data work end to end: the technical foundation, the stakeholder relationships, and the team.",
          ],
        },
      ],
    },
  },
];

// ---------- 03 WHAT I WORK ON ----------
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
    detail:
      "Mentored four interns to independent delivery and managed 50+ client accounts with business and government stakeholders.",
  },
];

// ---------- 04 HOW I WORK ----------
export const workSteps = [
  { step: "Discover", detail: "Client calls and requirements" },
  { step: "Build", detail: "Agents, retrieval and evals" },
  { step: "Deploy", detail: "Supported rollouts in client environments" },
  { step: "Explain", detail: "Demos and walkthroughs for stakeholders" },
  { step: "Post Deployment", detail: "Monitoring, fixes and help after launch" },
];

// ---------- 05 SKILLS & TOOLING ----------
// proofId = opens that project's case study on this site.
// href    = opens a GitHub repo instead (for projects not on the site).
// Every skill must be backed by real code or work in what it links to.
export type Skill = { name: string; proofId?: string; href?: string };

export type SkillGroup = {
  group: string;
  skills: Skill[];
};

const gh = (repo: string) => `https://github.com/tanmaydebbuger30/${repo}`;

export const skillGroups: SkillGroup[] = [
  {
    group: "AI engineering",
    skills: [
      { name: "RAG pipelines", proofId: "complianceguard" },
      { name: "Hybrid retrieval (BM25 + RRF)", proofId: "complianceguard" },
      { name: "LangGraph multi-agent", href: gh("multi-agent-research-writer") },
      { name: "Retrieval evals (Hit@k, MRR)", proofId: "complianceguard" },
      { name: "LLM-as-judge evals", proofId: "frontline" },
      { name: "Vector DBs (Chroma, FAISS)", proofId: "lexitalk" },
      { name: "Hugging Face Transformers", href: gh("Multi-Language-Translator-App") },
      { name: "LoRA fine-tuning", proofId: "lexitalk" },
    ],
  },
  {
    group: "Machine learning",
    skills: [
      { name: "scikit-learn & XGBoost", href: gh("bank_fraud_detection") },
      { name: "Forecasting (LSTM)", href: gh("Baltimore-AQI-predications-using-Regressors") },
      { name: "Computer vision (PyTorch, OpenCV)", href: gh("Fashion_Recommendation_System") },
      { name: "Recommender systems", href: gh("Fashion_Recommendation_System") },
    ],
  },
  {
    group: "Data engineering",
    skills: [
      { name: "AWS Glue ETL", proofId: "data-discovery" },
      { name: "Redshift", proofId: "gibf" },
      { name: "SQL (multi-table)", href: gh("Logestic_operations") },
      { name: "PySpark & Databricks", href: gh("Texas_Beverage_Revenue-_Network-") },
      { name: "Spark Streaming & GraphFrames", href: gh("Texas_Beverage_Revenue-_Network-") },
    ],
  },
  {
    group: "Backend & deployment",
    skills: [
      { name: "FastAPI", proofId: "complianceguard" },
      { name: "Flask", href: gh("clinic-wait") },
      { name: "Docker & Render", proofId: "complianceguard" },
      { name: "pytest", proofId: "complianceguard" },
      { name: "GitHub Actions", href: gh("Lexis-Talk") },
      { name: "Twilio SMS", href: gh("clinic-wait") },
    ],
  },
  {
    group: "Frontend",
    skills: [
      { name: "TypeScript", proofId: "complianceguard" },
      { name: "React", proofId: "complianceguard" },
      { name: "Gradio", href: gh("Lexis-Talk") },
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
];

// ---------- 06 CERTIFICATIONS (newest first) ----------
export const certifications: Certification[] = [
  {
    issuer: "Anthropic · CodePath",
    name: "AI Fluency for Builders",
    date: "Nov 2026",
    verifyUrl: "https://verify.skilljar.com/c/a2mwhvaqv2m5",
    appliedIn: "Prompt Coach, Clinic Wait",
  },
  {
    issuer: "Anthropic",
    name: "AI Fluency: Capabilities & Limitations",
    date: "Nov 2026",
    verifyUrl: "https://verify.skilljar.com/c/nge34qv8bnqw",
  },
  {
    issuer: "Anthropic",
    name: "AI Fluency: Framework & Foundations",
    date: "Nov 2026",
    verifyUrl: "https://verify.skilljar.com/c/96tvqhnpc2jq",
  },
  {
    issuer: "Databricks Academy",
    name: "Generative AI Fundamentals",
    date: "Apr 2026",
    verifyUrl: "https://credentials.databricks.com/bd6027b2-0966-4fe1-94eb-447c8b669f2c",
  },
];

// ---------- 07 ABOUT: key facts ----------
export const keyFacts = [
  { label: "Based in", value: "New York or San Francisco" },
  { label: "Role", value: "Forward Deployed Engineer" },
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