"use client";

import React, { useState } from "react";
import { CheckCircle2, Circle, Sparkles, Zap } from "lucide-react";
import { AppShell } from "@/components/AppShell";

const ROLES = [
  "Full Stack Developer",
  "Frontend Developer",
  "Backend Developer",
  "DevOps Engineer",
  "Machine Learning Engineer",
] as const;

const LEVELS = ["beginner", "intermediate", "advanced"] as const;

interface RoadmapStage {
  phase: string;
  duration: string;
  topics: string[];
  milestone: string;
}

const ROADMAP_TEMPLATES: Record<string, RoadmapStage[]> = {
  "Full Stack Developer": [
    {
      phase: "Phase 1 · Core Web & TypeScript Foundations",
      duration: "Weeks 1 – 3",
      topics: ["Semantic HTML & Responsive CSS", "Modern JavaScript (ES2024)", "TypeScript Strict Mode", "Git & GitHub Workflows"],
      milestone: "Build a responsive developer portfolio with TypeScript.",
    },
    {
      phase: "Phase 2 · React, Next.js & State Patterns",
      duration: "Weeks 4 – 6",
      topics: ["React Server & Client Components", "Next.js App Router & Routing", "Tailwind CSS Design Systems", "Form Validation & Accessibility"],
      milestone: "Ship a multi-page community dashboard with search and filtering.",
    },
    {
      phase: "Phase 3 · APIs, Databases & Auth",
      duration: "Weeks 7 – 9",
      topics: ["PostgreSQL Schema Design & Indexing", "REST & Server Actions", "Session / JWT Authentication", "Rate Limiting & Caching"],
      milestone: "Deploy a full-stack SaaS MVP with persistent user accounts.",
    },
    {
      phase: "Phase 4 · Testing, Docker & Production Deploy",
      duration: "Weeks 10 – 12",
      topics: ["Playwright / Vitest Tests", "Docker Containers", "CI/CD Pipelines", "Observability & Performance"],
      milestone: "Publish project on HelloEngineers Showcase and apply to internships.",
    },
  ],
  "Frontend Developer": [
    {
      phase: "Phase 1 · Layout, CSS Architecture & JS Core",
      duration: "Weeks 1 – 3",
      topics: ["Flexbox & CSS Grid Mastery", "DOM Events & Async Fetch", "TypeScript Interfaces & Generics", "Web Accessibility (WCAG)"],
      milestone: "Recreate 3 responsive SaaS landing pages pixel-for-pixel.",
    },
    {
      phase: "Phase 2 · React & Design Systems",
      duration: "Weeks 4 – 7",
      topics: ["Component Composition", "Custom Hooks & Memoization", "Tailwind CSS Tokens", "Animation & Micro-interactions"],
      milestone: "Publish a reusable UI component library.",
    },
    {
      phase: "Phase 3 · Performance & Core Web Vitals",
      duration: "Weeks 8 – 10",
      topics: ["LCP / CLS / INP Optimization", "Code Splitting & Lazy Loading", "Next.js SSR / ISR", "End-to-End Testing"],
      milestone: "Achieve 98+ Lighthouse score on a production web app.",
    },
  ],
  "Backend Developer": [
    {
      phase: "Phase 1 · Language, HTTP & Relational Databases",
      duration: "Weeks 1 – 3",
      topics: ["Node.js / Go / Python Runtime", "HTTP Semantics & REST Design", "PostgreSQL & Query Plans", "Migrations & Transactions"],
      milestone: "Build a clean, documented REST API with PostgreSQL.",
    },
    {
      phase: "Phase 2 · Caching, Queues & Security",
      duration: "Weeks 4 – 7",
      topics: ["Redis Caching & Rate Limiting", "Background Job Queues", "OAuth2 & RBAC Security", "Structured Logging"],
      milestone: "Handle 1,000+ req/s locally with zero dropped jobs.",
    },
    {
      phase: "Phase 3 · Distributed Systems & Cloud",
      duration: "Weeks 8 – 10",
      topics: ["Docker & Multi-stage Builds", "CI/CD & Zero-downtime Deploys", "System Design Case Studies", "Load Testing"],
      milestone: "Write a system design breakdown in HelloEngineers Discuss.",
    },
  ],
  "DevOps Engineer": [
    {
      phase: "Phase 1 · Linux, Networking & Scripting",
      duration: "Weeks 1 – 3",
      topics: ["Linux Processes & Permissions", "DNS, TLS, HTTP/2 & Proxies", "Bash & Python Automation", "Git Workflows"],
      milestone: "Automate server provisioning and SSL setup from scratch.",
    },
    {
      phase: "Phase 2 · Containers & Orchestration",
      duration: "Weeks 4 – 7",
      topics: ["Docker Compose & Image Hardening", "Kubernetes Pods, Services & Ingress", "Helm Charts", "Secret Management"],
      milestone: "Deploy a multi-service app onto a Kubernetes cluster.",
    },
    {
      phase: "Phase 3 · IaC & Observability",
      duration: "Weeks 8 – 10",
      topics: ["Terraform State & Modules", "GitHub Actions CI/CD", "Prometheus & Grafana", "OpenTelemetry Tracing"],
      milestone: "Set up automated alerts and canary rollouts.",
    },
  ],
  "Machine Learning Engineer": [
    {
      phase: "Phase 1 · Python Data Stack & Math Essentials",
      duration: "Weeks 1 – 3",
      topics: ["NumPy, Pandas & Vectorization", "Linear Algebra & Probability", "Data Cleaning & EDA", "Scikit-learn Pipelines"],
      milestone: "Train and evaluate an end-to-end tabular ML baseline.",
    },
    {
      phase: "Phase 2 · Deep Learning & Transformers",
      duration: "Weeks 4 – 7",
      topics: ["PyTorch Training Loops", "Embeddings & Fine-tuning", "RAG & Vector Databases", "Evaluation Harnesses"],
      milestone: "Build a domain-specific RAG assistant with citations.",
    },
    {
      phase: "Phase 3 · MLOps & Inference Serving",
      duration: "Weeks 8 – 10",
      topics: ["FastAPI Model Serving", "Latency & Batching", "Experiment Tracking", "Dockerized Deployment"],
      milestone: "Deploy a live AI demo and share on HelloEngineers.",
    },
  ],
};

