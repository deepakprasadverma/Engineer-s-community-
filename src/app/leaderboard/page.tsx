"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Crown, Trophy, Zap } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { UserAvatar } from "@/components/UserAvatar";
import { useCommunity } from "@/context/CommunityContext";

const TABS = [
  "Global",
  "Today",
  "Weekly",
  "Monthly",
  "Builders",
  "Contributors",
  "Coins",
] as const;

export default function LeaderboardPage() {
  const { engineers } = useCommunity();
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>("Global");

  const sortedUsers = useMemo(() => {
    const list = [...engineers];
    if (activeTab === "Builders") {
      return list.sort((a, b) => b.projectsCount - a.projectsCount);
    }
    if (activeTab === "Contributors") {
      return list.sort((a, b) => b.discussionsCount - a.discussionsCount);
    }
    if (activeTab === "Coins") {
      return list.sort((a, b) => b.coins - a.coins);
    }
    return list.sort((a, b) => b.xp - a.xp);
  }, [engineers, activeTab]);

  return (
    <AppShell
      title="Engineering Leaderboard"
      subtitle="Top engineers on Namaste Engineer ranked by XP earned from shipping projects, helping peers, and winning hackathons."
    >
      <div className="mb-8 grid gap-3 rounded-2xl border border-border bg-card p-5 sm:grid-cols-4">
        <div>
          <div className="text-xs font-semibold text-muted-foreground">
            Publish a Project
          </div>
          <div className="mt-1 font-display text-lg font-extrabold text-primary">
            +250 XP
          </div>
        </div>
        <div>
          <div className="text-xs font-semibold text-muted-foreground">
            Join a Hackathon
          </div>
          <div className="mt-1 font-display text-lg font-extrabold text-primary">
            +150 XP
          </div>
        </div>
        <div>
          <div className="text-xs font-semibold text-muted-foreground">
            Helpful Answer
          </div>
          <div className="mt-1 font-display text-lg font-extrabold text-primary">
            +50 XP
          </div>
        </div>
        <div>
          <div className="text-xs font-semibold text-muted-foreground">
            Daily Streak
          </div>
          <div className="mt-1 font-display text-lg font-extrabold text-primary">
            +25 XP
          </div>
        </div>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
              activeTab === tab
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        {sortedUsers.length === 0 ? (
          <div className="p-10 text-center text-sm text-muted-foreground">
            No engineers yet. Feed engineers via{" "}
            <Link href="/data-feed" className="text-primary underline">
              Feed Data
            </Link>{" "}
            or{" "}
            <Link href="/signup" className="text-primary underline">
              Sign Up
            </Link>
            .
          </div>
        ) : (
          <div className="divide-y divide-border">
            {sortedUsers.map((user, index) => {
              const displayRank = index + 1;
              return (
                <Link
                  key={user.username}
                  href={`/u/${user.username}`}
                  className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-muted/30"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <div className="w-8 shrink-0 text-center font-display text-sm font-bold text-muted-foreground">
                      {displayRank <= 3 ? (
                        <Crown
                          className={`mx-auto h-5 w-5 ${
                            displayRank === 1
                              ? "text-amber-500"
                              : displayRank === 2
                              ? "text-slate-400"
                              : "text-orange-500"
                          }`}
                        />
                      ) : (
                        `#${displayRank}`
                      )}
                    </div>

                    <UserAvatar
                      name={user.name}
                      avatarText={user.avatarText}
                      avatarBg={user.avatarBg}
                      isBrand={user.isBrand}
                      size="md"
                    />

                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="truncate text-sm font-bold text-foreground">
                          {user.name}
                        </h3>
                        <span className="rounded-full border border-border bg-surface px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
                          Lv {user.level}
                        </span>
                      </div>
                      <p className="truncate text-xs text-muted-foreground">
                        {user.college}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-4 text-right">
                    {activeTab === "Coins" ? (
                      <span className="inline-flex items-center gap-1 text-sm font-bold text-amber-600">
                        <Trophy className="h-4 w-4" />
                        {user.coins} Coins
                      </span>
                    ) : activeTab === "Builders" ? (
                      <span className="text-sm font-bold text-foreground">
                        {user.projectsCount} Projects
                      </span>
                    ) : activeTab === "Contributors" ? (
                      <span className="text-sm font-bold text-foreground">
                        {user.discussionsCount} Posts
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-sm font-bold text-amber-600">
                        <Zap className="h-4 w-4 fill-amber-500 text-amber-500" />
                        {user.xp.toLocaleString()} XP
                      </span>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </AppShell>
  );
}
