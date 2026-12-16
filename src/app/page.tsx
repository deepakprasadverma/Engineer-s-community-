"use client";

import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Briefcase,
  Code2,
  Crown,
  Database,
  MapPin,
  MessageSquare,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BrandLogo } from "@/components/BrandLogo";
import { UserAvatar } from "@/components/UserAvatar";
import { useCommunity } from "@/context/CommunityContext";

const FEATURES = [
  {
    title: "Connect with Engineers",
    description:
      "Build your network with engineers across India. Find peers, mentors, and collaborators.",
    href: "/explore",
    icon: Users,
  },
  {
    title: "Showcase Projects",
    description:
      "Show the world what you've built. Get feedback, find contributors, and grow your reputation.",
    href: "/projects",
    icon: Code2,
  },
  {
    title: "Land Opportunities",
    description:
      "Discover jobs and internships tailored for engineers. Connect directly with hiring companies.",
    href: "/jobs",
    icon: Briefcase,
  },
  {
    title: "Win Hackathons",
    description:
      "Find teammates, join hackathons, and compete for prizes. Build something meaningful.",
    href: "/hackathons",
    icon: Trophy,
  },
  {
    title: "AI-Powered Tools",
    description:
      "Get AI roadmaps, resume reviews, and interview prep — built specifically for engineers.",
    href: "/ai-roadmap",
    icon: Zap,
  },
  {
    title: "Community Discussions",
    description:
      "Ask questions, share knowledge, and discuss everything from DSA to system design.",
    href: "/discuss",
    icon: MessageSquare,
  },
];

function getRankVisuals(rank: number) {
  if (rank === 1) {
    return {
      crownColor: "text-amber-400",
      ringClass: "ring-2 ring-amber-400/80 ring-offset-2 ring-offset-card",
      cardBorder: "border-amber-400/45",
    };
  }
  if (rank === 2) {
    return {
      crownColor: "text-zinc-300",
      ringClass: "ring-2 ring-zinc-400/70 ring-offset-2 ring-offset-card",
      cardBorder: "border-zinc-400/35",
    };
  }
  if (rank === 3) {
    return {
      crownColor: "text-orange-400",
      ringClass: "ring-2 ring-orange-400/80 ring-offset-2 ring-offset-card",
      cardBorder: "border-orange-500/45",
    };
  }
  return {
    crownColor: "",
    ringClass: "ring-1 ring-border",
    cardBorder: "border-border",
  };
}

