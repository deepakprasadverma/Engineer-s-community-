"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  Code2,
  MessageSquare,
  Search,
  Users,
  Zap,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { UserAvatar } from "@/components/UserAvatar";
import {
  DISCUSSIONS_LIST,
  LEADERBOARD_USERS,
  PROJECTS_LIST,
} from "@/data/community";

const TABS = ["Discover", "Engineers", "Projects", "Discussions", "Teams"] as const;
const TECH_STACKS = [
  "All",
  "Next.js",
  "React",
  "TypeScript",
  "Python",
  "Node.js",
  "Go",
  "Docker",
  "PostgreSQL",
];

const TEAMS = [
  {
    id: "bharat-build-squad",
    name: "BharatBuild AI Squad",
    lead: "Priyanshu",
    college: "JSS Academy of Technical Education",
    needed: ["Backend Engineer", "UI/UX Designer"],
    stack: ["Next.js", "TypeScript", "PostgreSQL"],
    members: "3 / 4",
  },
  {
    id: "algolens-core",
    name: "AlgoLens Contributors",
    lead: "Rudrakshi",
    college: "LNMIIT",
    needed: ["Frontend React Dev"],
    stack: ["React", "Python", "FastAPI"],
    members: "2 / 4",
  },
  {
    id: "kubeguard-infra",
    name: "KubeGuard OSS",
    lead: "Dheeraj",
    college: "Galgotias University",
    needed: ["Go Developer", "Docs Writer"],
    stack: ["Go", "Docker", "Kubernetes"],
    members: "2 / 3",
  },
];

export default function ExplorePage() {
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>("Discover");
  const [search, setSearch] = useState("");
  const [selectedStack, setSelectedStack] = useState("All");

  const filteredEngineers = useMemo(() => {
    return LEADERBOARD_USERS.filter((u) => {
      const matchesSearch =
        !search.trim() ||
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.college.toLowerCase().includes(search.toLowerCase()) ||
        u.skills.some((s) => s.toLowerCase().includes(search.toLowerCase()));
      const matchesStack =
        selectedStack === "All" ||
        u.skills.some((s) => s.toLowerCase() === selectedStack.toLowerCase());
      return matchesSearch && matchesStack;
    });
  }, [search, selectedStack]);

  const filteredProjects = useMemo(() => {
    return PROJECTS_LIST.filter((p) => {
      const matchesSearch =
        !search.trim() ||
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.tagline.toLowerCase().includes(search.toLowerCase());
      const matchesStack =
        selectedStack === "All" ||
        p.tags.some((t) => t.toLowerCase() === selectedStack.toLowerCase());
      return matchesSearch && matchesStack;
    });
  }, [search, selectedStack]);

  return (
    <AppShell
      title="Explore Engineers & Builders"
      subtitle="Discover trending engineers, open-source projects, active teams, and community discussions across India."
    >
      {/* Search + Stack Filter */}
      <div className="mb-6 space-y-4">
        <div className="relative max-w-xl">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, college, skill, or project..."
            className="h-11 w-full rounded-xl border border-input bg-card pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-muted-foreground mr-1">
            Popular Tech Stacks:
          </span>
          {TECH_STACKS.map((stack) => (
            <button
              key={stack}
              type="button"
              onClick={() => setSelectedStack(stack)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                selectedStack === stack
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {stack}
            </button>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-8 flex flex-wrap gap-2 border-b border-border pb-3">
        {TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
              activeTab === tab
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {(activeTab === "Discover" || activeTab === "Engineers") && (
        <section className="mb-12">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-foreground flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              Trending Engineers ({filteredEngineers.length})
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredEngineers.map((user) => (
              <Link
                key={user.username}
                href={`/u/${user.username}`}
                className="group rounded-xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-glow-sm"
              >
                <div className="flex items-start gap-3.5">
                  <UserAvatar
                    name={user.name}
                    avatarText={user.avatarText}
                    avatarBg={user.avatarBg}
                    isBrand={user.isBrand}
                    size="md"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="truncate text-sm font-bold text-foreground group-hover:text-primary">
                        {user.name}
                      </h3>
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2 py-0.5 text-[11px] font-bold text-amber-600">
                        <Zap className="h-3 w-3 fill-amber-500 text-amber-500" />
                        {user.xp.toLocaleString()} XP
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-muted-foreground">
                      {user.role}
                    </p>
                    <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
                      {user.college}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {user.skills.slice(0, 4).map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-border bg-surface px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {(activeTab === "Discover" || activeTab === "Projects") && (
        <section className="mb-12">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-foreground flex items-center gap-2">
              <Code2 className="h-5 w-5 text-primary" />
              Featured Projects ({filteredProjects.length})
            </h2>
            <Link
              href="/projects"
              className="text-xs font-semibold text-primary hover:underline"
            >
              View all projects →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/30"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-bold text-foreground">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      by{" "}
                      <Link
                        href={`/u/${project.authorUsername}`}
                        className="font-medium text-primary hover:underline"
                      >
                        {project.author}
                      </Link>{" "}
                      · {project.college}
                    </p>
                  </div>
                  {project.lookingForTeam && (
                    <span className="shrink-0 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                      Looking for team
                    </span>
                  )}
                </div>
                <p className="mt-3 text-sm text-muted-foreground">
                  {project.tagline}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-border bg-surface px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {(activeTab === "Discover" || activeTab === "Discussions") && (
        <section className="mb-12">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-foreground flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-primary" />
              Active Discussions
            </h2>
            <Link
              href="/discuss"
              className="text-xs font-semibold text-primary hover:underline"
            >
              Join discussions →
            </Link>
          </div>
          <div className="grid gap-3">
            {DISCUSSIONS_LIST.slice(0, 3).map((d) => (
              <Link
                key={d.id}
                href="/discuss"
                className="rounded-xl border border-border bg-card p-4 transition-all hover:border-primary/30"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-sm font-bold text-foreground">
                    {d.title}
                  </h3>
                  <span className="shrink-0 rounded-full bg-surface px-2.5 py-0.5 text-xs font-semibold text-muted-foreground">
                    ▲ {d.votes}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {d.author} · {d.replies} replies · {d.createdAt}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {(activeTab === "Discover" || activeTab === "Teams") && (
        <section>
          <h2 className="mb-4 font-display text-lg font-bold text-foreground flex items-center gap-2">
            <Briefcase className="h-5 w-5 text-primary" />
            Teams Recruiting Builders
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {TEAMS.map((team) => (
              <div
                key={team.id}
                className="rounded-xl border border-border bg-card p-5"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-foreground">
                    {team.name}
                  </h3>
                  <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-600">
                    {team.members}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  Led by {team.lead} · {team.college}
                </p>
                <p className="mt-3 text-xs font-medium text-foreground">
                  Open roles: {team.needed.join(", ")}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {team.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded border border-border bg-surface px-2 py-0.5 text-[11px] text-muted-foreground"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </AppShell>
  );
}
