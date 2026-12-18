// build-knowledge.mjs: turns src/data/content.ts into small, labelled passages
// for the portfolio chatbot, and writes them to api/knowledge.json.
//
// Rules that keep the chatbot honest:
//  - The ONLY source is content.ts (the same facts the site shows).
//  - Any text still containing a {placeholder} is dropped.
//  - Status labels ("Projected", "Designing", "Under Maintenance") stay attached to their facts.
//
// Runs automatically before every build (npm "prebuild"), or by hand: npm run knowledge
// Uses the TypeScript package already installed to read content.ts, so no extra tools are needed.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import ts from "typescript";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const SOURCE = path.join(ROOT, "src/data/content.ts");
const OUT = path.join(ROOT, "api/knowledge.json");

// 1. Load content.ts (strip the TypeScript types, then import it)
const js = ts.transpileModule(fs.readFileSync(SOURCE, "utf8"), {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
}).outputText;
const tmp = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "tp-knowledge-")), "content.mjs");
fs.writeFileSync(tmp, js);
const c = await import(pathToFileURL(tmp).href);

// 2. Helpers
const PLACEHOLDER = /\{[^}]*\}/;
const keep = (s) => typeof s === "string" && s.trim() !== "" && !PLACEHOLDER.test(s);
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const lines = (...parts) => parts.flat().filter(keep).join("\n");

const chunks = [];
const add = (id, title, url, text) => {
  if (keep(text)) chunks.push({ id, title, url, text });
};

// 3. About Tanmay
const p = c.profile;
add(
  "about",
  "About Tanmay",
  "/#about",
  lines(
    `Name: ${p.name}`,
    `Focus: ${p.eyebrow}`,
    `Headline: ${p.headline}`,
    p.subheadline,
    `Location: ${p.location}`,
    keep(p.now) ? `Currently: ${p.now}` : "",
    p.bio,
    c.keyFacts.map((f) => `${f.label}: ${f.value}`),
    `Summary stats: ${c.heroStats.join(", ")}`
  )
);
add(
  "contact",
  "Contact",
  "/#contact",
  lines(
    `Email: ${p.email}`,
    `LinkedIn: ${p.linkedin}`,
    `GitHub: ${p.github}`,
    "Resume: downloadable from the Resume button on the site.",
    keep(p.bookingUrl) ? `Book a call: ${p.bookingUrl}` : "",
    `Open to Forward Deployed, Applied AI and AI Engineer roles, based in ${p.location}.`
  )
);

// "What is he building now?": the Now line plus any project still in design
const designing = c.projects.filter((x) => x.status === "Designing");
add(
  "now",
  "What Tanmay is building now",
  "/#building",
  lines(
    keep(p.now) ? `Currently building right now: ${p.now}` : "",
    designing.map((x) => `${x.title} (status: ${x.status}, ${x.statusNote}): ${x.summary}`)
  )
);

// Top achievements: Tanmay's own ranking
add(
  "achievements",
  "Top achievements",
  "/#experience",
  lines(
    "Tanmay's top 3 achievements, in his own order (best first):",
    (c.topAchievements ?? []).map((a, i) => `${i + 1}. ${a.where}: ${a.text}`)
  )
);

// 4. Experience: one passage per job
for (const job of c.experience) {
  add(
    `job-${slug(job.company)}`,
    `Experience · ${job.company}`,
    "/#experience",
    lines(
      `${job.role} at ${job.company} (${job.dates}, ${job.location}).`,
      job.bullets,
      job.metrics?.map((m) => `Metric: ${m.value} (${m.label})`),
      `Tools: ${job.tags.join(", ")}`
    )
  );
}

// 5. Projects: a summary passage each, plus one passage per case-study section
for (const pr of c.projects) {
  const url = pr.caseStudy ? `/work/${pr.id}` : "/#work";
  const kind = pr.kind === "work" ? "Work case study" : "Project";
  add(
    `project-${pr.id}`,
    pr.title,
    url,
    lines(
      `${kind}: ${pr.title} (${pr.category}).`,
      `Status: ${pr.status} (${pr.statusNote}).`,
      pr.summary,
      pr.demoDescription,
      pr.highlights.map((h) => `Highlight: ${h.label} (${h.sub})`),
      pr.metrics?.map((m) => `Metric: ${m.value} (${m.label})`),
      `Tools: ${pr.tags.join(", ")}`,
      keep(pr.liveUrl) && pr.liveUrl.startsWith("http") ? `Live demo: ${pr.liveUrl}` : "",
      pr.links.map((l) => `${l.label}: ${l.href}`),
      pr.caseStudy?.lead,
      pr.caseStudy?.note ? `Note: ${pr.caseStudy.note}` : ""
    )
  );
  for (const section of pr.caseStudy?.sections ?? []) {
    if (!section.body.some(keep)) continue; // section is still only placeholders
    add(
      `cs-${pr.id}-${slug(section.heading)}`,
      `${pr.title} · ${section.heading}`,
      url,
      lines(`${pr.title} (status: ${pr.status}). ${section.heading}:`, section.body)
    );
  }
}

// 6. What he works on, how he works, skills, certifications
add("focus", "What Tanmay works on", "/#work", c.focusAreas.map((f) => `${f.title}: ${f.detail}`).join("\n"));
add("process", "How Tanmay works", "/#work", c.workSteps.map((s) => `${s.step}: ${s.detail}`).join("\n"));
for (const g of c.skillGroups) {
  add(`skills-${slug(g.group)}`, `Skills · ${g.group}`, "/#skills", `${g.group} skills: ${g.skills.map((s) => s.name).join(", ")}`);
}
add(
  "certifications",
  "Certifications",
  "/#about",
  c.certifications
    .map((x) => `${x.name}, ${x.issuer}, ${x.date}${x.appliedIn ? `, applied in ${x.appliedIn}` : ""}. Verify: ${x.verifyUrl}`)
    .join("\n")
);

// 7. Write
fs.writeFileSync(OUT, JSON.stringify({ generated: new Date().toISOString(), chunks }, null, 2) + "\n");
console.log(`✓ api/knowledge.json: ${chunks.length} passages`);
