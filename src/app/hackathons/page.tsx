"use client";

import React, { useMemo, useState } from "react";
import { Calendar, CheckCircle2, MapPin, Trophy, Users } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { HACKATHONS_LIST } from "@/data/community";

const STATUS_TABS = ["All", "Live Now", "Upcoming", "Past"] as const;
const MODE_FILTERS = ["All modes", "Online", "In-Person", "Hybrid"] as const;

export default function HackathonsPage() {
  const [statusTab, setStatusTab] =
    useState<(typeof STATUS_TABS)[number]>("All");
  const [modeFilter, setModeFilter] =
    useState<(typeof MODE_FILTERS)[number]>("All modes");
  const [registered, setRegistered] = useState<Record<string, boolean>>({});

  const filtered = useMemo(() => {
    return HACKATHONS_LIST.filter((h) => {
      const sMatch = statusTab === "All" || h.status === statusTab;
      const mMatch = modeFilter === "All modes" || h.mode === modeFilter;
      return sMatch && mMatch;
    });
  }, [statusTab, modeFilter]);

  return (
    <AppShell
      title="Win Hackathons"
      subtitle="Find teammates, join build sprints across India, and compete for cash prizes and fast-track interviews."
    >
      {/* Filters */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusTab(tab)}
              className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                statusTab === tab
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {MODE_FILTERS.map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setModeFilter(mode)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                modeFilter === mode
                  ? "border-primary/40 bg-primary/10 text-primary"
                  : "border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* Hackathons Grid */}
      <div className="grid gap-5 md:grid-cols-2">
        {filtered.map((hack) => {
          const isJoined = !!registered[hack.id];
          return (
            <div
              key={hack.id}
              className="flex flex-col justify-between rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-glow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      hack.status === "Live Now"
                        ? "bg-emerald-500/15 text-emerald-600"
                        : hack.status === "Upcoming"
                        ? "bg-primary/10 text-primary"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {hack.status}
                  </span>
                  <span className="rounded-md border border-border bg-surface px-2.5 py-0.5 text-[11px] font-semibold text-muted-foreground">
                    {hack.mode}
                  </span>
                </div>

                <h2 className="mt-3 font-display text-lg font-bold text-foreground">
                  {hack.title}
                </h2>
                <p className="mt-0.5 text-xs font-medium text-muted-foreground">
                  Organized by {hack.organizer}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {hack.description}
                </p>

                <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <Trophy className="h-3.5 w-3.5 text-amber-500" />
                    <span className="font-bold text-foreground">
                      {hack.prizePool}
                    </span>{" "}
                    prizes
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-primary" />
                    <span>{hack.participants} builders</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{hack.dateRange}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{hack.location}</span>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {hack.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded border border-border bg-surface px-2 py-0.5 text-[11px] text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-border pt-4">
                {hack.status === "Past" ? (
                  <span className="text-xs font-medium text-muted-foreground">
                    Submissions closed · Winners announced
                  </span>
                ) : isJoined ? (
                  <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600">
                    <CheckCircle2 className="h-4 w-4" />
                    Registered for Hackathon
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      setRegistered((prev) => ({ ...prev, [hack.id]: true }))
                    }
                    className="h-10 w-full rounded-lg bg-primary text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    Register / Find Teammates
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </AppShell>
  );
}