export default function AIRoadmapPage() {
  const [role, setRole] = useState<(typeof ROLES)[number]>("Full Stack Developer");
  const [skills, setSkills] = useState("HTML, CSS, Basic JavaScript");
  const [level, setLevel] = useState<(typeof LEVELS)[number]>("beginner");
  const [generated, setGenerated] = useState(true);
  const [completed, setCompleted] = useState<Record<string, boolean>>({});

  const stages = ROADMAP_TEMPLATES[role] ?? ROADMAP_TEMPLATES["Full Stack Developer"];

  const toggleTopic = (key: string) => {
    setCompleted((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setGenerated(true);
  };

  return (
    <AppShell
      title="AI Engineering Roadmap"
      subtitle="Get a personalized, step-by-step learning and project roadmap tailored to your target engineering role."
    >
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        {/* Generator Form */}
        <form
          onSubmit={handleGenerate}
          className="rounded-2xl border border-border bg-card p-6 lg:col-span-5"
        >
          <div className="mb-5 flex items-center gap-2 text-sm font-bold text-primary">
            <Sparkles className="h-4 w-4" />
            Configure Your Roadmap
          </div>

          <div className="space-y-5">
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Target Role
              </label>
              <div className="flex flex-wrap gap-2">
                {ROLES.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                      role === r
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-foreground hover:border-primary/40"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Current Skills
              </label>
              <input
                type="text"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                placeholder="e.g. C++, React, SQL..."
                className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Experience Level
              </label>
              <div className="grid grid-cols-3 gap-2">
                {LEVELS.map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setLevel(lvl)}
                    className={`rounded-lg border py-2 text-xs font-semibold capitalize transition-colors ${
                      level === lvl
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border bg-background text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <Zap className="h-4 w-4" />
              Generate Roadmap
            </button>
          </div>
        </form>

        {/* Generated Roadmap */}
        <div className="space-y-4 lg:col-span-7">
          {generated && (
            <>
              <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="font-display text-lg font-bold text-foreground">
                      {role} Roadmap
                    </h2>
                    <p className="text-xs text-muted-foreground">
                      Tailored for <span className="capitalize font-semibold">{level}</span>{" "}
                      level · Starting from: {skills || "Scratch"}
                    </p>
                  </div>
                  <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                    {stages.length} Phases
                  </span>
                </div>
              </div>

              {stages.map((stage, idx) => (
                <div
                  key={stage.phase}
                  className="rounded-xl border border-border bg-card p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-foreground">
                      {stage.phase}
                    </h3>
                    <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-[11px] font-semibold text-muted-foreground">
                      {stage.duration}
                    </span>
                  </div>

                  <div className="mt-4 space-y-2">
                    {stage.topics.map((topic) => {
                      const key = `${role}-${idx}-${topic}`;
                      const done = !!completed[key];
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => toggleTopic(key)}
                          className="flex w-full items-center gap-2.5 rounded-lg border border-border/70 bg-background px-3 py-2 text-left text-sm transition-colors hover:border-primary/40"
                        >
                          {done ? (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                          ) : (
                            <Circle className="h-4 w-4 shrink-0 text-muted-foreground" />
                          )}
                          <span
                            className={
                              done
                                ? "line-through text-muted-foreground"
                                : "text-foreground"
                            }
                          >
                            {topic}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-4 rounded-lg bg-surface p-3 text-xs text-muted-foreground">
                    <span className="font-bold text-foreground">Milestone: </span>
                    {stage.milestone}
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </AppShell>
  );
}
