"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Award, Code2, MessageSquare, Zap } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { UserAvatar } from "@/components/UserAvatar";
import { useCommunity } from "@/context/CommunityContext";

export default function UserProfilePage() {
  const params = useParams<{ username: string }>();
  const username = params?.username ?? "";
  const { engineers, projects } = useCommunity();

  const user = engineers.find((u) => u.username === username);

  if (!user) {
    return (
      <AppShell>
        <div className="rounded-2xl border border-border bg-card p-10 text-center">
          <h1 className="font-display text-2xl font-bold text-foreground">
            Engineer profile not found
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            This profile may have been cleared or hasn&apos;t been added yet.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/leaderboard"
              className="inline-flex h-10 items-center rounded-lg border border-border px-4 text-sm font-semibold"
            >
              View Leaderboard
            </Link>
            <Link
              href="/data-feed"
              className="inline-flex h-10 items-center rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground"
            >
              Feed Engineer Data
            </Link>
          </div>
        </div>
      </AppShell>
    );
  }

  const userProjects = projects.filter(
    (p) => p.authorUsername === user.username
  );

  return (
    <AppShell>
      <div className="mb-6">
        <Link
          href="/leaderboard"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Leaderboard
        </Link>
      </div>

      <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-5">
            <UserAvatar
              name={user.name}
              avatarText={user.avatarText}
              avatarBg={user.avatarBg}
              isBrand={user.isBrand}
              size="lg"
              ringClass="ring-2 ring-primary/30 ring-offset-2 ring-offset-card"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-2xl font-extrabold text-foreground">
                  {user.name}
                </h1>
                <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-xs font-bold text-primary">
                  Rank #{user.rank} · Lv {user.level}
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-foreground">
                {user.role}
              </p>
              <p className="text-xs text-muted-foreground">{user.college}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-xl border border-border bg-surface px-5 py-3">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 font-display text-xl font-extrabold text-amber-600">
                <Zap className="h-4 w-4 fill-amber-500 text-amber-500" />
                {user.xp.toLocaleString()}
              </div>
              <div className="text-[11px] text-muted-foreground">Total XP</div>
            </div>
            <div className="h-8 w-px bg-border" />
            <div className="text-center">
              <div className="font-display text-xl font-extrabold text-foreground">
                {user.coins}
              </div>
              <div className="text-[11px] text-muted-foreground">Coins</div>
            </div>
          </div>
        </div>

        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {user.bio}
        </p>

        <div className="mt-6">
          <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Skills &amp; Tech Stack
          </h2>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {user.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-border bg-surface px-3 py-1 text-xs font-semibold text-foreground"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-4 border-t border-border pt-6 sm:grid-cols-3">
          <div className="flex items-center gap-3 rounded-xl border border-border bg-background p-4">
            <Code2 className="h-5 w-5 text-primary" />
            <div>
              <div className="text-lg font-bold text-foreground">
                {user.projectsCount}
              </div>
              <div className="text-xs text-muted-foreground">
                Projects Shipped
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-border bg-background p-4">
            <MessageSquare className="h-5 w-5 text-primary" />
            <div>
              <div className="text-lg font-bold text-foreground">
                {user.discussionsCount}
              </div>
              <div className="text-xs text-muted-foreground">
                Community Answers
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-border bg-background p-4">
            <Award className="h-5 w-5 text-amber-500" />
            <div>
              <div className="text-lg font-bold text-foreground">
                Lv {user.level}
              </div>
              <div className="text-xs text-muted-foreground">
                Community Tier
              </div>
            </div>
          </div>
        </div>
      </div>

      {userProjects.length > 0 && (
        <div className="mt-8">
          <h2 className="mb-4 font-display text-lg font-bold text-foreground">
            Projects by {user.name}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {userProjects.map((proj) => (
              <div
                key={proj.id}
                className="rounded-xl border border-border bg-card p-5"
              >
                <h3 className="text-base font-bold text-foreground">
                  {proj.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {proj.tagline}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </AppShell>
  );
}
