"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Crown, Sparkles } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { UserAvatar } from "@/components/UserAvatar";
import { useCommunity } from "@/context/CommunityContext";

export default function AmbassadorLeaderboardPage() {
  const { ambassadors, addAmbassador } = useCommunity();
  const [name, setName] = useState("");
  const [college, setCollege] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !college.trim() || !email.trim()) return;
    addAmbassador({ name, college, points: 100 });
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-semibold text-amber-600">
            <Crown className="h-3.5 w-3.5" />
            Campus Ambassador Program
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Lead Namaste Engineer at your college
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
            Host coding sprints, mentor juniors, earn exclusive recognition, and
            climb the Campus Ambassador leaderboard.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="mb-4 font-display text-lg font-bold text-foreground">
              Top Campus Ambassadors ({ambassadors.length})
            </h2>
            <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
              {ambassadors.length === 0 ? (
                <div className="p-8 text-center text-sm text-muted-foreground">
                  No campus ambassadors yet. Apply on the right to join first!
                </div>
              ) : (
                ambassadors.map((amb) => (
                  <Link
                    key={amb.username}
                    href={`/u/${amb.username}`}
                    className="flex items-center justify-between gap-3 p-5 transition-colors hover:bg-muted/30"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <Crown
                        className={`h-5 w-5 shrink-0 ${
                          amb.rank === 1 ? "text-amber-500" : "text-slate-400"
                        }`}
                      />
                      <UserAvatar
                        name={amb.name}
                        avatarText={amb.avatarText}
                        avatarBg={amb.avatarBg}
                        size="md"
                      />
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-bold text-foreground">
                          {amb.name}
                        </h3>
                        <p className="truncate text-xs text-muted-foreground">
                          {amb.college}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-base font-extrabold text-amber-600">
                        {amb.points}
                      </div>
                      <div className="text-[10px] font-semibold text-muted-foreground">
                        PTS
                      </div>
                    </div>
                  </Link>
                ))
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 lg:col-span-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-foreground">
              <Sparkles className="h-4 w-4 text-primary" />
              Apply to Become an Ambassador
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Open to B.Tech / B.E. / MCA students across all Indian engineering
              colleges.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-5 text-emerald-300">
                <div className="flex items-center gap-2 text-sm font-bold text-emerald-400">
                  <CheckCircle2 className="h-5 w-5" />
                  Added to Campus Ambassadors!
                </div>
                <p className="mt-1 text-xs">
                  {name} ({college}) is now live on the Campus Ambassador
                  leaderboard! We will also reach out via {email}.
                </p>
              </div>
            ) : (
              <form onSubmit={handleApply} className="mt-5 space-y-4">
                <div>
                  <label className="mb-1 block text-xs font-semibold">
                    Your Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aarav Sharma"
                    className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">
                    College / University Name
                  </label>
                  <input
                    type="text"
                    required
                    value={college}
                    onChange={(e) => setCollege(e.target.value)}
                    placeholder="e.g. NIT Tiruchirappalli"
                    className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">
                    College or Personal Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@college.edu.in"
                    className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm focus:border-primary focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="h-11 w-full rounded-lg bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary/90"
                >
                  Join Campus Ambassadors Live
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