export default function HomePage() {
  const { engineers, jobs, ambassadors, stats } = useCommunity();
  const marqueeUsers =
    engineers.length >= 4 ? [...engineers, ...engineers] : engineers;

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />

      <main className="flex-1">
        {/* 1. Hero Section */}
        <section className="mx-auto max-w-4xl px-4 pt-20 pb-20 text-center sm:px-6 sm:pt-24 sm:pb-24">
          <div className="animate-slide-up">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1 text-xs font-medium text-primary">
              <MapPin className="h-3.5 w-3.5" />
              India&apos;s engineering community · Namaste Engineer
            </span>

            <h1 className="mt-6 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-foreground xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
              The community for{" "}
              <span className="text-primary">engineers</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Connect with engineers across India on Namaste Engineer. Share
              projects, find your team, compete in hackathons, and land your
              next opportunity — all in one place.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/signup"
                className="inline-flex h-12 items-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/90 hover:shadow-glow-sm"
              >
                Join Free
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/login"
                className="inline-flex h-12 items-center rounded-lg border border-border bg-background px-6 text-sm font-semibold text-foreground transition-colors hover:bg-muted/60"
              >
                Sign In
              </Link>
            </div>

            <p className="mt-4 text-xs text-muted-foreground">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-medium text-primary hover:underline"
              >
                Sign in here
              </Link>
            </p>
          </div>
        </section>

        {/* 2. Features Grid: Where engineers grow */}
        <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              Where engineers grow
            </h2>
            <p className="mt-2.5 text-sm text-muted-foreground sm:text-base">
              Projects, jobs, hackathons, and a community that shows up.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <Link
                  key={feature.title}
                  href={feature.href}
                  className="group rounded-xl border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-glow-sm"
                >
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>

        {/* 3. Live Leaderboard Marquee */}
        <section className="overflow-hidden border-y border-border/60 bg-gradient-to-r from-amber-500/5 via-background to-primary/5 py-14">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold tracking-wide text-amber-600">
                <Trophy className="h-3.5 w-3.5" />
                LIVE LEADERBOARD
              </span>
              <span className="text-sm text-muted-foreground">
                Top engineers on Namaste Engineer right now
              </span>
            </div>

            <Link
              href="/leaderboard"
              className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              See full leaderboard
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {engineers.length === 0 ? (
            <div className="mx-auto mt-8 max-w-2xl px-4 text-center">
              <div className="rounded-xl border border-dashed border-border bg-card p-8">
                <p className="text-sm font-medium text-muted-foreground">
                  No engineers added yet. Feed real engineers to populate the
                  live leaderboard.
                </p>
                <Link
                  href="/data-feed"
                  className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-4 text-xs font-semibold text-primary-foreground"
                >
                  <Database className="h-3.5 w-3.5" />
                  Feed Live Data
                </Link>
              </div>
            </div>
          ) : (
            <div className="marquee-wrapper mt-8 overflow-hidden">
              <div
                className={
                  engineers.length >= 4
                    ? "marquee-track gap-4 px-4"
                    : "mx-auto flex max-w-7xl flex-wrap justify-center gap-4 px-4"
                }
              >
                {marqueeUsers.map((user, idx) => {
                  const visuals = getRankVisuals(user.rank);
                  return (
                    <Link
                      key={`${user.username}-${idx}`}
                      href={`/u/${user.username}`}
                      className={`w-[205px] shrink-0 rounded-xl border ${visuals.cardBorder} bg-card p-5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-glow-sm`}
                    >
                      <div className="flex items-center justify-center gap-1 text-xs font-bold text-muted-foreground">
                        {user.rank <= 3 && (
                          <Crown
                            className={`h-3.5 w-3.5 ${visuals.crownColor}`}
                          />
                        )}
                        <span>#{user.rank}</span>
                      </div>

                      <div className="mt-3 flex justify-center">
                        <UserAvatar
                          name={user.name}
                          avatarText={user.avatarText}
                          avatarBg={user.avatarBg}
                          isBrand={user.isBrand}
                          size="lg"
                          ringClass={visuals.ringClass}
                        />
                      </div>

                      <h3 className="mt-3 truncate text-sm font-bold text-foreground">
                        {user.name}
                      </h3>
                      <p className="mt-0.5 truncate text-xs text-muted-foreground">
                        {user.college}
                      </p>

                      <div className="mt-3">
                        <span className="inline-block rounded-full border border-border bg-surface px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                          Lv {user.level}
                        </span>
                      </div>

                      <div className="mt-2.5 flex items-center justify-center gap-1 text-xs font-bold text-amber-600">
                        <Zap className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                        <span>{user.xp.toLocaleString()} XP</span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        {/* 4. Opportunities & Leaders */}
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
              <Activity className="h-3.5 w-3.5" />
              Live from the community
            </span>
            <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              Opportunities &amp; Leaders
            </h2>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              Real jobs and community leaders updated live as data is fed.
            </p>
          </div>

          <div className="mt-12 grid items-start gap-8 lg:grid-cols-12">
            {/* Left Column: Latest Opportunities */}
            <div className="min-w-0 lg:col-span-7">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/10 text-sky-600">
                    <Briefcase className="h-4 w-4" />
                  </span>
                  <h3 className="text-base font-bold text-foreground">
                    Latest Opportunities
                  </h3>
                </div>
                <Link
                  href="/jobs"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                >
                  View all
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {jobs.length === 0 ? (
                <div className="rounded-xl border border-dashed border-border bg-card p-8 text-center">
                  <p className="text-sm text-muted-foreground">
                    No job opportunities posted yet.
                  </p>
                  <Link
                    href="/jobs"
                    className="mt-3 inline-flex text-xs font-semibold text-primary hover:underline"
                  >
                    Post an opportunity →
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {jobs.slice(0, 5).map((job) => (
                    <Link
                      key={job.id}
                      href={`/jobs?highlight=${job.id}`}
                      className="flex items-center justify-between gap-4 rounded-xl border border-border bg-card p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-glow-sm"
                    >
                      <div className="flex min-w-0 items-center gap-3.5">
                        {job.isBrandFeatured ? (
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-background">
                            <BrandLogo size={34} />
                          </div>
                        ) : (
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-sm font-bold text-muted-foreground">
                            {job.monogram}
                          </div>
                        )}
                        <div className="min-w-0">
                          <h4 className="truncate text-sm font-bold text-foreground">
                            {job.title}
                          </h4>
                          <p className="mt-0.5 truncate text-xs text-muted-foreground">
                            {job.company} · {job.location}
                          </p>
                        </div>
                      </div>

                      <span
                        className={
                          job.type === "REMOTE"
                            ? "shrink-0 rounded-full border border-border bg-surface px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-foreground"
                            : "shrink-0 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-400"
                        }
                      >
                        {job.type}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Right Column: Campus Ambassadors */}
            <div className="min-w-0 lg:col-span-5">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600">
                    <Crown className="h-4 w-4" />
                  </span>
                  <h3 className="text-base font-bold text-foreground">
                    Campus Ambassadors
                  </h3>
                </div>
                <Link
                  href="/ambassador/leaderboard"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                >
                  Become one
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="overflow-hidden rounded-xl border border-border bg-card">
                {ambassadors.length === 0 ? (
                  <div className="p-6 text-center text-xs text-muted-foreground">
                    No campus ambassadors yet. Apply below to lead your campus.
                  </div>
                ) : (
                  <div className="divide-y divide-border">
                    {ambassadors.slice(0, 4).map((ambassador) => (
                      <Link
                        key={ambassador.username}
                        href={`/u/${ambassador.username}`}
                        className="flex items-center justify-between gap-3 p-4 transition-colors hover:bg-muted/30"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <Crown
                            className={`h-4 w-4 shrink-0 ${
                              ambassador.rank === 1
                                ? "text-amber-500"
                                : "text-slate-400"
                            }`}
                          />
                          <UserAvatar
                            name={ambassador.name}
                            avatarText={ambassador.avatarText}
                            avatarBg={ambassador.avatarBg}
                            size="sm"
                          />
                          <div className="min-w-0">
                            <h4 className="truncate text-sm font-bold text-foreground">
                              {ambassador.name}
                            </h4>
                            <p className="truncate text-xs text-muted-foreground">
                              {ambassador.college}
                            </p>
                          </div>
                        </div>

                        <div className="shrink-0 text-right">
                          <div className="text-sm font-bold text-amber-600">
                            {ambassador.points}
                          </div>
                          <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                            PTS
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}

                <Link
                  href="/ambassador/leaderboard"
                  className="flex items-center justify-center gap-1.5 border-t border-border bg-primary/5 px-4 py-3.5 text-xs font-semibold text-primary transition-colors hover:bg-primary/10"
                >
                  Join as Campus Ambassador
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Live Stats Strip (Computed from real community store) */}
        <section className="border-y border-border bg-muted/30 py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-3 gap-6 text-center sm:grid-cols-5 lg:grid-cols-9">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-2xl font-extrabold text-primary sm:text-3xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs font-medium text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Bottom CTA */}
        <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl md:text-4xl">
            Your engineering career starts here
          </h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            Join engineers across India already building their reputation on
            Namaste Engineer.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/signup"
              className="inline-flex h-12 items-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/90 hover:shadow-glow-sm"
            >
              Create Your Profile
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/data-feed"
              className="inline-flex h-12 items-center gap-2 rounded-lg border border-border bg-background px-6 text-sm font-semibold text-foreground transition-colors hover:bg-muted/60"
            >
              <Database className="h-4 w-4 text-primary" />
              Feed Real Data
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
